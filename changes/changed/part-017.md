# Changed — Bundle Modifications Report (Part 017 / 077)

- **Updated at**: `2026-12-22T00:54 JST`
- **Part**: `17 / 77` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (73 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 69. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2351-L2355` → after: `L1096-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1096-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L1096-L1115) · [Before (L2351-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2351-L2355)

```diff
- 
-     function se(ee, Pe) {
-       const Ne = [];
-       for (let Me = 0; Me < ee.length; Me += Pe) Ne.push(ee.slice(Me, Me + Pe));
-       return Ne
+     class UE {
+       constructor(EE) {
+         this.name = EE, this.providers = new Map
+       }
+       kXE(EE) {
+         const mE = this.getProvider(EE.name);
+         if (mE.isComponentSet()) throw new Error(`Component ${EE.name} has already been registered with ${this.name}`);
+         mE.setComponent(EE)
+       }
+       addOrOverwriteComponent(EE) {
+         this.getProvider(EE.name).isComponentSet() && this.providers.delete(EE.name), this.kXE(EE)
+       }
+       getProvider(EE) {
+         if (this.providers.has(EE)) return this.providers.get(EE);
+         const mE = new lE(EE, this);
+         return this.providers.set(EE, mE), mE
+ ... (4 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2367` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L1118) · [Before (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2367)

```diff
-   42361: (ee, Pe, Ne) => {
+   43501: (EE, mE, XE) => {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2369` → after: `L1120-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L1120-L1123) · [Before (L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2369)

```diff
-       c: () => ye
+       b: () => OE,
+       d: () => qE,
+       h: () => CE,
+       l: () => IE
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2371-L2372` → after: `L1125-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1125-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L1125-L1201) · [Before (L2371-L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2371-L2372)

```diff
-     var Me = Ne(64),
-       qe = Ne(4262);
+     const uE = [];
+     var OE;
+     ! function(EE) {
+       EE[EE.DEBUG = 0] = "DEBUG", EE[EE.VERBOSE = 1] = "VERBOSE", EE[EE.INFO = 2] = "INFO", EE[EE.WARN = 3] = "WARN", EE[EE.ERROR = 4] = "ERROR", EE[EE.SILENT = 5] = "SILENT"
+     }(OE || (OE = {}));
+     const pE = {
+         debug: OE.DEBUG,
+         verbose: OE.VERBOSE,
+         info: OE.INFO,
+         warn: OE.WARN,
+         error: OE.ERROR,
+         silent: OE.SILENT
+       },
+       lE = OE.INFO,
+       UE = {
+         [OE.DEBUG]: "log",
+ ... (61 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L2374-L2387` → after: `L1203-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1203-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/333.js#L1203-L1232) · [Before (L2374-L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/333.js#L2374-L2387)

```diff
-     function ye() {
-       const ee = (0, qe.j)("lobbyLeaderboardInfo");
-       return (0, Me.useMemo)((() => function(ee) {
-         if (null === ee) return null;
-         const Pe = Object.entries(ee),
-           Ne = Pe.filter((ee => {
-             let [, Pe] = ee;
-             return void 0 !== Pe
-           }));
-         if (Ne.length === Pe.length) return ee;
-         const Me = Object.fromEntries(Ne),
-           qe = Object.keys(ee).filter((ee => !Object.hasOwn(Me, ee)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${qe.join(", ")}`), Me
-       }(ee)), [ee])
+     function CE(EE) {
+       uE.forEach((mE => {
+         mE.setLogLevel(EE)
+       }))
+     }
+ 
+     function IE(EE, mE) {
+       for (const XE of uE) {
+         let uE = null;
+         mE && mE.level && (uE = pE[mE.level]), XE.userLogHandler = null === EE ? null : function(mE, XE) {
+           for (var pE = arguments.length, lE = new Array(pE > 2 ? pE - 2 : 0), UE = 2; UE < pE; UE++) lE[UE - 2] = arguments[UE];
+           const DE = lE.map((EE => {
+             if (null == EE) return null;
+             if ("string" === typeof EE) return EE;
+             if ("number" === typeof EE || "boolean" === typeof EE) return EE.toString();
+             if (EE instanceof Error) return EE.message;
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/334.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/334.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L4)

```diff
-   42919: (ee, Pe, Ne) => {
+   43503: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L6` → after: `L7-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L7-L18) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L6)

```diff
-       default: () => sP
+       getAnalytics: () => km,
+       getGoogleAnalyticsClientId: () => am,
+       initializeAnalytics: () => rm,
+       isSupported: () => Zm,
+       logEvent: () => uX,
+       setAnalyticsCollectionEnabled: () => mX,
+       setConsent: () => OX,
+       setCurrentScreen: () => dm,
+       setDefaultEventParameters: () => XX,
+       setUserId: () => tm,
+       setUserProperties: () => EX,
+       settings: () => Vm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L8-L21` → after: `L20-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L20-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L20-L41) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L8-L21)

```diff
-     Ne(9551);
-     var Me = Ne(64),
-       qe = Ne(42924),
-       ye = Ne(43232),
-       Ye = Ne(43358),
-       te = Ne(43409),
-       le = Ne(43418),
-       se = Ne(43520),
-       Qe = Ne(43529),
-       xe = Ne(43110),
-       Re = Ne(43184),
-       Le = Ne(43531),
-       me = Ne(43539),
-       he = Ne(43561);
+     var uE = XE(43489),
+       OE = XE(43501),
+       pE = XE(43498),
+       lE = XE(43493);
+     let UE, DE;
+     const qE = new WeakMap,
+       CE = new WeakMap,
+       IE = new WeakMap,
+       cE = new WeakMap,
+       LE = new WeakMap;
+     let ME = {
+       get(EE, mE, XE) {
+         if (EE instanceof IDBTransaction) {
+           if ("done" === mE) return CE.get(EE);
+           if ("objectStoreNames" === mE) return EE.objectStoreNames || IE.get(EE);
+           if ("store" === mE) return XE.objectStoreNames[1] ? void 0 : XE.objectStore(XE.objectStoreNames[0])
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L24-L55` → after: `L44-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L44-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L44-L53) · [Before (L24-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L24-L55)

```diff
-       let Pe = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const Ne = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         Me = [],
-         qe = ee.width || ee.size || 1,
-         ye = ee.height || ee.size || 1,
-         Ye = ee.depth || ee.size || 1,
-         te = ee.wrap || !1;
-       let le = void 0 === ee.topBaseAt ? 1 : ee.topBaseAt,
-         se = void 0 === ee.bottomBaseAt ? 0 : ee.bottomBaseAt;
-       le = (le + 4) % 4, se = (se + 4) % 4;
-       let Qe = [2, 0, 3, 1][le],
-         Le = [2, 0, 1, 3][se],
-         ue = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
-       if (te) {
-         Pe = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], ue = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
-         let ee = [
- ... (16 more removed lines; see GitHub link above)
+       return EE !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (DE || (DE = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(EE) ? function() {
+         for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
+         return EE.apply(oE(this), XE), PE(qE.get(this))
+       } : function() {
+         for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
+         return PE(EE.apply(oE(this), XE))
+       } : function(mE) {
+         for (var XE = arguments.length, uE = new Array(XE > 1 ? XE - 1 : 0), OE = 1; OE < XE; OE++) uE[OE - 1] = arguments[OE];
+         const pE = EE.call(oE(this), mE, ...uE);
+         return IE.set(pE, mE.sort ? mE.sort() : [mE]), PE(pE)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L77-L93` → after: `L58-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L58-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L58-L75) · [Before (L77-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L77-L93)

```diff
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const Me = new Le.d(ee, Ne);
-       Pe.sideOrientation = Le.d._GetDefaultSideOrientation(Pe.sideOrientation), Me._originalBuilderSideOrientation = Pe.sideOrientation;
-       return ue(Pe).applyToMesh(Me, Pe.updatable), Me
-     }
-     let Xe = !1;
-     Xe || (Xe = !0, me.d.CreateBox = ue, Le.d.CreateBox = function(ee, Pe) {
-       return He(ee, {
-         size: Pe,
-         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
-         updatable: arguments.length > 3 ? arguments[3] : void 0
-       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     });
-     var de = Ne(43570),
-       Ve = Ne(43286),
- ... (1 more removed lines; see GitHub link above)
+       return "function" === typeof EE ? eE(EE) : (EE instanceof IDBTransaction && function(EE) {
+         if (CE.has(EE)) return;
+         const mE = new Promise(((mE, XE) => {
+           const uE = () => {
+               EE.removeEventListener("complete", OE), EE.removeEventListener("error", pE), EE.removeEventListener("abort", pE)
+             },
+             OE = () => {
+               mE(), uE()
+             },
+             pE = () => {
+               XE(EE.error || new DOMException("AbortError", "AbortError")), uE()
+             };
+           EE.addEventListener("complete", OE), EE.addEventListener("error", pE), EE.addEventListener("abort", pE)
+         }));
+         CE.set(EE, mE)
+       }(EE), mE = EE, (UE || (UE = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((EE => mE instanceof EE)) ? new Proxy(EE, ME) : EE);
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L96-L124` → after: `L78-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L78-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L78-L97) · [Before (L96-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L96-L124)

```diff
-       const Pe = [],
-         Ne = [],
-         Me = ee.lines,
-         qe = ee.colors,
-         ye = [];
-       let Ye = 0;
-       for (let le = 0; le < Me.length; le++) {
-         const ee = Me[le];
-         for (let Me = 0; Me < ee.length; Me++) {
-           const {
-             x: te,
-             y: se,
-             z: Qe
-           } = ee[Me];
-           if (Ne.push(te, se, Qe), qe) {
-             const ee = qe[le],
- ... (13 more removed lines; see GitHub link above)
+       if (EE instanceof IDBRequest) return function(EE) {
+         const mE = new Promise(((mE, XE) => {
+           const uE = () => {
+               EE.removeEventListener("success", OE), EE.removeEventListener("error", pE)
+             },
+             OE = () => {
+               mE(PE(EE.result)), uE()
+             },
+             pE = () => {
+               XE(EE.error), uE()
+             };
+           EE.addEventListener("success", OE), EE.addEventListener("error", pE)
+         }));
+         return mE.then((mE => {
+           mE instanceof IDBCursor && qE.set(mE, EE)
+         })).catch((() => {})), LE.set(mE, EE), mE
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L128-L145` → after: `L141-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L141-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L141-L178) · [Before (L128-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L128-L145)

```diff
-       const Pe = ee.dashSize || 3,
-         Ne = ee.gapSize || 1,
-         Me = ee.dashNb || 200,
-         qe = ee.points,
-         ye = [],
-         Ye = [],
-         te = xe.q.Zero();
-       let le, se, Qe, Re = 0,
-         Le = 0;
-       for (Qe = 0; Qe < qe.length - 1; Qe++) qe[Qe + 1].subtractToRef(qe[Qe], te), Re += te.length();
-       const he = Re / Me,
-         ue = Pe * he / (Pe + Ne);
-       for (Qe = 0; Qe < qe.length - 1; Qe++) {
-         qe[Qe + 1].subtractToRef(qe[Qe], te), le = Math.floor(te.length() / he), te.normalize();
-         for (let ee = 0; ee < le; ee++) se = he * ee, ye.push(qe[Qe].x + se * te.x, qe[Qe].y + se * te.y, qe[Qe].z + se * te.z), ye.push(qe[Qe].x + (se + ue) * te.x, qe[Qe].y + (se + ue) * te.y, qe[Qe].z + (se + ue) * te.z), Ye.push(Le, Le + 1), Le += 2
-       }
- ... (2 more removed lines; see GitHub link above)
+       return EE instanceof pE.i && EE.code.includes("request-failed")
+     }
+ 
+     function BE(EE) {
+       let {
+         projectId: mE
+       } = EE;
+       return `https://firebaseinstallations.googleapis.com/v1/projects/${mE}/installations`
+     }
+ 
+     function fE(EE) {
+       return {
+         token: EE.token,
+         requestStatus: 2,
+         expiresIn: (mE = EE.expiresIn, Number(mE.replace("s", "000"))),
+         creationTime: Date.now()
+ ... (22 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L149-L163` → after: `L182-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L182-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L182-L213) · [Before (L149-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L149-L163)

```diff
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const Me = Pe.instance,
-         qe = Pe.lines,
-         ye = Pe.colors;
-       if (Me) {
-         const ee = Me.getVerticesData(Ve.o.PositionKind);
-         let Pe, Ne;
-         ye && (Pe = Me.getVerticesData(Ve.o.ColorKind));
-         let Ye = 0,
-           te = 0;
-         for (let Me = 0; Me < qe.length; Me++) {
-           const le = qe[Me];
-           for (let qe = 0; qe < le.length; qe++) ee[Ye] = le[qe].x, ee[Ye + 1] = le[qe].y, ee[Ye + 2] = le[qe].z, ye && Pe && (Ne = ye[Me], Pe[te] = Ne[qe].r, Pe[te + 1] = Ne[qe].g, Pe[te + 2] = Ne[qe].b, Pe[te + 3] = Ne[qe].a, te += 4), Ye += 3
-         }
-         return Me.updateVerticesData(Ve.o.PositionKind, ee, !1, !1), ye && Pe && Me.updateVerticesData(Ve.o.ColorKind, Pe, !1, !1), Me.refreshBoundingInfo(), Me
+       let {
+         refreshToken: XE
+       } = mE;
+       const uE = gE(EE);
+       return uE.append("Authorization", function(EE) {
+         return `${QE} ${EE}`
+       }(XE)), uE
+     }
+     async function xE(EE) {
+       const mE = await EE();
+       return mE.status >= 500 && mE.status < 600 ? EE() : mE
+     }
+ 
+     function NE(EE) {
+       return new Promise((mE => {
+         setTimeout(mE, EE)
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L171-L180` → after: `L223-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L223-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L223-L232) · [Before (L171-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L171-L180)

```diff
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const Me = Pe.colors ? [Pe.colors] : null;
-       return je(ee, {
-         lines: [Pe.points],
-         updatable: Pe.updatable,
-         instance: Pe.instance,
-         colors: Me,
-         useVertexAlpha: Pe.useVertexAlpha,
-         material: Pe.material
-       }, Ne)
+       const XE = GE(EE);
+       VE(XE, mE),
+         function(EE, mE) {
+           const XE = kE();
+           XE && XE.postMessage({
+             key: EE,
+             fid: mE
+           });
+           rE()
+         }(XE, mE)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L184-L273` → after: `L236-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L236-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L236-L240) · [Before (L184-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L184-L273)

```diff
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const Me = Pe.points,
-         qe = Pe.instance,
-         ye = Pe.gapSize || 1,
-         Ye = Pe.dashSize || 3;
-       if (qe) {
-         const ee = ee => {
-           const Pe = xe.q.Zero(),
-             Ne = ee.length / 6;
-           let ye, Ye, te, le, se = 0,
-             Qe = 0;
-           for (te = 0; te < Me.length - 1; te++) Me[te + 1].subtractToRef(Me[te], Pe), se += Pe.length();
-           const Re = se / Ne,
-             Le = qe._creationDataStorage.dashSize,
-             me = Le * Re / (Le + qe._creationDataStorage.gapSize);
-           for (te = 0; te < Me.length - 1; te++)
- ... (74 more removed lines; see GitHub link above)
+       const XE = vE.get(EE);
+       if (XE)
+         for (const uE of XE) uE(mE)
+     }
+     let YE = null;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L275-L351` → after: `L242-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L242-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L242-L310) · [Before (L275-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L275-L351)

```diff
-     function sP(ee) {
-       let {
-         heatmap: Pe,
-         scale: Ne,
-         fullyOpaqueFrom: xe,
-         bounds: Re,
-         fitBounds: Le,
-         schematic: me,
-         controls: he,
-         onStepTime: ue,
-         onShowAllTime: Xe,
-         onTogglePlaying: de,
-         getReadout: Ve = null
-       } = ee;
-       const {
-         t: Fe
- ... (61 more removed lines; see GitHub link above)
+     function kE() {
+       return !YE && "BroadcastChannel" in self && (YE = new BroadcastChannel("[Firebase] FID Change"), YE.onmessage = EE => {
+         VE(EE.data.key, EE.data.fid)
+       }), YE
+     }
+ 
+     function rE() {
+       0 === vE.size && YE && (YE.close(), YE = null)
+     }
+     const ZE = "firebase-installations-store";
+     let dE = null;
+ 
+     function aE() {
+       return dE || (dE = function(EE, mE) {
+         let {
+           blocked: XE,
+ ... (53 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L374-L390` → after: `L313-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L313-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L313-L366) · [Before (L374-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L374-L390)

```diff
-             }(EP.position, hP(EP), vP, ((Pe, Me, qe) => (0, Ue.C)(ee(Pe, Me, qe), Ne, xe)));
-           return null === Me ? null : {
-             x: Me[0] + kP[0],
-             y: Me[1] + kP[1],
-             z: Me[2] + kP[2],
-             value: ee(Me[0], Me[1], Me[2])
-           }
-         }), [sP, Pe, kP, EP, vP, Ne, xe]),
-         {
-           keyHandlers: gP
-         } = (0, we.f)({
-           isEnabled: sP,
-           claimedKeyCodes: fe,
-           pm: ee => {
-             WP((Pe => function(ee, Pe) {
-               const Ne = [Math.sin(ee.heading), 0, Math.cos(ee.heading)],
- ... (1 more removed lines; see GitHub link above)
+               const XE = {
+                   fid: mE.fid,
+                   registrationStatus: 1,
+                   registrationTime: Date.now()
+                 },
+                 uE = async function(EE, mE) {
+                   try {
+                     const XE = await async function(EE, mE) {
+                       let {
+                         appConfig: XE,
+                         heartbeatServiceProvider: uE
+                       } = EE, {
+                         fid: OE
+                       } = mE;
+                       const pE = BE(XE),
+                         lE = gE(XE),
+ ... (38 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L392-L393` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L368-L369) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L392-L393)

```diff
-                 ...ee,
-                 position: FP(ee.position, Me)
+                 installationEntry: XE,
+                 registrationPromise: uE
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L454-L533` → after: `L372-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L372-L376) · [Before (L454-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L454-L533)

```diff
-           }(ee, TP.current.fieldOfView)
-         } catch (Ne) {
-           return console.error("Failed to start the 3D heatmap", Ne), void eP(!0)
-         }
-         return ze.current = Pe, Pe.engine.runRenderLoop((() => {
-           const ee = Pe.camera;
-           ee.fov !== Pe.targetFieldOfView && (ee.fov += (Pe.targetFieldOfView - ee.fov) * (ee.fov > Pe.targetFieldOfView ? .3 : .2), Math.abs(Pe.targetFieldOfView - ee.fov) < 5e-4 && (ee.fov = Pe.targetFieldOfView), Pe.needsRender = !0), Pe.needsRender && (Pe.AN.render(), Pe.need … [truncated]
-         })), () => {
-           ze.current = null, Pe.engine.dispose()
-         }
-       }), []), (0, Me.useEffect)((() => {
-         const ee = Ke.current;
-         if (!ee) return;
-         const Pe = () => {
-             yP.current = !1, NP(document.pointerLockElement === ee)
-           },
- ... (64 more removed lines; see GitHub link above)
+             return 1 === mE.registrationStatus ? {
+               installationEntry: mE,
+               registrationPromise: um(EE)
+             } : {
+               installationEntry: mE
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L535-L654` → after: `L378-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L378-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L378-L398) · [Before (L535-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L535-L654)

```diff
-           }
-           RP(ee.schematicBlocks, Float32Array.from(Me), Float32Array.from(qe), qe.length / 4), ee.needsRender = !0
-         }(ee, me, Re)
-       }), [me, Re]), (0, Me.useEffect)((() => {
-         const ee = ze.current;
-         null !== ee && null !== ee.chunkGrid && (ee.chunkGrid.isVisible = jP, ee.needsRender = !0)
-       }), [jP, Re]), (0, Me.useEffect)((() => {
-         const ee = ze.current;
-         null !== ee && function(ee, Pe, Ne) {
-           const {
-             camera: Me
-           } = ee;
-           Me.position.set(Pe.position[0], Pe.position[1], Pe.position[2]), Me.rotation.set(Pe.pitch, Pe.heading, 0);
-           const qe = (Oe + 1) * De.d.ix * Math.sqrt(3);
-           Me.maxZ = Math.max(qe, Math.hypot(...FP(Pe.position, SP(dP({
-             min: [0, 0, 0],
- ... (104 more removed lines; see GitHub link above)
+           }(EE, uE);
+         return mE = OE.registrationPromise, OE.installationEntry
+       }));
+       return "" === XE.fid ? {
+         installationEntry: await mE
+       } : {
+         installationEntry: XE,
+         registrationPromise: mE
+       }
+     }
+     async function um(EE) {
+       let mE = await Om(EE.appConfig);
+       for (; 1 === mE.registrationStatus;) await NE(100), mE = await Om(EE.appConfig);
+       if (0 === mE.registrationStatus) {
+         const {
+           installationEntry: mE,
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L659-L663` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L417-L418) · [Before (L659-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L659-L663)

```diff
-         heading: Pe,
-         pitch: Ne,
-         onViewFrom: qe,
-         onTurn: ye,
-         onFlip: Ye
+         appConfig: XE,
+         heartbeatServiceProvider: uE
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L665-L697` → after: `L420-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L420-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L420-L437) · [Before (L665-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L665-L697)

```diff
-       const {
-         t: te
-       } = (0, Je.D)(), le = (0, Me.useRef)(null), se = hP({
-         heading: Pe,
-         pitch: Ne
-       }), Qe = uP(Pe), xe = jP(se, Qe), Re = qP + yP + 2, Le = MP.flatMap((ee => [1, -1].map((Pe => {
-         const Ne = SP(ee.direction, Pe);
-         return {
-           ...ee,
-           sign: Pe,
-           direction: Ne,
-           endX: Re + ZP(Ne, Qe) * qP,
-           endY: Re - ZP(Ne, xe) * qP,
-           depth: ZP(Ne, se)
-         }
-       })))).sort(((ee, Pe) => Pe.depth - ee.depth));
- ... (17 more removed lines; see GitHub link above)
+       const OE = function(EE, mE) {
+           let {
+             fid: XE
+           } = mE;
+           return `${BE(EE)}/${XE}/authTokens:generate`
+         }(XE, mE),
+         pE = WE(XE, mE),
+         lE = uE.getImmediate({
+           optional: !0
+         });
+       if (lE) {
+         const EE = await lE.getHeartbeatsHeader();
+         EE && pE.append("x-firebase-client", EE)
+       }
+       const UE = {
+           installation: {
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L700-L705` → after: `L440-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L440-L443) · [Before (L700-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L700-L705)

```diff
-         onPointerMove: ee => {
-           const Pe = le.current;
-           if (null === Pe || Pe.pointerId !== ee.pointerId) return;
-           const Ne = ee.clientX - Pe.x,
-             Me = ee.clientY - Pe.y;
-           Pe.x = ee.clientX, Pe.y = ee.clientY, Pe.travel += Math.abs(Ne) + Math.abs(Me), Pe.travel >= lP && ye(Ne, Me)
+         DE = {
+           method: "POST",
+           headers: pE,
+           body: JSON.stringify(UE)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L707-L763` → after: `L445-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L445-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L445-L500) · [Before (L707-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L707-L763)

```diff
-         onPointerUp: ee => {
-           const Pe = le.current;
-           le.current = null, null === Pe || Pe.pointerId !== ee.pointerId || Pe.travel >= lP || (null !== Pe.side ? qe(Pe.side) : Pe.isOnMiddle && Ye())
-         },
-         onPointerCancel: () => {
-           le.current = null
-         },
-         children: [Le.map(((ee, Pe) => {
-           const Ne = ee.sign > 0;
-           return (0, oe.jsxs)("g", {
-             children: [(0, oe.jsx)("line", {
-               x1: Re,
-               y1: Re,
-               x2: ee.endX,
-               y2: ee.endY,
-               stroke: ee.colour,
- ... (41 more removed lines; see GitHub link above)
+         qE = await xE((() => fetch(OE, DE)));
+       if (qE.ok) {
+         return fE(await qE.json())
+       }
+       throw await KE("Generate Auth Token", qE)
+     }
+     async function Um(EE) {
+       let mE, XE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const uE = await mm(EE.appConfig, (uE => {
+         if (!qm(uE)) throw sE.create("not-registered");
+         const OE = uE.authToken;
+         if (!XE && function(EE) {
+             return 2 === EE.requestStatus && ! function(EE) {
+               const mE = Date.now();
+               return mE < EE.creationTime || EE.creationTime + EE.expiresIn < mE + SE
+             }(EE)
+ ... (40 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L767-L789` → after: `L504-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L504-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L504-L513) · [Before (L767-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L767-L789)

```diff
-       var Pe, Ne, Me;
-       const {
-         chunkGridOrigin: qe,
-         camera: ye
-       } = ee;
-       if (null === qe) return;
-       const Ye = [ye.position.x, ye.position.y, ye.position.z],
-         te = [0, 2].map((ee => Math.floor((Ye[ee] + qe[ee]) / De.d.ix))),
-         le = ee.chunkGridCentre;
-       if (null !== le && le.every(((ee, Pe) => ee === te[Pe]))) return;
-       const xe = null === (Pe = null === (Ne = ee.chunkGrid) || void 0 === Ne ? void 0 : Ne.isVisible) || void 0 === Pe || Pe;
-       null === (Me = ee.chunkGrid) || void 0 === Me || Me.dispose();
-       const [Re, Le] = [0, 2].map(((ee, Pe) => {
-         const Ne = [];
-         for (let Me = te[Pe] - Oe; Me <= te[Pe] + Oe + 1; Me++) Ne.push(Me * De.d.ix - qe[ee]);
-         return Ne
- ... (7 more removed lines; see GitHub link above)
+       return mm(EE, (EE => {
+         if (!qm(EE)) throw sE.create("not-registered");
+         const mE = EE.authToken;
+         return 1 === (XE = mE).requestStatus && XE.requestTime + jE < Date.now() ? Object.assign(Object.assign({}, EE), {
+           authToken: {
+             requestStatus: 0
+           }
+         }) : EE;
+         var XE
+       }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L792-L800` → after: `L516-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L516-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L516-L528) · [Before (L792-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L792-L800)

```diff
-     function RP(ee, Pe, Ne, Me) {
-       ee.IU("matrix", function(ee, Pe) {
-         const Ne = new Float32Array(16 * Pe);
-         for (let Me = 0; Me < Pe; Me++) {
-           const Pe = 16 * Me;
-           Ne[Pe] = 1, Ne[Pe + 5] = 1, Ne[Pe + 10] = 1, Ne[Pe + 12] = ee[3 * Me], Ne[Pe + 13] = ee[3 * Me + 1], Ne[Pe + 14] = ee[3 * Me + 2], Ne[Pe + 15] = 1
-         }
-         return Ne
-       }(Pe, Me), 16, !0), ee.IU("color", Ne, 4, !0), ee.isVisible = Me > 0
+     function qm(EE) {
+       return void 0 !== EE && 2 === EE.registrationStatus
+     }
+     async function Cm(EE) {
+       let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const XE = EE;
+       await async function(EE) {
+         const {
+           registrationPromise: mE
+         } = await Xm(EE);
+         mE && await mE
+       }(XE);
+       return (await Um(XE, mE)).token
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L804-L823` → after: `L532-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L532-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L532-L534) · [Before (L804-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L804-L823)

```diff
-       const {
-         camera: Pe,
-         translucent: Ne
-       } = ee, Me = [Pe.position.x, Pe.position.y, Pe.position.z], qe = ee.translucentSortedFrom;
-       if (null !== qe && Math.hypot(Me[0] - qe[0], Me[1] - qe[1], Me[2] - qe[2]) < ie) return;
-       ee.translucentSortedFrom = Me;
-       const ye = new Float64Array(Ne.count),
-         Ye = new Uint32Array(Ne.count);
-       for (let se = 0; se < Ne.count; se++) {
-         const ee = Ne.PL[3 * se] - Me[0],
-           Pe = Ne.PL[3 * se + 1] - Me[1],
-           qe = Ne.PL[3 * se + 2] - Me[2];
-         ye[se] = ee * ee + Pe * Pe + qe * qe, Ye[se] = se
-       }
-       Ye.sort(((ee, Pe) => ye[Pe] - ye[ee]));
-       const te = new Float32Array(3 * Ne.count),
- ... (4 more removed lines; see GitHub link above)
+       return sE.create("missing-app-config-values", {
+         valueName: EE
+       })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L826-L830` → after: `L594-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L594-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L594-L600) · [Before (L826-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L826-L830)

```diff
-     function mP(ee, Pe) {
-       const Ne = (Ne, Me, qe) => new Qe.k(0 === Ne ? ee[0] : Pe[0], 0 === Me ? ee[1] : Pe[1], 0 === qe ? ee[2] : Pe[2]),
-         Me = [];
-       for (const qe of [0, 1])
-         for (const ee of [0, 1]) Me.push([Ne(0, qe, ee), Ne(1, qe, ee)], [Ne(qe, 0, ee), Ne(qe, 1, ee)], [Ne(qe, ee, 0), Ne(qe, ee, 1)]);
+     function Tm(EE) {
+       if (!EE.startsWith(Am)) {
+         const mE = Jm.create("invalid-gtag-resource", {
+           gtagURL: EE
+         });
+         return Pm.warn(mE.message), ""
+       }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L835` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L605) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L835)

```diff
-       return [Math.sin(ee.heading) * Math.cos(ee.pitch), -Math.sin(ee.pitch), Math.cos(ee.heading) * Math.cos(ee.pitch)]
+       return Promise.all(EE.map((EE => EE.catch((EE => EE)))))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L838-L839` → after: `L608-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L608-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L608-L617) · [Before (L838-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L838-L839)

```diff
-     function uP(ee) {
-       return [Math.cos(ee), 0, -Math.sin(ee)]
+     function bm(EE, mE) {
+       const XE = function(EE, mE) {
+           let XE;
+           return window.trustedTypes && (XE = window.trustedTypes.createPolicy(EE, mE)), XE
+         }("firebase-js-sdk-policy", {
+           createScriptURL: Tm
+         }),
+         uE = document.createElement("script"),
+         OE = `${Am}?l=${EE}&id=${mE}`;
+       uE.src = XE ? null === XE || void 0 === XE ? void 0 : XE.createScriptURL(OE) : OE, uE.async = !0, document.head.appendChild(uE)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L842-L864` → after: `L620-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L620-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L620-L675) · [Before (L842-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L842-L864)

```diff
-     function HP(ee, Pe, Ne) {
-       let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
-         heading: eP,
-         pitch: PP
-       };
-       const qe = [ee.max[0] - ee.min[0], ee.max[1] - ee.min[1], ee.max[2] - ee.min[2]],
-         ye = hP(Me),
-         Ye = uP(Me.heading),
-         te = jP(ye, Ye),
-         le = Math.tan(Ne / 2),
-         se = le * Pe;
-       let Qe = 1;
-       for (const xe of [-qe[0] / 2, qe[0] / 2])
-         for (const ee of [-qe[1] / 2, qe[1] / 2])
-           for (const Pe of [-qe[2] / 2, qe[2] / 2]) {
-             const Ne = [xe, ee, Pe],
- ... (7 more removed lines; see GitHub link above)
+     function Hm(EE, mE, XE, uE) {
+       return async function(OE) {
+         try {
+           for (var pE = arguments.length, lE = new Array(pE > 1 ? pE - 1 : 0), UE = 1; UE < pE; UE++) lE[UE - 1] = arguments[UE];
+           if ("event" === OE) {
+             const [uE, OE] = lE;
+             await async function(EE, mE, XE, uE, OE) {
+               try {
+                 let pE = [];
+                 if (OE && OE.send_to) {
+                   let EE = OE.send_to;
+                   Array.isArray(EE) || (EE = [EE]);
+                   const uE = await ym(XE);
+                   for (const XE of EE) {
+                     const EE = uE.find((EE => EE.measurementId === XE)),
+                       OE = EE && mE[EE.appId];
+ ... (40 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L868-L876` → after: `L695-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L695-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L695-L715) · [Before (L868-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L868-L876)

```diff
-     function XP(ee, Pe, Ne) {
-       const Me = VP(ee),
-         qe = VP(Ne),
-         ye = FP(ee.position, SP(Pe, -1)),
-         Ye = [0, 1, 2].reduce(((ee, Pe) => FP(ee, SP(qe[Pe], ZP(ye, Me[Pe])))), [0, 0, 0]);
-       return {
-         position: FP(Pe, Ye),
-         heading: Ne.heading,
-         pitch: Ne.pitch
+     function jm(EE) {
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": EE
+       })
+     }
+     async function zm(EE) {
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hm,
+         XE = arguments.length > 2 ? arguments[2] : void 0;
+       const {
+         appId: uE,
+         apiKey: OE,
+         measurementId: pE
+       } = EE.options;
+       if (!uE) throw Jm.create("no-app-id");
+       if (!OE) {
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L881` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L819) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L881)

```diff
-       return SP(FP(ee.min, ee.max), .5)
+       sm = EE
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L885-L887` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L823) · [Before (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L885-L887)

```diff
-       const Pe = hP(ee),
-         Ne = uP(ee.heading);
-       return [Pe, Ne, jP(Pe, Ne)]
+       im = EE
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L889-L891` → after: `L825-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L825-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L825-L851) · [Before (L889-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L889-L891)

```diff
- 
-     function FP(ee, Pe) {
-       return [ee[0] + Pe[0], ee[1] + Pe[1], ee[2] + Pe[2]]
+     async function fm(EE, mE, XE, uE, OE, lE, UE) {
+       var DE;
+       const qE = zm(EE);
+       qE.then((mE => {
+         XE[mE.measurementId] = mE.appId, EE.options.measurementId && mE.measurementId !== EE.options.measurementId && Pm.warn(`The measurement ID in the local Firebase config (${EE.options.measurementId}) does not match the measurement ID fetched from the server (${mE.measurement … [truncated]
+       })).catch((EE => Pm.error(EE))), mE.push(qE);
+       const CE = async function() {
+         if (!(0, pE._)()) return Pm.warn(Jm.create("indexeddb-unavailable", {
+           errorInfo: "IndexedDB is not available in this environment."
+         }).message), !1;
+         try {
+           await (0, pE.lb)()
+         } catch (EE) {
+           return Pm.warn(Jm.create("indexeddb-unavailable", {
+             errorInfo: null === EE || void 0 === EE ? void 0 : EE.toString()
+           }).message), !1
+ ... (11 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L893-L895` → after: `L853-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L853-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L853-L859) · [Before (L893-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L893-L895)

```diff
- 
-     function SP(ee, Pe) {
-       return [ee[0] * Pe, ee[1] * Pe, ee[2] * Pe]
+     class Km {
+       constructor(EE) {
+         this.app = EE
+       }
+       _delete() {
+         return delete gm[this.app.options.appId], Promise.resolve()
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L898-L899` → after: `L868-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L868-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L868-L870) · [Before (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L898-L899)

```diff
-     function ZP(ee, Pe) {
-       return ee[0] * Pe[0] + ee[1] * Pe[1] + ee[2] * Pe[2]
+     function Vm(EE) {
+       if (nm) throw Jm.create("already-initialized");
+       EE.dataLayerName && (wm = EE.dataLayerName), EE.gtagName && (Gm = EE.gtagName)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L902-L925` → after: `L873-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L873-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L873-L914) · [Before (L902-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L902-L925)

```diff
-     function jP(ee, Pe) {
-       return [ee[1] * Pe[2] - ee[2] * Pe[1], ee[2] * Pe[0] - ee[0] * Pe[2], ee[0] * Pe[1] - ee[1] * Pe[0]]
-     }
-   },
-   42040: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       A: () => le,
-       D: () => Qe,
-       c: () => Me,
-       d: () => qe,
-       h: () => Re,
-       j: () => xe,
-       n: () => te,
-       r: () => me,
-       u: () => he,
-       x: () => se
- ... (8 more removed lines; see GitHub link above)
+     function Ym(EE, mE, XE) {
+       ! function() {
+         const EE = [];
+         if ((0, pE.Q)() && EE.push("This is a browser extension environment."), (0, pE.m)() || EE.push("Cookies are not available."), EE.length > 0) {
+           const mE = EE.map(((EE, mE) => `(${mE+1}) ${EE}`)).join(" "),
+             XE = Jm.create("invalid-analytics-context", {
+               errorInfo: mE
+             });
+           Pm.warn(XE.message)
+         }
+       }();
+       const uE = EE.options.appId;
+       if (!uE) throw Jm.create("no-app-id");
+       if (!EE.options.apiKey) {
+         if (!EE.options.measurementId) throw Jm.create("no-api-key");
+         Pm.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${EE.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
+ ... (26 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L928-L930` → after: `L917-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L917-L921) · [Before (L928-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L928-L930)

```diff
-     function le(ee, Pe) {
-       const Ne = Pe - ee;
-       return Ne - ye * Math.floor((Ne + Math.PI) / ye)
+     function km() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, uE.K)();
+       EE = (0, pE.L)(EE);
+       const mE = (0, uE.w)(EE, em);
+       return mE.isInitialized() ? mE.getImmediate() : rm(EE)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L934-L936` → after: `L925-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L925-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L925-L934) · [Before (L934-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L934-L936)

```diff
-       if (!Number.isFinite(ee)) return ee;
-       const Pe = ee - ye * Math.floor(ee / ye);
-       return Pe < ye ? Pe : 0
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const XE = (0, uE.w)(EE, em);
+       if (XE.isInitialized()) {
+         const EE = XE.getImmediate();
+         if ((0, pE.z)(mE, XE.getOptions())) return EE;
+         throw Jm.create("already-initialized")
+       }
+       return XE.initialize({
+         options: mE
+       })
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L938-L940` → after: `L936-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L936-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L936-L944) · [Before (L938-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L938-L940)

```diff
- 
-     function Qe(ee, Pe) {
-       return ee + le(ee, Pe)
+     async function Zm() {
+       if ((0, pE.Q)()) return !1;
+       if (!(0, pE.m)()) return !1;
+       if (!(0, pE._)()) return !1;
+       try {
+         return await (0, pE.lb)()
+       } catch (EE) {
+         return !1
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L943-L944` → after: `L947-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L947-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L947-L966) · [Before (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L943-L944)

```diff
-     function xe(ee) {
-       return Math.max(-Me, Math.min(Me, ee))
+     function dm(EE, mE, XE) {
+       EE = (0, pE.L)(EE), async function(EE, mE, XE, uE) {
+         if (uE && uE.global) return EE("set", {
+           screen_name: XE
+         }), Promise.resolve();
+         EE("config", await mE, {
+           update: !0,
+           screen_name: XE
+         })
+       }(Fm, gm[EE.app.options.appId], mE, XE).catch((EE => Pm.error(EE)))
+     }
+     async function am(EE) {
+       return EE = (0, pE.L)(EE), async function(EE, mE) {
+         const XE = await mE;
+         return new Promise(((mE, uE) => {
+           EE("get", XE, "client_id", (EE => {
+ ... (4 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L948-L949` → after: `L970-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L970-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L970-L978) · [Before (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L948-L949)

```diff
-       const Me = Math.cos(Pe);
-       return Ne[0] = Me * Math.sin(ee), Ne[1] = -Math.sin(Pe), Ne[2] = Me * Math.cos(ee), Ne
+       EE = (0, pE.L)(EE), async function(EE, mE, XE, uE) {
+         if (uE && uE.global) return EE("set", {
+           user_id: XE
+         }), Promise.resolve();
+         EE("config", await mE, {
+           update: !0,
+           user_id: XE
+         })
+       }(Fm, gm[EE.app.options.appId], mE, XE).catch((EE => Pm.error(EE)))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L952-L954` → after: `L981-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L981-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L981-L992) · [Before (L952-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L952-L954)

```diff
-     function Le(ee, Pe, Ne, Me) {
-       const qe = Math.sqrt(ee * ee + Ne * Ne);
-       return qe < Ye && Math.abs(Pe) < Ye || (qe >= Ye && (Me.heading = Math.atan2(ee, Ne)), Me.pitch = xe(Math.atan2(-Pe, qe) + 0)), Me
+     function EX(EE, mE, XE) {
+       EE = (0, pE.L)(EE), async function(EE, mE, XE, uE) {
+         if (uE && uE.global) {
+           const mE = {};
+           for (const EE of Object.keys(XE)) mE[`user_properties.${EE}`] = XE[EE];
+           return EE("set", mE), Promise.resolve()
+         }
+         EE("config", await mE, {
+           update: !0,
+           user_properties: XE
+         })
+       }(Fm, gm[EE.app.options.appId], mE, XE).catch((EE => Pm.error(EE)))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L958` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L996-L999) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L958)

```diff
-       return Le(ee[0], ee[1], ee[2], Pe)
+       EE = (0, pE.L)(EE), async function(EE, mE) {
+         const XE = await EE;
+         window[`ga-disable-${XE}`] = !mE
+       }(gm[EE.app.options.appId], mE).catch((EE => Pm.error(EE)))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L961-L962` → after: `L1002-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L1002-L1003) · [Before (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L961-L962)

```diff
-     function he(ee, Pe, Ne) {
-       return Le(Pe[0] - ee[0], Pe[1] - ee[1], Pe[2] - ee[2], Ne)
+     function XX(EE) {
+       Fm ? Fm("set", EE) : Bm(EE)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L972-L973` → after: `L1006-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1006-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L1006-L1015) · [Before (L972-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L972-L973)

```diff
-     function ye() {
-       document.pointerLockElement && document.exitPointerLock()
+     function uX(EE, mE, XE, uE) {
+       EE = (0, pE.L)(EE), async function(EE, mE, XE, uE, OE) {
+         if (OE && OE.global) EE("event", XE, uE);
+         else {
+           const OE = await mE;
+           EE("event", XE, Object.assign(Object.assign({}, uE), {
+             send_to: OE
+           }))
+         }
+       }(Fm, gm[EE.app.options.appId], mE, XE, uE).catch((EE => Pm.error(EE)))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L976-L978` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/334.js#L1018-L1019) · [Before (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/334.js#L976-L978)

```diff
-     function Ye() {
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ye;
-       (0, qe.t)(Me.g.PointerLock, Me.i.Releasing, 0, 0, 0), ee()
+     function OX(EE) {
+       Fm ? Fm("consent", "update", EE) : Rm(EE)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/335.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/335.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L4-L62` → after: `L5-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/335.js#L5-L4026) · [Before (L4-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/335.js#L4-L62)

```diff
-   42385: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       default: () => ue
-     });
-     Ne(42381);
-     var Me = Ne(64),
-       qe = Ne(2072),
-       ye = Ne(1535),
-       Ye = Ne(1834),
-       te = Ne(1530),
-       le = Ne(7371),
-       se = Ne(2028),
-       Qe = Ne(1623);
-     let xe;
- 
-     function Re() {
- ... (43 more removed lines; see GitHub link above)
+     43506: (EE, mE, XE) => {
+         XE.r(mE), XE.d(mE, {
+           ActionCodeOperation: () => cE,
+           ActionCodeURL: () => am,
+           AuthCredential: () => xm,
+           AuthErrorCodes: () => PE,
+           EmailAuthCredential: () => Ym,
+           EmailAuthProvider: () => EX,
+           FacebookAuthProvider: () => OX,
+           FactorId: () => DE,
+           GithubAuthProvider: () => lX,
+           GoogleAuthProvider: () => pX,
+           OAuthCredential: () => rm,
+           OAuthProvider: () => uX,
+           OperationType: () => IE,
+           PhoneAuthCredential: () => dm,
+ ... (4006 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/336.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/336.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/336.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/336.js#L4-L6)

```diff
-   42508: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => se
+   43511: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       VenatusHashedEmailId: () => IE,
+       hashEmailForVenatus: () => CE,
+       normaliseEmailForVenatus: () => qE,
+       startVenatusHashedEmailId: () => cE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L8-L9` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/336.js#L11-L16) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/336.js#L8-L9)

```diff
-     var Me = Ne(7343);
-     const qe = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+     var uE = XE(1109),
+       OE = XE(1225),
+       pE = XE(1806),
+       lE = XE(6256),
+       UE = XE(33),
+       DE = XE(1448);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L12-L18` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/336.js#L19-L21) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/336.js#L12-L18)

```diff
-       return new Promise(((Pe, Ne) => {
-         ee.onsuccess = () => {
-           Pe(ee.result)
-         }, ee.onerror = () => {
-           Ne(ee.error)
-         }
-       }))
+       const mE = EE.trim().toLowerCase(),
+         XE = mE.lastIndexOf("@");
+       return "gmail.com" !== mE.slice(XE + 1) ? mE : `${mE.slice(0,XE).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L20-L39` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/336.js#L23-L25) · [Before (L20-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/336.js#L20-L39)

```diff
- 
-     function Ye(ee) {
-       return new Promise(((Pe, Ne) => {
-         ee.oncomplete = () => {
-           Pe()
-         }, ee.onerror = () => {
-           Ne(ee.error)
-         }, ee.onabort = () => {
-           var Pe;
-           Ne(null !== (Pe = ee.error) && void 0 !== Pe ? Pe : new Error("IndexedDB transaction aborted"))
-         }
-       }))
-     }
- 
-     function te(ee) {
-       return IDBKeyRange.bound([ee], [ee, []])
- ... (4 more removed lines; see GitHub link above)
+     async function CE(EE) {
+       const mE = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(qE(EE)));
+       return (0, lE.f)(new Uint8Array(mE))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L42-L43` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/336.js#L28-L29) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/336.js#L42-L43)

```diff
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
+       constructor(EE, mE, XE) {
+         this.firebaseSdk = EE, this.setHashedEmail = mE, this.clearHashedEmail = XE, this.sentHash = null, this.latestUpdate = 0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L45-L46` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/336.js#L31-L35) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/336.js#L45-L46)

```diff
-       get working() {
-         return !this.failed
+       async onLogin(EE) {
+         const mE = ++this.latestUpdate,
+           XE = (0, uE.i)(OE.o, EE) ? await this.emailOf(EE) : null,
+           pE = null === XE ? null : await CE(XE);
+         mE === this.latestUpdate && pE !== this.sentHash && (this.sentHash = pE, null === pE ? this.clearHashedEmail() : this.setHashedEmail(pE))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L48-L321` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/336.js#L37-L40) · [Before (L48-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/336.js#L48-L321)

```diff
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
-         }
-       }
-       putRecording(ee) {
-         this.write(["recordings"], (Pe => {
-           Pe.objectStore("recordings").put(ee)
-         }))
-       }
-       putVideoSequence(ee, Pe, Ne) {
-         this.write(["recordings", "videoSequences"], (Me => {
-           Me.objectStore("recordings").put(ee), Me.objectStore("videoSequences").put({
-             recordingId: ee.recordingId,
- ... (258 more removed lines; see GitHub link above)
+       async emailOf(EE) {
+         var mE, XE;
+         const uE = null !== (mE = await (null === (XE = await this.firebaseSdk()) || void 0 === XE ? void 0 : XE.getCurrentUserEmail(EE))) && void 0 !== mE ? mE : null;
+         return null === uE && console.warn(`AD: The ${EE} login has no email to hash for Venatus`), uE
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L325-L326` → after: `L44-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L44-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/336.js#L44-L60) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/336.js#L325-L326)

```diff
-     function te(ee) {
-       return void 0 === (null === ee || void 0 === ee ? void 0 : ee.relay) ? null : new Ye(ee.token, ee.relay)
+     function cE() {
+       const EE = new IE((() => pE.bloxdSdkManager.firebase()), (EE => {
+           window.__VM.push(((mE, XE) => {
+             XE.Instances.userIdentityManager.setUserHashedUserEmail(EE), console.log("AD: Gave Venatus the hashed email ID", EE)
+           }))
+         }), (() => {
+           window.__VM.push(((EE, mE) => {
+             mE.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+           }))
+         })),
+         mE = mE => {
+           EE.onLogin(mE.type).catch((EE => {
+             console.error("AD: Failed to give Venatus the hashed email ID:", EE)
+           }))
+         },
+         XE = DE.userContextManager.peekCurrentUserContext();
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/337.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/337.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L4)

```diff
-   43870: (ee, Pe, Ne) => {
+   43524: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L6` → after: `L6-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L6-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L6-L20) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L6)

```diff
-       C: () => be,
+       $d: () => Zm,
+       $f: () => lu,
+       Ae: () => MX,
+       Af: () => sX,
+       Ag: () => rX,
+       B: () => km,
+       Bc: () => Vm,
+       Bd: () => bE,
+       Be: () => ZX,
+       Bg: () => JX,
+       Cb: () => Lm,
+       Cg: () => YX,
+       D: () => cE,
+       Df: () => SX,
+       Eb: () => Um,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8` → after: `L22-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L22-L29) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L8)

```diff
-       H: () => ve,
+       Fc: () => wE,
+       Fd: () => fE,
+       Fe: () => kX,
+       Gb: () => OE,
+       Gc: () => VE,
+       Gg: () => LX,
+       Hd: () => BE,
+       Hf: () => QX,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L11-L16` → after: `L41-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L41-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L41-L80) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L11-L16)

```diff
-       P: () => Je,
-       T: () => Ie,
-       X: () => fe,
-       _: () => Ae,
-       b: () => ie,
-       c: () => Ge,
+       Md: () => KE,
+       N: () => Gm,
+       Nb: () => ZE,
+       Nd: () => Mm,
+       Ne: () => gX,
+       Nf: () => Du,
+       Oc: () => Im,
+       Q: () => LE,
+       Qc: () => zE,
+       Qd: () => DE,
+       Qe: () => KX,
+       Qf: () => uu,
+       Rb: () => mX,
+       Rc: () => qm,
+       Sb: () => sE,
+       Sd: () => CE,
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L21-L25` → after: `L107-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L107-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L107-L145) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L21-L25)

```diff
-       m: () => We,
-       q: () => ge,
-       r: () => pe,
-       v: () => Ue,
-       z: () => ne
+       lb: () => xE,
+       le: () => yE,
+       lg: () => NX,
+       md: () => AE,
+       me: () => IE,
+       mg: () => TX,
+       nb: () => OX,
+       nc: () => pm,
+       ne: () => qX,
+       nf: () => qu,
+       o: () => UE,
+       oc: () => oE,
+       od: () => eE,
+       pb: () => pX,
+       qe: () => Uu,
+       qg: () => VX,
+ ... (23 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L27-L92` → after: `L147-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L147-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L147-L861) · [Before (L27-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L27-L92)

```diff
-     var Me = Ne(1889),
-       qe = Ne(29),
-       ye = Ne(1663),
-       Ye = Ne(4223),
-       te = Ne(7721),
-       le = Ne(7832),
-       se = Ne(6456);
-     let Qe, xe = !1,
-       Re = !1,
-       Le = !1,
-       me = !1;
-     const he = 1300,
-       ue = 3e3;
-     let He = 0,
-       Xe = !1,
-       de = !1,
- ... (50 more removed lines; see GitHub link above)
+     const uE = -2147483648,
+       OE = 12,
+       pE = 12,
+       lE = 4095,
+       UE = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       DE = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (699 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L97-L98` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L923) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L97-L98)

```diff
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-       Re = !1, ee !== xe && (xe = ee, me = !1, clearTimeout(Qe), Le = !xe && Se, xe ? (Xe = !1, de = !1, Ve = 0) : Je() && !Se && (de = !0), Se = !1, xe && !Je() && ae(), eP(Pe), Le && fe())
+       return IX.buffer !== EE.buffer && (IX = new Uint8Array(EE.buffer)), IX
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L101-L102` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L926-L929) · [Before (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L101-L102)

```diff
-     function Ee(ee) {
-       Ze = ee
+     function LX(EE, mE, XE) {
+       const uE = EE.zI(66, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint8(uE + 0, XE), !0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L105-L106` → after: `L932-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L932-L935) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L105-L106)

```diff
-     function Te() {
-       return Ze
+     function MX(EE, mE, XE) {
+       const uE = EE.zI(67, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint32(uE + 0, XE, !0), !0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L109-L110` → after: `L938-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L938-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L938-L941) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L109-L110)

```diff
-     function oe(ee) {
-       ee !== Xe && (Xe = ee, ee || fe())
+     function eX(EE, mE, XE) {
+       const uE = EE.zI(68, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint8(uE + 0, XE), !0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L113-L114` → after: `L944-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L944-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L944-L948) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L113-L114)

```diff
-     function ge() {
-       Re = !1, me || !0 !== (0, se.i)() || (me = !0, clearTimeout(Qe), Qe = setTimeout(re, he))
+     function AX(EE, mE, XE, uE) {
+       const OE = EE.zI(69, mE, 4 + uE.length);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       return pE.setUint8(OE + 0, XE), cX(pE).set(uE, pE.byteOffset + OE + 4), !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L117-L118` → after: `L951-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L951-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L951-L955) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L117-L118)

```diff
-     function Ge() {
-       return (!Re || performance.now() - He > ue) && (Re = (0, le.E)().lockPointer(), He = performance.now()), Re
+     function PX(EE, mE, XE, uE, OE) {
+       const pE = EE.zI(128, mE, 4 + OE.length);
+       if (pE < 0) return !1;
+       const lE = EE.view;
+       return lE.setUint8(pE + 0, XE), lE.setUint16(pE + 2, uE, !0), cX(lE).set(OE, lE.byteOffset + pE + 4), !0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L121-L122` → after: `L958-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L958-L961) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L121-L122)

```diff
-     function re() {
-       Be() && Ce() && Ge()
+     function oX(EE, mE, XE) {
+       const uE = EE.zI(131, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setInt32(uE + 0, XE, !0), !0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L125-L126` → after: `L964-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L964-L967) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L125-L126)

```diff
-     function Be() {
-       return Je() && !xe && !Xe && !Ze && !(0, Me.j)()
+     function JX(EE, mE, XE) {
+       const uE = EE.zI(132, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint32(uE + 0, XE, !0), !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L129-L130` → after: `L970-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L970-L973) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L129-L130)

```diff
-     function Ce() {
-       return Le && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, se.d)()
+     function TX(EE, mE, XE) {
+       const uE = EE.zI(133, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint32(uE + 0, XE, !0), !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L133-L134` → after: `L976-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L976-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L976-L979) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L133-L134)

```diff
-     function fe() {
-       Je() ? Be() && !de && Ce() && Ge() : xe && !Se && ae()
+     function yX(EE, mE, XE) {
+       const uE = EE.zI(144, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint8(uE + 0, XE), !0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L137-L138` → after: `L982-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L982-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L982-L986) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L137-L138)

```diff
-     function Ie() {
-       de ? (0, se.g)() ? ce() : Ve = Fe : fe()
+     function bX(EE, mE, XE, uE, OE) {
+       const pE = EE.zI(145, mE, 12);
+       if (pE < 0) return !1;
+       const lE = EE.view;
+       return lE.setInt32(pE + 0, XE, !0), lE.setInt32(pE + 4, uE, !0), lE.setInt32(pE + 8, OE, !0), !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L141-L142` → after: `L989-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L989-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L989-L993) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L141-L142)

```diff
-     function ie() {
-       Ve > 0 && 0 === --Ve && ce()
+     function HX(EE, mE, XE, uE) {
+       const OE = EE.zI(256, mE, 4 + uE.length);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       return pE.setUint16(OE + 0, XE, !0), cX(pE).set(uE, pE.byteOffset + OE + 4), !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L145-L146` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L996-L999) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L145-L146)

```diff
-     function Oe() {
-       Ve = 0
+     function hX(EE, mE, XE) {
+       const uE = EE.zI(258, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint8(uE + 0, XE), !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L149-L150` → after: `L1002-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1002-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1002-L1009) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L149-L150)

```diff
-     function ce() {
-       Be() && !0 === (0, se.i)() && Ge()
+     function jX(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
+       const qE = EE.zI(320, mE, 48 + DE.length);
+       if (qE < 0) return !1;
+       const CE = EE.view;
+       CE.setUint32(qE + 0, XE, !0), CE.setUint16(qE + 4, uE, !0), CE.setUint16(qE + 6, OE, !0), CE.setUint32(qE + 8, pE, !0);
+       for (let IE = 0; IE < 3; IE++) CE.setFloat64(qE + 12 + 8 * IE, lE[IE], !0);
+       for (let IE = 0; IE < 3; IE++) CE.setFloat32(qE + 36 + 4 * IE, UE[IE], !0);
+       return cX(CE).set(DE, CE.byteOffset + qE + 48), !0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L153-L154` → after: `L1012-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1012-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1012-L1019) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L153-L154)

```diff
-     function ae() {
-       Se = !0, (0, le.E)().unlockPointer()
+     function zX(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
+       const qE = EE.zI(321, mE, 48 + DE.length);
+       if (qE < 0) return !1;
+       const CE = EE.view;
+       CE.setUint32(qE + 0, XE, !0), CE.setInt32(qE + 4, uE, !0), CE.setUint16(qE + 8, OE, !0), CE.setUint16(qE + 10, pE, !0);
+       for (let IE = 0; IE < 3; IE++) CE.setFloat64(qE + 12 + 8 * IE, lE[IE], !0);
+       for (let IE = 0; IE < 3; IE++) CE.setFloat32(qE + 36 + 4 * IE, UE[IE], !0);
+       return cX(CE).set(DE, CE.byteOffset + qE + 48), !0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L157-L160` → after: `L1022-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1022-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1022-L1029) · [Before (L157-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L157-L160)

```diff
-     function be() {
-       Re = !1, Le = !1, me = !1, clearTimeout(Qe), Xe = !1, Ze = !1, de = !1, Ve = 0, Se = !1;
-       const ee = xe;
-       xe = !1, ee && eP(performance.now())
+     function QX(EE, mE, XE, uE, OE, pE, lE) {
+       const UE = EE.zI(322, mE, 44 + lE.length);
+       if (UE < 0) return !1;
+       const DE = EE.view;
+       DE.setUint32(UE + 0, XE, !0), DE.setUint32(UE + 4, uE, !0);
+       for (let qE = 0; qE < 3; qE++) DE.setFloat64(UE + 8 + 8 * qE, OE[qE], !0);
+       for (let qE = 0; qE < 3; qE++) DE.setFloat32(UE + 32 + 4 * qE, pE[qE], !0);
+       return cX(DE).set(lE, DE.byteOffset + UE + 44), !0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L163-L191` → after: `L1032-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1032-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1032-L1035) · [Before (L163-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L163-L191)

```diff
-     function eP(ee) {
-       for (const Pe of [...Ke]) Pe(xe, ee);
-       qe.l.Dx("pointerLockUpdate", xe)
-     }
-   },
-   42504: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => he,
-       e: () => ue,
-       i: () => He,
-       m: () => Qe,
-       o: () => me,
-       p: () => Re,
-       q: () => se,
-       r: () => Le,
-       v: () => xe
- ... (13 more removed lines; see GitHub link above)
+     function SX(EE, mE, XE) {
+       const uE = EE.zI(323, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint32(uE + 0, XE, !0), !0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L194-L195` → after: `L1038-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1038-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1038-L1044) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L194-L195)

```diff
-     function Qe() {
-       return ye
+     function iX(EE, mE, XE, uE, OE, pE) {
+       const lE = EE.zI(324, mE, 32 + pE.length);
+       if (lE < 0) return !1;
+       const UE = EE.view;
+       UE.setUint32(lE + 0, XE, !0), UE.setUint32(lE + 4, uE, !0);
+       for (let DE = 0; DE < 3; DE++) UE.setFloat64(lE + 8 + 8 * DE, OE[DE], !0);
+       return cX(UE).set(pE, UE.byteOffset + lE + 32), !0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L198-L199` → after: `L1047-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1047-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1047-L1048) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L198-L199)

```diff
-     function xe(ee) {
-       Ye = ee, le = null === ee ? qe : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qe
+     function sX(EE, mE) {
+       return !(EE.zI(325, mE, 0) < 0)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L202-L203` → after: `L1051-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1051-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1051-L1055) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L202-L203)

```diff
-     function Re() {
-       return Ye
+     function RX(EE, mE, XE, uE, OE, pE) {
+       const lE = EE.zI(384, mE, 16);
+       if (lE < 0) return !1;
+       const UE = EE.view;
+       return UE.setUint32(lE + 0, XE, !0), UE.setUint32(lE + 4, uE, !0), UE.setFloat32(lE + 8, OE, !0), UE.setFloat32(lE + 12, pE, !0), !0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L206-L207` → after: `L1058-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1058-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1058-L1064) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L206-L207)

```diff
-     function Le(ee) {
-       te = ee
+     function BX(EE, mE, XE, uE, OE, pE, lE) {
+       const UE = EE.zI(385, mE, 36 + lE.length);
+       if (UE < 0) return !1;
+       const DE = EE.view;
+       DE.setUint32(UE + 0, XE, !0), DE.setUint32(UE + 4, uE, !0);
+       for (let qE = 0; qE < 3; qE++) DE.setFloat64(UE + 8 + 8 * qE, OE[qE], !0);
+       return DE.setUint32(UE + 32, pE, !0), cX(DE).set(lE, DE.byteOffset + UE + 36), !0
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L210-L211` → after: `L1067-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1067-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1067-L1074) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L210-L211)

```diff
-     function me() {
-       return te
+     function fX(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
+       const qE = EE.zI(386, mE, 56 + DE.length);
+       if (qE < 0) return !1;
+       const CE = EE.view;
+       CE.setUint32(qE + 0, XE, !0), CE.setUint8(qE + 4, uE);
+       for (let IE = 0; IE < 4; IE++) CE.setFloat32(qE + 8 + 4 * IE, OE[IE], !0);
+       for (let IE = 0; IE < 3; IE++) CE.setFloat64(qE + 24 + 8 * IE, pE[IE], !0);
+       return CE.setUint32(qE + 48, lE, !0), CE.setUint32(qE + 52, UE, !0), cX(CE).set(DE, CE.byteOffset + qE + 56), !0
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L214-L216` → after: `L1077-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1077-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1077-L1086) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L214-L216)

```diff
-     function he() {
-       var ee, Pe;
-       return !0 === (null === (ee = Ye) || void 0 === ee || null === (Pe = ee.currentViewer) || void 0 === Pe ? void 0 : Pe.inPlayback)
+     function KX(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
+       const qE = EE.zI(387, mE, 56);
+       if (qE < 0) return !1;
+       const CE = EE.view;
+       CE.setUint32(qE + 0, XE, !0), CE.setUint16(qE + 4, uE, !0), CE.setUint8(qE + 6, OE);
+       for (let IE = 0; IE < 3; IE++) CE.setFloat64(qE + 8 + 8 * IE, pE[IE], !0);
+       for (let IE = 0; IE < 2; IE++) CE.setFloat32(qE + 32 + 4 * IE, lE[IE], !0);
+       CE.setFloat32(qE + 40, UE, !0);
+       for (let IE = 0; IE < 3; IE++) CE.setFloat32(qE + 44 + 4 * IE, DE[IE], !0);
+       return !0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L220-L303` → after: `L1090-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1090-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1090-L1092) · [Before (L220-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L220-L303)

```diff
-       let qe = "off";
-       return !0 === (null === ee || void 0 === ee ? void 0 : ee.recording) ? qe = "rec" : Pe ? qe = "busy" : !0 === (null === ee || void 0 === ee ? void 0 : ee.clipping) && (qe = "clip"), "off" === qe && 0 === Ne ? null : {
-         recState: qe,
-         recorderMiB: Math.round(Ne / Me.d)
-       }
-     }
- 
-     function He() {
-       var ee, Pe;
-       return ue(null !== (ee = null === (Pe = Ye) || void 0 === Pe ? void 0 : Pe.recorder.current) && void 0 !== ee ? ee : null, le.busy(), le.memoryBytes())
-     }
-   },
-   43677: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       $: () => He,
-       B: () => Ke,
- ... (68 more removed lines; see GitHub link above)
+       const uE = EE.zI(388, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint32(uE + 0, XE, !0), !0
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L308-L309` → after: `L1095-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1095-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1095-L1099) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L308-L309)

```diff
-     function se(ee) {
-       return ee
+     function WX(EE, mE, XE, uE) {
+       const OE = EE.zI(389, mE, 8);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       return pE.setInt32(OE + 0, XE, !0), pE.setFloat32(OE + 4, uE, !0), !0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L313-L314` → after: `L1102-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1102-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1102-L1106) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L313-L314)

```diff
-     function xe(ee) {
-       return null === ee || "object" !== typeof ee ? ee : [Ye(ee.policy), Ye(ee.sY)]
+     function xX(EE, mE, XE, uE) {
+       const OE = EE.zI(390, mE, 8);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       return pE.setInt32(OE + 0, XE, !0), pE.setFloat32(OE + 4, uE, !0), !0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L317-L318` → after: `L1109-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1109-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1109-L1113) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L317-L318)

```diff
-     function Re(ee) {
-       return null === ee || "object" !== typeof ee ? ee : [ye(ee.jP, se), ye(ee.XY, se)]
+     function NX(EE, mE, XE, uE, OE, pE) {
+       const lE = EE.zI(391, mE, 12);
+       if (lE < 0) return !1;
+       const UE = EE.view;
+       return UE.setFloat32(lE + 0, XE, !0), UE.setFloat32(lE + 4, uE, !0), UE.setUint8(lE + 8, OE), UE.setUint8(lE + 9, pE), !0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L321-L323` → after: `L1116-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1116-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1116-L1119) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L321-L323)

```diff
-     function Le(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.Rt), Ye(Pe.Lt)];
-       var Pe
+     function FX(EE, mE, XE) {
+       const uE = EE.zI(392, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint32(uE + 0, XE, !0), !0
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L326-L328` → after: `L1122-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1122-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1122-L1126) · [Before (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L326-L328)

```diff
-     function me(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Pe.id, Pe.accepted];
-       var Pe
+     function wX(EE, mE, XE, uE, OE) {
+       const pE = EE.zI(393, mE, 12);
+       if (pE < 0) return !1;
+       const lE = EE.view;
+       return lE.setUint32(pE + 0, XE, !0), lE.setUint16(pE + 4, uE, !0), lE.setFloat32(pE + 8, OE, !0), !0
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L331-L333` → after: `L1129-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1129-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1129-L1137) · [Before (L331-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L331-L333)

```diff
-     function he(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Pe.Aq, Ye(Pe.nq), Pe.Uq, Ye(Pe.Tq), Pe.rq, Pe.Bq, Pe.jt, Ye(Pe.Kt), Ye(Pe.zt)];
-       var Pe
+     function GX(EE, mE, XE, uE, OE, pE, lE, UE, DE, qE, CE, IE, cE) {
+       const LE = EE.zI(394, mE, 60 + cE.length);
+       if (LE < 0) return !1;
+       const ME = EE.view;
+       ME.setUint32(LE + 0, XE, !0), ME.setUint16(LE + 4, uE, !0), ME.setUint8(LE + 6, OE), ME.setUint8(LE + 7, pE);
+       for (let eE = 0; eE < 3; eE++) ME.setFloat64(LE + 8 + 8 * eE, lE[eE], !0);
+       ME.setFloat32(LE + 32, UE, !0), ME.setInt32(LE + 36, DE, !0);
+       for (let eE = 0; eE < 3; eE++) ME.setFloat32(LE + 40 + 4 * eE, qE[eE], !0);
+       return ME.setFloat32(LE + 52, CE, !0), ME.setFloat32(LE + 56, IE, !0), cX(ME).set(cE, ME.byteOffset + LE + 60), !0
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L336-L338` → after: `L1140-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1140-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1140-L1143) · [Before (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L336-L338)

```diff
-     function ue(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [ye(Pe.Qt, se), Pe.xt];
-       var Pe
+     function vX(EE, mE, XE) {
+       const uE = EE.zI(398, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setUint32(uE + 0, XE, !0), !0
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L341-L343` → after: `L1146-L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1146-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1146-L1150) · [Before (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L341-L343)

```diff
-     function He(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [ye(Pe.Xx, (ee => Ye(ee))), Ye(Pe.Vx), Pe.Fx];
-       var Pe
+     function nX(EE, mE, XE, uE, OE) {
+       const pE = EE.zI(399, mE, 12);
+       if (pE < 0) return !1;
+       const lE = EE.view;
+       return lE.setUint32(pE + 0, XE, !0), lE.setUint32(pE + 4, uE, !0), lE.setFloat32(pE + 8, OE, !0), !0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L346-L348` → after: `L1153-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1153-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1153-L1158) · [Before (L346-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L346-L348)

```diff
-     function Xe(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [ye(Pe.Ct, se), Ye(Pe.ft), Ye(Pe.Ot), Pe.ct];
-       var Pe
+     function VX(EE, mE, XE) {
+       const uE = EE.zI(400, mE, 128);
+       if (uE < 0) return !1;
+       const OE = EE.view;
+       for (let pE = 0; pE < 32; pE++) OE.setFloat32(uE + 0 + 4 * pE, XE[pE], !0);
+       return !0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L351-L353` → after: `L1161-L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1161-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1161-L1164) · [Before (L351-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L351-L353)

```diff
-     function de(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.KN), Ye(Pe.zN)];
-       var Pe
+     function YX(EE, mE, XE) {
+       const uE = EE.zI(448, mE, 4);
+       if (uE < 0) return !1;
+       return EE.view.setFloat32(uE + 0, XE, !0), !0
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L356-L358` → after: `L1167-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1167-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1167-L1172) · [Before (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L356-L358)

```diff
-     function Ve(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.zx)];
-       var Pe
+     function kX(EE, mE, XE, uE) {
+       const OE = EE.zI(450, mE, 12);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       for (let lE = 0; lE < 2; lE++) pE.setFloat32(OE + 0 + 4 * lE, XE[lE], !0);
+       return pE.setUint8(OE + 8, uE), !0
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L361-L362` → after: `L1175-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1175-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1175-L1179) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L361-L362)

```diff
-     function Fe(ee) {
-       return Ye(ee)
+     function rX(EE, mE, XE, uE) {
+       const OE = EE.zI(452, mE, 8);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       return pE.setFloat32(OE + 0, XE, !0), pE.setUint8(OE + 4, uE), !0
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L365-L367` → after: `L1182-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1182-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1182-L1186) · [Before (L365-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L365-L367)

```diff
-     function Se(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.xY), Ye(Pe.RY), Ye(Pe.policy), Ye(Pe.sY), ye(Pe.LY, (ee => Ye(ee)))];
-       var Pe
+     function ZX(EE, mE, XE, uE, OE) {
+       const pE = EE.zI(454, mE, 4);
+       if (pE < 0) return !1;
+       const lE = EE.view;
+       return lE.setUint8(pE + 0, XE), lE.setUint8(pE + 1, uE), lE.setUint8(pE + 2, OE), !0
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L370-L371` → after: `L1189-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1189-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1189-L1194) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L370-L371)

```diff
-     function Ze(ee) {
-       return xe(ee)
+     function dX(EE, mE, XE, uE) {
+       const OE = EE.zI(455, mE, 40);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       for (let lE = 0; lE < 9; lE++) pE.setInt32(OE + 0 + 4 * lE, XE[lE], !0);
+       return pE.setUint32(OE + 36, uE, !0), !0
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L374-L375` → after: `L1197-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1197-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1197-L1201) · [Before (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L374-L375)

```diff
-     function je(ee) {
-       return xe(ee)
+     function aX(EE, mE, XE, uE) {
+       const OE = EE.zI(456, mE, 8);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       return pE.setFloat32(OE + 0, XE, !0), pE.setUint8(OE + 4, uE), !0
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L378-L380` → after: `L1204-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1204-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1204-L1210) · [Before (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L378-L380)

```diff
-     function Ke(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.vQ)];
-       var Pe
+     function tX(EE, mE, XE, uE, OE) {
+       const pE = EE.zI(457, mE, 16);
+       if (pE < 0) return !1;
+       const lE = EE.view;
+       for (let UE = 0; UE < 3; UE++) lE.setInt32(pE + 0 + 4 * UE, XE[UE], !0);
+       for (let UE = 0; UE < 3; UE++) lE.setInt8(pE + 12 + 1 * UE, uE[UE]);
+       return lE.setUint8(pE + 15, OE), !0
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L383-L384` → after: `L1213-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1213-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1213-L1218) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L383-L384)

```diff
-     function ze(ee) {
-       return ee
+     function Eu(EE, mE, XE, uE) {
+       const OE = EE.zI(458, mE, 16);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       for (let lE = 0; lE < 3; lE++) pE.setFloat32(OE + 0 + 4 * lE, XE[lE], !0);
+       return pE.setFloat32(OE + 12, uE, !0), !0
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L387-L389` → after: `L1221-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1221-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1221-L1225) · [Before (L387-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L387-L389)

```diff
-     function We(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.Wx), Ye(Pe.kx)];
-       var Pe
+     function mu(EE, mE, XE, uE, OE) {
+       const pE = EE.zI(459, mE, 12);
+       if (pE < 0) return !1;
+       const lE = EE.view;
+       return lE.setInt32(pE + 0, XE, !0), lE.setUint32(pE + 4, uE, !0), lE.setUint8(pE + 8, OE), !0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L392-L393` → after: `L1228-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1228-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1228-L1232) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L392-L393)

```diff
-     function ke(ee) {
-       return Ye(ee)
+     function Xu(EE, mE, XE, uE) {
+       const OE = EE.zI(530, mE, 4 + uE.length);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       return pE.setUint8(OE + 0, XE), cX(pE).set(uE, pE.byteOffset + OE + 4), !0
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L396-L397` → after: `L1235-L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1235-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1235-L1239) · [Before (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L396-L397)

```diff
-     function De(ee) {
-       return Re(ee)
+     function uu(EE, mE, XE, uE, OE, pE) {
+       const lE = EE.zI(531, mE, 12 + pE.length);
+       if (lE < 0) return !1;
+       const UE = EE.view;
+       return UE.setFloat32(lE + 0, XE, !0), UE.setFloat32(lE + 4, uE, !0), UE.setUint32(lE + 8, OE, !0), cX(UE).set(pE, UE.byteOffset + lE + 12), !0
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L400-L401` → after: `L1242-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1242-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1242-L1246) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L400-L401)

```diff
-     function Je(ee) {
-       return Re(ee)
+     function Ou(EE, mE, XE, uE, OE, pE) {
+       const lE = EE.zI(532, mE, 12 + pE.length);
+       if (lE < 0) return !1;
+       const UE = EE.view;
+       return UE.setInt32(lE + 0, XE, !0), UE.setInt32(lE + 4, uE, !0), UE.setUint32(lE + 8, OE, !0), cX(UE).set(pE, UE.byteOffset + lE + 12), !0
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L404-L406` → after: `L1249-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1249-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1249-L1253) · [Before (L404-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L404-L406)

```diff
-     function ve(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.TQ)];
-       var Pe
+     function pu(EE, mE, XE, uE, OE) {
+       const pE = EE.zI(533, mE, 8 + OE.length);
+       if (pE < 0) return !1;
+       const lE = EE.view;
+       return lE.setInt32(pE + 0, XE, !0), lE.setInt32(pE + 4, uE, !0), cX(lE).set(OE, lE.byteOffset + pE + 8), !0
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L409-L413` → after: `L1256-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1256-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1256-L1257) · [Before (L409-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L409-L413)

```diff
-     function pe(ee) {
-       return (Qe ??= (0, Me.g)().map((ee => ee.name)), Qe).map((Pe => {
-         return "string" === typeof(Ne = ee[Pe]) ? Ye(Ne) : ye(Ne, se);
-         var Ne
-       }))
+     function lu(EE, mE) {
+       return !(EE.zI(576, mE, 0) < 0)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L416-L417` → after: `L1260-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1260-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1260-L1267) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L416-L417)

```diff
-     function Ae(ee) {
-       return Ye(ee)
+     function Uu(EE, mE, XE, uE, OE, pE) {
+       const lE = EE.zI(577, mE, 36 + pE.length);
+       if (lE < 0) return !1;
+       const UE = EE.view;
+       UE.setUint8(lE + 0, XE);
+       for (let DE = 0; DE < 16; DE++) UE.setUint8(lE + 4 + 1 * DE, uE[DE]);
+       for (let DE = 0; DE < 16; DE++) UE.setUint8(lE + 20 + 1 * DE, OE[DE]);
+       return cX(UE).set(pE, UE.byteOffset + lE + 36), !0
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L420-L422` → after: `L1270-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1270-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1270-L1274) · [Before (L420-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L420-L422)

```diff
-     function ne(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.xl), Ye(Pe.Rl)];
-       var Pe
+     function Du(EE, mE, XE, uE) {
+       const OE = EE.zI(578, mE, 4 + uE.length);
+       if (OE < 0) return !1;
+       const pE = EE.view;
+       return pE.setUint8(OE + 0, XE), cX(pE).set(uE, pE.byteOffset + OE + 4), !0
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L425-L427` → after: `L1277-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1277-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1277-L1281) · [Before (L425-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L425-L427)

```diff
-     function Ue(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.pQ), Pe.accepted, Pe.AQ];
-       var Pe
+     function qu(EE, mE, XE, uE, OE, pE, lE, UE) {
+       const DE = EE.zI(579, mE, 36);
+       if (DE < 0) return !1;
+       const qE = EE.view;
+       return qE.setFloat64(DE + 0, XE, !0), qE.setFloat64(DE + 8, uE, !0), qE.setFloat64(DE + 16, OE, !0), qE.setFloat64(DE + 24, pE, !0), qE.setUint16(DE + 32, lE, !0), qE.setUint8(DE + 34, UE), !0
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L429-L432` → after: `L1283-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1283-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/337.js#L1283-L1430) · [Before (L429-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/337.js#L429-L432)

```diff
- 
-     function we(ee) {
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Pe.Qx, Pe.Rx, Pe.Lx];
-       var Pe
+     class Cu {
+       constructor(EE, mE) {
+         this.core = EE, this.afterCall = mE
+       }
+       canModify(EE, mE, XE) {
+         const uE = this.core.v_(EE, mE, XE);
+         return this.afterCall(), uE
+       }
+       terrainBlocked(EE, mE, XE, uE, OE) {
+         const pE = this.core.mmE(EE, mE, XE, uE, OE);
+         return this.afterCall(), pE
+       }
+       cc(EE, mE, XE, uE) {
+         const OE = this.core.KEE(EE, mE, XE, uE);
+         return this.afterCall(), OE
+       }
+ ... (132 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/338.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/338.js` (104 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L4)

```diff
-   42525: (ee, Pe, Ne) => {
+   43553: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L6-L7)

```diff
-       e: () => us,
-       h: () => BL
+       b: () => DE,
+       f: () => UE,
+       g: () => lE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9-L131` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L10-L12) · [Before (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L9-L131)

```diff
-     const Me = "0.9.4",
-       qe = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: Me
-       };
-     var ye = qe;
-     const Ye = "$early_access_features",
-       te = "$active_feature_flags",
-       le = "$feature_flag_details",
-       se = "$feature_flag_errors",
-       Qe = "$feature_flag_evaluated_at",
-       xe = "$feature_flag_request_id",
-       Re = "$minimal_flag_called_events",
-       Le = "$enabled_feature_flags",
- ... (107 more removed lines; see GitHub link above)
+     var uE = XE(43559),
+       OE = XE(7843),
+       pE = XE(43562);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L133-L134` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L14-L15) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L133-L134)

```diff
-     function RN(ee, Pe) {
-       return -1 !== ee.indexOf(Pe)
+     function lE(EE) {
+       return EE.payloadKind === OE.xc.Msgpack ? (0, uE.e)(EE.payload) : void 0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L143-L161` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L18-L19) · [Before (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L143-L161)

```diff
-     function hN(ee) {
-       var Pe;
-       const Ne = [];
-       return null !== (Pe = JSON.stringify(ee, (function(ee, Pe) {
-         if ("bigint" == typeof Pe) return Pe.toString();
-         if ("function" != typeof Pe && "symbol" != typeof Pe) {
-           if (Pe instanceof Error) return {
-             name: Pe.name,
-             message: Pe.message,
-             stack: Pe.stack
-           };
-           if (Pe && "object" == typeof Pe) {
-             for (; Ne.length > 0 && Ne[Ne.length - 1] !== this;) Ne.pop();
-             if (Ne.includes(Pe)) return "[Circular]";
-             Ne.push(Pe)
-           }
- ... (3 more removed lines; see GitHub link above)
+     function UE(EE, mE) {
+       if (mE.payloadKind === OE.xc.Bytes || mE.payloadKind === OE.xc.MsgpackBin) return (0, pE.e)(EE, mE.payload)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L191` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L23) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L191)

```diff
-       return null === ee || "object" != typeof ee
+       return null !== EE && "object" === typeof EE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L195` → after: `L43-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L43-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L43-L46) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L195)

```diff
-       return {}.toString.call(ee) === `[object ${Pe}]`
+       let XE = pE.get(EE);
+       return XE || (XE = new Set, pE.set(EE, XE)), XE.add(mE), () => {
+         XE.delete(mE)
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L198-L208` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L49-L50) · [Before (L198-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L198-L208)

```diff
-     function UN(ee) {
-       switch ({}.toString.call(ee)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return EN(ee, Error)
-       }
+     function IE() {
+       return 0 !== DE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L212` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L54-L56) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L212)

```diff
-       return "u" > typeof Event && EN(ee, Event)
+       return lE.add(EE), () => {
+         lE.delete(EE)
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L215-L219` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L59-L61) · [Before (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L215-L219)

```diff
-     function EN(ee, Pe) {
-       try {
-         return ee instanceof Pe
-       } catch (ee) {
-         return !1
+     function LE(EE) {
+       return UE.add(EE), () => {
+         UE.delete(EE)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L222-L224` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L64) · [Before (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L222-L224)

```diff
-     const TN = [!0, "true", 1, "1", "yes"],
-       oN = ee => RN(TN, ee),
-       gN = [!1, "false", 0, "0", "no"];
+     const ME = "A raw message listener threw";
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L226-L229` → after: `L66-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L66-L69) · [Before (L226-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L226-L229)

```diff
-     function GN(ee, Pe, Ne, Me, qe, ye, Ye) {
-       try {
-         var te = ee[ye](Ye),
-           le = te.value
+     function eE(EE) {
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lE;
+       for (const uE of mE) try {
+         uE()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L231` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L71) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L231)

```diff
-         return void Ne(ee)
+         EE ? (0, OE.l)(XE, ME) : console.error(ME, XE)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L235-L248` → after: `L74-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L74-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L74-L86) · [Before (L235-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L235-L248)

```diff
- 
-     function rN(ee) {
-       return function() {
-         var Pe = this,
-           Ne = arguments;
-         return new Promise((function(Me, qe) {
-           var ye = ee.apply(Pe, Ne);
- 
-           function Ye(ee) {
-             GN(ye, Me, qe, Ye, te, "next", ee)
-           }
- 
-           function te(ee) {
-             GN(ye, Me, qe, Ye, te, "throw", ee)
+     const AE = {
+       fire: function(EE) {
+         if ("connection" === EE.type) {
+           const mE = EE.phase === uE.R.Activated && EE.conn !== DE && EE.conn > qE,
+             XE = (EE.phase === uE.R.Left || EE.phase === uE.R.Closed) && EE.conn === DE;
+           return void(mE || XE ? (DE = mE ? EE.conn : 0, eE(!0)) : EE.phase === uE.R.Resumed && 0 !== DE && EE.conn > qE && (DE = EE.conn, eE(!0, UE)))
+         }
+         const mE = pE.get(EE.iD);
+         if (mE && EE.conn === DE && 0 !== DE)
+           for (const uE of mE) try {
+             uE(EE)
+           } catch (XE) {
+             (0, OE.l)(XE, ME)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L250-L251` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L88-L90) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L250-L251)

```diff
-           Ye(void 0)
-         }))
+       },
+       close: function(EE) {
+         qE = Math.max(qE, EE, DE), 0 !== DE && (DE = 0, eE(!1))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L254-L272` → after: `L93-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L93-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L93-L99) · [Before (L254-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L254-L272)

```diff
-     const BN = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       CN = new Map,
-       fN = function(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!ee) return !1;
-         const Ne = function(ee, Pe) {
-             let Ne = "";
-             for (let Me = 0; Pe.length > Me; Me++) {
-               const ee = Pe[Me];
-               Ne += ee.length + ":" + ee
-             }
-             return ee.length + ":" + ee + "|" + Pe.length + ":" + Ne
-           }(ee, Pe),
-           Me = CN.get(Ne);
-         if (void 0 !== Me) return Me;
-         const qe = ee.toLowerCase(),
- ... (3 more removed lines; see GitHub link above)
+   },
+   43559: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => OE,
+       f: () => CE
+     });
+     const uE = new TextDecoder;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L274-L275` → after: `L101-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L101-L105) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L274-L275)

```diff
-     function IN(ee, Pe, Ne, Me, qe) {
-       return Pe > Ne && (Me.warn("min cannot be greater than max."), Pe = Ne), kN(ee) ? ee > Ne ? (Me.warn(" cannot be  greater than max: " + Ne + ". Using max value instead."), Ne) : Pe > ee ? (Me.warn(" cannot be less than min: " + Pe + ". Using min value instead."), Pe) : ee : … [truncated]
+     function OE(EE) {
+       const mE = new pE(EE),
+         XE = mE.value();
+       if (mE.at !== EE.length) throw new Error(`msgpack: ${EE.length-mE.at} bytes after the value`);
+       return XE
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L277` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L107) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L277)

```diff
-     var iN = class {
+     class pE {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L279` → after: `L109-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L109-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L109-L215) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L279)

```diff
-         this._buckets = {}, this._onBucketRateLimited = ee._onBucketRateLimited, this._bucketSize = IN(ee.bucketSize, 0, 100, ee._logger), this._refillRate = IN(ee.refillRate, 0, this._bucketSize, ee._logger), this._refillInterval = IN(ee.refillInterval, 0, 864e5, ee._logger)
+         this.bytes = EE, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(EE.buffer, EE.byteOffset, EE.byteLength)
+       }
+       value() {
+         const EE = this.u8();
+         if (EE <= 127) return EE;
+         if (EE >= 224) return EE - 256;
+         if (EE >= 128 && EE <= 143) return this.map(15 & EE);
+         if (EE >= 144 && EE <= 159) return this.array(15 & EE);
+         if (EE >= 160 && EE <= 191) return this.str(31 & EE);
+         switch (EE) {
+           case 192:
+             return null;
+           case 194:
+             return !1;
+           case 195:
+             return !0;
+ ... (91 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L281-L283` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L217-L219) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L281-L283)

```diff
-       _applyRefill(ee, Pe) {
-         const Ne = Math.floor((Pe - ee.lastAccess) / this._refillInterval);
-         Ne > 0 && (ee.tokens = Math.min(ee.tokens + Ne * this._refillRate, this._bucketSize), ee.lastAccess = ee.lastAccess + Ne * this._refillInterval)
+       bin(EE) {
+         const mE = this.take(EE);
+         return this.bytes.subarray(mE, mE + EE)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L285-L293` → after: `L221-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L221-L222) · [Before (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L285-L293)

```diff
-       consumeRateLimit(ee) {
-         var Pe;
-         const Ne = Date.now(),
-           Me = String(ee);
-         let qe = this._buckets[Me];
-         return qe ? this._applyRefill(qe, Ne) : (qe = {
-           tokens: this._bucketSize,
-           lastAccess: Ne
-         }, this._buckets[Me] = qe), 0 === qe.tokens || (qe.tokens--, 0 === qe.tokens && (null === (Pe = this._onBucketRateLimited) || void 0 === Pe || Pe.call(this, ee)), 0 === qe.tokens)
+       enter() {
+         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L295-L296` → after: `L224-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L224-L228) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L295-L296)

```diff
-       stop() {
-         this._buckets = {}
+       array(EE) {
+         this.enter();
+         const mE = [];
+         for (let XE = 0; XE < EE; XE++) mE.push(this.value());
+         return this.depth--, mE
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L298-L404` → after: `L230-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L230-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L230-L236) · [Before (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L298-L404)

```diff
-     };
-     const ON = "Mobile",
-       cN = "Android",
-       aN = "Tablet",
-       bN = "Android Tablet",
-       eM = "iPad",
-       PM = "Apple Watch",
-       NM = "Safari",
-       MM = "BlackBerry",
-       qM = "Samsung Internet",
-       yM = "Chrome",
-       YM = "Chrome iOS",
-       tM = "Internet Explorer",
-       lM = "Internet Explorer Mobile",
-       sM = "Opera",
-       QM = "Microsoft Edge",
- ... (91 more removed lines; see GitHub link above)
+       map(EE) {
+         this.enter();
+         const mE = {};
+         for (let XE = 0; XE < EE; XE++) {
+           const EE = this.value(),
+             XE = this.value();
+           mE["__proto__" === EE ? "__proto_" : String(EE)] = XE
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L406-L419` → after: `L238-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L238-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L238-L257) · [Before (L406-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L406-L419)

```diff
-         return null
-       },
-       iM = [
-         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), ee => [hM, ee && ee[1] || ""]],
-         [new RegExp(LM, "i"), [LM, ""]],
-         [new RegExp(mM, "i"), [mM, ""]],
-         [rM, [MM, ""]],
-         [new RegExp(XM, "i"), (ee, Pe) => {
-           if (/Phone/.test(Pe) || /WPDesktop/.test(Pe)) return [dM, ""];
-           if (new RegExp(ON).test(Pe) && !/IEMobile\b/.test(Pe)) return ["Windows Mobile", ""];
-           const Ne = /Windows NT ([0-9.]+)/i.exec(Pe);
-           if (Ne && Ne[1]) {
-             let ee = BM[Ne[1]] || "";
-             return /arm/i.test(Pe) && (ee = "RT"), [XM, ee]
+         return this.depth--, mE
+       }
+       ext(EE) {
+         const mE = this.view.getInt8(this.take(1)),
+           XE = this.take(EE);
+         if (0 !== mE) {
+           if (-1 === mE) {
+             if (1 === EE) return new Date(NaN);
+             if (4 === EE) return new Date(1e3 * this.view.getUint32(XE, !1));
+             if (8 === EE) {
+               const EE = this.view.getUint32(XE, !1),
+                 mE = EE >>> 2,
+                 uE = 4294967296 * (3 & EE) + this.view.getUint32(XE + 4, !1);
+               return new Date(1e3 * uE + mE / 1e6)
+             }
+             if (12 === EE) {
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L421-L440` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L259) · [Before (L421-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L421-L440)

```diff
-           return [XM, ""]
-         }],
-         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, ee => ee && ee[3] ? ["iOS", [ee[3], ee[4], ee[5] || "0"].join(".")] : ["iOS", ""]],
-         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, ee => {
-           let Pe = "";
-           return ee && ee.length >= 3 && (Pe = ZN(ee[2]) ? ee[3] : ee[2]), ["watchOS", Pe]
-         }],
-         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), ee => ee && ee[2] ? [cN, [ee[2], ee[3], ee[4] || "0"].join(".")] : [cN, ""]],
-         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, ee => {
-           const Pe = ["Mac OS X", ""];
-           return ee && ee[1] && (Pe[1] = [ee[1], ee[2], ee[3] || "0"].join(".")), Pe
-         }],
-         [/Mac/i, ["Mac OS X", ""]],
-         [/CrOS/, ["Chrome OS", ""]],
-         [/Linux|debian/i, ["Linux", ""]]
-       ],
- ... (4 more removed lines; see GitHub link above)
+           throw new Error(`msgpack: ext type ${mE} of ${EE} bytes`)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L442-L474` → after: `L261-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L261-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L261-L266) · [Before (L442-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L442-L474)

```diff
-         return ["", ""]
-       },
-       cM = function(ee) {
-         return GM.test(ee) ? LM : gM.test(ee) ? mM : oM.test(ee) ? hM : new RegExp(FM, "i").test(ee) ? FM : new RegExp("(Windows Phone|WPDesktop)", "i").test(ee) ? dM : /iPad/.test(ee) ? eM : /iPod/.test(ee) ? "iPod Touch" : /iPhone/.test(ee) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\ … [truncated]
-       },
-       aM = function(ee, Pe) {
-         var Ne;
-         const Me = cM(ee);
-         return Me === eM || Me === bN || "Kobo" === Me || "Kindle Fire" === Me || Me === ZM ? aN : Me === LM || Me === hM || Me === mM || Me === FM ? "Console" : Me === PM ? "Wearable" : Me ? ON : "Android" === (null == Pe ? void 0 : Pe.userAgentDataPlatform) && (null !== (Ne = n … [truncated]
-         var qe, ye, Ye
-       },
-       bM = /\bFBAV\/(\d+(?:\.\d+)*)/i,
-       eq = [
-         [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
-         [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
-         [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", bM],
- ... (17 more removed lines; see GitHub link above)
+       }
+     }
+     const lE = new TextEncoder,
+       UE = -(2n ** 63n),
+       DE = 2n ** 63n - 1n,
+       qE = 2n ** 64n - 1n;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L477-L483` → after: `L269-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L269-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L269-L309) · [Before (L477-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L477-L483)

```diff
-       let Pe = "";
-       for (let Ne = 0; ee.length > Ne; Ne++) {
-         const Me = ee.charCodeAt(Ne);
-         if (55296 > Me || Me > 56319) Pe += 56320 > Me || Me > 57343 ? ee[Ne] : "\ufffd";
-         else {
-           const Me = ee.charCodeAt(Ne + 1);
-           56320 > Me || Me > 57343 ? Pe += "\ufffd" : (Pe += ee[Ne] + ee[Ne + 1], Ne++)
+       const mE = new IE;
+       return mE.value(EE, 0), mE.bytes()
+     }
+     class IE {
+       constructor() {
+         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
+       }
+       bytes() {
+         return this.buf.subarray(0, this.at)
+       }
+       value(EE, mE) {
+         if (mE > 512) throw new Error("msgpack: nested too deep");
+         switch (typeof EE) {
+           case "undefined":
+             return this.u8(212), this.u8(0), void this.u8(0);
+           case "boolean":
+ ... (25 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L486` → after: `L312-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L312-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L312-L342) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L486)

```diff
-       return Pe
+       number(EE) {
+         Number.isInteger(EE) && EE >= -2147483648 && EE <= 4294967295 ? EE >= 0 ? EE < 128 ? this.u8(EE) : EE < 256 ? (this.u8(204), this.u8(EE)) : EE < 65536 ? (this.u8(205), this.u16(EE)) : (this.u8(206), this.u32(EE)) : EE >= -32 ? this.u8(EE + 256) : EE >= -128 ? (this.u8(208 … [truncated]
+       }
+       bigint(EE) {
+         const mE = EE >= UE && EE <= DE;
+         if (!mE && (EE < 0n || EE > qE)) throw new Error("msgpack: a BigInt past 64 bits");
+         this.u8(mE ? 211 : 207), this.room(8), mE ? this.view.setBigInt64(this.at, EE, !1) : this.view.setBigUint64(this.at, EE, !1), this.at += 8
+       }
+       string(EE) {
+         const mE = lE.encode(EE);
+         this.head(mE.length, 217, 160, 218, 219), this.room(mE.length), this.buf.set(mE, this.at), this.at += mE.length
+       }
+       head(EE, mE, XE, uE, OE) {
+         XE >= 0 && EE < (160 === XE ? 32 : 16) ? this.u8(XE | EE) : mE !== uE && EE < 256 ? (this.u8(mE), this.u8(EE)) : EE < 65536 ? (this.u8(uE), this.u16(EE)) : (this.u8(OE), this.u32(EE))
+       }
+       room(EE) {
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L488-L495` → after: `L344-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L344-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L344-L411) · [Before (L488-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L488-L495)

```diff
- 
-     function qq(ee, Pe) {
-       if (!Pe) return ee;
-       let Ne = [];
-       try {
-         Ne = Object.keys(Pe)
-       } catch (ee) {
-         Ne = []
+   },
+   43562: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+     });
+     var uE = XE(43546);
+     const OE = new TextDecoder("utf-8", {
+       ignoreBOM: !0
+     });
+     class pE {
+       constructor(EE) {
+         this.buf = EE, this.at = 0, this.view = null
+       }
+       bool() {
+         return 0 !== this.u8()
+       }
+ ... (52 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L497-L502` → after: `L413-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L413-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L413-L419) · [Before (L497-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L497-L502)

```diff
-       for (const Me of Ne) {
-         let Ne;
-         try {
-           Ne = Pe[Me]
-         } catch (ee) {
-           Ne = Nq
+       map(EE) {
+         const mE = {};
+         for (let XE = this.long(); 0 !== XE; XE = this.long()) {
+           XE = this.block(XE);
+           for (let uE = 0; uE < XE; uE++) {
+             mE[this.str()] = EE(this)
+           }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L504-L509` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L421) · [Before (L504-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L504-L509)

```diff
-         Object.defineProperty(ee, Me, {
-           value: Ne,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
+         return mE
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L511-L524` → after: `L423-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L423-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L423-L429) · [Before (L511-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L511-L524)

```diff
-       return ee
-     }
-     Date, Date;
-     const yq = 3e5;
-     var Yq = class {
-       record(ee) {
-         if ("too-large" === ee.kind) return;
-         if ("retry-later" !== ee.kind) return void this.reset();
-         if (!ee.retryAfterMs) return;
-         const Pe = this.isOpen(),
-           Ne = Date.now(),
-           Me = Math.min(ee.retryAfterMs, yq);
-         if (!Pe) return this._installedAt = Ne, void(this._until = Ne + Me);
-         this._until = Math.max(this._until, Math.min(Ne + Me, this._installedAt + yq))
+       end() {
+         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
+       }
+       block(EE) {
+         let mE = EE;
+         if (mE < 0 && (mE = -mE, this.long()), mE > this.buf.length - this.at) throw new RangeError(`avro: block of ${mE} items in ${this.buf.length-this.at} bytes`);
+         return mE
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L526-L530` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L431-L432) · [Before (L526-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L526-L530)

```diff
-       remainingMs() {
-         const ee = Date.now();
-         if (this._installedAt - 5e3 > ee) return this.reset(), 0;
-         const Pe = Math.min(yq, Math.max(0, this._until - ee));
-         return 0 === Pe && this.reset(), Pe
+       floats() {
+         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L532-L533` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L434-L437) · [Before (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L532-L533)

```diff
-       isOpen() {
-         return this.remainingMs() > 0
+       size() {
+         const EE = this.long();
+         if (EE < 0) throw new RangeError(`avro: length ${EE}`);
+         return EE
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L535-L536` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L439-L442) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L535-L536)

```diff
-       reset() {
-         this._until = 0, this._installedAt = 0
+       u8() {
+         const EE = this.buf[this.at];
+         if (void 0 === EE) throw new RangeError("avro: truncated");
+         return this.at++, EE
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L538-L539` → after: `L444-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L444-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L444-L447) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L538-L539)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
+       take(EE) {
+         const mE = this.at;
+         if (EE > this.buf.length - mE) throw new RangeError("avro: truncated");
+         return this.at = mE + EE, mE
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L550-L559` → after: `L452-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L452-L454) · [Before (L550-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L550-L559)

```diff
-       const Ne = new Error(Pe);
-       try {
-         Object.defineProperty(Ne, "name", {
-           value: ee,
-           writable: !0,
-           enumerable: !0,
-           configurable: !0
-         })
-       } catch (ee) {}
-       return Ne
+       const XE = new pE(mE),
+         OE = (0, uE.sb)(EE, XE);
+       return XE.end(), OE
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L562-L563` → after: `L512-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L512-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L512-L682) · [Before (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L562-L563)

```diff
-     function Qq(ee) {
-       return ee ? ee.split("#")[0] : ee
+     function SE(EE, mE) {
+       switch (EE) {
+         case uE:
+           return function(EE) {
+             return {
+               WE: rE(EE),
+               FE: EE.float(),
+               wE: EE.long()
+             }
+           }(mE);
+         case OE:
+           return function(EE) {
+             return {
+               rE: fE(EE),
+               ZE: fE(EE)
+             }
+ ... (155 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L567-L570` → after: `L686-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L686-L687) · [Before (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L567-L570)

```diff
-       try {
-         return ee()
-       } catch (ee) {
-         return
+       return {
+         entityName: EE.str()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L574-L576` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L691-L693) · [Before (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L574-L576)

```diff
-     function Rq(ee, Pe) {
-       const Ne = setTimeout(ee, Pe);
-       return null != Ne && Ne.unref && (null == Ne || Ne.unref()), Ne
+     function sE(EE) {
+       const mE = EE.index(4);
+       return 0 === mE ? EE.str() : 1 === mE ? EE.long() : 2 === mE ? EE.bool() : iE(EE)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L579-L580` → after: `L696-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L696-L699) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L579-L580)

```diff
-     function Lq(ee, Pe, Ne) {
-       return mq.apply(this, arguments)
+     function RE(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return EE.map(sE)
+       }(EE)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L583-L599` → after: `L702-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L702-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L702-L706) · [Before (L583-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L583-L599)

```diff
-     function mq() {
-       return (mq = rN((function*(ee, Pe, Ne) {
-         let Me;
-         try {
-           return yield Promise.race([ee, new Promise(((ee, qe) => {
-             Me = Rq((() => {
-               try {
-                 null == Ne || Ne(), ee()
-               } catch (ee) {
-                 qe(ee)
-               }
-             }), Pe)
-           }))])
-         } finally {
-           clearTimeout(Me)
-         }
- ... (1 more removed lines; see GitHub link above)
+     function BE(EE) {
+       return {
+         translationKey: EE.str(),
+         params: RE(EE)
+       }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L603-L607` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L710) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L603-L607)

```diff
-       return hq = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
-         return typeof ee
-       } : function(ee) {
-         return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
-       }, hq(ee)
+       return 0 === EE.index(2) ? null : EE.str()
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L610-L628` → after: `L713-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L713-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L713-L720) · [Before (L610-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L610-L628)

```diff
-     function uq(ee, Pe, Ne) {
-       return (Pe = function(ee) {
-         var Pe = function(ee) {
-           if ("object" != hq(ee) || !ee) return ee;
-           var Pe = ee[Symbol.toPrimitive];
-           if (void 0 !== Pe) {
-             var Ne = Pe.call(ee, "string");
-             if ("object" != hq(Ne)) return Ne;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(ee)
-         }(ee);
-         return "symbol" == hq(Pe) ? Pe : Pe + ""
-       }(Pe)) in ee ? Object.defineProperty(ee, Pe, {
-         value: Ne,
-         enumerable: !0,
- ... (3 more removed lines; see GitHub link above)
+     function KE(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           color: fE(EE),
+           colour: fE(EE),
+           fontSize: fE(EE)
+         }
+       }(EE)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L631-L637` → after: `L723-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L723-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L723-L726) · [Before (L631-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L631-L637)

```diff
-     function Hq(ee, Pe) {
-       var Ne = Object.keys(ee);
-       if (Object.getOwnPropertySymbols) {
-         var Me = Object.getOwnPropertySymbols(ee);
-         Pe && (Me = Me.filter((function(Pe) {
-           return Object.getOwnPropertyDescriptor(ee, Pe).enumerable
-         }))), Ne.push.apply(Ne, Me)
+     function gE(EE) {
+       return {
+         icon: EE.str(),
+         style: KE(EE)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L643-L649` → after: `L731-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L731-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L731-L737) · [Before (L643-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L643-L649)

```diff
-       for (var Pe = 1; arguments.length > Pe; Pe++) {
-         var Ne = null != arguments[Pe] ? arguments[Pe] : {};
-         Pe % 2 ? Hq(Object(Ne), !0).forEach((function(Pe) {
-           uq(ee, Pe, Ne[Pe])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Ne)) : Hq(Object(Ne)).forEach((function(Pe) {
-           Object.defineProperty(ee, Pe, Object.getOwnPropertyDescriptor(Ne, Pe))
-         }))
+       const mE = EE.index(3);
+       return 0 === mE ? {
+         string: EE.str()
+       } : 1 === mE ? {
+         styledEntityName: iE(EE)
+       } : {
+         styledTranslatedText: BE(EE)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L656-L684` → after: `L742-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L742-L743) · [Before (L656-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L656-L684)

```diff
-       var Pe;
-       const Ne = globalThis._posthogChunkIds,
-         Me = globalThis._debugIds;
-       if (!Ne && !Me) return;
-       const qe = Ne ? Object.keys(Ne) : [],
-         ye = Me ? Object.keys(Me) : [];
-       if (Sq && jq(Ne, qe, Vq) && jq(Me, ye, Fq)) return Sq;
-       Vq = Ne ? Xq({}, Ne) : void 0, Fq = Me ? Xq({}, Me) : void 0, Sq = {}, null !== (Pe = dq) && void 0 !== Pe || (dq = {});
-       const Ye = (Pe, Ne) => {
-         for (const qe of Pe) {
-           const Pe = Ne[qe];
-           if (!Pe) continue;
-           const ye = null == dq ? void 0 : dq[qe];
-           if (ye) {
-             Sq[ye] = Pe;
-             continue
- ... (13 more removed lines; see GitHub link above)
+       const mE = EE.index(3);
+       return 0 === mE ? null : 1 === mE ? EE.str() : EE.long()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L687-L688` → after: `L746-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L746-L747) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L687-L688)

```diff
-     function jq(ee, Pe, Ne) {
-       return ee && Ne ? Pe.length === Object.keys(Ne).length && Pe.every((Pe => ee[Pe] === Ne[Pe])) : ee === Ne
+     function NE(EE) {
+       return 0 === EE.index(2) ? null : EE.float()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L690-L788` → after: `L749-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L749-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L749-L751) · [Before (L690-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L690-L788)

```diff
-     var Kq = class {
-       constructor(ee, Pe) {
-         let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = ee, this.stackParser = Pe, this.modifiers = Ne
-       }
-       buildFromUnknown(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const Ne = Pe && Pe.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           Me = this.buildCoercingContext(Ne, Pe, 0).apply(ee),
-           qe = this.buildParsingContext(Pe),
-           ye = this.parseStacktrace(Me, qe);
-         return {
-           $exception_list: this.convertToExceptionList(ye, Ne),
- ... (83 more removed lines; see GitHub link above)
+ 
+     function FE(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L790-L791` → after: `L753-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L753-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L753-L758) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L790-L791)

```diff
-           chunkIdMap: Zq(this.stackParser),
-           skipFirstLines: null !== (Pe = ee.skipFirstLines) && void 0 !== Pe ? Pe : 1
+           color: fE(EE),
+           colour: fE(EE),
+           fontWeight: xE(EE),
+           fontStyle: fE(EE),
+           fontSize: fE(EE),
+           opacity: NE(EE)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L794-L889` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L769) · [Before (L794-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L794-L889)

```diff
-       getAggregateErrors(ee) {
-         try {
-           if (UN(ee)) {
-             let Ne = Object.getPrototypeOf(ee);
-             for (let Me = 0; Ne && 100 > Me; Me++) {
-               var Pe;
-               const Me = null === (Pe = Object.getOwnPropertyDescriptor(Ne, "constructor")) || void 0 === Pe ? void 0 : Pe.value;
-               if ("function" == typeof Me && "AggregateError" === Me.name) {
-                 const Pe = ee.errors;
-                 return dN(Pe) ? Pe : void 0
-               }
-               Ne = Object.getPrototypeOf(Ne)
-             }
-           }
-         } catch (ee) {}
-       }
- ... (80 more removed lines; see GitHub link above)
+     }
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L892-L894` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L772) · [Before (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L892-L894)

```diff
-       if (!ee || "<anonymous>" === ee) return !1;
-       const Pe = zq.exec(ee);
-       return !Pe || Wq.includes(Pe[1].toLowerCase())
+       return EE.str()
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L897-L904` → after: `L775-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L775-L776) · [Before (L897-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L897-L904)

```diff
-     function Dq(ee, Pe, Ne, Me, qe) {
-       const ye = {
-         platform: ee,
-         filename: Pe,
-         function: "<anonymous>" === Ne ? "?" : Ne,
-         in_app: kq(Pe)
-       };
-       return ZN(Me) || (ye.lineno = Me), ZN(qe) || (ye.colno = qe), ye
+     function vE(EE) {
+       return EE.MI(GE)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L946-L947` → after: `L779-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L779-L780) · [Before (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L946-L947)

```diff
-     function oq(ee, Pe) {
-       return ee.filename === Pe.filename && ee.function === Pe.function && ee.module === Pe.module && ee.lineno === Pe.lineno && ee.colno === Pe.colno
+     function nE(EE) {
+       return 0 === EE.index(2) ? null : vE(EE)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L951-L965` → after: `L784-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L784-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L784-L790) · [Before (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L951-L965)

```diff
-       for (let Pe = 1; 10 >= Pe; Pe++) {
-         const Ne = ee.length - 2 * Pe;
-         if (0 > Ne) break;
-         let Me = !0;
-         for (let qe = 0; Pe > qe; qe++)
-           if (!oq(ee[Ne + qe], ee[Ne + Pe + qe])) {
-             Me = !1;
-             break
-           } if (Me) {
-           for (let Me = 0; Pe > Me; Me++) ee[Ne + Me] = ee[Ne + Pe + Me];
-           return ee.length = Ne + Pe, {
-             start: Ne,
-             length: Pe
-           }
-         }
+       return {
+         type: EE.str(),
+         progress: EE.float(),
+         width: fE(EE),
+         height: fE(EE),
+         colours: nE(EE),
+         backgroundColour: fE(EE)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L969-L972` → after: `L794-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L794-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L794-L799) · [Before (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L969-L972)

```diff
-     function Gq(ee, Pe) {
-       const Ne = Pe.start + Pe.length,
-         Me = Bq(ee, Pe);
-       Me && ee.splice(Ne + Me === ee.length ? Ne : Pe.start, Me)
+     function YE(EE) {
+       return {
+         type: EE.str(),
+         action: EE.str(),
+         style: FE(EE)
+       }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L975-L978` → after: `L802-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L802-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L802-L818) · [Before (L975-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L975-L978)

```diff
-     function rq(ee, Pe) {
-       let Ne = Pe.start;
-       for (; Ne > 0 && oq(ee[Ne - 1], ee[Ne - 1 + Pe.length]);) Ne--;
-       return Pe.start - Ne
+     function kE(EE) {
+       const mE = EE.index(7);
+       return 0 === mE ? {
+         string: EE.str()
+       } : 1 === mE ? {
+         entityName: iE(EE)
+       } : 2 === mE ? {
+         translatedText: BE(EE)
+       } : 3 === mE ? {
+         styledIcon: gE(EE)
+       } : 4 === mE ? {
+         xE: wE(EE)
+       } : 5 === mE ? {
+         styledProgressBar: VE(EE)
+       } : {
+         styledKeyBinding: YE(EE)
+ ... (1 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L981-L985` → after: `L821-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L821-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L821-L822) · [Before (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L981-L985)

```diff
-     function Bq(ee, Pe) {
-       const Ne = Pe.start + Pe.length;
-       let Me = Ne;
-       for (; ee.length > Me && oq(ee[Me], ee[Me - Pe.length]);) Me++;
-       return Me - Ne
+     function rE(EE) {
+       return EE.MI(kE)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L988-L992` → after: `L826-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L826-L827) · [Before (L988-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L988-L992)

```diff
-     function Cq(ee, Pe) {
-       const Ne = Pe[0];
-       let Me = ee.length - (Ne ? rq(ee, Ne) : 0);
-       for (const qe of Pe) Me -= Bq(ee, qe);
-       return Me
+     function dE(EE) {
+       return ZE[EE.index(5)]
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L995-L1001` → after: `L830-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L830-L831) · [Before (L995-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L995-L1001)

```diff
-     function fq(ee, Pe, Ne) {
-       for (let Me = 0; ee.length > Me; Me++) {
-         const qe = ee[(Pe + Me) % ee.length],
-           ye = ee[(Ne + Me) % ee.length];
-         if (qe !== ye) return ye > qe
-       }
-       return !1
+     function aE(EE) {
+       return 0 === EE.index(2) ? null : EE.double()
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1003-L1022` → after: `L833-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L833-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L833-L844) · [Before (L1003-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1003-L1022)

```diff
-     var Iq = class {
-         match(ee) {
-           return this.isDOMException(ee) || this.isDOMError(ee)
-         }
-         coerce(ee, Pe) {
-           const Ne = jN(ee.stack);
-           return {
-             type: this.getType(ee),
-             value: this.getValue(ee),
-             stack: Ne ? ee.stack : void 0,
-             cause: ee.cause ? Pe.next(ee.cause) : void 0,
-             synthetic: !1
-           }
-         }
-         getType(ee) {
-           return this.isDOMError(ee) ? "DOMError" : "DOMException"
- ... (4 more removed lines; see GitHub link above)
+ 
+     function tE(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           vu: aE(EE),
+           nu: EE.double(),
+           Vu: EE.double(),
+           Yu: EE.bool(),
+           description: rE(EE),
+           ku: EE.str(),
+           scale: aE(EE),
+           rotation: aE(EE)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1024-L1025` → after: `L846-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L846-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L846-L862) · [Before (L1024-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1024-L1025)

```diff
-         isDOMException(ee) {
-           return nN(ee, "DOMException")
+       }(EE)
+     }
+ 
+     function Em(EE) {
+       return 0 === EE.index(2) ? null : EE.bool()
+     }
+ 
+     function mm(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           Zu: EE.double(),
+           icon: EE.str(),
+           label: rE(EE),
+           du: EE.bool(),
+           scale: aE(EE),
+           rotation: aE(EE),
+ ... (1 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1027-L1028` → after: `L864-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L864-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L864-L880) · [Before (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1027-L1028)

```diff
-         isDOMError(ee) {
-           return nN(ee, "DOMError")
+       }(EE)
+     }
+ 
+     function Xm(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           vu: aE(EE),
+           EO: EE.double(),
+           mO: EE.double(),
+           XO: EE.double(),
+           gravity: EE.double(),
+           uO: EE.double(),
+           OO: EE.double(),
+           pO: EE.double(),
+           Yu: EE.bool(),
+           description: rE(EE),
+ ... (1 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1030-L1033` → after: `L882-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L882-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L882-L893) · [Before (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1030-L1033)

```diff
-       },
-       iq = class {
-         match(ee) {
-           return UN(ee)
+       }(EE)
+     }
+ 
+     function um(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           speed: EE.double(),
+           UO: EE.double(),
+           label: rE(EE),
+           icon: fE(EE),
+           scale: aE(EE),
+           rotation: aE(EE)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1035-L1318` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L895) · [Before (L1035-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1035-L1318)

```diff
-         coerce(ee, Pe) {
-           var Ne;
-           const Me = this.getStack(ee),
-             qe = void 0 === Me ? null === (Ne = Pe.syntheticException) || void 0 === Ne ? void 0 : Ne.stack : void 0,
-             ye = !!qe;
-           return {
-             type: this.getType(ee),
-             value: this.getMessage(ee, Pe),
-             stack: null != Me ? Me : qe,
-             cause: ee.cause ? Pe.next(ee.cause) : void 0,
-             synthetic: ye
-           }
-         }
-         getType(ee) {
-           return ee.name || ee.constructor.name
-         }
- ... (268 more removed lines; see GitHub link above)
+       }(EE)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1330` → after: `L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L899) · [Before (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1330)

```diff
-       return "string" == typeof ee || ee
+       return 0 === EE.index(2) ? null : EE.long()
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1334-L1393` → after: `L903-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L903-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L903-L910) · [Before (L1334-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1334-L1393)

```diff
-       return "string" == typeof ee ? ee : void 0
-     }
-     const hy = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       uy = "NativeGzipValidationError",
-       Hy = ee => ee.length >= 2 && 31 === ee[0] && 139 === ee[1],
-       Xy = (ee, Pe) => ee === sN.GZipJS || Pe === sN.GZipJS || "gzip" === Pe,
-       dy = ee => !(!ee || "object" != typeof ee) && "NotReadableError" === ("name" in ee ? String(ee.name) : "");
-     let Vy;
-     const Fy = ee => {
-         throw sq(uy, `Native gzip produced invalid output: ${ee}`)
-       },
-       Sy = (Zy = rN((function*(ee, Pe) {
-         18 > ee.size && Fy("too-short");
-         const Ne = new Uint8Array(yield ee.slice(0, 10).arrayBuffer());
-         Hy(Ne) && 8 === Ne[2] || Fy("invalid-header");
-         const Me = new DataView(yield ee.slice(ee.size - 8).arrayBuffer());
- ... (44 more removed lines; see GitHub link above)
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           qO: EE.long(),
+           CO: EE.double(),
+           IO: EE.double(),
+           cO: Om(EE),
+           label: rE(EE),
+           icon: fE(EE)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1395-L1396` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L912) · [Before (L1395-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1395-L1396)

```diff
-         var Me
-       })), jy.apply(this, arguments)
+       }(EE)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1399-L1412` → after: `L915-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L915-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L915-L922) · [Before (L1399-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1399-L1412)

```diff
-     function Ky(ee, Pe) {
-       if (null == ee) return {};
-       var Ne, Me, qe = function(ee, Pe) {
-         if (null == ee) return {};
-         var Ne = {};
-         for (var Me in ee)
-           if ({}.hasOwnProperty.call(ee, Me)) {
-             if (Pe.includes(Me)) continue;
-             Ne[Me] = ee[Me]
-           } return Ne
-       }(ee, Pe);
-       if (Object.getOwnPropertySymbols) {
-         var ye = Object.getOwnPropertySymbols(ee);
-         for (Me = 0; ye.length > Me; Me++) Pe.includes(Ne = ye[Me]) || {}.propertyIsEnumerable.call(ee, Ne) && (qe[Ne] = ee[Ne])
+     function lm(EE) {
+       return {
+         type: dE(EE),
+         progressBar: tE(EE),
+         timedClick: mm(EE),
+         gravityBar: Xm(EE),
+         precisionBar: um(EE),
+         rhythmClick: pm(EE)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1416-L1440` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L925) · [Before (L1416-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1416-L1440)

```diff
-     const zy = "[redacted]",
-       Wy = /^[A-Za-z0-9+/\n\r]+=*$/,
-       ky = /^[A-Za-z0-9_-]+={0,2}$/,
-       Dy = /[-_]/,
-       Jy = /^data:[^,\s]*;base64,/i,
-       vy = /^[A-Za-z0-9+/_-]+={0,2}$/,
-       py = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
-       Ay = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
-       ny = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
-       Uy = /[\s<>"]/,
-       wy = new RegExp(ny.source, "i"),
-       Ey = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
-       Ty = new RegExp(`^${Ey.source}`, "i"),
-       oy = new RegExp(Ey.source, "gi"),
-       gy = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
-       Gy = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
- ... (9 more removed lines; see GitHub link above)
+     const Um = ["playerGone", "rateLimited"];
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1443-L1445` → after: `L928-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L928-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L928-L930) · [Before (L1443-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1443-L1445)

```diff
-       return function(ee) {
-         return Ay.test(ee)
-       }(ee) || gy.test(ee) || Gy.test(ee)
+       return 0 === EE.index(2) ? null : function(EE) {
+         return Um[EE.index(2)]
+       }(EE)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1449` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L934) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1449)

```diff
-       return ee.split("&", 129).length > 128
+       return EE.float()
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1452-L1458` → after: `L937-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L937-L938) · [Before (L1452-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1452-L1458)

```diff
-     function PY(ee, Pe, Ne) {
-       return by(ee) || Pe.includes(";") && function(ee) {
-         return ee.split(";").some((ee => by(ee.split("=", 1)[0])))
-       }(Pe) ? zy : wy.test(Pe) ? Ne ? tY(Pe, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : zy : Pe
+     function Cm(EE) {
+       return EE.MI(qm)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1461-L1476` → after: `L941-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L941-L942) · [Before (L1461-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1461-L1476)

```diff
-     function NY(ee, Pe) {
-       const Ne = new URLSearchParams;
-       let Me = !1,
-         qe = !1;
-       for (const [ye, Ye] of new URLSearchParams(ee)) {
-         const ee = lY(ye),
-           te = lY(Ye);
-         Me || (Me = ee !== ye || te !== Ye);
-         const le = PY(ee, te, Pe);
-         Me || (Me = le !== te), qe = by(ee) || le !== te, Ne.append(ee, le)
-       }
-       return {
-         changed: Me,
-         lastFieldSensitive: qe,
-         serialized: Ne.toString()
-       }
+     function Im(EE) {
+       return 0 === EE.index(2) ? null : Cm(EE)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1479-L1488` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L945-L946) · [Before (L1479-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1479-L1488)

```diff
-     function MY(ee, Pe) {
-       if (!ee.includes("=")) return {
-         value: qY(ee, Pe),
-         lastFieldSensitive: !1
-       };
-       const Ne = NY(ee, Pe);
-       return {
-         value: Ne.changed ? Ne.serialized : ee,
-         lastFieldSensitive: Ne.lastFieldSensitive
-       }
+     function cm(EE) {
+       return 0 === EE.index(2) ? null : rE(EE)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1491-L1495` → after: `L949-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L949-L950) · [Before (L1491-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1491-L1495)

```diff
-     function qY(ee, Pe) {
-       return Pe ? tY(ee, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : wy.test(ee) ? zy : ee
+     function Lm(EE) {
+       return EE.long()
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1498-L1499` → after: `L953-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L953-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L953-L956) · [Before (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1498-L1499)

```diff
-     function yY(ee, Pe, Ne) {
-       return "#" === ee ? !Pe.fragment && (Pe.fragment = !0) : "?" === ee && (Pe.fragment ? "=" !== Ne && !Pe.fragmentQuery && (Pe.fragmentQuery = !0) : !Pe.query && (Pe.query = !0))
+     function Mm(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return EE.MI(Lm)
+       }(EE)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1502-L1510` → after: `L959-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L959-L960) · [Before (L1502-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1502-L1510)

```diff
-     function YY(ee, Pe) {
-       var Ne;
-       if (ee.length > 8192 && Ty.test(ee)) return zy;
-       const {
-         address: Me,
-         suffix: qe
-       } = Pe.stripPunctuation ? function(ee) {
-         let Pe = ee.length;
-         for (; Pe > 0 && ".,;:!?)]}'".includes(ee[Pe - 1]);) Pe--;
+     function em(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1512-L1513` → after: `L962-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L962-L963) · [Before (L1512-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1512-L1513)

```diff
-           address: ee.slice(0, Pe),
-           suffix: ee.slice(Pe)
+           wm: EE.str(),
+           Gm: EE.long()
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1515-L1585` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L965) · [Before (L1515-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1515-L1585)

```diff
-       }(ee) : {
-         address: ee,
-         suffix: ""
-       };
-       let ye;
-       try {
-         ye = new URL(Me)
-       } catch (ee) {
-         return zy + qe
-       }
-       const Ye = ye.search.slice(1),
-         te = "" !== ye.hash,
-         le = function(ee) {
-           const Pe = ee.slice(1),
-             Ne = Pe.indexOf("?");
-           return 0 > Ne ? {
- ... (55 more removed lines; see GitHub link above)
+       }(EE)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1589` → after: `L969-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L969-L970) · [Before (L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1589)

```diff
-       return ee.replace(py, zy)
+       const mE = EE.index(3);
+       return 0 === mE ? null : 1 === mE ? EE.str() : BE(EE)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1593-L1598` → after: `L974-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L974-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L974-L977) · [Before (L1593-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1593-L1598)

```diff
-       let Pe = 0,
-         Ne = !1;
-       for (let Me = ee.length - 1; Me >= 0; Me--) {
-         let qe = ee.charCodeAt(Me) - 48;
-         if (0 > qe || qe > 9) return !1;
-         Ne && (qe *= 2, qe > 9 && (qe -= 9)), Pe += qe, Ne = !Ne
+       return {
+         nm: EE.str(),
+         Vm: EE.str(),
+         Ym: EE.str()
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1604-L1617` → after: `L982-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L982-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L982-L986) · [Before (L1604-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1604-L1617)

```diff
-       const Pe = [];
-       for (let ye = Oy.exec(ee); null !== ye; ye = Oy.exec(ee)) Pe.push({
-         digits: ye[0],
-         start: ye.index,
-         end: ye.index + ye[0].length
-       });
-       let Ne = "",
-         Me = 0,
-         qe = 0;
-       for (; Pe.length > qe;) {
-         let ye = "",
-           Ye = -1;
-         for (let ee = qe; Pe.length > ee && (ye += Pe[ee].digits, 19 >= ye.length); ee++) ye.length >= 13 && sY(ye) && (Ye = ee);
-         0 > Ye ? qe++ : (Ne += ee.slice(Me, Pe[qe].start) + zy, Me = Pe[Ye].end, qe = Ye + 1)
+       return {
+         jE: EE.str(),
+         zE: fE(EE),
+         QE: fE(EE),
+         SE: vE(EE)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1623-L1631` → after: `L990-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L990-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L990-L991) · [Before (L1623-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1623-L1631)

```diff
-     function RY(ee, Pe) {
-       try {
-         return hY(ee, Pe, {
-           ancestors: new WeakSet,
-           remainingNodes: 1e4
-         }, 0)
-       } catch (ee) {
-         return []
-       }
+     function Jm(EE) {
+       return EE.MI(om)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1634-L1713` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L994) · [Before (L1634-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1634-L1713)

```diff
-     function LY(ee, Pe, Ne, Me) {
-       if (0 >= Ne.remainingNodes) return {
-         stringValue: Pq
-       };
-       if (Ne.remainingNodes--, JN(ee)) return {
-         boolValue: ee
-       };
-       if ("bigint" == typeof ee) return function(ee, Pe) {
-         const Ne = ee.toString(),
-           Me = BigInt("9223372036854775808");
-         return ee >= Me || -Me > ee ? (null == Pe || Pe.debug(`Attribute ${Ne} is outside the int64 range; encoding it as a string`), {
-           stringValue: Ne
-         }) : {
-           intValue: Ne
-         }
-       }(ee, Pe);
- ... (64 more removed lines; see GitHub link above)
+     function Tm(EE) {
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1715` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L996-L999) · [Before (L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1715)

```diff
-         stringValue: Mq(String(ee))
+         dm: EE.str(),
+         x: EE.long(),
+         y: EE.long(),
+         z: EE.long()
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1719-L1734` → after: `L1003-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1003-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L1003-L1004) · [Before (L1719-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1719-L1734)

```diff
-     function mY(ee, Pe, Ne, Me) {
-       const qe = [],
-         ye = Math.min(ee.length, 1e3);
-       let Ye = 0;
-       for (; ye > Ye && Ne.remainingNodes > 0; Ye++) try {
-         const ye = Ye in ee ? ee[Ye] : void 0;
-         if (WN(ye)) continue;
-         qe.push(LY(ye, Pe, Ne, Me))
-       } catch (ee) {
-         qe.push({
-           stringValue: Nq
-         })
-       }
-       return ee.length > Ye && qe.push({
-         stringValue: Pq
-       }), qe
+     function ym(EE) {
+       return EE.MI(Tm)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1737-L1764` → after: `L1007-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1007-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L1007-L1014) · [Before (L1737-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1737-L1764)

```diff
-     function hY(ee, Pe, Ne, Me) {
-       const qe = [];
-       for (const ye in ee)
-         if (xY.call(ee, ye)) {
-           if (!ye) {
-             null == Pe || Pe.debug("Dropping an attribute with an empty key");
-             continue
-           }
-           if (qe.length >= 1e3 || 0 >= Ne.remainingNodes) {
-             null == Pe || Pe.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
-             break
-           }
-           try {
-             const Ye = ee[ye];
-             if (zN(Ye) || ZN(Ye)) continue;
-             qe.push({
- ... (12 more removed lines; see GitHub link above)
+     function bm(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           oX: EE.float(),
+           JX: EE.long(),
+           TX: EE.long()
+         }
+       }(EE)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1767-L1777` → after: `L1017-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1017-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L1017-L1027) · [Before (L1767-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1767-L1777)

```diff
-     function uY(ee, Pe, Ne) {
-       return Xq(Xq(Xq(Xq({}, qq({}, ee.resourceAttributes)), {}, {
-         "service.name": ee.serviceName || "unknown_service"
-       }, ee.environment && {
-         "deployment.environment": ee.environment
-       }), ee.serviceVersion && {
-         "service.version": ee.serviceVersion
-       }), {}, {
-         "telemetry.sdk.name": Pe,
-         "telemetry.sdk.version": Ne
-       })
+     function Hm(EE) {
+       return {
+         blockName: EE.str(),
+         CX: EE.bool(),
+         IX: EE.bool(),
+         cX: EE.bool(),
+         LX: EE.float(),
+         MX: EE.float(),
+         eX: EE.long(),
+         AX: bm(EE)
+       }
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1781-L1785` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L1030-L1033) · [Before (L1781-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1781-L1785)

```diff
-     function XY(ee, Pe) {
-       const Ne = qq({}, ee),
-         Me = {};
-       for (const qe of HY)({}).hasOwnProperty.call(Ne, qe) && (Me[qe] = Ne[qe], delete Ne[qe]);
-       return [...RY(Ne, Pe), ...RY(Me, Pe)]
+     function hm(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return EE.MI(Hm)
+       }(EE)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1830-L1833` → after: `L1037-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L1037-L1039) · [Before (L1830-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1830-L1833)

```diff
-       try {
-         return Mq(String(ee))
-       } catch (ee) {
-         return Nq
+       return {
+         UX: EE.str(),
+         DX: hm(EE)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1837-L1871` → after: `L1043-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1043-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L1043-L1046) · [Before (L1837-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1837-L1871)

```diff
-     function ZY(ee, Pe, Ne, Me) {
-       const qe = ee.level || "info",
-         {
-           text: ye,
-           number: Ye
-         } = VY[qe] || FY,
-         te = function() {
-           let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-           return String(ee) + "000000"
-         }(kN(Me) ? Me : void 0),
-         le = {};
-       Pe.distinctId && (le.posthogDistinctId = Pe.distinctId), Pe.sessionId && (le.sessionId = Pe.sessionId), Pe.windowId && (le["window.id"] = Pe.windowId), WN(Pe.sessionStartTimestamp) || (le.sessionStartTimestamp = String(Pe.sessionStartTimestamp)), WN(Pe.lastActivityTimestamp … [truncated]
-       const se = Xq({}, le),
-         Qe = ee.attributes;
-       if (Qe) {
-         let ee = [];
- ... (19 more removed lines; see GitHub link above)
+     function zm(EE) {
+       return {
+         blockName: EE.str(),
+         frequency: EE.float()
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1886-L1887` → after: `L1050-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1050-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L1050-L1051) · [Before (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1886-L1887)

```diff
-     function jY(ee, Pe, Ne) {
-       return uY(ee, Pe, Ne)
+     function Qm(EE) {
+       return EE.MI(zm)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1890` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L1054) · [Before (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1890)

```diff
-     function KY(ee, Pe, Ne, Me) {
+     function Sm(EE) {
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1892-L1916` → after: `L1056-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1056-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L1056-L1059) · [Before (L1892-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L1892-L1916)

```diff
-         resourceLogs: [{
-           resource: {
-             attributes: XY(Pe)
-           },
-           scopeLogs: [{
-             scope: {
-               name: Ne,
-               version: Me
-             },
-             logRecords: ee
-           }]
-         }]
-       }
-     }
-     var zY = class {
-       constructor(ee) {
- ... (9 more removed lines; see GitHub link above)
+         HX: EE.str(),
+         hX: EE.str(),
+         frequency: EE.float(),
+         jX: Qm(EE)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2077` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L1064) · [Before (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L2077)

```diff
-       return String(ee) + "000000"
+       return EE.MI(Sm)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2080-L2329` → after: `L1067-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1067-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L1067-L1074) · [Before (L2080-L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L2080-L2329)

```diff
-     function pY(ee, Pe, Ne, Me) {
-       let qe = "";
-       return Me && (qe = Object.keys(Me).sort().map((ee => `${JSON.stringify(ee)}:${JSON.stringify(Me[ee])}`)).join(",")), `${ee}\0${Pe}\0${null!=Ne?Ne:""}\0${qe}`
-     }
-     var AY = class {
-       constructor(ee, Pe, Ne) {
-         this._instance = ee, this._config = Pe, this._logger = Ne, this._series = new Map, this._flushTimer = new zY((() => this.flush().catch((ee => {
-           this._logger.error("Metrics flush failed:", ee)
-         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Yq, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
-       }
-       count(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           Ne = arguments.length > 2 ? arguments[2] : void 0;
-         this._capture({
-           name: ee,
-           type: "count",
- ... (234 more removed lines; see GitHub link above)
+     function sm(EE) {
+       return {
+         blockName: EE.str(),
+         radius: EE.long(),
+         iX: EE.long(),
+         mX: EE.long(),
+         XX: EE.long(),
+         sX: EE.float()
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2381-L2386` → after: `L1078-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L1078-L1079) · [Before (L2381-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L2381-L2386)

```diff
-     function TY(ee, Pe) {
-       if (!WN(ee))
-         if (dN(ee)) ee.forEach(Pe);
-         else if ((ee => ee instanceof FormData)(ee)) ee.forEach(((ee, Ne) => Pe(ee, Ne)));
-       else
-         for (const Ne in ee) HN.call(ee, Ne) && Pe(ee[Ne], Ne)
+     function Rm(EE) {
+       return EE.MI(sm)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2396-L2400` → after: `L1083-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1083-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L1083-L1091) · [Before (L2396-L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L2396-L2400)

```diff
-       const Pe = Object.keys(ee);
-       let Ne = Pe.length;
-       const Me = new Array(Ne);
-       for (; Ne--;) Me[Ne] = [Pe[Ne], ee[Pe[Ne]]];
-       return Me
+       return {
+         mX: EE.long(),
+         XX: EE.long(),
+         uX: EE.long(),
+         OX: EE.bool(),
+         pX: jm(EE),
+         yX: im(EE),
+         QX: Rm(EE)
+       }
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2420-L2424` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L1095) · [Before (L2420-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L2420-L2424)

```diff
-       const Pe = Xq({}, ee);
-       for (const Ne of ["name", "message", "stack", "cause", "errors"]) try {
-         Ne in ee && (Pe[Ne] = ee[Ne])
-       } catch (ee) {}
-       return Pe
+       return EE.MI(Bm)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2429-L2434` → after: `L1099-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1099-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L1099-L1104) · [Before (L2429-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L2429-L2434)

```diff
-       const Pe = null == ee ? void 0 : ee.hostname;
-       if (!jN(Pe)) return !1;
-       const Ne = Pe.split(".").slice(-2).join(".");
-       for (const Me of CY)
-         if (Ne === Me) return !1;
-       return !0
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           name: EE.str(),
+           KX: fE(EE)
+         }
+       }(EE)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2437-L2445` → after: `L1107-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1107-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L1107-L1113) · [Before (L2437-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L2437-L2445)

```diff
-     function IY(ee, Pe, Ne, Me) {
-       const {
-         capture: qe = !1,
-         passive: ye = !0
-       } = null != Me ? Me : {};
-       null == ee || ee.addEventListener(Pe, Ne, {
-         capture: qe,
-         passive: ye
-       })
+     function gm(EE) {
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           terrain: Km(EE),
+           gX: Rm(EE)
+         }
+       }(EE)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2449-L2478` → after: `L1117-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1117-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L1117-L1120) · [Before (L2449-L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L2449-L2478)

```diff
-       return "ph_toolbar_internal" === ee.name
-     }
-     const OY = ee => {
-       if (bP) {
-         try {
-           const Pe = ee + "=",
-             Ne = bP.cookie.split(";").filter((ee => ee.length));
-           for (let ee = 0; Ne.length > ee; ee++) {
-             let Me = Ne[ee];
-             for (;
-               " " == Me.charAt(0);) Me = Me.substring(1, Me.length);
-             if (0 === Me.indexOf(Pe)) return decodeURIComponent(Me.substring(Pe.length, Me.length))
-           }
-         } catch (ee) {}
-         return null
-       }
- ... (14 more removed lines; see GitHub link above)
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           layers: fm(EE),
+           RX: gm(EE)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2480-L2930` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/338.js#L1122) · [Before (L2480-L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/338.js#L2480-L2930)

```diff
-         toString() {
-           let ee = "";
-           for (let Pe = 0; this.bytes.length > Pe; Pe++) ee = ee + (this.bytes[Pe] >>> 4).toString(16) + (15 & this.bytes[Pe]).toString(16), 3 !== Pe && 5 !== Pe && 7 !== Pe && 9 !== Pe || (ee += "-");
-           if (36 !== ee.length) throw new Error("Invalid UUIDv7 was generated");
-           return ee
-         }
-         clone() {
-           return new ee(this.bytes.slice(0))
-         }
-         equals(ee) {
-           return 0 === this.compareTo(ee)
-         }
-         compareTo(ee) {
-           for (let Pe = 0; 16 > Pe; Pe++) {
-             const Ne = this.bytes[Pe] - ee.bytes[Pe];
-             if (0 !== Ne) return Math.sign(Ne)
- ... (435 more removed lines; see GitHub link above)
+       }(EE)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/339.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/339.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/339.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/339.js#L4-L6)

```diff
-   42631: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       playDocsSound: () => le
+   43848: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => lE,
+       f: () => pE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L8-L19` → after: `L9-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L9-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/339.js#L9-L432) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/339.js#L8-L19)

```diff
-     var Me = Ne(7918),
-       qe = Ne(13351),
-       ye = Ne(1541),
-       Ye = Ne(13347);
-     const te = new Map;
- 
-     function le(ee, Pe, Ne, le, se) {
-       let Qe, xe = 0;
-       if (Pe) Qe = new Me.Howl({
-         src: [`${ye.clientSideServerUrls.staticUrl}/sounds/music/${ee}.mp3`],
-         html5: !0,
-         volume: Ne
+     var uE = XE(3007),
+       OE = XE(769);
+ 
+     function pE(EE, mE) {
+       return null !== EE.gameSource && (0, uE.o)(mE, EE.gameSource)
+     }
+ 
+     function lE(EE, mE) {
+       if (null === EE.gameSource || "" === EE.gameSource || null === mE) return !0;
+       const XE = (0, OE.k)(mE) ? (0, OE.u)(mE) : null;
+       return null !== XE && pE(EE, XE)
+     }
+   },
+   43791: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => UE
+ ... (408 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L21-L36` → after: `L434-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L434-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/339.js#L434-L543) · [Before (L21-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/339.js#L21-L36)

```diff
-       else {
-         const Pe = (0, qe.q)(ee);
-         xe = Pe.ms / 1e3, Qe = te.get(ee), Qe || (Qe = new Me.Howl({
-           src: [...Pe.src],
-           volume: 1
-         }), te.set(ee, Qe))
-       }
-       const Re = Pe ? Qe.play() : Qe.play(Ye.d);
-       (0, Ye.f)(Qe, Ne, Re), le > 0 && Qe.seek(le, Re);
-       const Le = () => {
-         const ee = Qe.duration();
-         return Pe || ee > 0 ? ee : xe
-       };
-       let me = !1;
-       const he = ee => {
-           me || (me = !0, Qe.off("play", ue, Re), Qe.off("end", He, Re), Qe.off("loaderror", de), Qe.off("playerror", Xe, Re), Pe && Qe.unload(), se.onEnd(ee))
+       return EE
+     }
+ 
+     function TE(EE, mE, XE) {
+       var uE, OE, pE;
+       const lE = new Uint8Array(16),
+         UE = new DataView(lE.buffer);
+       return UE.setUint8(0, EE.kind), UE.setUint8(1, EE.index), UE.setUint8(2, mE), UE.setUint32(4, EE.word, !0), UE.setUint32(8, null !== (uE = null === XE || void 0 === XE ? void 0 : XE.id) && void 0 !== uE ? uE : 0, !0), UE.setUint16(12, Math.min(null !== (OE = null === XE ||  … [truncated]
+     }
+     const yE = 1179937895,
+       bE = 1313821514,
+       HE = 5130562;
+ 
+     function hE(EE) {
+       var mE;
+       const XE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength);
+ ... (94 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L38-L74` → after: `L545-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L545-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/339.js#L545-L711) · [Before (L38-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/339.js#L38-L74)

```diff
-         ue = () => {
-           se.onPlay(Le())
-         },
-         He = () => {
-           he(!1)
-         },
-         Xe = (Pe, Ne) => {
-           console.error(`Could not play docs sound ${ee}`, Ne), he(!0)
-         },
-         de = (Ne, Me) => {
-           Pe || te.get(ee) !== Qe || (te.delete(ee), Qe.unload()), Xe(Ne, Me)
-         };
-       return Qe.on("play", ue, Re), Qe.once("end", He, Re), Qe.once("loaderror", de), Qe.once("playerror", Xe, Re), {
-         pause: () => {
-           Qe.pause(Re)
-         },
- ... (21 more removed lines; see GitHub link above)
+         lifeformAtlasUrl: XE => DE(mE(), (EE => EE.LIFEFORM_ATLAS_PATHS[XE]), (() => EE.lifeformAtlasUrl(XE))),
+         groupAtlasUrl: XE => DE(mE(), (EE => EE.GROUP_ATLAS_PATHS[XE]), (() => EE.groupAtlasUrl(XE))),
+         particleItemUrl: uE => qE(mE(), (async () => {
+           const EE = await XE.e(51).then((() => XE(54869))).catch((() => null));
+           return (null === EE || void 0 === EE ? void 0 : EE.particleItemSprite(uE)) || null
+         }), (() => EE.particleItemUrl(uE))),
+         blockImageUrl: XE => qE(mE(), (async () => {
+           var EE, mE;
+           return null !== (EE = null === (mE = await UE()) || void 0 === mE ? void 0 : mE.blockImageName(XE)) && void 0 !== EE ? EE : null
+         }), (() => EE.blockImageUrl(XE)))
+       }
+     }
+ 
+     function UE() {
+       return (0, OE.m)().catch((() => null))
+     }
+ ... (151 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5-L25` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L4-L9) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L5-L25)

```diff
-   45303: ee => {
-     ee.exports = function(ee) {
-       return null != ee && null != ee.constructor && "function" === typeof ee.constructor.isBuffer && ee.constructor.isBuffer(ee)
-     }
-   },
-   45291: (ee, Pe, Ne) => {
-     var Me = Ne(45295),
-       qe = Ne(45301),
-       ye = Ne(45303);
-     Ne.g.__TYPEDARRAY_POOL || (Ne.g.__TYPEDARRAY_POOL = {
-       UINT8: qe([32, 0]),
-       UINT16: qe([32, 0]),
-       UINT32: qe([32, 0]),
-       INT8: qe([32, 0]),
-       INT16: qe([32, 0]),
-       INT32: qe([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   43801: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => AE,
+       e: () => eE,
+       g: () => ME,
+       k: () => cE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27-L82` → after: `L11-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L11-L19) · [Before (L27-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L27-L82)

```diff
-     var Ye = "undefined" !== typeof Uint8ClampedArray,
-       te = Ne.g.__TYPEDARRAY_POOL;
-     te.UINT8C || (te.UINT8C = qe([32, 0])), te.BUFFER || (te.BUFFER = qe([32, 0]));
-     var le = te.DATA,
-       se = te.BUFFER;
- 
-     function Qe(ee) {
-       if (ee) {
-         var Pe = ee.length || ee.byteLength,
-           Ne = Me.log2(Pe);
-         le[Ne].push(ee)
-       }
-     }
- 
-     function xe(ee) {
-       ee = Me.nextPow2(ee);
- ... (40 more removed lines; see GitHub link above)
+     const uE = 4,
+       OE = 1e4;
+     let pE = 0,
+       lE = 0,
+       UE = 0,
+       DE = 0,
+       qE = 0,
+       CE = !1;
+     const IE = [];
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L85-L223` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L22) · [Before (L85-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L85-L223)

```diff
-       return new DataView(xe(ee), 0, ee)
-     }
-     Pe.free = function(ee) {
-       if (ye(ee)) se[Me.log2(ee.length)].push(ee);
-       else {
-         if ("[object ArrayBuffer]" !== Object.prototype.toString.call(ee) && (ee = ee.buffer), !ee) return;
-         var Pe = ee.length || ee.byteLength,
-           Ne = 0 | Me.log2(Pe);
-         le[Ne].push(ee)
-       }
-     }, Pe.freeUint8 = Pe.freeUint16 = Pe.freeUint32 = Pe.freeInt8 = Pe.freeInt16 = Pe.freeInt32 = Pe.freeFloat32 = Pe.freeFloat = Pe.freeFloat64 = Pe.freeDouble = Pe.freeUint8Clamped = Pe.freeDataView = function(ee) {
-       Qe(ee.buffer)
-     }, Pe.freeArrayBuffer = Qe, Pe.freeBuffer = function(ee) {
-       se[Me.log2(ee.length)].push(ee)
-     }, Pe.malloc = function(ee, Pe) {
-       if (void 0 === Pe || "arraybuffer" === Pe) return xe(ee);
- ... (123 more removed lines; see GitHub link above)
+       IE.push(EE), LE()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L226-L241` → after: `L25-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L25-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L25-L37) · [Before (L226-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L226-L241)

```diff
-     function se(ee, Pe, Ne, Me) {
-       var te = ee.length,
-         se = Pe.length;
-       if (!(te <= 0 || se <= 0)) {
-         var Qe = ee[0].length >>> 1;
-         if (!(Qe <= 0)) {
-           var xe, Re = qe.mallocDouble(2 * Qe * te),
-             Le = qe.mallocInt32(te);
-           if ((te = le(ee, Qe, Re, Le)) > 0) {
-             if (1 === Qe && Me) ye.init(te), xe = ye.sweepComplete(Qe, Ne, 0, te, Re, Le, 0, te, Re, Le);
-             else {
-               var me = qe.mallocDouble(2 * Qe * se),
-                 he = qe.mallocInt32(se);
-               (se = le(Pe, Qe, me, he)) > 0 && (ye.init(te + se), xe = 1 === Qe ? ye.sweepBipartite(Qe, Ne, 0, te, Re, Le, 0, se, me, he) : Ye(Qe, Ne, Me, te, Re, Le, se, me, he), qe.free(me), qe.free(he))
-             }
-             qe.free(Re), qe.free(Le)
+     function LE() {
+       if (!CE) {
+         CE = !0;
+         try {
+           for (; qE < uE && IE.length > 0;) {
+             const EE = IE.shift();
+             qE++;
+             let mE = !1;
+             const XE = () => {
+                 mE || (mE = !0, clearTimeout(uE), qE--, LE())
+               },
+               uE = setTimeout(XE, OE);
+             EE(XE)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L243` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L39-L40) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L243)

```diff
-           return xe
+         } finally {
+           CE = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L249-L393` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L46-L47) · [Before (L249-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L249-L393)

```diff
-       Me.push([ee, Pe])
-     }
-   },
-   45323: (ee, Pe) => {
-     var Ne = "d",
-       Me = "ax",
-       qe = "fp",
-       ye = "es",
-       Ye = "rs",
-       te = "re",
-       le = "rb",
-       se = "bs",
-       Qe = "be",
-       xe = "bb",
-       Re = [Ne, Me, "vv", Ye, te, le, "ri", se, Qe, xe, "bi"];
- 
- ... (129 more removed lines; see GitHub link above)
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       pE += XE, lE += XE * EE, UE += XE * mE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L396-L412` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L50-L51) · [Before (L396-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L396-L412)

```diff
-     function Ke(ee, Pe, Ne, Me, qe, ye, Ye, te, le, se, Qe) {
-       var xe = 2 * ee,
-         Re = le * xe,
-         Le = se[Re + Pe];
-       ee: for (var me = qe, he = qe * xe; me < ye; ++me, he += xe) {
-         var ue = Ye[he + Pe],
-           He = Ye[he + Pe + ee];
-         if (!(Le < ue || He < Le) && (!Me || Le !== ue)) {
-           for (var Xe, de = te[me], Ve = Pe + 1; Ve < ee; ++Ve) {
-             ue = Ye[he + Ve], He = Ye[he + Ve + ee];
-             var Fe = se[Re + Ve],
-               Se = se[Re + Ve + ee];
-             if (He < Fe || Se < ue) continue ee
-           }
-           if (void 0 !== (Xe = Me ? Ne(Qe, de) : Ne(de, Qe))) return Xe
-         }
- ... (1 more removed lines; see GitHub link above)
+     function eE() {
+       DE++
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L415-L434` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L54-L59) · [Before (L415-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L415-L434)

```diff
-     function ze(ee, Pe, Ne, Me, qe, ye, Ye, te, le, se) {
-       var Qe = 2 * ee,
-         xe = te * Qe,
-         Re = le[xe + Pe];
-       ee: for (var Le = Me, me = Me * Qe; Le < qe; ++Le, me += Qe) {
-         var he = Ye[Le];
-         if (he !== se) {
-           var ue = ye[me + Pe],
-             He = ye[me + Pe + ee];
-           if (!(Re < ue || He < Re)) {
-             for (var Xe = Pe + 1; Xe < ee; ++Xe) {
-               ue = ye[me + Xe], He = ye[me + Xe + ee];
-               var de = le[xe + Xe],
-                 Ve = le[xe + Xe + ee];
-               if (He < de || Ve < ue) continue ee
-             }
- ... (4 more removed lines; see GitHub link above)
+     function AE() {
+       return {
+         keptImages: pE,
+         keptImageKiB: Math.round(lE / 1024),
+         keptDecodedKiB: Math.round(UE / 1024),
+         imageRedecodes: DE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L438-L482` → after: `L63-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L63-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L63-L80) · [Before (L438-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L438-L482)

```diff
-   45326: (ee, Pe, Ne) => {
-     ee.exports = function(ee, Pe, Ne, Ye, te, le) {
-       if (Ye <= Ne + 1) return Ne;
-       var se = Ne,
-         Qe = Ye,
-         xe = Ye + Ne >>> 1,
-         Re = 2 * ee,
-         Le = xe,
-         me = te[Re * xe + Pe];
-       for (; se < Qe;) {
-         if (Qe - se < qe) {
-           ye(ee, Pe, se, Qe, te, le), me = te[Re * xe + Pe];
-           break
-         }
-         var he = Qe - se,
-           ue = Math.random() * he + se | 0,
- ... (29 more removed lines; see GitHub link above)
+   43713: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => bE,
+       f: () => cE,
+       h: () => JE,
+       k: () => yE,
+       o: () => TE,
+       s: () => HE
+     });
+     var uE = XE(917),
+       OE = XE(25),
+       pE = XE(33),
+       lE = XE(5862),
+       UE = XE(1661),
+       DE = XE(38731),
+       qE = XE(1001),
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L484-L489` → after: `L82-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L82-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L82-L89) · [Before (L484-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L484-L489)

```diff
-     function ye(ee, Pe, Ne, Me, qe, ye) {
-       for (var Ye = 2 * ee, te = Ye * (Ne + 1) + Pe, le = Ne + 1; le < Me; ++le, te += Ye)
-         for (var se = qe[te], Qe = le, xe = Ye * (le - 1); Qe > Ne && qe[xe + Pe] > se; --Qe, xe -= Ye) {
-           for (var Re = xe, Le = xe + Ye, me = 0; me < Ye; ++me, ++Re, ++Le) {
-             var he = qe[Re];
-             qe[Re] = qe[Le], qe[Le] = he
+     function cE() {
+       var EE;
+       const mE = (0, lE.E)(),
+         XE = function(EE, mE) {
+           return {
+             sampleCount: EE.antiAliasing ? 4 : 1,
+             n: (0, lE.v)(EE.pixelScale, mE),
+             pixelated: (0, lE.r)(EE.pixelSmoothing)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L491-L551` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L91-L92) · [Before (L491-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L491-L551)

```diff
-           var ue = ye[Qe];
-           ye[Qe] = ye[Qe - 1], ye[Qe - 1] = ue
-         }
-     }
-   },
-   45328: ee => {
-     ee.exports = function(ee, Ne) {
-       var Me = "abcdef".split("").concat(Ne),
-         qe = [];
-       ee.indexOf("lo") >= 0 && qe.push("lo=e[k+n]");
-       ee.indexOf("hi") >= 0 && qe.push("hi=e[k+o]");
-       return Me.push(Pe.replace("_", qe.join()).replace("$", ee)), Function.apply(void 0, Me)
-     };
-     var Pe = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
-   },
-   45317: ee => {
- ... (45 more removed lines; see GitHub link above)
+         }(OE.e.get("clientEscMenuOptions"), mE);
+       return XE.sampleCount > 1 && (0, DE.c)() && (XE.sampleCount = 1), XE.n = null !== (EE = (0, DE.s)()) && void 0 !== EE ? EE : XE.n, uE.g.includes((0, CE.getSoftwareRenderer)()) && (XE.sampleCount = 1, XE.n = Math.max(XE.n, (0, lE.v)(IE.p.pixelScale, mE))), XE
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L554-L556` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L99-L100) · [Before (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L554-L556)

```diff
-     function le(ee, Pe, Ne, Me) {
-       var qe = Me[ee *= 2];
-       return qe < Pe || qe === Pe && Me[ee + 1] < Ne
+     function PE() {
+       for (const EE of eE) EE()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L559-L770` → after: `L103-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L103-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L103-L106) · [Before (L559-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L559-L770)

```diff
-     function se(ee, Qe, xe) {
-       var Re = (Qe - ee + 1) / 6 | 0,
-         Le = ee + Re,
-         me = Qe - Re,
-         he = ee + Qe >> 1,
-         ue = he - Re,
-         He = he + Re,
-         Xe = Le,
-         de = ue,
-         Ve = he,
-         Fe = He,
-         Se = me,
-         Ze = ee + 1,
-         je = Qe - 1,
-         Ke = 0;
-       te(Xe, de, xe) && (Ke = Xe, Xe = de, de = Ke), te(Fe, Se, xe) && (Ke = Fe, Fe = Se, Se = Ke), te(Xe, Ve, xe) && (Ke = Xe, Xe = Ve, Ve = Ke), te(de, Ve, xe) && (Ke = de, de = Ve, Ve = Ke), te(Xe, Fe, xe) && (Ke = Xe, Xe = Fe, Fe = Ke), te(Ve, Fe, xe) && (Ke = Ve, Ve = Fe, Fe … [truncated]
- ... (196 more removed lines; see GitHub link above)
+     function oE() {
+       if (null === LE) {
+         const EE = document.createElement("div");
+         EE.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", EE.setAttribute("aria-hidden", "true"), document.body.append(EE), ME = EE, LE = new lE.e(EE, PE)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1038-L1092` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L112-L114) · [Before (L1038-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1038-L1092)

```diff
-       return !!ee.constructor && "function" === typeof ee.constructor.isBuffer && ee.constructor.isBuffer(ee)
-     }
-     ee.exports = function(ee) {
-       return null != ee && (Pe(ee) || function(ee) {
-         return "function" === typeof ee.readFloatLE && "function" === typeof ee.slice && Pe(ee.slice(0, 0))
-       }(ee) || !!ee._isBuffer)
-     }
-   },
-   45366: (ee, Pe, Ne) => {
-     ee = Ne.nmd(ee);
-     var Me = "__lodash_hash_undefined__",
-       qe = 9007199254740991,
-       ye = "[object Arguments]",
-       Ye = "[object Boolean]",
-       te = "[object Date]",
-       le = "[object Function]",
- ... (39 more removed lines; see GitHub link above)
+       const mE = (0, lE.m)(),
+         [XE, uE] = oE().size(mE);
+       return (0, lE.j)(XE, uE, mE, EE.n)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1095-L1099` → after: `L117-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L117-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L117-L123) · [Before (L1095-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1095-L1099)

```diff
-     function re(ee, Pe, Ne, Me) {
-       var qe = -1,
-         ye = ee ? ee.length : 0;
-       for (Me && ye && (Ne = ee[++qe]); ++qe < ye;) Ne = Pe(Ne, ee[qe], qe, ee);
-       return Ne
+     function TE(EE) {
+       var mE, XE, uE, OE;
+       const pE = (0, lE.m)(),
+         [DE, qE] = oE().size(pE);
+       if (DE <= 0 || qE <= 0) return null;
+       const CE = (0, lE.j)(DE, qE, pE, cE().n);
+       return (0, lE.h)(EE, CE), EE.style.left = `${null!==(mE=null===(XE=AE)||void 0===XE?void 0:XE.rect.left)&&void 0!==mE?mE:0}px`, EE.style.top = `${null!==(uE=null===(OE=AE)||void 0===OE?void 0:OE.rect.top)&&void 0!==uE?uE:0}px`, (0, UE.mb)(EE.style, AE), CE
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1103-L1107` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L127) · [Before (L1103-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1103-L1107)

```diff
-       var Pe = !1;
-       if (null != ee && "function" != typeof ee.toString) try {
-         Pe = !!(ee + "")
-       } catch (Ne) {}
-       return Pe
+       AE = EE, oE(), (0, UE.hb)(ME.style, EE, ""), PE()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1110-L1115` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L130-L131) · [Before (L1110-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1110-L1115)

```diff
-     function Ce(ee) {
-       var Pe = -1,
-         Ne = Array(ee.size);
-       return ee.forEach((function(ee, Me) {
-         Ne[++Pe] = [Me, ee]
-       })), Ne
+     function bE(EE, mE) {
+       EE.style.imageRendering = (0, lE.H)(mE.pixelated)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1119-L1120` → after: `L135-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L135-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L135-L141) · [Before (L1119-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1119-L1120)

```diff
-       return function(Ne) {
-         return ee(Pe(Ne))
+       const XE = (0, pE.q)("appManagerUpdated|clientEscMenuOptions", (() => {
+           bE(EE, cE()), mE()
+         })),
+         uE = (0, DE.B)(mE),
+         OE = (0, qE.u)(mE);
+       return oE(), eE.add(mE), () => {
+         XE(), uE(), OE(), eE.delete(mE)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1123-L1129` → after: `L144-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L144-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L144-L169) · [Before (L1123-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1123-L1129)

```diff
- 
-     function Ie(ee) {
-       var Pe = -1,
-         Ne = Array(ee.size);
-       return ee.forEach((function(ee) {
-         Ne[++Pe] = ee
-       })), Ne
+   },
+   43797: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => IE,
+       g: () => hE,
+       i: () => cE,
+       k: () => RE,
+       l: () => eE,
+       n: () => sE,
+       q: () => iE,
+       r: () => fE,
+       s: () => KE,
+       w: () => SE
+     });
+     var uE = XE(3375),
+       OE = XE(5828),
+ ... (10 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1131-L1172` → after: `L171-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L171-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L171-L183) · [Before (L1131-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1131-L1172)

```diff
-     var ie = Array.prototype,
-       Oe = Function.prototype,
-       ce = Object.prototype,
-       ae = we["__core-js_shared__"],
-       be = function() {
-         var ee = /[^.]+$/.exec(ae && ae.keys && ae.keys.IE_PROTO || "");
-         return ee ? "Symbol(src)_1." + ee : ""
-       }(),
-       eP = Oe.toString,
-       PP = ce.hasOwnProperty,
-       NP = ce.toString,
-       MP = RegExp("^" + eP.call(PP).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
-       qP = oe ? we.Jx : void 0,
-       yP = we.Symbol,
-       YP = we.Uint8Array,
-       tP = fe(Object.getPrototypeOf, Object),
- ... (26 more removed lines; see GitHub link above)
+     async function cE(EE) {
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uE.F,
+         XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return AE(await LE(EE, mE), "string" === typeof EE ? EE : null, XE)
+     }
+     async function LE(EE, mE) {
+       if ("string" !== typeof EE) return EE;
+       try {
+         return await mE(EE)
+       } catch (XE) {
+         throw new IE("fetch", EE, {
+           cause: XE
+         })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1175-L1181` → after: `L186-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L186-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L186-L208) · [Before (L1175-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1175-L1181)

```diff
- 
-     function kP(ee) {
-       var Pe = -1,
-         Ne = ee ? ee.length : 0;
-       for (this.clear(); ++Pe < Ne;) {
-         var Me = ee[Pe];
-         this.set(Me[0], Me[1])
+     let ME = null;
+ 
+     function eE(EE) {
+       ME = EE
+     }
+     async function AE(EE, mE, XE) {
+       const uE = ME,
+         OE = null === uE ? 0 : performance.now();
+       let pE, lE = 0;
+       try {
+         const mE = new Blob([EE.slice()], {
+             type: "image/png"
+           }),
+           OE = createImageBitmap(mE, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+ ... (7 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1186-L1190` → after: `L234-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L234-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L234-L238) · [Before (L1186-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1186-L1190)

```diff
-       var Pe = -1,
-         Ne = ee ? ee.length : 0;
-       for (this.clear(); ++Pe < Ne;) {
-         var Me = ee[Pe];
-         this.set(Me[0], Me[1])
+       var mE;
+       if (PE = EE, null !== EE) {
+         null === (mE = EE.L_) || void 0 === mE || mE.call(EE, QE);
+         for (const [mE, XE] of oE) jE(EE, mE, XE);
+         oE.clear()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1194-L1195` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L242-L243) · [Before (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1194-L1195)

```diff
-     function JP(ee) {
-       this.__data__ = new kP(ee)
+     function jE(EE, mE, XE) {
+       TE.has(mE) && void 0 !== EE.o_ ? EE.o_(mE, XE) : EE.M_(mE, XE)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1199-L1212` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L247) · [Before (L1199-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1199-L1212)

```diff
-       var Ne = IP(ee) || function(ee) {
-           return function(ee) {
-             return function(ee) {
-               return !!ee && "object" == typeof ee
-             }(ee) && iP(ee)
-           }(ee) && PP.call(ee, "callee") && (!sP.call(ee, "callee") || NP.call(ee) == ye)
-         }(ee) ? function(ee, Pe) {
-           for (var Ne = -1, Me = Array(ee); ++Ne < ee;) Me[Ne] = Pe(Ne);
-           return Me
-         }(ee.length, String) : [],
-         Me = Ne.length,
-         qe = !!Me;
-       for (var Ye in ee) !Pe && !PP.call(ee, Ye) || qe && ("length" == Ye || rP(Ye, Me)) || Ne.push(Ye);
-       return Ne
+       PE ? jE(PE, EE, mE) : oE.set(EE, mE)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1215-L1223` → after: `L250-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L250-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L250-L262) · [Before (L1215-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1215-L1223)

```diff
-     function pP(ee, Pe, Ne) {
-       var Me = ee[Pe];
-       PP.call(ee, Pe) && fP(Me, Ne) && (void 0 !== Ne || Pe in ee) || (ee[Pe] = Ne)
-     }
- 
-     function AP(ee, Pe) {
-       for (var Ne = ee.length; Ne--;)
-         if (fP(ee[Ne][0], Pe)) return Ne;
-       return -1
+     function QE(EE) {
+       const mE = TE.get(EE);
+       void 0 === mE || mE.decoding || (mE.decoding = !0, (0, lE.k)((XE => {
+         TE.get(EE) === mE ? function(EE, mE, XE) {
+           AE(mE.bytes, mE.url, mE.orientation).then((uE => {
+             mE.decoding = !1, XE(), TE.get(EE) === mE ? (mE.failures = 0, (0, lE.e)(), zE(EE, uE)) : uE.close()
+           }), (uE => {
+             mE.decoding = !1, XE(), mE.failures++, 1 === mE.failures && console.warn(`shellImages: decoding image ${EE} again failed; trying again until it decodes`, uE), setTimeout((() => {
+               QE(EE)
+             }), Math.min(qE * 2 ** (mE.failures - 1), CE))
+           }))
+         }(EE, mE, XE) : XE()
+       })))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1226` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L265) · [Before (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1226)

```diff
-     function nP(ee, Pe, Ne, Me, qe, Le, Xe) {
+     function SE() {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1228-L1331` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L267) · [Before (L1228-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1228-L1331)

```diff
-       if (Me && (ve = Le ? Me(ee, qe, Le, Xe) : Me(ee)), void 0 !== ve) return ve;
-       if (!aP(ee)) return ee;
-       var pe = IP(ee);
-       if (pe) {
-         if (ve = function(ee) {
-             var Pe = ee.length,
-               Ne = ee.constructor(Pe);
-             Pe && "string" == typeof ee[0] && PP.call(ee, "index") && (Ne.index = ee.index, Ne.input = ee.input);
-             return Ne
-           }(ee), !Pe) return function(ee, Pe) {
-           var Ne = -1,
-             Me = ee.length;
-           Pe || (Pe = Array(Me));
-           for (; ++Ne < Me;) Pe[Ne] = ee[Ne];
-           return Pe
-         }(ee, ve)
- ... (88 more removed lines; see GitHub link above)
+       return "function" === typeof(null === (EE = PE) || void 0 === EE ? void 0 : EE.SmE)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1334-L1336` → after: `L270-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L270-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L270-L274) · [Before (L1334-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1334-L1336)

```diff
-     function UP(ee) {
-       return !(!aP(ee) || (Pe = ee, be && be in Pe)) && (cP(ee) || Be(ee) ? MP : ve).test(CP(ee));
-       var Pe
+     function iE(EE, mE, XE) {
+       const uE = PE;
+       if (void 0 === (null === uE || void 0 === uE ? void 0 : uE.SmE)) return null;
+       const OE = JE++;
+       return uE.SmE(OE, mE, XE, EE), OE
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1340-L1341` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L278-L279) · [Before (L1340-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1340-L1341)

```diff
-       var Pe = new ee.constructor(ee.byteLength);
-       return new YP(Pe).set(new YP(ee)), Pe
+       const mE = JE++;
+       return zE(mE, EE), mE
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1343-L1349` → after: `L281-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L281-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L281-L342) · [Before (L1343-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1343-L1349)

```diff
- 
-     function EP(ee, Pe, Ne, Me) {
-       Ne || (Ne = {});
-       for (var qe = -1, ye = Pe.length; ++qe < ye;) {
-         var Ye = Pe[qe],
-           te = Me ? Me(Ne[Ye], ee[Ye], Ye, Ne, ee) : void 0;
-         pP(Ne, Ye, void 0 === te ? ee[Ye] : te)
+     async function RE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uE.F,
+         OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
+         pE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (pE && "string" === typeof mE && function() {
+           if (null === HE) {
+             if ("undefined" === typeof window) return !1;
+             let EE = new URLSearchParams(window.location.search).get("labAtlasReuse");
+             if (null === EE) try {
+               EE = window.localStorage.getItem("labAtlasReuse")
+             } catch {}
+             HE = "off" !== EE
+           }
+           return HE
+         }()) {
+         const uE = function(EE, mE, XE, uE) {
+ ... (46 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1355-L1444` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L347-L348) · [Before (L1355-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1355-L1444)

```diff
-       var Ne = ee.__data__;
-       return function(ee) {
-         var Pe = typeof ee;
-         return "string" == Pe || "number" == Pe || "symbol" == Pe || "boolean" == Pe ? "__proto__" !== ee : null === ee
-       }(Pe) ? Ne["string" == typeof Pe ? "string" : "hash"] : Ne.map
-     }
- 
-     function oP(ee, Pe) {
-       var Ne = function(ee, Pe) {
-         return null == ee ? void 0 : ee[Pe]
-       }(ee, Pe);
-       return UP(Ne) ? Ne : void 0
-     }
-     WP.prototype.clear = function() {
-       this.__data__ = dP ? dP(null) : {}
-     }, WP.prototype.delete = function(ee) {
- ... (74 more removed lines; see GitHub link above)
+       const XE = bE.get(mE);
+       void 0 !== XE && (!XE.holders.delete(EE) || XE.holders.size > 0) || gE(mE)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1448-L1456` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L352-L353) · [Before (L1448-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1448-L1456)

```diff
-       if (null != ee) {
-         try {
-           return eP.call(ee)
-         } catch (Pe) {}
-         try {
-           return ee + ""
-         } catch (Pe) {}
-       }
-       return ""
+       const mE = bE.get(EE);
+       void 0 !== mE && mE.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${EE} is shared: releaseHeldImage releases it once its last holder does`) : gE(EE)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1482-L1484` → after: `L357-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L357-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/340.js#L357-L366) · [Before (L1482-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/340.js#L1482-L1484)

```diff
-       return null != ee && function(ee) {
-         return "number" == typeof ee && ee > -1 && ee % 1 == 0 && ee <= qe
-       }(ee.length) && !cP(ee)
+       var mE;
+       const XE = bE.get(EE);
+       void 0 !== XE && (bE.delete(EE), yE.get(XE.key) === XE && yE.delete(XE.key)),
+         function(EE) {
+           const mE = TE.get(EE);
+           void 0 !== mE && (TE.delete(EE), (0, lE.g)(mE.bytes.byteLength, mE.decodedBytes, -1))
+         }(EE);
+       const uE = oE.get(EE);
+       if (uE) return uE.close(), void oE.delete(EE);
+       null === (mE = PE) || void 0 === mE || mE.J_(EE)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L4)

```diff
-   43286: (ee, Pe, Ne) => {
+   43756: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L6-L9` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L6-L7) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L6-L9)

```diff
-       d: () => te,
-       h: () => he,
-       k: () => se,
-       o: () => le
+       e: () => OE,
+       i: () => pE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L11-L206` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L9) · [Before (L11-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L11-L206)

```diff
-     var Me = Ne(43055),
-       qe = Ne(42956),
-       ye = Ne(43218),
-       Ye = Ne(43096);
-     class te {
-       get zC() {
-         return this._isDisposed
-       }
-       constructor(ee, Pe, Ne) {
-         let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           ye = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           te = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           le = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           se = arguments.length > 7 ? arguments[7] : void 0,
-           Qe = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Ye.c)(), ee && ee.W4 ? this._engine = ee.W4().IH() : this._engine = ee, this._updatable = Ne, this._instanced = te, this._divisor = se || 1, this._label = Qe, Pe instanceof Me.d ? (this._data = null, this._buffer = Pe) … [truncated]
- ... (180 more removed lines; see GitHub link above)
+     let uE = Number.NEGATIVE_INFINITY;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L208-L219` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L11-L12) · [Before (L208-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L208-L219)

```diff
-     function Qe(ee) {
-       return ee instanceof Int8Array ? le.BYTE : ee instanceof Uint8Array ? le.UNSIGNED_BYTE : ee instanceof Int16Array ? le.SHORT : ee instanceof Uint16Array ? le.UNSIGNED_SHORT : ee instanceof Int32Array ? le.INT : ee instanceof Uint32Array ? le.UNSIGNED_INT : le.FLOAT
-     }
- 
-     function xe(ee) {
-       return (0, ye.q)(ee)
-     }
- 
-     function Re(ee, Pe, Ne, Me, qe, Ye, te, le) {
-       (0, ye.g)(ee, Pe, Ne, Me, qe, Ye, te, ((ee, Pe) => {
-         for (let Ne = 0; Ne < Me; Ne++) le(ee[Ne], Pe + Ne)
-       }))
+     function OE() {
+       uE = performance.now()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L222-L223` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L15-L16) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L222-L223)

```diff
-     function Le(ee, Pe, Ne, Me, qe, Ye, te, le) {
-       return (0, ye.n)(ee, Pe, Ne, Me, qe, Ye, te, le)
+     function pE(EE, mE) {
+       return mE - uE <= EE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L225-L229` → after: `L18-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L18-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L18-L32) · [Before (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L225-L229)

```diff
-     le._Counter = 0, le.BYTE = 5120, le.UNSIGNED_BYTE = 5121, le.SHORT = 5122, le.UNSIGNED_SHORT = 5123, le.INT = 5124, le.UNSIGNED_INT = 5125, le.FLOAT = 5126, le.HALF_FLOAT = 5131, le.PositionKind = "position", le.NormalKind = "normal", le.TangentKind = "tangent", le.UVKind = " … [truncated]
-     let me = !1;
- 
-     function he() {
-       me || (me = !0, le.DeduceStride = se, le.GetDataType = Qe, le.GetTypeByteLength = xe, le.ForEach = Re, le.GetFloatData = Le)
+   },
+   43720: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => uE
+     });
+     const uE = {
+       stop: () => uE,
+       fade: () => uE,
+       rate: () => uE,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => uE,
+       setPannerAttr: () => uE,
+       setPosition: () => uE,
+       setMuffle: () => uE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L232` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L35) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L232)

```diff
-   43218: (ee, Pe, Ne) => {
+   43759: (EE, mE, XE) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L235-L239` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L38-L39) · [Before (L235-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L235-L239)

```diff
-       g: () => le,
-       j: () => Re,
-       n: () => se,
-       q: () => te,
-       r: () => Qe
+       d: () => qE,
+       f: () => DE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L241-L273` → after: `L41-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L41-L45) · [Before (L241-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L241-L273)

```diff
-     var Me = Ne(42956),
-       qe = Ne(43220);
- 
-     function ye(ee, Pe, Ne, Me) {
-       switch (Pe) {
-         case 5120: {
-           let Pe = ee.getInt8(Ne);
-           return Me && (Pe = Math.max(Pe / 127, -1)), Pe
-         }
-         case 5121: {
-           let Pe = ee.getUint8(Ne);
-           return Me && (Pe /= 255), Pe
-         }
-         case 5122: {
-           let Pe = ee.getInt16(Ne, !0);
-           return Me && (Pe = Math.max(Pe / 32767, -1)), Pe
- ... (17 more removed lines; see GitHub link above)
+     var uE = XE(7849),
+       OE = XE(4218),
+       pE = XE(7710);
+     let lE = !1,
+       UE = !1;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L275-L302` → after: `L47-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L47-L52) · [Before (L275-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L275-L302)

```diff
-     function Ye(ee, Pe, Ne, Me, ye) {
-       switch (Pe) {
-         case 5120:
-           Me && (ye = Math.round(127 * ye)), ee.setInt8(Ne, ye);
-           break;
-         case 5121:
-           Me && (ye = Math.round(255 * ye)), ee.setUint8(Ne, ye);
-           break;
-         case 5122:
-           Me && (ye = Math.round(32767 * ye)), ee.setInt16(Ne, ye, !0);
-           break;
-         case 5123:
-           Me && (ye = Math.round(65535 * ye)), ee.setUint16(Ne, ye, !0);
-           break;
-         case 5131:
-           ee.setUint16(Ne, (0, qe.j)(ye), !0);
- ... (12 more removed lines; see GitHub link above)
+     function DE(EE) {
+       lE = !0;
+       try {
+         EE()
+       } finally {
+         lE = !1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L306` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L56-L57) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L306)

```diff
-     function te(ee) {
+     function qE(EE, mE) {
+       if (lE) return !1;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L308-L318` → after: `L59-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L59-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L59-L68) · [Before (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L308-L318)

```diff
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
+         case uE.Z.MouseDown:
+         case uE.Z.MouseUp:
+         case uE.Z.TouchStart:
+         case uE.Z.TouchEnd:
+         case uE.Z.TouchCancel:
+         case uE.Z.TouchButton:
+           return !0;
+         case uE.Z.KeyDown:
+         case uE.Z.KeyUp:
+           return 0 === (mE & OE.g.Repeat) && !(0, pE.f)(document.activeElement);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L320-L420` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L70) · [Before (L320-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L320-L420)

```diff
-           throw new Error(`Invalid type '${ee}'`)
-       }
-     }
- 
-     function le(ee, Pe, Ne, Me, qe, le, se, Qe) {
-       const xe = new Array(Me),
-         Re = new Array(Me);
-       if (ee instanceof Array) {
-         let qe = Pe / 4;
-         const ye = Ne / 4;
-         for (let Pe = 0; Pe < le; Pe += Me) {
-           for (let Pe = 0; Pe < Me; Pe++) xe[Pe] = Re[Pe] = ee[qe + Pe];
-           Qe(Re, Pe);
-           for (let Pe = 0; Pe < Me; Pe++) xe[Pe] !== Re[Pe] && (ee[qe + Pe] = Re[Pe]);
-           qe += ye
-         }
- ... (85 more removed lines; see GitHub link above)
+           return !1
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L447-L1379` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L75-L77) · [Before (L447-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L447-L1379)

```diff
-       const Pe = ee.buffer;
-       if (Pe instanceof ArrayBuffer) return ee;
-       const Ne = new ArrayBuffer(ee.byteLength);
-       return new Uint8Array(Ne).set(new Uint8Array(Pe, ee.byteOffset, ee.byteLength)), Ne
-     }
-   },
-   43055: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Me
-     });
-     class Me {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = Me._Counter++
- ... (917 more removed lines; see GitHub link above)
+       UE || (UE = !0, queueMicrotask((() => {
+         UE = !1, EE()
+       })))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1594` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L80) · [Before (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L1594)

```diff
-   43440: (ee, Pe, Ne) => {
+   43861: (EE, mE, XE) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1598-L1804` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L84) · [Before (L1598-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L1598-L1804)

```diff
-     class Me {
-       constructor(ee, Pe, Ne) {
-         this.bu = ee, this.bv = Pe, this.distance = Ne, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
-       }
-     }
-   },
-   43281: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => ye
-     });
-     var Me = Ne(43110),
-       qe = Ne(43286);
-     class ye {
-       constructor() {
-         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
-       }
- ... (191 more removed lines; see GitHub link above)
+     const uE = 2e3
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1806` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L86) · [Before (L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L1806)

```diff
-   43446: (ee, Pe, Ne) => {
+   43864: (EE, mE, XE) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1808` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L88-L90) · [Before (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L1808)

```diff
-       b: () => xe
+       c: () => lE,
+       d: () => pE,
+       g: () => OE
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1810-L1870` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L92-L95) · [Before (L1810-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L1810-L1870)

```diff
-     var Me = Ne(43119),
-       qe = Ne(43110),
-       ye = Ne(43451);
-     class Ye {
-       constructor(ee, Pe, Ne) {
-         this.center = qe.q.Zero(), this.centerWorld = qe.q.Zero(), this.minimum = qe.q.Zero(), this.maximum = qe.q.Zero(), this.reConstruct(ee, Pe, Ne)
-       }
-       reConstruct(ee, Pe, Ne) {
-         this.minimum.hC(ee), this.maximum.hC(Pe);
-         const Me = qe.q.Distance(ee, Pe);
-         Pe.addToRef(ee, this.center).scaleInPlace(.5), this.radius = .5 * Me, this._update(Ne || qe.c.IdentityReadOnly)
-       }
-       scale(ee) {
-         const Pe = Ye._TmpVector3,
-           Ne = this.maximum.subtractToRef(this.minimum, Pe[0]),
-           Me = Ne.length();
- ... (45 more removed lines; see GitHub link above)
+     let uE = null;
+ 
+     function OE(EE) {
+       uE = EE
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1872-L1954` → after: `L97-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L97-L99) · [Before (L1872-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L1872-L1954)

```diff
-     Ye._TmpVector3 = (0, Me.c)(3, qe.q.Zero);
-     const te = {
-         min: 0,
-         max: 0
-       },
-       le = {
-         min: 0,
-         max: 0
-       },
-       se = (ee, Pe, Ne) => {
-         const Me = qe.q.Dot(Pe.centerWorld, ee),
-           ye = Math.abs(qe.q.Dot(Pe.directions[0], ee)) * Pe.extendSize.x + Math.abs(qe.q.Dot(Pe.directions[1], ee)) * Pe.extendSize.y + Math.abs(qe.q.Dot(Pe.directions[2], ee)) * Pe.extendSize.z;
-         Ne.min = Me - ye, Ne.max = Me + ye
-       },
-       Qe = (ee, Pe, Ne) => (se(ee, Pe, te), se(ee, Ne, le), !(te.min > le.max || le.min > te.max));
-     class xe {
- ... (67 more removed lines; see GitHub link above)
+ 
+     function pE(EE) {
+       uE === EE && (uE = null)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1966-L1986` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L103-L104) · [Before (L1966-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L1966-L1986)

```diff
-       qe || (qe = !0, Me.d.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, Me.d.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, Me.d.prototype.createRenderPassId = function(ee) {
-         const Pe = ++Me.d._RenderPassIdCounter;
-         return this._renderPassNames[Pe] = ee ?? "NONAME", Pe
-       }, Me.d.prototype.releaseRenderPassId = function(ee) {
-         this._renderPassNames[ee] = void 0;
-         for (let Pe = 0; Pe < this.scenes.length; ++Pe) {
-           const Ne = this.scenes[Pe];
-           for (let Pe = 0; Pe < Ne.meshes.length; ++Pe) {
-             const Me = Ne.meshes[Pe];
-             if (Me._releaseRenderPassId(ee), Me.FW)
-               for (let Pe = 0; Pe < Me.FW.length; ++Pe) {
-                 Me.FW[Pe]._removeDrawWrapper(ee)
- ... (5 more removed lines; see GitHub link above)
+       var EE;
+       null === (EE = uE) || void 0 === EE || EE()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1989-L2009` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L107-L110) · [Before (L1989-L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L1989-L2009)

```diff
-   43091: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => ye
-     });
-     var Me = Ne(42946);
-     let qe = !1;
- 
-     function ye() {
-       qe || (qe = !0, Me.ThinEngine.prototype.setAlphaMode = function(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this._alphaMode[Ne] === ee) {
-           if (!Pe) {
-             const Pe = 0 === ee;
-             this.depthCullingState.depthMask !== Pe && (this.depthCullingState.depthMask = Pe)
-           }
- ... (5 more removed lines; see GitHub link above)
+   43723: (EE, mE, XE) => {
+     function uE(EE, mE) {
+       if (!Object.prototype.hasOwnProperty.call(EE, mE)) throw new TypeError("attempted to use private field on non-instance");
+       return EE
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L2012` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L116) · [Before (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L2012)

```diff
-   43096: (ee, Pe, Ne) => {
+   43730: (EE, mE, XE) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L2016-L2640` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L120) · [Before (L2016-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L2016-L2640)

```diff
-     var Me = Ne(42946);
-     let qe = !1;
- 
-     function ye() {
-       qe || (qe = !0, Me.ThinEngine.prototype.updateDynamicIndexBuffer = function(ee, Pe) {
-         let Ne;
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(ee), Ne = ee.is32Bits ? Pe instanceof Uint32Array ? Pe : new Uint32Array(Pe) : Pe instanceof Uint16Array ? Pe : new Uint16Array(Pe), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Ne, … [truncated]
-       }, Me.ThinEngine.prototype.updateDynamicVertexBuffer = function(ee, Pe, Ne, Me) {
-         this.bindArrayBuffer(ee), void 0 === Ne && (Ne = 0);
-         const qe = Pe.byteLength || Pe.length;
-         void 0 === Me || Me >= qe && 0 === Ne ? Pe instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Ne, new Float32Array(Pe)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Ne, Pe) : Pe instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Ne, new Floa … [truncated]
-       })
-     }
-   },
-   43104: (ee, Pe, Ne) => {
-     var Me = Ne(42931),
- ... (609 more removed lines; see GitHub link above)
+     var uE = 0;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L2643-L30408` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/341.js#L123) · [Before (L2643-L30408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/341.js#L2643-L30408)

```diff
-       ee.processor && ee.processor.initializeShaders && ee.processor.initializeShaders(ee.processingContext)
-     }
- 
-     function Ze(ee, Pe, Ne, Me) {
-       Pe.processor?.preProcessShaderCode && (ee = Pe.processor.preProcessShaderCode(ee, Pe.isFragment)), ve(ee, Pe, (ee => {
-         Pe.processCodeAfterIncludes && (ee = Pe.processCodeAfterIncludes(Pe.isFragment ? "fragment" : "vertex", ee, Pe.defines));
-         const qe = function(ee, Pe, Ne) {
-           let Me = function(ee, Pe) {
-             if (Pe.processor?.noPrecision) return ee;
-             const Ne = Pe.shouldUseHighPrecisionShader; - 1 === ee.indexOf("precision highp float") ? ee = Ne ? "precision highp float;\n" + ee : "precision mediump float;\n" + ee : Ne || (ee = ee.replace("precision highp float", "precision mediump float"));
-             return ee
-           }(ee, Pe);
-           if (!Pe.processor) return Me;
-           if (0 === Pe.processor.shaderLanguage && -1 !== Me.indexOf("#version 3") && (Me = Me.replace("#version 300 es", ""), !Pe.processor.parseGLES3)) return Me;
-           const qe = Pe.defines,
-             ye = Je(Pe, Ne);
- ... (27750 more removed lines; see GitHub link above)
+       return "__private_" + uE++ + "_" + EE
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/342.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/342.js#L4)

```diff
-   43358: (ee, Pe, Ne) => {
+   43876: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/342.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/342.js#L6)

```diff
-       e: () => ze
+       e: () => cE,
+       h: () => DE,
+       l: () => CE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8-L753` → after: `L10-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L10-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/342.js#L10-L46) · [Before (L8-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/342.js#L8-L753)

```diff
-     var Me = Ne(43148),
-       qe = Ne(43155),
-       ye = Ne(43110),
-       Ye = Ne(43362),
-       te = Ne(43404),
-       le = Ne(43327),
-       se = Ne(43243);
-     let Qe = (() => {
-       var ee;
-       let Pe, Ne, Ye, te, Qe, xe, Re, Le, me, he, ue, He = [],
-         Xe = [],
-         de = [],
-         Ve = [],
-         Fe = [],
-         Se = [],
-         Ze = [],
- ... (730 more removed lines; see GitHub link above)
+     var uE = XE(2633),
+       OE = XE(1652),
+       pE = XE(43546),
+       lE = XE(43553),
+       UE = XE(43571);
+     const DE = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(EE) {
+         const mE = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const uE of EE.hE) {
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L755-L798` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/342.js#L48) · [Before (L755-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/342.js#L755-L798)

```diff
-       }, (() => {
-         const ye = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Pe = [(0, qe.K)()], Ne = [(0, qe.K)()], (0, Me.j)(null, null, Pe, {
-           kind: "field",
-           name: "touchAngularSensibility",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "touchAngularSensibility" in ee,
-             get: ee => ee.touchAngularSensibility,
-             set: (ee, Pe) => {
-               ee.touchAngularSensibility = Pe
-             }
-           },
-           metadata: ye
-         }, Ye, te), (0, Me.j)(null, null, Ne, {
- ... (28 more removed lines; see GitHub link above)
+         return mE
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L800-L802` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/342.js#L50-L51) · [Before (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/342.js#L800-L802)

```diff
-       addMouse() {
-         let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this._mouseInput || (this._mouseInput = new Le(ee), this.add(this._mouseInput)), this
+       has(EE) {
+         return this.members.has(EE)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L804-L805` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/342.js#L53-L54) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/342.js#L804-L805)

```diff
-       removeMouse() {
-         return this._mouseInput && this.remove(this._mouseInput), this
+       ids() {
+         return [...this.members.keys()]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L807-L808` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/342.js#L56-L58) · [Before (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/342.js#L807-L808)

```diff
-       addMouseWheel() {
-         return this._mouseWheelInput || (this._mouseWheelInput = new He, this.add(this._mouseWheelInput)), this
+       getName(EE) {
+         var mE, XE;
+         return null !== (mE = null === (XE = this.members.get(EE)) || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : void 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L810-L811` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/342.js#L60-L62) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/342.js#L810-L811)

```diff
-       removeMouseWheel() {
-         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       getSettings(EE) {
+         var mE;
+         return null === (mE = this.members.get(EE)) || void 0 === mE ? void 0 : mE.settings
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L813-L814` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/342.js#L64-L66) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/342.js#L813-L814)

```diff
-       addTouch() {
-         return this.add(new Xe), this
+       getSetting(EE, mE) {
+         var XE;
+         return null === (XE = this.members.get(EE)) || void 0 === XE ? void 0 : XE.settings[mE]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L817` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/342.js#L69) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/342.js#L817)

```diff
-         super.clear(), this._mouseInput = null
+         this.members.clear()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1057-L1475` → after: `L72-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/342.js#L72-L75) · [Before (L1057-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/342.js#L1057-L1475)

```diff
-     class He extends Re.e {
-       constructor(ee, Pe, Ne) {
-         let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-         super(ee, Pe, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this. … [truncated]
-           needAlphaBlending: !1,
-           needAlphaTesting: !1,
-           attributes: ["position", "normal", "uv"],
-           uniforms: ["worldViewProjection"],
-           uniformBuffers: [],
-           samplers: [],
-           externalTextures: [],
-           samplerObjects: [],
-           storageBuffers: [],
-           defines: [],
-           useClipPlane: !1,
-           ...Me
- ... (403 more removed lines; see GitHub link above)
+     let qE = {};
+ 
+     function CE(EE) {
+       return qE[EE]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1477-L1495` → after: `L77-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L77-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/342.js#L77-L127) · [Before (L1477-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/342.js#L1477-L1495)

```diff
-     He.SnippetUrl = "https://snippet.babylonjs.com";
-     var Xe, de, Ve = Ne(43e3);
-     class Fe extends ye.d {
-       _isShaderMaterial(ee) {
-         return !!ee && "ShaderMaterial" === ee.getClassName()
-       }
-       constructor(ee) {
-         let Pe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           ye = arguments.length > 5 ? arguments[5] : void 0,
-           Ye = arguments.length > 6 ? arguments[6] : void 0,
-           te = arguments.length > 7 ? arguments[7] : void 0;
-         super(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Pe, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = ye, this.useVertexAlpha = Ye, this.color = new  … [truncated]
-         const le = {
-           attributes: [qe.o.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
- ... (3 more removed lines; see GitHub link above)
+     const IE = new OE.c;
+ 
+     function cE(EE) {
+       return IE.add(EE)
+     }
+ 
+     function LE(EE) {
+       IE.callEach(EE, "a roster listener")
+     }(0, UE.o)(pE.db, (EE => {
+       const mE = (0, lE.f)(pE.db, EE);
+       if (void 0 === mE) return;
+       const XE = mE.hE.some((EE => {
+           let {
+             jE: mE,
+             zE: XE
+           } = EE;
+ ... (35 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1497-L1565` → after: `L129-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L129-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/342.js#L129-L132) · [Before (L1497-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/342.js#L1497-L1565)

```diff
-         if (this.useVertexAlpha ? le.defines.push("#define VERTEXALPHA") : le.needAlphaBlending = !1, this.useVertexColor ? (le.defines.push("#define VERTEXCOLOR"), le.attributes.push(qe.o.ColorKind)) : (le.uniforms.push("color"), this._color4 = new Me.f), te) this.material = te;
-         else {
-           this.W4().IH().isWebGPU && !Fe.ForceGLSL && (this._shaderLanguage = 1), le.shaderLanguage = this._shaderLanguage, le.extraInitializationsAsync = async () => {
-             1 === this._shaderLanguage ? await Promise.all([Ne.e(404).then((() => Ne(55983))), Ne.e(407).then((() => Ne(55988)))]) : await Promise.all([Ne.e(394).then((() => Ne(55997))), Ne.e(397).then((() => Ne(56005)))])
-           };
-           const ee = new He("colorShader", this.W4(), "color", le, !1);
-           ee.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(ee)
-         }
-       }
-       getClassName() {
-         return "LinesMesh"
-       }
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
-       }
-       set material(ee) {
- ... (53 more removed lines; see GitHub link above)
+         LE({
+           kind: "cosmetics",
+           updates: mE
+         })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1567-L1569` → after: `L134-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L134-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/342.js#L134-L190) · [Before (L1567-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/342.js#L1567-L1569)

```diff
-       static Parse(ee, Pe) {
-         const Ne = new Fe(ee.name, Pe);
-         return Ne.color = Me.d.FromArray(ee.color), Ne.alpha = ee.alpha, Ne
+     })), (0, UE.g)((() => {
+       DE.clear(), qE = {}, uE.b.clear(), LE({
+         kind: "reset",
+         resume: !1
+       })
+     })), (0, UE.k)((() => {
+       DE.clear(), LE({
+         kind: "reset",
+         resume: !0
+       })
+     }))
+   },
+   54806: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       packetTapSource: () => cE
+     });
+ ... (41 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1572-L1578` → after: `L193-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L193-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/342.js#L193-L273) · [Before (L1572-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/342.js#L1572-L1578)

```diff
-     Fe.ForceGLSL = !1;
-     class Se extends Ye.d {
-       constructor(ee, Pe) {
-         super(ee, Pe), this.intersectionThreshold = Pe.intersectionThreshold
-       }
-       getClassName() {
-         return "InstancedLinesMesh"
+     const IE = [
+       [0, 0, 0],
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 1, 0],
+       [0, -1, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+ 
+     function cE(EE) {
+       const mE = () => {
+           const EE = (0, UE.f)();
+           return null !== EE && void 0 !== EE && EE.isCoreRunning ? EE : null
+         },
+         XE = [0, 0, 0];
+ ... (65 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/343.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/343.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392)

#### 1. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/343.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/343.js#L4)

```diff
-   43589: (ee, Pe, Ne) => {
+   43925: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/343.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/343.js#L6)

```diff
-       default: () => EN
+       iconPackKib: () => cE,
+       loadIconPack: () => DE,
+       packedBlockTexture: () => CE,
+       packedItemSprite: () => IE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L8-L345` → after: `L11-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/343.js#L11-L34) · [Before (L8-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/343.js#L8-L345)

```diff
-     var Me = Ne(64),
-       qe = Ne(1373),
-       ye = Ne.n(qe);
-     const Ye = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       te = 3e3;
- 
-     function le(ee) {
-       return ee.down && ee.inPlay && !ee.bound
-     }
- 
-     function se(ee, Pe) {
-       let Ne = 0,
-         Me = ee.length;
-       for (; Ne < Me;) {
-         const qe = Ne + Me >> 1;
-         ee[qe].atMs <= Pe ? Ne = qe + 1 : Me = qe
- ... (322 more removed lines; see GitHub link above)
+     let uE = null,
+       OE = null,
+       pE = null;
+     const lE = new Map,
+       UE = new Set;
+ 
+     function DE() {
+       const EE = "static/media/iconpack.d2e34e1b24e7103e.bin";
+       return pE ??= (async () => {
+         const mE = await fetch(`${XE.p}${EE}`, {
+           priority: "low"
+         });
+         if (!mE.ok) throw new Error(`HTTP ${mE.status}`);
+         const pE = await mE.blob(),
+           lE = new DataView(await pE.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           UE = JSON.parse(await pE.slice(4, 4 + lE).text());
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L347-L1077` → after: `L36-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/343.js#L36-L43) · [Before (L347-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/343.js#L347-L1077)

```diff
-           children: [Xe(Ee.positionMs), null !== Te && ` \xb7 ${Qe.fps(Te)}`, void 0 !== ge && ` \xb7 ${Ve(ge,Qe)}`, oe && ` \xb7 ${Qe.videoGap}`, void 0 !== Ge && ` \xb7 ${Qe.unboundKeys((re=Ge.keys,re.map((ee=>{let[Pe,Ne]=ee;return Ne>1?`${Le(Pe)} \xd7${Ne}`:Le(Pe)})).join(", " … [truncated]
-         })]
-       });
-       var re
-     }
-     var Ze = Ne(7321),
-       je = Ne(1535),
-       Ke = Ne(7068),
-       ze = Ne(1982),
-       We = Ne(1974),
-       ke = Ne(1874),
-       De = Ne(9633),
-       Je = Ne(8146),
-       ve = Ne(8139);
-     const pe = [.5, 1, 2, 4, 8, 16];
-     var Ae = Ne(43595);
- ... (715 more removed lines; see GitHub link above)
+           CE = qE(UE.blocks),
+           IE = qE(UE.items);
+         if (DE !== pE.size) throw new Error(`its header lists ${DE} bytes of its ${pE.size}`);
+         return uE = pE, OE = {
+           blocks: CE,
+           items: IE
+         }, !0
+       })().catch((EE => (pE = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", EE), !1))), pE
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1081-L1510` → after: `L47-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L47-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/343.js#L47-L55) · [Before (L1081-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/343.js#L1081-L1510)

```diff
-       if ("string" === typeof Pe) {
-         const Me = ee.toLowerCase();
-         if (HP.has(Me)) return null;
-         if (hP.has(Me)) return function(ee, Pe) {
-           return ee.split(",").every((ee => {
-             const Ne = ee.trim().split(/\s+/)[0];
-             return void 0 === Ne || "" === Ne || KP(Ne, Pe)
-           }))
-         }(Pe, Ne) ? Pe : null;
-         if (uP.has(Me)) {
-           return Pe.split(";").every((ee => KP(ee, Ne))) ? vP("", Pe, Ne) : null
-         }
-         return mP.has(Me) ? KP(Pe, Ne) ? Pe : null : "_csstext" === Me ? JP(Pe, Ne) : dP.test(Pe) ? DP(Pe, Ne) : Pe
-       }
-       if (Array.isArray(Pe)) return Pe.map((ee => vP("", ee, Ne)));
-       if (null !== Pe && "object" === typeof Pe) {
- ... (414 more removed lines; see GitHub link above)
+       if (null === XE) return null;
+       const pE = `${EE}/${mE}`;
+       if (null === uE || null === OE) return UE.add(pE), XE;
+       const DE = lE.get(pE);
+       if (void 0 !== DE) return DE;
+       const qE = OE[EE].get(mE);
+       if (void 0 === qE || UE.has(pE)) return XE;
+       const CE = URL.createObjectURL(uE.slice(qE.start, qE.end, "image/png"));
+       return lE.set(pE, CE), CE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1514-L1525` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/343.js#L59) · [Before (L1514-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/343.js#L1514-L1525)

```diff
-       let Ne = 0,
-         Me = ee.length - 1;
-       for (; Ne <= Me;) {
-         const qe = Ne + Me >> 1,
-           ye = ee[qe];
-         if (Pe < ye.startMs) Me = qe - 1;
-         else {
-           if (!(Pe >= ye.endMs)) return ye;
-           Ne = qe + 1
-         }
-       }
-       return null
+       return qE("blocks", EE, mE)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1529-L1913` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/343.js#L63) · [Before (L1529-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/343.js#L1529-L1913)

```diff
-       return (Pe - ee.startMs) / 1e3
-     }
- 
-     function lN(ee) {
-       return Math.max(.4, .1 * ee)
-     }
- 
-     function sN(ee) {
-       return Math.max(.0625, Math.min(16, ee))
-     }
-     class QN {
-       constructor(ee, Pe, Ne, Me, qe, ye, Ye) {
-         this.still = Pe, this.clock = Ne, this.frameDurationS = Me, this.wallNowMs = qe, this.onLoadFailed = Ye, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
- ... (369 more removed lines; see GitHub link above)
+       return qE("items", EE, mE)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2609-L2710` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/343.js#L66-L67) · [Before (L2609-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/343.js#L2609-L2710)

```diff
-       function Ae(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         He !== Xe && (ve.current = He), Qe((Ne => {
-           (0, Ke.h)(Ne, vN, He), (0, Ke.h)(Ne, pN, (0, De.g)(ee)), Pe && (0, Ke.h)(Ne, AN, null)
-         }))
-       }
-       if ((0, Me.useEffect)((() => {
-           null !== Le && Le !== ve.current && de(Le)
-         }), [Le]), (0, Me.useEffect)((() => {
-           Ze.current && null !== Se.current && (Ze.current = !1, Se.current.scrollIntoView({
-             block: "nearest",
-             behavior: "smooth"
-           }))
-         }), [Xe, le.status]), "loading" === le.status) return (0, ue.jsx)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: (0, ue.jsx)(ze.b, {})
- ... (86 more removed lines; see GitHub link above)
+     function cE() {
+       return null === uE ? 0 : Math.round(uE.size / 1024)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/344.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/344.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14)

#### 1. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L5)

```diff
-   43595: (ee, Pe, Ne) => {
+   44070: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L7-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L6) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L7-L10)

```diff
-       e: () => WY,
-       i: () => kY,
-       k: () => DY,
-       o: () => ll
+       b: () => Nm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L12-L80` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L8-L26) · [Before (L12-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L12-L80)

```diff
-     var Me, qe = Object.defineProperty,
-       ye = (ee, Pe, Ne) => ((ee, Pe, Ne) => Pe in ee ? qe(ee, Pe, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Ne
-       }) : ee[Pe] = Ne)(ee, "symbol" !== typeof Pe ? Pe + "" : Pe, Ne),
-       Ye = Object.defineProperty,
-       te = (ee, Pe, Ne) => ((ee, Pe, Ne) => Pe in ee ? Ye(ee, Pe, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Ne
-       }) : ee[Pe] = Ne)(ee, "symbol" !== typeof Pe ? Pe + "" : Pe, Ne),
-       le = (ee => (ee[ee.Document = 0] = "Document", ee[ee.DocumentType = 1] = "DocumentType", ee[ee.Element = 2] = "Element", ee[ee.Text = 3] = "Text", ee[ee.CDATA = 4] = "CDATA", ee[ee.Comment = 5] = "Comment", ee))(le || {});
-     const se = {
- ... (53 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(105),
+       pE = XE(1392),
+       lE = XE.n(pE),
+       UE = XE(4444),
+       DE = XE(41570),
+       qE = XE(1530),
+       CE = XE(38594),
+       IE = XE(7071),
+       cE = XE(44073),
+       LE = XE(44026),
+       ME = XE(1991),
+       eE = XE(1865),
+       AE = XE(1897),
+       PE = XE(44075),
+       oE = XE(44011),
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L82-L86` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L28-L29) · [Before (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L82-L86)

```diff
-     function He(ee, Pe, Ne) {
-       const Me = `${ee}.${String(Ne)}`;
-       if (ue[Me]) return ue[Me].bind(Pe);
-       const qe = Le(ee)[Ne];
-       return "function" !== typeof qe ? Pe[Ne] : (ue[Me] = qe, qe.bind(Pe))
+     function bE(EE, mE) {
+       return null !== mE && EE.achName.toLowerCase() === mE.toLowerCase()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L88-L160` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L31-L36) · [Before (L88-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L88-L160)

```diff
-     let Xe = Date.now;
-     /[1-9][0-9]{12}/.test(Date.now().toString()) || (Xe = () => (new Date).getTime());
-     const de = {
-       ownerDocument: function(ee) {
-         return he("Node", ee, "ownerDocument")
-       },
-       childNodes: function(ee) {
-         return he("Node", ee, "childNodes")
-       },
-       parentNode: function(ee) {
-         return he("Node", ee, "parentNode")
-       },
-       parentElement: function(ee) {
-         return he("Node", ee, "parentElement")
-       },
-       textContent: function(ee) {
- ... (57 more removed lines; see GitHub link above)
+     var HE = XE(5513),
+       hE = XE(4920),
+       jE = XE(1441),
+       zE = XE(2219),
+       QE = XE(44082),
+       SE = XE(1412);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L163` → after: `L39-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L39-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L39-L113) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L163)

```diff
-       return ee.nodeType === ee.ELEMENT_NODE
+       let {
+         friends: mE,
+         achievementKey: XE,
+         companion: OE
+       } = EE;
+       const {
+         t: pE,
+         selectedLanguage: UE
+       } = (0, qE.F)(), {
+         userContext: DE
+       } = (0, jE.d)(), [CE, IE] = (0, uE.useState)(null), [cE, LE] = (0, uE.useState)(null), ME = (0, uE.useRef)(!0);
+       (0, uE.useEffect)((() => (ME.current = !0, () => {
+         ME.current = !1
+       })), []);
+       const eE = function(EE, mE, XE) {
+         const uE = (0, TE.e)(EE.achHeld, mE);
+ ... (59 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L166-L168` → after: `L116-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L116-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L116-L121) · [Before (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L166-L168)

```diff
-     function Fe(ee) {
-       const Pe = ee && "host" in ee && "mode" in ee && de.host(ee) || null;
-       return Boolean(Pe && "shadowRoot" in Pe && de.shadowRoot(Pe) === ee)
+     function sE(EE, mE, XE, uE) {
+       return uE ? XE ? EE("achievements:otherFriendsHaveOne") : EE("achievements:otherFriendsHaveMany", {
+         count: mE
+       }) : XE ? EE("achievements:friendsHaveOne") : EE("achievements:friendsHaveMany", {
+         count: mE
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L172` → after: `L125-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L125-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L125-L146) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L172)

```diff
-       return "[object ShadowRoot]" === Object.prototype.toString.call(ee)
+       let {
+         friend: mE
+       } = EE;
+       const XE = (0, uE.useRef)(null);
+       return (0, uE.useEffect)((() => () => {
+         hE.d.release(XE)
+       }), []), (0, SE.jsx)("button", {
+         ref: XE,
+         type: "button",
+         className: "AchievementFriendName",
+         [hE.h]: !0,
+         onClick: () => {
+           const EE = (0, HE.c)(mE.achName);
+           hE.d.toggle(XE, {
+             playerSocialPreview: null !== EE && void 0 !== EE ? EE : BE(mE),
+             isFriend: !0,
+ ... (6 more added lines; see GitHub link above)
```
