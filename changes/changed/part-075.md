# Changed — Bundle Modifications Report (Part 075 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `75 / 133` (**282** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 074](part-074.md) · [Part 076 →](part-076.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/664.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/664.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373)

#### 3. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L13-L33` → after: `L120-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L120-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/664.js#L120-L219) · [Before (L13-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/664.js#L13-L33)

```diff
-       AP.NotificationProvider.showCustomPopup({
-         body: JP => (0, sP.jsx)(fP.j, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: JP
-           },
-           children: (0, sP.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: PP.map((PP => {
-               let {
-                 name: JP,
-                 amount: RP
-               } = PP;
- ... (5 more removed lines; see GitHub link above)
+       throw new Error("Method '" + tt + "' is not implemented.")
+     }
+ 
+     function et(tt, pt) {
+       return function() {
+         for (var ht = arguments.length, Lt = new Array(ht), Rt = 0; Rt < ht; Rt++) Lt[Rt] = arguments[Rt];
+         var At = pt.apply(void 0, Lt),
+           Ut = "string" === typeof At ? At.slice(0, 80) + "..." : At;
+         return bt.apply(void 0, ["> " + tt].concat(Lt)), bt("< " + Ut), At
+       }
+     }
+     var kt = function(tt) {
+         return Lt({}, tt.getDefaultCompilerOptions(), {
+           jsx: tt.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/664.js` (Changed code · before: `L35-L36` → after: `L221-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b7cc9c4cdc9d991e346eccc8bb944b507995f9f207857ede3853b817e2eef373) · [After (L221-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/664.js#L221-L229) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/664.js#L35-L36)

```diff
-         unlockPointerKey: "seasonPassRewardsCredited"
-       })
+         updateFile: function(pt) {
+           var ht = Rt.has(pt.fileName);
+           return tt.writeFile(pt.fileName, pt.text), Rt.set(pt.fileName, pt), ht
+         },
+         deleteFile: function(pt) {
+           var ht = Rt.has(pt.fileName);
+           return Rt.delete(pt.fileName), tt.deleteFile(pt.fileName), ht
+         }
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/665.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/665.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577)

#### 1. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L4-L79` → after: `L4-L31375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L4-L31375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/665.js#L4-L31375) · [Before (L4-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/665.js#L4-L79)

```diff
-   57563: (PP, JP, RP) => {
-     RP.d(JP, {
-       ensureLocalBloxdTypes: () => xP
-     });
-     var AP = RP(6815),
-       fP = RP(57292),
-       sP = RP(57287),
-       SP = RP(40704),
-       GP = RP(40716),
-       lP = RP(40725);
-     const wP = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
- 
-     function IP(PP) {
- ... (60 more removed lines; see GitHub link above)
+   57432: (tt, pt, ht) => {
+     var Lt = "/index.js",
+       Rt = {};
+     (tt => {
+       var pt = Object.defineProperty,
+         Rt = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (tt, ht) => {
+           for (var Lt in ht) pt(tt, Lt, {
+             get: ht[Lt],
+             enumerable: !0
+           })
+         }),
+         At = {};
+       Rt(At, {
+         ANONYMOUS: () => z6,
+         AccessFlags: () => GA,
+         AssertionLevel: () => Qh,
+ ... (31356 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L81-L87` → after: `L31377-L31378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R31377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L31377-L31378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/665.js#L31377-L31378) · [Before (L81-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/665.js#L81-L87)

```diff
-           checkJs: !1,
-           strict: !1,
-           module: "ESNext",
-           moduleResolution: "bundler",
-           target: "ES2015",
-           noEmit: !0,
-           noLib: !0,
+           maxNodeModuleJsDepth: 2,
+           allowSyntheticDefaultImports: !0,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L89` → after: `L31380-L31792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R31380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L31380-L31792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/665.js#L31380-L31792) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/665.js#L89)

```diff
-           baseUrl: ".",
+           noEmit: !0
+         } : {}
+       }
+ 
+       function fZ(tt, pt, ht, Lt) {
+         const Rt = rZ(Lt);
+         return qZ(qv(), tt, pt, Rt, En, ht), Lt && (Rt.configFilePath = Eb(Lt)), Rt
+       }
+ 
+       function KZ(tt) {
+         return {
+           enable: !!tt && "jsconfig.json" === Hb(tt),
+           include: [],
+           exclude: []
+         }
+       }
+ ... (397 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L92-L102` → after: `L120334-L121828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R120334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L120334-L121828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/665.js#L120334-L121828) · [Before (L92-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/665.js#L92-L102)

```diff
-         include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
-         files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...RP]
-       }, null, "\t") + "\n"
-     }
-     async function xP(PP) {
-       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-       const RP = new Set(JP.map((PP => PP.name))),
-         jP = Object.values(SP.e).flatMap((JP => {
-           const AP = IP(JP.typesVfsPath),
-             fP = `${gP(JP)}/package.json`;
-           return [...RP.has(JP.name) ? Object.entries(JP.files).map((RP => {
+         hYt = {
+           close: kh
+         };
+ 
+       function LYt(tt, pt) {
+         if (!pt) return;
+         const ht = pt.get(tt.path);
+         return void 0 !== ht ? AYt(tt) ? ht && !bh(ht) ? ht.get(tt.fileName) : void 0 : bh(ht) || !ht ? ht : ht.get(!1) : void 0
+       }
+ 
+       function RYt(tt) {
+         return !!tt.containingProjects
+       }
+ 
+       function AYt(tt) {
+         return !!tt.configFileInfo
+ ... (1479 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L104-L105` → after: `L121830-L124813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R121830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L121830-L124813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/665.js#L121830-L124813) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/665.js#L104-L105)

```diff
-             return (0, lP.G)(PP, IP((0, GP.s)(JP.name, AP)), fP)
-           })) : [], (0, lP.G)(PP, AP, JP.types), (0, lP.G)(PP, fP, vP(JP))]
+             return ht.initialLoadPending ? void 0 : pt
+           }))));
+           const pt = new Set,
+             ht = Zp(this.configuredProjects.values());
+           for (const Lt of ht) mYt(Lt, (pt => tt.has(pt))) && KYt(Lt), this.ensureProjectChildren(Lt, tt, pt)
+         }
+         ensureProjectChildren(tt, pt, ht) {
+           var Lt;
+           if (!wt(ht, tt.canonicalConfigFilePath)) return;
+           if (tt.getCompilerOptions().disableReferencedProjectLoad) return;
+           const Rt = null == (Lt = tt.getCurrentProgram()) ? void 0 : Lt.getResolvedProjectReferences();
+           if (Rt)
+             for (const At of Rt) {
+               if (!At) continue;
+               const Lt = Hj(At.references, (tt => pt.has(tt.sourceFile.path) ? tt : void 0));
+               if (!Lt) continue;
+ ... (2968 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/665.js` (Changed code · before: `L107-L108` → after: `L124815-L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577R124815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7a264de9fefb07543b4b884701392406eccf92cff6615878e97990cdcc92f577) · [After (L124815-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/665.js#L124815-L125586) · [Before (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/665.js#L107-L108)

```diff
-       await Promise.all([(0, lP.G)(PP, "node_modules/@bloxd/index.d.ts", AP.default), (0, lP.G)(PP, "node_modules/@bloxd/globals.d.ts", sP.b), (0, lP.G)(PP, "node_modules/@bloxd/lib.d.ts", fP.b), (0, lP.G)(PP, "node_modules/@bloxd/package.json", wP), (0, lP.G)(PP, "tsconfig.json" … [truncated]
-     }
+         return {
+           ...tt,
+           diagnosticsDuration: pt
+         }
+       }
+ 
+       function bBt(tt, pt) {
+         return {
+           start: pt.positionToLineOffset(tt.start),
+           end: pt.positionToLineOffset(aG(tt))
+         }
+       }
+ 
+       function UBt(tt, pt, ht) {
+         const Lt = bBt(tt, ht),
+           Rt = pt && bBt(pt, ht);
+ ... (756 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/666.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/666.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030)

#### 1. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/666.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/666.js#L4-L6)

```diff
-   57685: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       installImageBitmapTextureLoader: () => wP
+   57677: (tt, pt, ht) => {
+     ht.d(pt, {
+       collectImportedWorldCodePluginNames: () => et
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L8-L10` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/666.js#L8-L11) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/666.js#L8-L10)

```diff
-     var AP = RP(44422),
-       fP = RP(57690),
-       sP = RP(5370);
+     var Lt = ht(3939),
+       Rt = ht(40971),
+       At = ht(57432),
+       bt = ht.n(At);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L12-L17` → after: `L13-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L13-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/666.js#L13-L61) · [Before (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/666.js#L12-L17)

```diff
-     function SP(PP, JP) {
-       if ("string" === typeof PP) {
-         const RP = (0, sP.i)(PP);
-         return RP ? new Blob([(0, sP.c)(RP.base64)], {
-           type: RP.mimeType || JP
-         }) : null
+     function Ut(tt) {
+       return bt().isImportDeclaration(tt) && bt().isStringLiteral(tt.moduleSpecifier) && function(tt) {
+         const pt = tt.importClause;
+         if (!pt) return !0;
+         if (pt.isTypeOnly) return !1;
+         const ht = pt.namedBindings;
+         return !(ht && !bt().isNamespaceImport(ht)) || !!pt.name || ht.elements.some((tt => !tt.isTypeOnly))
+       }(tt) || bt().isExportDeclaration(tt) && tt.moduleSpecifier && bt().isStringLiteral(tt.moduleSpecifier) && function(tt) {
+         return !tt.isTypeOnly && (!tt.exportClause || !bt().isNamedExports(tt.exportClause) || 0 === tt.exportClause.elements.length || tt.exportClause.elements.some((tt => !tt.isTypeOnly)))
+       }(tt) ? tt.moduleSpecifier.text : bt().isImportEqualsDeclaration(tt) && !tt.isTypeOnly && bt().isExternalModuleReference(tt.moduleReference) && tt.moduleReference.expression && bt().isStringLiteral(tt.moduleReference.expression) ? tt.moduleReference.expression.text : bt().i … [truncated]
+     }
+ 
+     function Gt(tt, pt, ht) {
+       if (!pt.startsWith("./") && !pt.startsWith("../")) return;
+       const Rt = ((tt.includes("/") ? tt.slice(0, tt.lastIndexOf("/") + 1) : "") + pt).split("/"),
+         At = [];
+ ... (33 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L19-L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/666.js#L63) · [Before (L19-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/666.js#L19-L63)

```diff
-       return PP instanceof Blob ? PP : new Blob([PP], {
-         type: JP
-       })
-     }
-     const GP = function(PP, JP, RP, AP) {
-       let sP, GP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
-         lP = arguments.length > 5 ? arguments[5] : void 0,
-         wP = arguments.length > 6 ? arguments[6] : void 0;
-       try {
-         sP = SP(PP, GP)
-       } catch {
-         sP = null
-       }
-       return sP ? (createImageBitmap(sP, {
-         premultiplyAlpha: "none",
-         colorSpaceConversion: "none",
- ... (29 more removed lines; see GitHub link above)
+       return [...pt].sort()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/666.js` (Changed code · before: `L66-L73` → after: `L66-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5587ba94cd5cd108f1e685fa85f67aed6cd16a78611646532a7de927710ed030) · [After (L66-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/666.js#L66-L79) · [Before (L66-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/666.js#L66-L73)

```diff
-   57690: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => AP.h,
-       d: () => AP.q
-     });
-     var AP = RP(44591);
-     (0, AP.v)()
-   }
+   57462: tt => {
+     function pt(tt) {
+       var pt = new Error("Cannot find module '" + tt + "'");
+       throw pt.code = "MODULE_NOT_FOUND", pt
+     }
+     pt.keys = () => [], pt.resolve = pt, pt.id = 57462, tt.exports = pt
+   },
+   57448: () => {},
+   57440: () => {},
+   57466: () => {},
+   57446: () => {},
+   57444: () => {},
+   57438: () => {},
+   57457: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/667.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/667.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L4-L31` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/667.js#L4-L6) · [Before (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/667.js#L4-L31)

```diff
-   57770: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => sP
-     });
-     var AP = RP(57761),
-       fP = RP(57775);
- 
-     function sP(PP) {
-       (0, fP.e)(PP), (0, AP.x)(PP);
-       const JP = PP._surfaces;
-       for (const RP of JP) RP._renderingContexts.length = 0, RP._ro?.disconnect(), RP._context.unconfigure();
-       JP.length = 0;
-       try {
-         PP._disposeManagedResources?.(), PP._disposeStorageBuffers?.()
-       } finally {
-         PP._device.destroy()
- ... (12 more removed lines; see GitHub link above)
+   57482: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       default: () => Yt
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L33-L86` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/667.js#L8-L18) · [Before (L33-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/667.js#L33-L86)

```diff
-     var AP = RP(57712);
-     var fP = "Babylon Lite v1.32.0",
-       sP = RP(57767);
- 
-     function SP(PP) {
-       return "clientWidth" in PP
-     }
-     var GP = 1;
- 
-     function lP(PP, JP, RP) {
-       const lP = JP.getContext("webgpu");
-       lP || (0, AP.d)(54), SP(JP) && JP.setAttribute("data-engine", fP);
-       const wP = RP?.format ?? navigator.gpu.getPreferredCanvasFormat(),
-         IP = RP?.srgb ? (gP = wP).endsWith("-srgb") ? gP : `${gP}-srgb` : wP;
-       var gP;
-       const jP = RP?.alphaMode ?? "opaque";
- ... (38 more removed lines; see GitHub link above)
+     var Lt = ht(64),
+       Rt = ht(7091),
+       At = ht(2084),
+       bt = ht(1330),
+       Ut = ht.n(bt),
+       Gt = ht(1762),
+       et = ht(1418),
+       kt = ht(7069),
+       mt = ht(7081),
+       Tt = ht(7087),
+       Ot = ht(1504);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L89-L105` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/667.js#L21) · [Before (L89-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/667.js#L89-L105)

```diff
-       const JP = PP.canvas;
-       if (!SP(JP)) return;
-       const RP = PP._w ?? JP.clientWidth,
-         AP = PP._h ?? JP.clientHeight;
-       if (!(RP > 0 && AP > 0)) return;
-       const fP = Math.min(globalThis.devicePixelRatio || 1, PP.maxDevicePixelRatio);
-       gP(PP, RP * fP | 0, AP * fP | 0)
-     }
- 
-     function gP(PP, JP, RP) {
-       const AP = PP.canvas,
-         fP = 0 | JP,
-         sP = 0 | RP;
-       if (fP > 0 && sP > 0 && (fP !== AP.width || sP !== AP.height)) {
-         AP.width = fP, AP.height = sP, PP.scRT._width = fP, PP.scRT._height = sP;
-         for (const JP of PP._renderingContexts) JP._resize?.()
- ... (1 more removed lines; see GitHub link above)
+       return tt.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L107` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/667.js#L23) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/667.js#L107)

```diff
-     var jP = 0;
+     kt.c.registerLanguage("javascript", mt.b), kt.c.registerLanguage("typescript", Tt.c);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L110` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/667.js#L26-L27) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/667.js#L110)

```diff
-       return -1 !== PP._renderingContexts.indexOf(JP)
+       const ht = rt(tt).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${pt}" title="${ht}" aria-label="${ht}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L114-L215` → after: `L31-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L31-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/667.js#L31-L39) · [Before (L114-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/667.js#L114-L215)

```diff
-       return -1 === PP._renderingContexts.indexOf(JP) && (PP._renderingContexts.push(JP), !0)
-     }
-     var zP = null;
-     var pP = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
-     async function xP(PP, JP) {
-       const sP = await navigator.gpu.requestAdapter({
-         powerPreference: "high-performance",
-         ...zP ? zP() : {}
-       });
-       sP || (0, AP.d)(47);
-       const SP = zP?.deviceFeatures?.(sP, JP) ?? function(PP) {
-           return pP.filter((JP => PP.features.has(JP)))
-         }(sP),
-         GP = await sP.requestDevice({
-           requiredFeatures: SP,
-           requiredLimits: JP?.requiredLimits
- ... (86 more removed lines; see GitHub link above)
+       const ht = [],
+         Lt = tt.toLowerCase(),
+         Rt = pt.toLowerCase();
+       let At = 0;
+       for (; At < tt.length;) {
+         const bt = Lt.indexOf(Rt, At);
+         if (-1 === bt) {
+           ht.push(tt.slice(At));
+           break
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L217-L519` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/667.js#L41-L44) · [Before (L217-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/667.js#L217-L519)

```diff
-         PP._gpuTimerEnd?.(JP), PP._cbs[0] = JP.finish(), PP._device.queue.submit(PP._cbs), PP._flushGpuRetirements?.(PP), PP.drawCallCount = AP, PP._gpuTimerResolve?.()
-       } finally {
-         PP._currentEncoder = void 0
-       }
-     }
-   },
-   57716: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => fP,
-       e: () => sP,
-       i: () => AP
-     });
-     var AP = globalThis.GPUTextureUsage,
-       fP = globalThis.GPUBufferUsage,
-       sP = globalThis.GPUShaderStage;
-     globalThis.GPUColorWrite
- ... (287 more removed lines; see GitHub link above)
+         bt > At && ht.push(tt.slice(At, bt)), ht.push((0, Ot.jsx)("mark", {
+           className: "DocsHighlight",
+           children: tt.slice(bt, bt + pt.length)
+         }, bt)), At = bt + pt.length
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L523-L628` → after: `L48-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L48-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/667.js#L48-L57) · [Before (L523-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/667.js#L523-L628)

```diff
-     var xP = RP(57790),
-       LP = new SP.i(1),
-       HP = new SP.b(LP.buffer);
- 
-     function ZP(PP) {
-       let JP = 0;
-       for (const RP of PP) JP += RP._lightVersion ?? 0;
-       return JP
-     }
- 
-     function nP(PP, JP) {
-       PP.fill(0);
-       let RP = 0;
-       for (const AP of JP) {
-         if (RP >= xP.d) break;
-         AP._writeLightUbo && (AP._writeLightUbo(PP, 4 + 16 * RP), RP++)
- ... (90 more removed lines; see GitHub link above)
+     var it = ht(1679),
+       qt = ht(1646),
+       ot = ht(41020),
+       It = ht(41029);
+     const Qt = {
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L630-L632` → after: `L59-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L59-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/667.js#L59-L63) · [Before (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/667.js#L630-L632)

```diff
-         IP = {
-           loadOp: "clear",
-           storeOp: "store"
+         apiReference: {
+           tabStep: "docsApiReferenceTab",
+           tabText: "codeEditor:tutorialApiReferenceTab",
+           pageStep: "docsApiReference",
+           pageText: "codeEditor:tutorialApiReference"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L634-L864` → after: `L65-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L65-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/667.js#L65-L69) · [Before (L634-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/667.js#L634-L864)

```diff
-         gP = {
-           ...aP([], -1),
-           name: PP.name,
-           _config: PP,
-           _ownsTargets: !PP.sharedRt,
-           engine: JP,
-           Rp: RP,
-           _passes: [],
-           _renderPassDescriptor: {
-             colorAttachments: [IP]
-           },
-           _colorAttachment: IP,
-           _sceneUBO: jP(JP, 368),
-           _suData: new SP.b(92),
-           _sceneUboCacheKey: [],
-           _targetSignature: lP,
- ... (215 more removed lines; see GitHub link above)
+         callbacks: {
+           tabStep: "docsCallbacksTab",
+           tabText: "codeEditor:tutorialCallbacksTab",
+           pageStep: "docsCallbacks",
+           pageText: "codeEditor:tutorialCallbacks"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L866-L885` → after: `L71-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L71-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/667.js#L71-L73) · [Before (L866-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/667.js#L866-L885)

```diff
-         if (lP._w?.(RP)) {
-           (sP ??= []).push([RP, JP]);
-           continue
-         }
-         const IP = PP._meshDisposables.get(RP);
-         IP && (PP._meshDisposables.delete(RP), (0, vP.i)(PP.surface.engine, (() => IP.forEach((PP => PP())))));
-         const gP = lP.o;
-         let jP;
-         for (let PP = SP.length; PP--;) SP[PP].mesh === RP && (jP = SP.splice(PP, 1)[0]);
-         JP._csmGen = -~JP._csmGen;
-         const yP = wP(PP, RP);
-         if (gP) {
-           const PP = gP.indexOf(jP);
-           PP < 0 ? gP.push(yP) : gP[PP] = yP
-         }
-         AP = SP.push(yP)
- ... (4 more removed lines; see GitHub link above)
+       },
+       Yt = (0, Lt.memo)((function(tt) {
+         var pt, ht, bt, mt, Tt, Yt, Bt;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L887` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/667.js#L75-L77) · [Before (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/667.js#L887)

```diff
-           C: RP
+           popOutDocs: Dt,
+           hideDocs: Mt,
+           tutorialEnabled: Ct
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L889-L966` → after: `L79-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L79-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/667.js#L79-L160) · [Before (L889-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/667.js#L889-L966)

```diff
-         return RP(PP, GP, fP)
-       }), (JP => {
-         const RP = PP._runtimeBuilds;
-         RP ? RP._x(JP) : console.error(JP)
-       }))
-     }
-     var cP = null;
- 
-     function FP(PP, JP) {
-       const RP = PP.engine,
-         fP = {
-           _kind: "Rp",
-           surface: PP,
-           clearColor: {
-             r: .2,
-             g: .2,
- ... (62 more removed lines; see GitHub link above)
+         const [jt, lt] = (0, Lt.useState)(Rt.e[0].id), Xt = (0, Lt.useRef)(null), st = (0, Lt.useRef)(null), [dt, Wt] = (0, Lt.useState)(""), [ut, Pt] = (0, Lt.useState)(0), [gt, Ft] = (0, Lt.useState)(null), [nt, vt] = (0, Lt.useState)(!1), [Zt, yt] = (0, Lt.useState)(160), Nt = … [truncated]
+         (0, Lt.useEffect)((() => {
+           ct && dt.length > 0 && (Wt(""), Vt((tt => tt + 1)))
+         }), [ct, dt]);
+         const zt = dt.length > 0,
+           Et = (0, Lt.useMemo)((() => function(tt) {
+             if (!tt) return [];
+             const pt = tt.toLowerCase(),
+               ht = [];
+             for (const Lt of Rt.e) {
+               const tt = Lt.content.toLowerCase();
+               let Rt = 0,
+                 At = -1,
+                 bt = 0,
+                 Ut = tt.indexOf(pt, bt);
+               for (; - 1 !== Ut;) - 1 === At && (At = Ut), Rt++, bt = Ut + pt.length, Ut = tt.indexOf(pt, bt);
+ ... (66 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L968-L971` → after: `L162-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L162-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/667.js#L162-L167) · [Before (L968-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/667.js#L968-L971)

```diff
-             },
-             dispose() {
-               for (const JP of PP._tasks) JP.dispose();
-               PP._tasks.length = 0, PP._currentProcessedTask = null
+             }(tt, pt))), Rt = Rt.replace(/\n{2,}/g, "\n<br/>\n");
+             for (let bt = 0; bt < At.length; bt++) Rt = Rt.replace(`\0PLACEHOLDER_${bt}\0`, At[bt]);
+             if (Lt) {
+               const tt = rt(Lt).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
+                 pt = new RegExp(tt, "gi");
+               Rt = Rt.replace(/([^<>]+)(?=<|$)/g, (tt => tt.replace(pt, (tt => `<mark class="DocsHighlight">${tt}</mark>`))))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L974-L1150` → after: `L188-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L188-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/667.js#L188-L302) · [Before (L974-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/667.js#L974-L1150)

```diff
-           return PP
-         }();
-       if (fP._frameGraph = SP, !1 !== JP?.defaultRenderTask) {
-         const JP = PP.msaaSamples > 1,
-           sP = JP ? (0, AP.d)({
-             lbl: "scene-color",
-             format: PP.format,
-             dFormat: "depth24plus-stencil8",
-             samples: PP.msaaSamples,
-             size: PP
-           }) : PP.scRT,
-           GP = JP ? void 0 : (0, AP.d)({
-             lbl: "scene-depth",
-             dFormat: "depth24plus-stencil8",
-             samples: 1,
-             size: PP
- ... (161 more removed lines; see GitHub link above)
+           return tt.addEventListener("click", pt, !0), () => {
+             tt.removeEventListener("click", pt, !0)
+           }
+         }), []);
+         const [hp, Lp] = (0, Lt.useState)(0);
+         (0, Lt.useEffect)((() => {
+           if (!zt || !st.current) return void Lp(0);
+           const tt = st.current.querySelectorAll(".DocsHighlight").length;
+           Lp(tt)
+         }), [zt, pp]), (0, Lt.useEffect)((() => {
+           if (null === gt || !st.current) return;
+           Ft(null);
+           const tt = st.current.querySelectorAll(".DocsHighlight");
+           if (0 === tt.length) return;
+           const pt = Math.min(gt, tt.length - 1);
+           Pt(pt), tt.forEach((tt => {
+ ... (99 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L1152` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/667.js#L304-L305) · [Before (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/667.js#L1152)

```diff
-                   height: jP
+                   minWidth: Zt,
+                   maxWidth: Zt
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/667.js` (Changed code · before: `L1154-L1379` → after: `L307-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12eeR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-958a813a6023fdcfa56583c6a255aee7e559c760f9a57936fe1c064e7daa12ee) · [After (L307-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/667.js#L307-L423) · [Before (L1154-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/667.js#L1154-L1379)

```diff
-                 format: HP,
-                 mipLevelCount: ZP,
-                 usage: fP.i.TEXTURE_BINDING | fP.i.COPY_DST | fP.i.RENDER_ATTACHMENT
-               });
-               LP.queue.copyExternalImageToTexture({
-                 source: JP,
-                 flipY: TP
-               }, {
-                 texture: RP,
-                 premultipliedAlpha: yP
-               }, {
-                 width: gP,
-                 height: jP
-               }), nP && nP(PP, RP), sP = (0, SP.e)(PP, DP)
-             } catch (vP) {
-               RP = vP
- ... (210 more removed lines; see GitHub link above)
+                 children: [(0, Ot.jsx)(At.b, {
+                   className: "DocsSearch",
+                   placeholderText: "\ud83d\udd0e Search docs...",
+                   onValueChange: tt => {
+                     Wt(tt), Pt(0), Ft(0)
+                   }
+                 }, Ht), (0, Ot.jsx)("div", {
+                   className: "DocsNavList",
+                   children: zt ? Et.map((tt => (0, Ot.jsxs)("div", {
+                     className: Ut()("DocsNavItem", "SearchResult", {
+                       Active: tt.doc.id === (null === St || void 0 === St ? void 0 : St.id)
+                     }),
+                     "data-pad-focusable": !0,
+                     onClick: () => {
+                       Ap(tt.doc.id)
+                     },
+ ... (101 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/668.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/668.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/668.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/668.js#L4-L6)

```diff
-   57818: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => wP
+   57667: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       openSeasonPassRewardsCreditedPopup: () => bt
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L8-L156` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/668.js#L8-L10) · [Before (L8-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/668.js#L8-L156)

```diff
-     var AP = RP(40968),
-       fP = RP(41003),
-       sP = RP(44538),
-       SP = RP(40976),
-       GP = RP(41088);
-     class lP {
-       constructor(PP, JP, RP, AP) {
-         this.name = PP, this.worldAxisForNormal = JP, this.worldAxisForFileX = RP, this.worldAxisForFileY = AP
-       }
-     }
-     class wP {
-       static _NearestPow2Floor(PP) {
-         return PP <= 1 ? 1 : 1 << Math.floor(Math.log2(PP))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(PP) {
-         if (!PP.isCube) return null;
- ... (133 more removed lines; see GitHub link above)
+     var Lt = ht(1631),
+       Rt = ht(1640),
+       At = ht(1504);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/668.js` (Changed code · before: `L159` → after: `L13-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6aR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-980e65f9d7267b10bf9a9341d3d0564bec8093aab2a1874e3e6f6ea0c664bd6a) · [After (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/668.js#L13-L36) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/668.js#L159)

```diff
-       return PP.charCodeAt(0) + (PP.charCodeAt(1) << 8) + (PP.charCodeAt(2) << 16) + (PP.charCodeAt(3) << 24)
+       Lt.NotificationProvider.showCustomPopup({
+         body: pt => (0, At.jsx)(Rt.k, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: pt
+           },
+           children: (0, At.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: tt.map((tt => {
+               let {
+                 name: pt,
+                 amount: ht
+               } = tt;
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/669.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/669.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/669.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/669.js#L2)

```diff
- export const ids = [668, 669];
+ export const ids = [669];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/669.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/669.js#L4-L6)

```diff
-   57829: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       _DDSTextureLoader: () => sP
+   57680: (tt, pt, ht) => {
+     ht.d(pt, {
+       ensureLocalBloxdTypes: () => it
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L8-L12` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/669.js#L8-L42) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/669.js#L8-L12)

```diff
-     var AP = RP(44538),
-       fP = RP(57810);
-     class sP {
-       constructor() {
-         this.supportCascades = !0
+     var Lt = ht(7116),
+       Rt = ht(57409),
+       At = ht(57402),
+       bt = ht(40959),
+       Ut = ht(40971),
+       Gt = ht(40987);
+     const et = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
+ 
+     function kt(tt) {
+       return tt.replace(/^\//, "")
+     }
+ 
+     function mt(tt) {
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L14-L32` → after: `L44-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L44-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/669.js#L44-L59) · [Before (L14-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/669.js#L14-L32)

```diff
-       loadCubeData(PP, JP, RP, sP) {
-         const SP = JP.Ky();
-         let GP, lP = !1,
-           wP = 1e3;
-         if (Array.isArray(PP))
-           for (let AP = 0; AP < PP.length; AP++) {
-             const RP = PP[AP];
-             GP = fP.DDSTools.GetDDSInfo(RP), JP.width = GP.width, JP.height = GP.height, lP = (GP.isRGB || GP.isLuminance || GP.mipmapCount > 1) && JP.generateMipMaps, SP._unpackFlipY(GP.isCompressed), fP.DDSTools.UploadDDSLevels(SP, JP, RP, GP, lP, 6, -1, AP), GP.isFourCC || 1 ! … [truncated]
-           } else {
-             const sP = PP;
-             GP = fP.DDSTools.GetDDSInfo(sP), JP.width = GP.width, JP.height = GP.height, RP && (GP.sphericalPolynomial = new AP.f), lP = (GP.isRGB || GP.isLuminance || GP.mipmapCount > 1) && JP.generateMipMaps, SP._unpackFlipY(GP.isCompressed), fP.DDSTools.UploadDDSLevels(SP, JP, … [truncated]
-           }
-         SP._setCubeMapTextureParams(JP, lP, wP), JP.isReady = !0, JP.onLoadedObservable.notifyObservers(JP), JP.onLoadedObservable.clear(), sP && sP({
-           isDDS: !0,
-           width: JP.width,
-           info: GP,
- ... (3 more removed lines; see GitHub link above)
+       return ht
+     }
+     async function ft(tt, pt, ht) {
+       const Lt = mt(pt),
+         Rt = await (0, Gt.g)(tt, Lt);
+       if (!Rt) return;
+       const At = new Set([Tt(pt), "package.json"]);
+       if (ht)
+         for (const Gt of Object.keys(pt.files)) At.add(Gt);
+       const bt = await rt(Rt),
+         Ut = new Set;
+       for (const mt of bt) {
+         if (At.has(mt)) continue;
+         await (0, Gt.w)(tt, `${Lt}/${mt}`);
+         const pt = mt.split("/");
+         for (let tt = 1; tt < pt.length; tt++) Ut.add(pt.slice(0, tt).join("/"))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L34-L39` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L61-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/669.js#L61-L66) · [Before (L34-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/669.js#L34-L39)

```diff
-       loadData(PP, JP, RP) {
-         const AP = fP.DDSTools.GetDDSInfo(PP),
-           sP = (AP.isRGB || AP.isLuminance || AP.mipmapCount > 1) && JP.generateMipMaps && Math.max(AP.width, AP.height) >> AP.mipmapCount - 1 === 1;
-         RP(AP.width, AP.height, sP, AP.isFourCC, (() => {
-           fP.DDSTools.UploadDDSLevels(JP.Ky(), JP, PP, AP, sP, 1)
-         }))
+       const et = [...Ut].sort(((tt, pt) => pt.split("/").length - tt.split("/").length));
+       for (const mt of et) try {
+         await (0, Gt.w)(tt, `${Lt}/${mt}`)
+       } catch (kt) {
+         if (kt instanceof DOMException && "InvalidModificationError" === kt.name) continue;
+         throw kt
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L198` → after: `L71-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L71-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/669.js#L71-L94) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/669.js#L198)

```diff
-       return PP.charCodeAt(0) + (PP.charCodeAt(1) << 8) + (PP.charCodeAt(2) << 16) + (PP.charCodeAt(3) << 24)
+       const pt = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const Lt of Object.values(bt.c)) pt[Lt.specifier] = [`.${Lt.typesVfsPath}`];
+       const ht = [];
+       for (const Lt of tt)
+         for (const tt of Object.keys(Lt.files)) ht.push(kt((0, Ut.q)(Lt.name, tt)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+           noEmit: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/669.js` (Changed code · before: `L200-L466` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8484d1cbeb77dc605ec90bdbaa3e237b118381fa8922d1fb72a4cd122445fa93) · [After (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/669.js#L96-L107) · [Before (L200-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/669.js#L200-L466)

```diff
-     const IP = wP("DXT1"),
-       gP = wP("DXT3"),
-       jP = wP("DXT5"),
-       vP = wP("DX10");
-     class yP {
-       static GetDDSInfo(PP) {
-         const JP = new Int32Array(PP.buffer, PP.byteOffset, 31),
-           RP = new Int32Array(PP.buffer, PP.byteOffset, 35);
-         let AP = 1;
-         JP[2] & GP && (AP = Math.max(1, JP[7]));
-         const fP = JP[21],
-           sP = fP === vP ? RP[32] : 0;
-         let SP = 0;
-         switch (fP) {
-           case 113:
-             SP = 2;
- ... (251 more removed lines; see GitHub link above)
+     async function it(tt) {
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const ht = new Set(pt.map((tt => tt.name))),
+         Tt = Object.values(bt.c).flatMap((pt => {
+           const Lt = kt(pt.typesVfsPath),
+             Rt = `${mt(pt)}/package.json`;
+           return [...ht.has(pt.name) ? Object.entries(pt.files).map((ht => {
+             let [Lt, Rt] = ht;
+             return (0, Gt.F)(tt, kt((0, Ut.q)(pt.name, Lt)), Rt)
+           })) : [], (0, Gt.F)(tt, Lt, pt.types), (0, Gt.F)(tt, Rt, Ot(pt))]
+         }));
+       await Promise.all([(0, Gt.F)(tt, "node_modules/@bloxd/index.d.ts", Lt.default), (0, Gt.F)(tt, "node_modules/@bloxd/globals.d.ts", At.e), (0, Gt.F)(tt, "node_modules/@bloxd/lib.d.ts", Rt.b), (0, Gt.F)(tt, "node_modules/@bloxd/package.json", et), (0, Gt.F)(tt, "tsconfig.json" … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/670.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/670.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/670.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/670.js#L4)

```diff
-   57842: (PP, JP, RP) => {
+   57806: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/670.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/670.js#L6)

```diff
-       _ENVTextureLoader: () => aP
+       installImageBitmapTextureLoader: () => et
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L8-L38` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/670.js#L8-L10) · [Before (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/670.js#L8-L38)

```diff
-     var AP = RP(44483),
-       fP = RP(40968),
-       sP = RP(41003),
-       SP = RP(44538),
-       GP = RP(44389),
-       lP = RP(44543),
-       wP = (RP(44646), RP(57846)),
-       IP = RP(42702),
-       gP = (RP(57856), RP(57884), RP(44616));
-     const jP = "image/png",
-       vP = [134, 22, 135, 150, 246, 214, 150, 54];
- 
-     function yP(PP) {
-       const JP = new DataView(PP.buffer, PP.byteOffset, PP.byteLength);
-       let RP = 0;
-       for (let SP = 0; SP < vP.length; SP++)
- ... (15 more removed lines; see GitHub link above)
+     var Lt = ht(44714),
+       Rt = ht(57815),
+       At = ht(5600);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L41-L50` → after: `L13-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/670.js#L13-L17) · [Before (L41-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/670.js#L41-L50)

```diff
-       const RP = (JP = zP(JP)).specular;
-       let AP = Math.log2(JP.width);
-       if (AP = Math.round(AP) + 1, RP.mipmaps.length !== 6 * AP) throw new Error(`Unsupported specular mipmaps number "${RP.mipmaps.length}"`);
-       const fP = new Array(AP);
-       for (let sP = 0; sP < AP; sP++) {
-         fP[sP] = new Array(6);
-         for (let AP = 0; AP < 6; AP++) {
-           const SP = RP.mipmaps[6 * sP + AP];
-           fP[sP][AP] = new Uint8Array(PP.buffer, PP.byteOffset + JP.binaryDataPosition + SP.position, SP.length)
-         }
+       if ("string" === typeof tt) {
+         const ht = (0, At.m)(tt);
+         return ht ? new Blob([(0, At.e)(ht.base64)], {
+           type: ht.mimeType || pt
+         }) : null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L52` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/670.js#L19-L21) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/670.js#L52)

```diff
-       return fP
+       return tt instanceof Blob ? tt : new Blob([tt], {
+         type: pt
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L55-L245` → after: `L44-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L44-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/670.js#L44-L63) · [Before (L55-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/670.js#L55-L245)

```diff
-     function xP(PP, JP) {
-       JP = zP(JP);
-       const RP = new Array(6),
-         AP = JP.irradiance?.irradianceTexture;
-       if (AP) {
-         if (6 !== AP.faces.length) throw new Error(`Incorrect irradiance texture faces number "${AP.faces.length}"`);
-         for (let fP = 0; fP < 6; fP++) {
-           const sP = AP.faces[fP];
-           RP[fP] = new Uint8Array(PP.buffer, PP.byteOffset + JP.binaryDataPosition + sP.position, sP.length)
-         }
-       }
-       return RP
-     }
- 
-     function LP(PP, JP, RP) {
-       const AP = (RP = zP(RP)).specular;
- ... (175 more removed lines; see GitHub link above)
+     function et() {
+       "idle" === Gt && "function" === typeof createImageBitmap && (Gt = "pending", async function() {
+         const tt = document.createElement("canvas");
+         tt.width = 1, tt.height = 2;
+         const pt = tt.getContext("2d");
+         if (!pt) throw new Error("2d context unavailable");
+         pt.fillStyle = "#f00", pt.fillRect(0, 0, 1, 1), pt.fillStyle = "#0f0", pt.fillRect(0, 1, 1, 1);
+         const ht = bt(tt.toDataURL(), "");
+         if (!ht) throw new Error("toDataURL did not produce a base64 data URL");
+         const Lt = await createImageBitmap(ht, {
+           premultiplyAlpha: "none",
+           colorSpaceConversion: "none",
+           imageOrientation: "flipY"
+         });
+         pt.drawImage(Lt, 0, 0);
+         const Rt = pt.getImageData(0, 0, 1, 1).data;
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L248` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/670.js#L66) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/670.js#L248)

```diff
-   57891: (PP, JP, RP) => {
+   57815: (tt, pt, ht) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L250` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/670.js#L68-L69) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/670.js#L250)

```diff
-       d: () => SP
+       b: () => Lt.l,
+       c: () => Lt.t
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/670.js` (Changed code · before: `L252-L463` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44bR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-00fc5c4ea111cdcb7b74b51c8a336ad4eb82be2e3ffbf931d219180d7ca9f44b) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/670.js#L71-L72) · [Before (L252-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/670.js#L252-L463)

```diff
-     var AP = RP(57818),
-       fP = RP(44543);
-     let sP = !1;
- 
-     function SP() {
-       sP || (sP = !0, fP.e.prototype._sphericalPolynomialTargetSize = 0, fP.e.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(fP.e.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = AP.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = PP, this._texture._sphericalPolynomialComputed = !0
-             }))), null
-           }
-           return null
- ... (196 more removed lines; see GitHub link above)
+     var Lt = ht(44872);
+     (0, Lt.z)()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/671.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/671.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59)

#### 1. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L4-L6` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/671.js#L4-L31) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/671.js#L4-L6)

```diff
-   57823: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       _IESTextureLoader: () => GP
+   57882: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => At
+     });
+     var Lt = ht(57872),
+       Rt = ht(57889);
+ 
+     function At(tt) {
+       (0, Rt.b)(tt), (0, Lt.s)(tt);
+       const pt = tt._surfaces;
+       for (const ht of pt) ht._renderingContexts.length = 0, ht._ro?.disconnect(), ht._context.unconfigure();
+       pt.length = 0;
+       try {
+         tt._disposeManagedResources?.(), tt._disposeStorageBuffers?.()
+       } finally {
+         tt._device.destroy()
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L8` → after: `L33-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L33-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/671.js#L33-L86) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/671.js#L8)

```diff
-     var AP = RP(41003);
+     var Lt = ht(57832);
+     var Rt = "Babylon Lite v1.32.0",
+       At = ht(57878);
+ 
+     function bt(tt) {
+       return "clientWidth" in tt
+     }
+     var Ut = 1;
+ 
+     function Gt(tt, pt, ht) {
+       const Gt = pt.getContext("webgpu");
+       Gt || (0, Lt.b)(54), bt(pt) && pt.setAttribute("data-engine", Rt);
+       const et = ht?.format ?? navigator.gpu.getPreferredCanvasFormat(),
+         kt = ht?.srgb ? (mt = et).endsWith("-srgb") ? mt : `${mt}-srgb` : et;
+       var mt;
+       const Tt = ht?.alphaMode ?? "opaque";
+ ... (38 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L11` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/671.js#L89-L95) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/671.js#L11)

```diff
-       return PP.split(" ").filter((PP => "" !== PP)).map((PP => parseFloat(PP)))
+       const pt = tt.canvas;
+       if (!bt(pt)) return;
+       const ht = tt._w ?? pt.clientWidth,
+         Lt = tt._h ?? pt.clientHeight;
+       if (!(ht > 0 && Lt > 0)) return;
+       const Rt = Math.min(globalThis.devicePixelRatio || 1, tt.maxDevicePixelRatio);
+       mt(tt, ht * Rt | 0, Lt * Rt | 0)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L15-L17` → after: `L99-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L99-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/671.js#L99-L149) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/671.js#L15-L17)

```diff
-       for (; RP.length !== JP;) {
-         const JP = fP(PP.lines[PP.index++]);
-         RP.push(...JP)
+       const Lt = tt.canvas,
+         Rt = 0 | pt,
+         At = 0 | ht;
+       if (Rt > 0 && At > 0 && (Rt !== Lt.width || At !== Lt.height)) {
+         Lt.width = Rt, Lt.height = At, tt.scRT._width = Rt, tt.scRT._height = At;
+         for (const pt of tt._renderingContexts) pt._resize?.()
+       }
+     }
+     var Tt = 0;
+ 
+     function Ot(tt, pt) {
+       return -1 !== tt._renderingContexts.indexOf(pt)
+     }
+ 
+     function rt(tt, pt) {
+       return -1 === tt._renderingContexts.indexOf(pt) && (tt._renderingContexts.push(pt), !0)
+ ... (35 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L22-L26` → after: `L178-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L178-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/671.js#L178-L193) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/671.js#L22-L26)

```diff
-       let fP = 0,
-         sP = 0,
-         SP = 0,
-         GP = 0,
-         lP = 0,
+       mt(tt, pt, ht)
+     }
+ 
+     function ot(tt) {
+       tt._animFrameId && cancelAnimationFrame(tt._animFrameId), tt._animFrameId = 0, tt._renderFn = null, tt._flushGpuRetirements?.(tt)
+     }
+ 
+     function It(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt.surfaces;
+       if (ht !== tt.surfaces)
+         for (let Rt = ht.length; Rt--;) ht[Rt].engine !== tt && (0, Lt.b)(49);
+       Qt(tt, pt, ht)
+     }
+ 
+     function Qt(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt._surfaces,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L28-L54` → after: `L195-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L195-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/671.js#L195-L951) · [Before (L28-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/671.js#L28-L54)

```diff
-       for (let AP = 0; AP < PP.numberOfHorizontalAngles - 1; AP++)
-         if (RP < PP.horizontalAngles[AP + 1] || AP === PP.numberOfHorizontalAngles - 2) {
-           sP = AP, SP = PP.horizontalAngles[AP], GP = PP.horizontalAngles[AP + 1];
-           break
-         } for (let AP = 0; AP < PP.numberOfVerticalAngles - 1; AP++)
-         if (JP < PP.verticalAngles[AP + 1] || AP === PP.numberOfVerticalAngles - 2) {
-           fP = AP, lP = PP.verticalAngles[AP], wP = PP.verticalAngles[AP + 1];
-           break
-         } const IP = GP - SP,
-         gP = wP - lP;
-       if (0 === gP) return 0;
-       const jP = 0 === IP ? 0 : (RP - SP) / IP,
-         vP = (JP - lP) / gP,
-         yP = 0 === IP ? sP : sP + 1,
-         zP = (0, AP.Lerp)(PP.candelaValues[sP][fP], PP.candelaValues[yP][fP], jP),
-         pP = (0, AP.Lerp)(PP.candelaValues[sP][fP + 1], PP.candelaValues[yP][fP + 1], jP);
- ... (11 more removed lines; see GitHub link above)
+       for (let At = ht.length; At--;) Lt += ht[At]._renderingContexts.length;
+       if (!Lt) return tt.drawCallCount = 0, tt._flushGpuRetirements?.(tt);
+       const Rt = tt._device.createCommandEncoder({
+         label: "frame"
+       });
+       tt._currentEncoder = Rt, tt._currentDelta = pt;
+       try {
+         tt._gpuTimerBegin?.(Rt), Lt = 0;
+         for (let tt = 0; tt < ht.length; tt++) {
+           const pt = ht[tt];
+           pt._capturePreFrame?.(pt), et(pt);
+           const Rt = pt._renderingContexts;
+           for (let tt = 0; tt < Rt.length; tt++) {
+             const pt = Rt[tt];
+             pt._update(), Lt += pt._drawCallsPre + pt._record()
+           }
+ ... (741 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L56-L57` → after: `L953-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L953-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/671.js#L953-L958) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/671.js#L56-L57)

```diff
-               lines: new TextDecoder("utf-8").decode(PP).split("\n"),
-               index: 0
+             _tasks: [],
+             _currentProcessedTask: null,
+             build() {
+               for (let pt = 0; pt < tt._tasks.length; pt++) At(tt, tt._tasks[pt]);
+               for (const pt of tt._tasks)
+                 for (const tt of pt._passes) tt._initialize()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L59-L93` → after: `L960-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L960-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/671.js#L960-L1223) · [Before (L59-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/671.js#L59-L93)

```diff
-             RP = {
-               version: JP.lines[0],
-               candelaValues: [],
-               horizontalAngles: [],
-               verticalAngles: [],
-               numberOfHorizontalAngles: 0,
-               numberOfVerticalAngles: 0
-             };
-           for (JP.index = 1; JP.lines.length > 0 && !JP.lines[JP.index].includes("TILT=");) JP.index++;
-           JP.lines[JP.index].includes("INCLUDE"), JP.index++;
-           const AP = fP(JP.lines[JP.index++]);
-           RP.numberOfLights = AP[0], RP.lumensPerLamp = AP[1], RP.numberOfVerticalAngles = AP[3], RP.numberOfHorizontalAngles = AP[4], RP.photometricType = AP[5], RP.unitsType = AP[6], RP.width = AP[7], RP.length = AP[8], RP.height = AP[9], JP.index++;
-           for (let fP = 0; fP < RP.numberOfHorizontalAngles; fP++) RP.candelaValues[fP] = [];
-           sP(JP, RP.numberOfVerticalAngles, RP.verticalAngles), sP(JP, RP.numberOfHorizontalAngles, RP.horizontalAngles);
-           for (let fP = 0; fP < RP.numberOfHorizontalAngles; fP++) sP(JP, RP.numberOfVerticalAngles, RP.candelaValues[fP]);
-           let GP = -1;
- ... (19 more removed lines; see GitHub link above)
+             execute() {
+               let pt = 0;
+               for (const ht of tt._tasks)
+                 if (!1 !== ht.executionEnabled)
+                   if (ht.execute) pt += ht.execute();
+                   else
+                     for (const tt of ht._passes) pt += tt._execute();
+               return pt
+             },
+             dispose() {
+               for (const pt of tt._tasks) pt.dispose();
+               tt._tasks.length = 0, tt._currentProcessedTask = null
+             }
+           };
+           return tt
+         }();
+ ... (248 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/671.js` (Changed code · before: `L95-L99` → after: `L1225-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-95795c93699a3d9986c9e50fe07895f3634f608706b31e36e9f43039b2a1be59) · [After (L1225-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/671.js#L1225-L1305) · [Before (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/671.js#L95-L99)

```diff
-         }(new Uint8Array(PP.buffer, PP.byteOffset, PP.byteLength));
-         RP(AP.width, AP.height, !!JP.useMipMaps, !1, (() => {
-           const PP = JP.Ky();
-           JP.type = 1, JP.format = 6, JP._gammaSpace = !1, PP._uploadDataToTextureDirectly(JP, AP.data)
-         }))
+         }, {
+           binding: 1,
+           visibility: Lt.f.FRAGMENT,
+           sampler: {}
+         }]
+       })
+     }
+ 
+     function Ot(tt, pt, ht) {
+       const Lt = tt._device,
+         Rt = Lt.createCommandEncoder();
+       rt(tt, pt, Rt, ht), Lt.queue.submit([Rt.finish()])
+     }
+ 
+     function rt(tt, pt, ht, Lt) {
+       if (pt.mipLevelCount <= 1) return;
+ ... (65 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/672.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/672.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989)

#### 1. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/672.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/672.js#L4-L6)

```diff
-   57836: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       _BasisTextureLoader: () => LP
+   57939: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => et
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L8-L11` → after: `L8-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L8-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/672.js#L8-L156) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/672.js#L8-L11)

```diff
-     var AP, fP = RP(44651),
-       sP = RP(42702),
-       SP = RP(45023),
-       GP = RP(44389);
+     var Lt = ht(41225),
+       Rt = ht(41267),
+       At = ht(44818),
+       bt = ht(41232),
+       Ut = ht(41329);
+     class Gt {
+       constructor(tt, pt, ht, Lt) {
+         this.name = tt, this.worldAxisForNormal = pt, this.worldAxisForFileX = ht, this.worldAxisForFileY = Lt
+       }
+     }
+     class et {
+       static _NearestPow2Floor(tt) {
+         return tt <= 1 ? 1 : 1 << Math.floor(Math.log2(tt))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(tt) {
+         if (!tt.isCube) return null;
+ ... (133 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L13-L42` → after: `L158-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L158-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/672.js#L158-L401) · [Before (L13-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/672.js#L13-L42)

```diff
-     function lP() {
-       const PP = 0,
-         JP = 1,
-         RP = 2,
-         AP = 3,
-         fP = 6,
-         sP = 8,
-         SP = 9,
-         GP = 10,
-         lP = 14;
-       let wP = null;
- 
-       function IP(PP, JP, RP, AP, fP) {
-         const sP = PP.getImageTranscodedSizeInBytes(JP, RP, AP);
-         let SP = new Uint8Array(sP);
-         if (!PP.transcodeImage(SP, JP, RP, AP, 1, 0)) return null;
- ... (14 more removed lines; see GitHub link above)
+     function et(tt) {
+       return tt.charCodeAt(0) + (tt.charCodeAt(1) << 8) + (tt.charCodeAt(2) << 16) + (tt.charCodeAt(3) << 24)
+     }
+     const kt = et("DXT1"),
+       mt = et("DXT3"),
+       Tt = et("DXT5"),
+       Ot = et("DX10");
+     class rt {
+       static GetDDSInfo(tt) {
+         const pt = new Int32Array(tt.buffer, tt.byteOffset, 31),
+           ht = new Int32Array(tt.buffer, tt.byteOffset, 35);
+         let Lt = 1;
+         pt[2] & Ut && (Lt = Math.max(1, pt[7]));
+         const Rt = pt[21],
+           At = Rt === Ot ? ht[32] : 0;
+         let bt = 0;
+ ... (228 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/672.js` (Changed code · before: `L44-L283` → after: `L403-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c84cf67ed71fad5d83c6bf4f130d29d7b6a5d793abf02a9c6df281709515989) · [After (L403-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/672.js#L403-L426) · [Before (L44-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/672.js#L44-L283)

```diff
-               }
-             return sP
-           }(SP, 0, PP.getImageWidth(JP, RP) + 3 & -4, PP.getImageHeight(JP, RP) + 3 & -4)
-         }
-         return SP
-       }
-       onmessage = gP => {
-         if ("init" === gP.data.action) {
-           if (gP.data.url) try {
-             importScripts(gP.data.url)
-           } catch (jP) {
-             postMessage({
-               action: "error",
-               error: jP
-             })
-           }
- ... (224 more removed lines; see GitHub link above)
+                 Lt && tt._uploadDataToTextureDirectly(pt, Lt, Rt, At)
+               } else if (Lt.isRGB) pt.type = 0, 24 === st ? (pt.format = 4, jt = Qt * Yt * 3, Dt = rt._GetRGBArrayBuffer(Qt, Yt, ht.byteOffset + Bt, jt, ht.buffer, ut, Pt, gt), tt._uploadDataToTextureDirectly(pt, Dt, Rt, At)) : (pt.format = 5, jt = Qt * Yt * 4, Dt = rt._GetRGBAAr … [truncated]
+               else if (Lt.isLuminance) {
+                 const Lt = tt._getUnpackAlignement(),
+                   bt = Qt;
+                 jt = Math.floor((Qt + Lt - 1) / Lt) * Lt * (Yt - 1) + bt, Dt = rt._GetLuminanceArrayBuffer(Qt, Yt, ht.byteOffset + Bt, jt, ht.buffer), pt.format = 1, pt.type = 0, tt._uploadDataToTextureDirectly(pt, Dt, Rt, At)
+               } else jt = Math.max(4, Qt) / 4 * Math.max(4, Yt) / 4 * Xt, Dt = new Uint8Array(ht.buffer, ht.byteOffset + Bt, jt), pt.type = 0, tt._uploadCompressedDataToTextureDirectly(pt, lt, Qt, Yt, Dt, Rt, At)
+             }
+             Bt += st ? Qt * Yt * (st / 8) : jt, Qt *= .5, Yt *= .5, Qt = Math.max(1, Qt), Yt = Math.max(1, Yt)
+           }
+           if (void 0 !== ft) break
+         }
+         it && it.length > 0 ? Lt.sphericalPolynomial = At.d.ConvertCubeMapToSphericalPolynomial({
+           size: ot[4],
+           right: it[0],
+           left: it[1],
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/673.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/673.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L2)

```diff
- export const ids = [673];
+ export const ids = [672, 673];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L4-L6)

```diff
-   57872: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => xP
+   57950: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       _DDSTextureLoader: () => At
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L8-L19` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L8-L9) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L8-L19)

```diff
-     var AP = RP(40997),
-       fP = RP(40968),
-       sP = RP(45023),
-       SP = RP(44688),
-       GP = RP(44483),
-       lP = RP(42702),
-       wP = RP(44672),
-       IP = RP(44697),
-       gP = RP(40981),
-       jP = RP(44446),
-       vP = RP(44662),
-       yP = RP(44748);
+     var Lt = ht(44818),
+       Rt = ht(57934);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L21-L155` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L11-L18) · [Before (L21-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L21-L155)

```diff
-       get renderList() {
-         return this._renderList
-       }
-       set renderList(PP) {
-         this._renderList !== PP && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), PP && (this._unObserveRenderList = (0, gP.g)(PP, this._renderListHasChanged)), this._renderList = PP)
-       }
-       get disableImageProcessing() {
-         return this._disableImageProcessing
-       }
-       set disableImageProcessing(PP) {
-         PP !== this._disableImageProcessing && (this._disableImageProcessing = PP, this._scene.markAllMaterialsAsDirty(64))
-       }
-       get disableDepthPrePass() {
-         return this._disableDepthPrePass
-       }
-       set disableDepthPrePass(PP) {
- ... (119 more removed lines; see GitHub link above)
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(tt, pt, ht, At) {
+         const bt = pt.Vr();
+         let Ut, Gt = !1,
+           et = 1e3;
+         if (Array.isArray(tt))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L158-L681` → after: `L21-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L21-L32) · [Before (L158-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L158-L681)

```diff
-             this.renderListPredicate(RP) && this.renderList.push(RP)
-           }
-         }
-         this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
-       }
-       initRender(PP, JP) {
-         const RP = this.activeCamera ?? this._scene.activeCamera;
-         this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers … [truncated]
-       }
-       finishRender() {
-         const PP = this._scene;
-         this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (PP.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), PP._activeCamera = this._currentSceneCamera, this._currentSceneCamera  … [truncated]
-       }
-       render() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
- ... (508 more removed lines; see GitHub link above)
+             Ut = Rt.DDSTools.GetDDSInfo(ht), pt.width = Ut.width, pt.height = Ut.height, Gt = (Ut.isRGB || Ut.isLuminance || Ut.mipmapCount > 1) && pt.generateMipMaps, bt._unpackFlipY(Ut.isCompressed), Rt.DDSTools.UploadDDSLevels(bt, pt, ht, Ut, Gt, 6, -1, Lt), Ut.isFourCC || 1 ! … [truncated]
+           } else {
+             const At = tt;
+             Ut = Rt.DDSTools.GetDDSInfo(At), pt.width = Ut.width, pt.height = Ut.height, ht && (Ut.sphericalPolynomial = new Lt.f), Gt = (Ut.isRGB || Ut.isLuminance || Ut.mipmapCount > 1) && pt.generateMipMaps, bt._unpackFlipY(Ut.isCompressed), Rt.DDSTools.UploadDDSLevels(bt, pt, … [truncated]
+           }
+         bt._setCubeMapTextureParams(pt, Gt, et), pt.isReady = !0, pt.onLoadedObservable.notifyObservers(pt), pt.onLoadedObservable.clear(), At && At({
+           isDDS: !0,
+           width: pt.width,
+           info: Ut,
+           data: tt,
+           texture: pt
+         })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L683-L685` → after: `L34-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L34-L38) · [Before (L683-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L683-L685)

```diff
-       _unbindFrameBuffer(PP, JP) {
-         this._renderTarget && PP.unBindFramebuffer(this._renderTarget, this.isCube, (() => {
-           this.onAfterRenderObservable.notifyObservers(JP)
+       loadData(tt, pt, ht) {
+         const Lt = Rt.DDSTools.GetDDSInfo(tt),
+           At = (Lt.isRGB || Lt.isLuminance || Lt.mipmapCount > 1) && pt.generateMipMaps && Math.max(Lt.width, Lt.height) >> Lt.mipmapCount - 1 === 1;
+         ht(Lt.width, Lt.height, At, Lt.isFourCC, (() => {
+           Rt.DDSTools.UploadDDSLevels(pt.Vr(), pt, tt, Lt, At, 1)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L747` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L43) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L747)

```diff
-   57852: (PP, JP, RP) => {
+   57939: (tt, pt, ht) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L749-L750` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L45) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L749-L750)

```diff
-       c: () => wP,
-       g: () => IP
+       d: () => et
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L752-L760` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L47-L51) · [Before (L752-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L752-L760)

```diff
-     var AP = RP(44680),
-       fP = RP(42036),
-       sP = RP(40997),
-       SP = RP(44397),
-       GP = RP(44869);
-     const lP = {
-       positions: [1, 1, -1, 1, -1, -1, 1, -1],
-       indices: [0, 1, 2, 0, 2, 3]
-     };
+     var Lt = ht(41225),
+       Rt = ht(41267),
+       At = ht(44818),
+       bt = ht(41232),
+       Ut = ht(41329);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L762-L809` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L53-L54) · [Before (L762-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L762-L809)

```diff
-       constructor(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lP;
-         this._fullscreenViewport = new fP.b(0, 0, 1, 1);
-         const RP = JP.positions ?? lP.positions,
-           sP = JP.indices ?? lP.indices;
-         this.engine = PP, this._vertexBuffers = {
-           [AP.k.PositionKind]: new AP.k(PP, RP, AP.k.PositionKind, !1, !1, 2)
-         }, this._indexBuffer = PP.createIndexBuffer(sP), this._indexBufferLength = sP.length, this._onContextRestoredObserver = PP.ey.add((() => {
-           this._indexBuffer = PP.createIndexBuffer(sP);
-           for (const PP in this._vertexBuffers) {
-             this._vertexBuffers[PP]._rebuild()
-           }
-         }))
-       }
-       setViewport() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
- ... (32 more removed lines; see GitHub link above)
+       constructor(tt, pt, ht, Lt) {
+         this.name = tt, this.worldAxisForNormal = pt, this.worldAxisForFileX = ht, this.worldAxisForFileY = Lt
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L813-L873` → after: `L58-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L58-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L58-L100) · [Before (L813-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L813-L873)

```diff
-       static RegisterShaderCodeProcessing(PP, JP) {
-         JP ? IP._CustomShaderCodeProcessing[PP ?? ""] = JP : delete IP._CustomShaderCodeProcessing[PP ?? ""]
-       }
-       static _GetShaderCodeProcessing(PP) {
-         return IP._CustomShaderCodeProcessing[PP] ?? IP._CustomShaderCodeProcessing[""]
-       }
-       get name() {
-         return this.options.name
-       }
-       set name(PP) {
-         this.options.name = PP
-       }
-       isReady() {
-         return this._drawWrapper.effect?.isReady() ?? !1
-       }
-       get drawWrapper() {
- ... (45 more removed lines; see GitHub link above)
+       static _NearestPow2Floor(tt) {
+         return tt <= 1 ? 1 : 1 << Math.floor(Math.log2(tt))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(tt) {
+         if (!tt.isCube) return null;
+         tt.bJ()?.Vr().flushFramebuffer();
+         const pt = tt.getSize().width,
+           ht = tt._sphericalPolynomialTargetSize,
+           Lt = ht > 0 ? this._NearestPow2Floor(ht) : 0,
+           Rt = !tt.noMipmap && !0 === tt._texture?.generateMipMaps,
+           At = Lt > 0 && Lt < pt && Rt,
+           bt = At ? Math.max(0, Math.round(Math.log2(pt / Lt))) : 0,
+           Ut = At ? Math.max(1, Math.floor(pt / Math.pow(2, bt))) : pt,
+           Gt = tt.readPixels(0, bt, void 0, !1),
+           et = tt.readPixels(1, bt, void 0, !1);
+         let kt, mt;
+ ... (27 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L875-L882` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L102-L103) · [Before (L875-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L875-L882)

```diff
-       _gatherImports() {}
-       _postConstructor(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           AP = arguments.length > 2 ? arguments[2] : void 0,
-           fP = arguments.length > 3 ? arguments[3] : void 0;
-         this._importPromises.length = 0, fP && this._importPromises.push(...fP);
-         const sP = this.options.engine.isWebGPU && !IP.ForceGLSL;
-         this._gatherImports(sP, this._importPromises), this.options.useShaderStore && "postprocess" === this._shaderPath.vertex && this._importPromises.push(sP && this._webGPUReady ? RP.e(726).then((() => RP(68374))) : RP.e(715).then((() => RP(68242)))), void 0 !== AP && AP(sP, t … [truncated]
+       static _AreaElement(tt, pt) {
+         return Math.atan2(tt * pt, Math.sqrt(tt * tt + pt * pt + 1))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L884-L898` → after: `L105-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L105-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L105-L124) · [Before (L884-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L884-L898)

```diff
-       updateEffect() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           AP = arguments.length > 3 ? arguments[3] : void 0,
-           fP = arguments.length > 4 ? arguments[4] : void 0,
-           sP = arguments.length > 5 ? arguments[5] : void 0,
-           GP = arguments.length > 6 ? arguments[6] : void 0,
-           lP = arguments.length > 7 ? arguments[7] : void 0;
-         const wP = IP._GetShaderCodeProcessing(this.name);
-         if (wP?.defineCustomBindings) {
-           const AP = JP?.slice() ?? [];
-           AP.push(...this.options.uniforms);
-           const fP = RP?.slice() ?? [];
-           fP.push(...this.options.samplers), PP = wP.defineCustomBindings(this.name, PP, AP, fP), JP = AP, RP = fP
+       static _DownsampleFace(tt, pt, ht, Lt) {
+         const Rt = tt instanceof Float32Array ? tt : Float32Array.from(tt),
+           At = ht * ht * Lt,
+           bt = new Float32Array(At),
+           Ut = pt / ht,
+           Gt = 1 / (Ut * Ut);
+         for (let kt = 0; kt < ht; kt++) {
+           const tt = Math.floor(kt * Ut),
+             At = Math.floor((kt + 1) * Ut);
+           for (let et = 0; et < ht; et++) {
+             const mt = Math.floor(et * Ut),
+               Tt = Math.floor((et + 1) * Ut),
+               Ot = (kt * ht + et) * Lt;
+             for (let ht = 0; ht < Lt; ht++) {
+               let Ut = 0;
+               for (let bt = tt; bt < At; bt++)
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L900-L931` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L126-L129) · [Before (L900-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L900-L931)

```diff
-         this.options.defines = PP || "";
-         const gP = this._shadersLoaded || 0 === this._importPromises.length ? void 0 : async () => {
-           await Promise.all(this._importPromises), this._shadersLoaded = !0
-         };
-         let jP;
-         jP = this.options.extraInitializationsAsync ? async () => {
-           await (gP?.()), await this.options.extraInitializationsAsync()
-         }: gP, this.options.useShaderStore ? this._drawWrapper.effect = this.options.engine.createEffect({
-           vertex: GP ?? this._shaderPath.vertex,
-           fragment: lP ?? this._shaderPath.fragment
-         }, {
-           attributes: this.options.attributeNames,
-           uniformsNames: JP || this.options.uniforms,
-           uniformBuffersNames: this.options.uniformBuffers,
-           samplers: RP || this.options.samplers,
-           defines: null !== PP ? PP : "",
- ... (16 more removed lines; see GitHub link above)
+         if (tt instanceof Float32Array) return bt;
+         const et = new(0, tt.constructor)(At);
+         for (let kt = 0; kt < At; kt++) et[kt] = bt[kt] + .5 | 0;
+         return et
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L933-L990` → after: `L131-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L131-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L131-L142) · [Before (L933-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L933-L990)

```diff
-     }
-     IP.ForceGLSL = !1, IP._CustomShaderCodeProcessing = {}
-   },
-   57884: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       Dispose: () => LP,
-       DumpData: () => xP,
-       DumpDataAsync: () => pP,
-       DumpFramebuffer: () => zP,
-       DumpTools: () => HP,
-       EncodeImageAsync: () => yP,
-       RegisterDumpTools: () => nP
-     });
-     var AP = RP(44547),
-       fP = RP(57852),
-       sP = RP(44651),
- ... (42 more removed lines; see GitHub link above)
+       static ConvertCubeMapToSphericalPolynomial(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const ht = pt > 0 ? this._NearestPow2Floor(pt) : 0;
+         if (ht > 0 && tt.size > ht) {
+           const pt = 5 === tt.format ? 4 : 3,
+             Lt = ["right", "left", "up", "down", "front", "back"],
+             Rt = {};
+           for (const At of Lt) Rt[At] = this._DownsampleFace(tt[At], tt.size, ht, pt);
+           tt = {
+             ...tt,
+             ...Rt,
+             size: ht
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L993-L1049` → after: `L145-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L145-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L145-L178) · [Before (L993-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L993-L1049)

```diff
-       }()), await gP
-     }
-     let vP = (() => {
-       var PP;
-       let JP, RP = [];
-       return PP = class {
-         static async EncodeImageAsync(PP, JP, RP, AP, fP, SP) {
-           const GP = await jP(),
-             lP = GP.dumpEngine;
-           lP.engine.setSize(JP, RP, !0);
-           const wP = lP.engine.createRawTexture(PP, JP, RP, 5, !1, !fP, 1);
-           return lP.renderer.setViewport(), lP.renderer.applyEffectWrapper(lP.wrapper), lP.wrapper.effect._bindTexture("textureSampler", wP), lP.renderer.draw(), wP.dispose(), await new Promise(((PP, JP) => {
-             sP.e.ToBlob(GP.canvas, (RP => {
-               RP ? PP(RP) : JP(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
-             }), AP, SP)
-           }))
- ... (41 more removed lines; see GitHub link above)
+         const Lt = new At.b;
+         let Gt = 0;
+         const et = 2 / tt.size,
+           kt = et,
+           mt = .5 * et,
+           Tt = mt - 1;
+         for (let At = 0; At < 6; At++) {
+           const pt = this._FileFaces[At],
+             ht = tt[pt.name];
+           let Ot = Tt;
+           const rt = 5 === tt.format ? 4 : 3;
+           for (let At = 0; At < tt.size; At++) {
+             let ft = Tt;
+             for (let kt = 0; kt < tt.size; kt++) {
+               const Tt = pt.worldAxisForFileX.scale(ft).add(pt.worldAxisForFileY.scale(Ot)).add(pt.worldAxisForNormal);
+               Tt.normalize();
+ ... (18 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L1051` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L180-L181) · [Before (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L1051)

```diff
-         RP = PP
+         const Ot = 6 * (4 * Math.PI) / 6 / Gt;
+         return Lt.scaleInPlace(Ot), Lt.convertIncidentRadianceToIrradiance(), Lt.convertIrradianceToLambertianRadiance(), At.f.FromHarmonics(Lt)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L1085` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L186) · [Before (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L1085)

```diff
-   57865: (PP, JP, RP) => {
+   57934: (tt, pt, ht) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L1087-L1089` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L188) · [Before (L1087-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L1087-L1089)

```diff
-       d: () => vP,
-       g: () => yP,
-       j: () => zP
+       DDSTools: () => rt
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L1091-L1177` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L190-L195) · [Before (L1091-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L1091-L1177)

```diff
-     var AP = RP(45023),
-       fP = RP(57872),
-       sP = RP(44547),
-       SP = RP(57846),
-       GP = RP(44574),
-       lP = RP(57879),
-       wP = RP(44553);
-     class IP extends SP.b {
-       getClassName() {
-         return "PassPostProcess"
-       }
-       constructor(PP, JP) {
-         let RP = arguments.length > 4 ? arguments[4] : void 0;
-         const AP = {
-           size: "number" === typeof JP ? JP : void 0,
-           camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
- ... (71 more removed lines; see GitHub link above)
+     var Lt = ht(41267),
+       Rt = ht(42964),
+       At = ht(57939),
+       bt = ht(44903);
+     const Ut = 131072,
+       Gt = 131072;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L1179-L1202` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L197-L198) · [Before (L1179-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L1179-L1202)

```diff
-     function vP(PP, JP, RP, AP, fP, sP, GP, lP) {
-       const wP = JP.Ky();
-       return JP.isReady = !1, fP = fP ?? JP.samplingMode, AP = AP ?? JP.type, sP = sP ?? JP.format, GP = GP ?? JP.width, lP = lP ?? JP.height, -1 === AP && (AP = 0), new Promise((IP => {
-         const gP = new SP.b("postprocess", PP, null, null, 1, null, fP, wP, !1, void 0, AP, void 0, null, !1, sP);
-         gP.externalTextureSamplerBinding = !0;
-         const jP = wP.createRenderTargetTexture({
-           width: GP,
-           height: lP
-         }, {
-           generateDepthBuffer: !1,
-           generateMipMaps: !1,
-           generateStencilBuffer: !1,
-           samplingMode: fP,
-           type: AP,
-           format: sP
-         });
- ... (8 more removed lines; see GitHub link above)
+     function et(tt) {
+       return tt.charCodeAt(0) + (tt.charCodeAt(1) << 8) + (tt.charCodeAt(2) << 16) + (tt.charCodeAt(3) << 24)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L1204-L1329` → after: `L200-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L200-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L200-L227) · [Before (L1204-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L1204-L1329)

```diff
-     async function yP(PP, JP, sP) {
-       let GP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-         lP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
-         wP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         IP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-       await async function(PP) {
-         if (PP.isReady()) return;
-         if (PP.loadingError) throw new Error(PP.errorObject?.message || `Texture ${PP.name} errored while loading.`);
-         const JP = PP.onLoadObservable;
-         if (JP) return await new Promise((PP => JP.addOnce((() => PP()))));
-         const RP = PP._texture?.onLoadedObservable;
-         if (RP) return await new Promise((PP => RP.addOnce((() => PP()))));
-         throw new Error(`Cannot determine readiness of texture ${PP.name}.`)
-       }(PP);
-       const jP = PP.getInternalTexture(),
-         vP = PP.is3D || !!jP?.is3D,
- ... (110 more removed lines; see GitHub link above)
+     const kt = et("DXT1"),
+       mt = et("DXT3"),
+       Tt = et("DXT5"),
+       Ot = et("DX10");
+     class rt {
+       static GetDDSInfo(tt) {
+         const pt = new Int32Array(tt.buffer, tt.byteOffset, 31),
+           ht = new Int32Array(tt.buffer, tt.byteOffset, 35);
+         let Lt = 1;
+         pt[2] & Ut && (Lt = Math.max(1, pt[7]));
+         const Rt = pt[21],
+           At = Rt === Ot ? ht[32] : 0;
+         let bt = 0;
+         switch (Rt) {
+           case 113:
+             bt = 2;
+ ... (12 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L1331-L1333` → after: `L229-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L229-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L229-L250) · [Before (L1331-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L1331-L1333)

```diff
-             throw Error("Render to texture failed.")
-           } finally {
-             zP.dispose(), yP.dispose()
+         }
+         return {
+           width: pt[4],
+           height: pt[3],
+           mipmapCount: Lt,
+           isFourCC: 4 === (4 & pt[20]),
+           isRGB: 64 === (64 & pt[20]),
+           isLuminance: (pt[20] & Gt) === Gt,
+           isCube: 512 === (512 & pt[28]),
+           isCompressed: Rt === kt || Rt === mt || Rt === Tt,
+           dxgiFormat: At,
+           textureType: bt
+         }
+       }
+       static _GetHalfFloatAsFloatRGBAArrayBuffer(tt, pt, ht, Lt, Rt, At) {
+         const Ut = new Float32Array(Lt),
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L1335` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L252) · [Before (L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L1335)

```diff
-         }(PP, pP, xP, GP, lP, IP)
+         return Ut
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L1337-L1344` → after: `L254-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L254-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L254-L264) · [Before (L1337-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L1337-L1344)

```diff
-       let LP = await PP.readPixels(GP, lP);
-       if (!LP) throw new Error(`Failed to read pixels from texture ${PP.name}.`);
-       if (LP instanceof Float32Array) {
-         const PP = new Uint8Array(LP.length);
-         let JP = LP.length;
-         for (; JP--;) {
-           const RP = LP[JP];
-           PP[JP] = Math.round(255 * (0, gP.Clamp)(RP))
+       static _GetHalfFloatRGBAArrayBuffer(tt, pt, ht, Lt, Rt, At) {
+         if (rt.StoreLODInAlphaChannel) {
+           const Ut = new Uint16Array(Lt),
+             Gt = new Uint16Array(Rt, ht);
+           let et = 0;
+           for (let ht = 0; ht < pt; ht++)
+             for (let pt = 0; pt < tt; pt++) {
+               const Lt = 4 * (pt + ht * tt);
+               Ut[et] = Gt[Lt], Ut[et + 1] = Gt[Lt + 1], Ut[et + 2] = Gt[Lt + 2], Ut[et + 3] = (0, bt.h)(At), et += 4
+             }
+           return Ut
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L1346-L1358` → after: `L266-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L266-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L266-L276) · [Before (L1346-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L1346-L1358)

```diff
-         LP = PP
-       }
-       const HP = pP * xP,
-         ZP = 4 * HP;
-       if (LP.length !== ZP) {
-         const PP = 0 === HP ? 0 : LP.length / HP;
-         if (1 === PP || 2 === PP || 3 === PP) {
-           const JP = new Uint8Array(ZP);
-           for (let RP = 0, AP = 0, fP = 0; RP < HP; RP++, fP += 4) {
-             const RP = LP[AP++];
-             if (1 === PP) {
-               JP[fP] = RP, JP[fP + 1] = RP, JP[fP + 2] = RP, JP[fP + 3] = 255;
-               continue
+         return new Uint16Array(Rt, ht, Lt)
+       }
+       static _GetFloatRGBAArrayBuffer(tt, pt, ht, Lt, Rt, At) {
+         if (rt.StoreLODInAlphaChannel) {
+           const bt = new Float32Array(Lt),
+             Ut = new Float32Array(Rt, ht);
+           let Gt = 0;
+           for (let ht = 0; ht < pt; ht++)
+             for (let pt = 0; pt < tt; pt++) {
+               const Lt = 4 * (pt + ht * tt);
+               bt[Gt] = Ut[Lt], bt[Gt + 1] = Ut[Lt + 1], bt[Gt + 2] = Ut[Lt + 2], bt[Gt + 3] = At, Gt += 4
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L1366-L1723` → after: `L290-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L290-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L290-L297) · [Before (L1366-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L1366-L1723)

```diff
-       return LP
-     }
-     const zP = {
-       CreateResizedCopy: function(PP, JP, RP) {
-         let sP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         const SP = PP.YM(),
-           GP = SP.Ky(),
-           lP = new fP.d("resized" + PP.name, {
-             width: JP,
-             height: RP
-           }, SP, !PP.noMipmap, !0, PP._texture.type, !1, PP.samplingMode, !1);
-         lP.wrapU = PP.wrapU, lP.wrapV = PP.wrapV, lP.uOffset = PP.uOffset, lP.vOffset = PP.vOffset, lP.uScale = PP.uScale, lP.vScale = PP.vScale, lP.uAng = PP.uAng, lP.vAng = PP.vAng, lP.wAng = PP.wAng, lP.coordinatesIndex = PP.coordinatesIndex, lP.level = PP.level, lP.anisotropi … [truncated]
-         const wP = new IP("pass", 1, null, sP ? AP.h.BILINEAR_SAMPLINGMODE : AP.h.NEAREST_SAMPLINGMODE, GP, !1, 0);
-         return wP.externalTextureSamplerBinding = !0, wP.onEffectCreatedObservable.addOnce((JP => {
-           JP.executeWhenCompiled((() => {
-             wP.onApply = function(JP) {
- ... (342 more removed lines; see GitHub link above)
+       static _GetFloatAsUIntRGBAArrayBuffer(tt, pt, ht, Rt, At, bt) {
+         const Ut = new Uint8Array(Rt),
+           Gt = new Float32Array(At, ht);
+         let et = 0;
+         for (let kt = 0; kt < pt; kt++)
+           for (let pt = 0; pt < tt; pt++) {
+             const ht = 4 * (pt + kt * tt);
+             Ut[et] = 255 * (0, Lt.Clamp)(Gt[ht]), Ut[et + 1] = 255 * (0, Lt.Clamp)(Gt[ht + 1]), Ut[et + 2] = 255 * (0, Lt.Clamp)(Gt[ht + 2]), rt.StoreLODInAlphaChannel ? Ut[et + 3] = bt : Ut[et + 3] = 255 * (0, Lt.Clamp)(Gt[ht + 3]), et += 4
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L1725-L1726` → after: `L299-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L299-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L299-L308) · [Before (L1725-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L1725-L1726)

```diff
-           static _Parse(JP, RP, AP, fP) {
-             return wP.d.Parse((() => new PP(JP.name, JP.fragmentUrl, JP.parameters, JP.samplers, JP.options, RP, JP.renderTargetSamplingMode, JP._engine, JP.reusable, JP.defines, JP.textureType, JP.vertexUrl, JP.indexParameters, !1, JP.textureFormat)), JP, AP, fP)
+         return Ut
+       }
+       static _GetHalfFloatAsUIntRGBAArrayBuffer(tt, pt, ht, Rt, At, Ut) {
+         const Gt = new Uint8Array(Rt),
+           et = new Uint16Array(At, ht);
+         let kt = 0;
+         for (let mt = 0; mt < pt; mt++)
+           for (let pt = 0; pt < tt; pt++) {
+             const ht = 4 * (pt + mt * tt);
+             Gt[kt] = 255 * (0, Lt.Clamp)((0, bt.c)(et[ht])), Gt[kt + 1] = 255 * (0, Lt.Clamp)((0, bt.c)(et[ht + 1])), Gt[kt + 2] = 255 * (0, Lt.Clamp)((0, bt.c)(et[ht + 2])), rt.StoreLODInAlphaChannel ? Gt[kt + 3] = Ut : Gt[kt + 3] = 255 * (0, Lt.Clamp)((0, bt.c)(et[ht + 3])), kt … [truncated]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L1728-L1964` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L310) · [Before (L1728-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L1728-L1964)

```diff
-         }, (() => {
-           const RP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-           JP = [(0, lP.F)()], GP = [(0, lP.F)()], gP = [(0, lP.F)()], yP = [(0, lP.F)()], zP = [(0, lP.F)()], xP = [(0, lP.l)()], LP = [(0, lP.F)()], HP = [(0, lP.F)()], ZP = [(0, lP.F)()], nP = [(0, lP.F)()], DP = [(0, lP.F)()], TP = [(0, lP.F)()], hP = [(0, lP.F)()], aP = [(0,  … [truncated]
-             kind: "getter",
-             name: "name",
-             static: !1,
-             private: !1,
-             access: {
-               has: PP => "name" in PP,
-               get: PP => PP.name
-             },
-             metadata: RP
-           }, null, WP), (0, AP.j)(PP, null, ZP, {
-             kind: "getter",
-             name: "alphaMode",
-             static: !1,
- ... (221 more removed lines; see GitHub link above)
+         return Gt
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L1966-L1976` → after: `L312-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L312-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L312-L321) · [Before (L1966-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L1966-L1976)

```diff
-       constructor(PP) {
-         let JP = arguments.length > 2 ? arguments[2] : void 0;
-         const RP = {
-           name: PP,
-           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || fP.b.LastCreatedEngine,
-           useShaderStore: !0,
-           useAsPostProcess: !0,
-           fragmentShader: sP.FragmentUrl,
-           ...JP
-         };
-         RP.engine || (RP.engine = fP.b.LastCreatedEngine), super(RP)
+       static _GetRGBAArrayBuffer(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
+         const et = new Uint8Array(Lt),
+           kt = new Uint8Array(Rt, ht);
+         let mt = 0;
+         for (let Tt = 0; Tt < pt; Tt++)
+           for (let pt = 0; pt < tt; pt++) {
+             const ht = 4 * (pt + Tt * tt);
+             et[mt] = kt[ht + At], et[mt + 1] = kt[ht + bt], et[mt + 2] = kt[ht + Ut], et[mt + 3] = kt[ht + Gt], mt += 4
+           }
+         return et
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L1978-L1982` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L323-L324) · [Before (L1978-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L1978-L1982)

```diff
-     }
-     sP.FragmentUrl = "pass";
-     class SP extends AP.g {
-       _gatherImports(PP, JP) {
-         PP ? (this._webGPUReady = !0, JP.push(Promise.all([RP.e(735).then((() => RP(68447)))]))) : JP.push(Promise.all([RP.e(736).then((() => RP(68456)))])), super._gatherImports(PP, JP)
+       static _ExtractLongWordOrder(tt) {
+         return 0 === tt || 255 === tt || -16777216 === tt ? 0 : 1 + rt._ExtractLongWordOrder(tt >> 8)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L1984-L1993` → after: `L326-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L326-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L326-L335) · [Before (L1984-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L1984-L1993)

```diff
-       constructor(PP) {
-         super({
-           ...arguments.length > 2 ? arguments[2] : void 0,
-           name: PP,
-           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || fP.b.LastCreatedEngine,
-           useShaderStore: !0,
-           useAsPostProcess: !0,
-           fragmentShader: SP.FragmentUrl,
-           defines: "#define POSITIVEX"
-         }), this._face = 0
+       static _GetRGBArrayBuffer(tt, pt, ht, Lt, Rt, At, bt, Ut) {
+         const Gt = new Uint8Array(Lt),
+           et = new Uint8Array(Rt, ht);
+         let kt = 0;
+         for (let mt = 0; mt < pt; mt++)
+           for (let pt = 0; pt < tt; pt++) {
+             const ht = 3 * (pt + mt * tt);
+             Gt[kt] = et[ht + At], Gt[kt + 1] = et[ht + bt], Gt[kt + 2] = et[ht + Ut], kt += 3
+           }
+         return Gt
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L1995-L1996` → after: `L337-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L337-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L337-L346) · [Before (L1995-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L1995-L1996)

```diff
-       get face() {
-         return this._face
+       static _GetLuminanceArrayBuffer(tt, pt, ht, Lt, Rt) {
+         const At = new Uint8Array(Lt),
+           bt = new Uint8Array(Rt, ht);
+         let Ut = 0;
+         for (let Gt = 0; Gt < pt; Gt++)
+           for (let pt = 0; pt < tt; pt++) {
+             const ht = pt + Gt * tt;
+             At[Ut] = bt[ht], Ut++
+           }
+         return At
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L1998-L2001` → after: `L348-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L348-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L348-L368) · [Before (L1998-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L1998-L2001)

```diff
-       set face(PP) {
-         if (!(PP < 0 || PP > 5)) switch (this._face = PP, this._face) {
-           case 0:
-             this.updateEffect("#define POSITIVEX");
+       static UploadDDSLevels(tt, pt, ht, Lt, bt, Gt) {
+         let et = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
+           ft = arguments.length > 7 ? arguments[7] : void 0,
+           Kt = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
+           it = null;
+         Lt.sphericalPolynomial && (it = []);
+         const qt = !!tt.getCaps().s3tc;
+         pt.generateMipMaps = bt;
+         const ot = new Int32Array(ht.buffer, ht.byteOffset, 31);
+         let It, Qt, Yt, Bt, Dt, Mt, Ct, jt = 0,
+           lt = 0,
+           Xt = 1;
+         if (542327876 !== ot[0]) return void Rt.c.Error("Invalid magic number in DDS header");
+         if (!Lt.isFourCC && !Lt.isRGB && !Lt.isLuminance) return void Rt.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
+         if (Lt.isCompressed && !qt) return void Rt.c.Error("Compressed textures are not supported on this platform.");
+         let st = ot[22];
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L2003-L2004` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L370-L371) · [Before (L2003-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L2003-L2004)

```diff
-           case 1:
-             this.updateEffect("#define NEGATIVEX");
+           case mt:
+             Xt = 16, lt = 33778;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L2006-L2007` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L373-L374) · [Before (L2006-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L2006-L2007)

```diff
-           case 2:
-             this.updateEffect("#define POSITIVEY");
+           case Tt:
+             Xt = 16, lt = 33779;
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L2009-L2010` → after: `L376-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L376-L377) · [Before (L2009-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L2009-L2010)

```diff
-           case 3:
-             this.updateEffect("#define NEGATIVEY");
+           case 113:
+             dt = !0, st = 64;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L2012-L2013` → after: `L379-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L379-L380) · [Before (L2012-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L2012-L2013)

```diff
-           case 4:
-             this.updateEffect("#define POSITIVEZ");
+           case 116:
+             dt = !0, st = 128;
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L2015-L2016` → after: `L382-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L382-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L382-L452) · [Before (L2015-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L2015-L2016)

```diff
-           case 5:
-             this.updateEffect("#define NEGATIVEZ")
+           case Ot: {
+             Bt += 20;
+             let tt = !1;
+             switch (Lt.dxgiFormat) {
+               case 10:
+                 dt = !0, st = 64, tt = !0;
+                 break;
+               case 2:
+                 dt = !0, st = 128, tt = !0;
+                 break;
+               case 88:
+                 Lt.isRGB = !0, Lt.isFourCC = !1, st = 32, tt = !0
+             }
+             if (tt) break
+           }
+           default:
+ ... (55 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/673.js` (Changed code · before: `L2020` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-210036683b79225a4ba0bb1c8355564e47180d97d4b11b506b95c4c4bd9719e1) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/673.js#L468) · [Before (L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/673.js#L2020)

```diff
-     SP.FragmentUrl = "passCube"
+     rt.StoreLODInAlphaChannel = !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/674.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/674.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/674.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/674.js#L4)

```diff
-   57899: (PP, JP, RP) => {
+   57960: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/674.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/674.js#L6)

```diff
-       _HDRTextureLoader: () => IP
+       _ENVTextureLoader: () => Mt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L8-L80` → after: `L8-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/674.js#L8-L37) · [Before (L8-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/674.js#L8-L80)

```diff
-     var AP = RP(40968);
-     class fP {
-       static ConvertPanoramaToCubemap(PP, JP, RP, AP) {
-         let fP, sP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           SP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!PP) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (PP.length != JP * RP * 3) {
-           if (PP.length != JP * RP * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           fP = 4
-         } else fP = 3;
-         return {
-           front: this.CreateCubemapTexture(AP, this.FACE_FRONT, PP, JP, RP, sP, SP, fP),
-           back: this.CreateCubemapTexture(AP, this.FACE_BACK, PP, JP, RP, sP, SP, fP),
-           left: this.CreateCubemapTexture(AP, this.FACE_LEFT, PP, JP, RP, sP, SP, fP),
-           right: this.CreateCubemapTexture(AP, this.FACE_RIGHT, PP, JP, RP, sP, SP, fP),
-           up: this.CreateCubemapTexture(AP, this.FACE_UP, PP, JP, RP, sP, SP, fP),
- ... (57 more removed lines; see GitHub link above)
+     var Lt = ht(44771),
+       Rt = ht(41225),
+       At = ht(41267),
+       bt = ht(44818),
+       Ut = ht(44681),
+       Gt = ht(44821),
+       et = (ht(44923), ht(57969)),
+       kt = ht(42964),
+       mt = (ht(57980), ht(57996), ht(44897));
+     const Tt = "image/png",
+       Ot = [134, 22, 135, 150, 246, 214, 150, 54];
+ 
+     function rt(tt) {
+       const pt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
+       let ht = 0;
+       for (let bt = 0; bt < Ot.length; bt++)
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L84-L85` → after: `L41-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L41-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/674.js#L41-L51) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/674.js#L84-L85)

```diff
-       let RP, AP = "";
-       for (let fP = JP; fP < PP.length - JP && (RP = String.fromCharCode(PP[fP]), "\n" != RP); fP++) AP += RP;
+       const ht = (pt = ft(pt)).specular;
+       let Lt = Math.log2(pt.width);
+       if (Lt = Math.round(Lt) + 1, ht.mipmaps.length !== 6 * Lt) throw new Error(`Unsupported specular mipmaps number "${ht.mipmaps.length}"`);
+       const Rt = new Array(Lt);
+       for (let At = 0; At < Lt; At++) {
+         Rt[At] = new Array(6);
+         for (let Lt = 0; Lt < 6; Lt++) {
+           const bt = ht.mipmaps[6 * At + Lt];
+           Rt[At][Lt] = new Uint8Array(tt.buffer, tt.byteOffset + pt.binaryDataPosition + bt.position, bt.length)
+         }
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L89-L91` → after: `L55-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L55-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/674.js#L55-L123) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/674.js#L89-L91)

```diff
-     function GP(PP) {
-       let JP = SP(PP, 0);
-       if ("#" != JP[0] || "?" != JP[1]) throw "Bad HDR Format.";
+     function it(tt, pt) {
+       pt = ft(pt);
+       const ht = new Array(6),
+         Lt = pt.irradiance?.irradianceTexture;
+       if (Lt) {
+         if (6 !== Lt.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Lt.faces.length}"`);
+         for (let Rt = 0; Rt < 6; Rt++) {
+           const At = Lt.faces[Rt];
+           ht[Rt] = new Uint8Array(tt.buffer, tt.byteOffset + pt.binaryDataPosition + At.position, At.length)
+         }
+       }
+       return ht
+     }
+ 
+     function qt(tt, pt, ht) {
+       const Lt = (ht = ft(ht)).specular;
+ ... (53 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L94-L109` → after: `L126-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L126-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/674.js#L126-L213) · [Before (L94-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/674.js#L94-L109)

```diff
-         fP = 0;
-       do {
-         fP += JP.length + 1, JP = SP(PP, fP), "FORMAT=32-bit_rle_rgbe" == JP ? AP = !0 : 0 == JP.length && (RP = !0)
-       } while (!RP);
-       if (!AP) throw "HDR Bad header format, unsupported FORMAT";
-       fP += JP.length + 1, JP = SP(PP, fP);
-       const sP = /^-Y (.*) \+X (.*)$/g.exec(JP);
-       if (!sP || sP.length < 3) throw "HDR Bad header format, no size";
-       const GP = parseInt(sP[2]),
-         lP = parseInt(sP[1]);
-       if (GP < 8 || GP > 32767) throw "HDR Bad header format, unsupported size";
-       return fP += JP.length + 1, {
-         height: lP,
-         width: GP,
-         dataPosition: fP
-       }
+         Kt = null,
+         it = null,
+         qt = null;
+       const It = Ot.getCaps();
+       It.textureLOD ? Ot._features.supportRenderAndCopyToLodForFloatTextures ? It.textureHalfFloatRender && It.textureHalfFloatLinearFiltering ? (rt = !0, tt.type = 2) : It.textureFloatRender && It.textureFloatLinearFiltering && (rt = !0, tt.type = 1) : rt = !1 : (rt = !1, ft = R … [truncated]
+       let Qt = 0;
+       if (rt) Ot.isWebGPU ? (Qt = 1, await ht.e(708).then((() => ht(68555)))) : await ht.e(690).then((() => ht(68562))), Kt = new et.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Ot, !1, void 0, tt.type, void 0, null, !1, void 0, Qt), tt._isRGBD = !1, tt.invertY = !1, it  … [truncated]
+         generateDepthBuffer: !1,
+         generateMipMaps: !0,
+         generateStencilBuffer: !1,
+         samplingMode: 3,
+         type: tt.type,
+         format: 5
+       });
+       else if (tt._isRGBD = !0, tt.invertY = !0, ft) {
+         const pt = 3;
+ ... (72 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L113-L152` → after: `L217-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L217-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/674.js#L217-L222) · [Before (L113-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/674.js#L113-L152)

```diff
-       return function(PP, JP) {
-         let RP = JP.height;
-         const AP = JP.width;
-         let fP, SP, GP, lP, IP, gP, jP, vP, yP = JP.dataPosition;
-         const zP = new ArrayBuffer(4 * AP),
-           pP = new Uint8Array(zP),
-           xP = new ArrayBuffer(JP.width * JP.height * 4 * 3),
-           LP = new Float32Array(xP);
-         for (; RP > 0;) {
-           if (fP = PP[yP++], SP = PP[yP++], GP = PP[yP++], lP = PP[yP++], 2 != fP || 2 != SP || 128 & GP || JP.width < 8 || JP.width > 32767) return wP(PP, JP);
-           if ((GP << 8 | lP) != AP) throw "HDR Bad header format, wrong scan line width";
-           for (gP = 0, vP = 0; vP < 4; vP++)
-             for (jP = (vP + 1) * AP; gP < jP;)
-               if (fP = PP[yP++], SP = PP[yP++], fP > 128) {
-                 if (IP = fP - 128, 0 == IP || IP > jP - gP) throw "HDR Bad Format, bad scanline data (run)";
-                 for (; IP-- > 0;) pP[gP++] = SP
- ... (24 more removed lines; see GitHub link above)
+       const ht = (pt = ft(pt)).irradiance;
+       if (!ht) return;
+       const Lt = new bt.f;
+       Rt.s.FromArrayToRef(ht.x, 0, Lt.x), Rt.s.FromArrayToRef(ht.y, 0, Lt.y), Rt.s.FromArrayToRef(ht.z, 0, Lt.z), Rt.s.FromArrayToRef(ht.xx, 0, Lt.xx), Rt.s.FromArrayToRef(ht.yy, 0, Lt.yy), Rt.s.FromArrayToRef(ht.zz, 0, Lt.zz), Rt.s.FromArrayToRef(ht.yz, 0, Lt.yz), Rt.s.FromArray … [truncated]
+     }
+     var Dt = ht(58e3);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/674.js` (Changed code · before: `L157-L169` → after: `L227-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942fR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4f9c308e6d1b8a15900509d7e3777bd674a2db9248252b8e61c47413d79c942f) · [After (L227-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/674.js#L227-L333) · [Before (L157-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/674.js#L157-L169)

```diff
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
-       }
-       loadData(PP, JP, RP) {
-         const AP = new Uint8Array(PP.buffer, PP.byteOffset, PP.byteLength),
-           fP = GP(AP),
-           sP = lP(AP, fP),
-           SP = fP.width * fP.height,
-           wP = new Float32Array(4 * SP);
-         for (let GP = 0; GP < SP; GP += 1) wP[4 * GP] = sP[3 * GP], wP[4 * GP + 1] = sP[3 * GP + 1], wP[4 * GP + 2] = sP[3 * GP + 2], wP[4 * GP + 3] = 1;
-         RP(fP.width, fP.height, JP.generateMipMaps, !1, (() => {
-           const PP = JP.Ky();
-           JP.type = 1, JP.format = 5, JP._gammaSpace = !1, PP._uploadDataToTextureDirectly(JP, wP)
+       loadCubeData(tt, pt, ht, Lt, Rt) {
+         if (Array.isArray(tt)) return;
+         const At = rt(tt);
+         if (At) {
+           pt.width = At.width, pt.height = At.width;
+           try {
+             (0, Dt.c)(), Bt(pt, At), qt(pt, tt, At).then((() => {
+               pt.isReady = !0, pt.onLoadedObservable.notifyObservers(pt), pt.onLoadedObservable.clear(), Lt && Lt()
+             }), (tt => {
+               Rt?.("Can not upload environment levels", tt)
+             }))
+           } catch (bt) {
+             Rt?.("Can not upload environment file", bt)
+           }
+         } else Rt && Rt("Can not parse the environment file", null)
+       }
+ ... (91 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/675.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/675.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/675.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/675.js#L4)

```diff
-   57906: (PP, JP, RP) => {
+   57942: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/675.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/675.js#L6)

```diff
-       _KTXTextureLoader: () => yP
+       _IESTextureLoader: () => Ut
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L8-L51` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/675.js#L8) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/675.js#L8-L51)

```diff
-     var AP = RP(42702);
-     class fP {
-       constructor(PP, JP) {
-         if (this.data = PP, this.isInvalid = !1, !fP.IsValid(PP)) return this.isInvalid = !0, void AP.e.Error("texture missing KTX identifier");
-         const RP = Uint32Array.BYTES_PER_ELEMENT,
-           sP = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * RP),
-           SP = 67305985 === sP.getUint32(0, !0);
-         return this.glType = sP.getUint32(1 * RP, SP), this.glTypeSize = sP.getUint32(2 * RP, SP), this.glFormat = sP.getUint32(3 * RP, SP), this.glInternalFormat = sP.getUint32(4 * RP, SP), this.glBaseInternalFormat = sP.getUint32(5 * RP, SP), this.pixelWidth = sP.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(PP, JP) {
-         switch (this.loadType) {
-           case fP.COMPRESSED_2D:
-             this._upload2DCompressedLevels(PP, JP);
-           case fP.TEX_2D:
-           case fP.COMPRESSED_3D:
-           case fP.TEX_3D:
- ... (28 more removed lines; see GitHub link above)
+     var Lt = ht(41267);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L53-L55` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/675.js#L10-L11) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/675.js#L53-L55)

```diff
-     function IP(PP, JP) {
-       const RP = JP?.jsDecoderModule || KTX2DECODER;
-       PP && (PP.wasmBaseUrl && (RP.Transcoder.WasmBaseUrl = PP.wasmBaseUrl), PP.wasmUASTCToASTC && (RP.LiteTranscoder_UASTC_ASTC.WasmModuleURL = PP.wasmUASTCToASTC), PP.wasmUASTCToBC7 && (RP.LiteTranscoder_UASTC_BC7.WasmModuleURL = PP.wasmUASTCToBC7), PP.wasmUASTCToRGBA_UNORM &&  … [truncated]
+     function Rt(tt) {
+       return tt.split(" ").filter((tt => "" !== tt)).map((tt => parseFloat(tt)))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L58-L241` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/675.js#L14-L17) · [Before (L58-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/675.js#L58-L241)

```diff
-     function gP(PP) {
-       let JP;
-       "undefined" === typeof PP && "undefined" !== typeof KTX2DECODER && (PP = KTX2DECODER), onmessage = RP => {
-         if (RP.data) switch (RP.data.action) {
-           case "init": {
-             const AP = RP.data.urls;
-             AP && (AP.jsDecoderModule && "undefined" === typeof PP && (importScripts(AP.jsDecoderModule), PP = KTX2DECODER), IP(AP)), RP.data.wasmBinaries && IP(void 0, {
-               ...RP.data.wasmBinaries,
-               jsDecoderModule: PP
-             }), JP = new PP.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
-             PP.KTX2Decoder.DefaultDecoderOptions = RP.data.options;
- ... (168 more removed lines; see GitHub link above)
+     function At(tt, pt, ht) {
+       for (; ht.length !== pt;) {
+         const pt = Rt(tt.lines[tt.index++]);
+         ht.push(...pt)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L245-L290` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L21-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/675.js#L21-L44) · [Before (L245-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/675.js#L245-L290)

```diff
-     function vP(PP) {
-       switch (PP) {
-         case 35916:
-           return 33776;
-         case 35918:
-           return 33778;
-         case 35919:
-           return 33779;
-         case 37493:
-           return 37492;
-         case 37497:
-           return 37496;
-         case 37495:
-           return 37494;
-         case 37840:
-           return 37808;
- ... (30 more removed lines; see GitHub link above)
+     function bt(tt, pt, ht) {
+       let Rt = 0,
+         At = 0,
+         bt = 0,
+         Ut = 0,
+         Gt = 0,
+         et = 0;
+       for (let Lt = 0; Lt < tt.numberOfHorizontalAngles - 1; Lt++)
+         if (ht < tt.horizontalAngles[Lt + 1] || Lt === tt.numberOfHorizontalAngles - 2) {
+           At = Lt, bt = tt.horizontalAngles[Lt], Ut = tt.horizontalAngles[Lt + 1];
+           break
+         } for (let Lt = 0; Lt < tt.numberOfVerticalAngles - 1; Lt++)
+         if (pt < tt.verticalAngles[Lt + 1] || Lt === tt.numberOfVerticalAngles - 2) {
+           Rt = Lt, Gt = tt.verticalAngles[Lt], et = tt.verticalAngles[Lt + 1];
+           break
+         } const kt = Ut - bt,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L366-L374` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/675.js#L50-L51) · [Before (L366-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/675.js#L366-L374)

```diff
-       loadCubeData(PP, JP, RP, AP) {
-         if (Array.isArray(PP)) return;
-         JP._invertVScale = !JP.invertY;
-         const sP = JP.Ky(),
-           SP = new fP(PP, 6),
-           GP = vP(SP.glInternalFormat);
-         null !== GP ? (JP.format = GP, JP._useSRGBBuffer = sP._getUseSRGBBuffer(!0, !JP.generateMipMaps), JP._gammaSpace = !0) : JP.format = SP.glInternalFormat;
-         const lP = SP.numberOfMipmapLevels > 1 && JP.generateMipMaps;
-         sP._unpackFlipY(!0), SP.uploadLevels(JP, JP.generateMipMaps), JP.width = SP.pixelWidth, JP.height = SP.pixelHeight, sP._setCubeMapTextureParams(JP, lP, SP.numberOfMipmapLevels - 1), JP.isReady = !0, JP.onLoadedObservable.notifyObservers(JP), JP.onLoadedObservable.clear(), … [truncated]
+       loadCubeData() {
+         throw ".ies not supported in Cube."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/675.js` (Changed code · before: `L376-L424` → after: `L53-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fb808d8cdbbf6b86d85c124fbf2b7756d49ded864d09b6990ceea6377b54cdd6) · [After (L53-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/675.js#L53-L98) · [Before (L376-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/675.js#L376-L424)

```diff
-       loadData(PP, JP, RP, sP) {
-         if (fP.IsValid(PP)) {
-           JP._invertVScale = !JP.invertY;
-           const AP = new fP(PP, 1),
-             sP = vP(AP.glInternalFormat);
-           null !== sP ? (JP.format = sP, JP._useSRGBBuffer = JP.Ky()._getUseSRGBBuffer(!0, !JP.generateMipMaps), JP._gammaSpace = !0) : JP.format = AP.glInternalFormat, RP(AP.pixelWidth, AP.pixelHeight, JP.generateMipMaps, !0, (() => {
-             AP.uploadLevels(JP, JP.generateMipMaps)
-           }), AP.isInvalid)
-         } else if (jP.IsValid(PP)) {
-           new jP(JP.Ky())._uploadAsync(PP, JP, sP).then((() => {
-             RP(JP.width, JP.height, JP.generateMipMaps, !0, (() => {}), !1)
-           }), (PP => {
-             AP.e.Warn(`Failed to load KTX2 texture data: ${PP.message}`), RP(0, 0, !1, !1, (() => {}), !0)
-           }))
-         } else AP.e.Error("texture missing KTX identifier"), RP(0, 0, !1, !1, (() => {}), !0)
-       }
- ... (33 more removed lines; see GitHub link above)
+       loadData(tt, pt, ht) {
+         const Lt = function(tt) {
+           const pt = {
+               lines: new TextDecoder("utf-8").decode(tt).split("\n"),
+               index: 0
+             },
+             ht = {
+               version: pt.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
+             };
+           for (pt.index = 1; pt.lines.length > 0 && !pt.lines[pt.index].includes("TILT=");) pt.index++;
+           pt.lines[pt.index].includes("INCLUDE"), pt.index++;
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/676.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/676.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/676.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/676.js#L4)

```diff
-   57918: (PP, JP, RP) => {
+   57957: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/676.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/676.js#L6)

```diff
-       _TGATextureLoader: () => GP
+       _BasisTextureLoader: () => qt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/676.js#L8-L11) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/676.js#L8)

```diff
-     var AP = RP(42702);
+     var Lt, Rt = ht(44928),
+       At = ht(42964),
+       bt = ht(45318),
+       Ut = ht(44681);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L10-L25` → after: `L13-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/676.js#L13-L23) · [Before (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/676.js#L10-L25)

```diff
-     function fP(PP) {
-       let JP = 0;
-       return {
-         id_length: PP[JP++],
-         colormap_type: PP[JP++],
-         image_type: PP[JP++],
-         colormap_index: PP[JP++] | PP[JP++] << 8,
-         colormap_length: PP[JP++] | PP[JP++] << 8,
-         colormap_size: PP[JP++],
-         origin: [PP[JP++] | PP[JP++] << 8, PP[JP++] | PP[JP++] << 8],
-         width: PP[JP++] | PP[JP++] << 8,
-         height: PP[JP++] | PP[JP++] << 8,
-         pixel_size: PP[JP++],
-         flags: PP[17]
-       }
-     }
+     function Gt() {
+       const tt = 0,
+         pt = 1,
+         ht = 2,
+         Lt = 3,
+         Rt = 6,
+         At = 8,
+         bt = 9,
+         Ut = 10,
+         Gt = 14;
+       let et = null;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L27-L66` → after: `L25-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L25-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/676.js#L25-L58) · [Before (L27-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/676.js#L27-L66)

```diff
-     function sP(PP, JP) {
-       if (JP.length < 19) return void AP.e.Error("Unable to load TGA file - Not enough data to contain header");
-       let RP = 18;
-       const sP = fP(JP);
-       if (sP.id_length + RP > JP.length) return void AP.e.Error("Unable to load TGA file - Not enough data");
-       RP += sP.id_length;
-       let GP, lP = !1,
-         wP = !1,
-         IP = !1;
-       switch (sP.image_type) {
-         case 9:
-           lP = !0;
-         case 1:
-           wP = !0;
-           break;
-         case 10:
- ... (24 more removed lines; see GitHub link above)
+       function kt(tt, pt, ht, Lt, Rt) {
+         const At = tt.getImageTranscodedSizeInBytes(pt, ht, Lt);
+         let bt = new Uint8Array(At);
+         if (!tt.transcodeImage(bt, pt, ht, Lt, 1, 0)) return null;
+         if (Rt) {
+           bt = function(tt, pt, ht, Lt) {
+             const Rt = new Uint16Array(4),
+               At = new Uint16Array(ht * Lt),
+               bt = ht / 4,
+               Ut = Lt / 4;
+             for (let Gt = 0; Gt < Ut; Gt++)
+               for (let Lt = 0; Lt < bt; Lt++) {
+                 const Ut = pt + 8 * (Gt * bt + Lt);
+                 Rt[0] = tt[Ut] | tt[Ut + 1] << 8, Rt[1] = tt[Ut + 2] | tt[Ut + 3] << 8, Rt[2] = (2 * (31 & Rt[0]) + 1 * (31 & Rt[1])) / 3 | (2 * (2016 & Rt[0]) + 1 * (2016 & Rt[1])) / 3 & 2016 | (2 * (63488 & Rt[0]) + 1 * (63488 & Rt[1])) / 3 & 63488, Rt[3] = (2 * (31 & Rt[1]) +  … [truncated]
+                 for (let pt = 0; pt < 4; pt++) {
+                   const bt = tt[Ut + 4 + pt];
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L68-L86` → after: `L60-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L60-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/676.js#L60-L135) · [Before (L68-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/676.js#L68-L86)

```diff
-       } else GP = JP.subarray(RP, RP + (wP ? sP.width * sP.height : jP));
-       switch ((48 & sP.flags) >> 4) {
-         default:
-         case 2:
-           yP = 0, pP = 1, HP = sP.width, zP = 0, xP = 1, LP = sP.height;
-           break;
-         case 0:
-           yP = 0, pP = 1, HP = sP.width, zP = sP.height - 1, xP = -1, LP = -1;
-           break;
-         case 3:
-           yP = sP.width - 1, pP = -1, HP = -1, zP = 0, xP = 1, LP = sP.height;
-           break;
-         case 1:
-           yP = sP.width - 1, pP = -1, HP = -1, zP = sP.height - 1, xP = -1, LP = -1
-       }
-       const ZP = "_getImageData" + (IP ? "Grey" : "") + sP.pixel_size + "bits",
- ... (3 more removed lines; see GitHub link above)
+           et || (et = BASIS({
+             wasmBinary: mt.data.wasmBinary
+           })), null !== et && et.then((tt => {
+             BASIS = tt, tt.initializeBasis(), postMessage({
+               action: "init"
+             })
+           }))
+         } else if ("transcode" === mt.data.action) {
+           const et = mt.data.config,
+             Tt = mt.data.imageData,
+             Ot = new BASIS.BasisFile(Tt),
+             rt = function(tt) {
+               const pt = tt.getHasAlpha(),
+                 ht = tt.getNumImages(),
+                 Lt = [];
+               for (let Rt = 0; Rt < ht; Rt++) {
+ ... (60 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L88-L98` → after: `L137-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L137-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/676.js#L137-L233) · [Before (L88-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/676.js#L88-L98)

```diff
-       GetTGAHeader: fP,
-       UploadContent: sP,
-       _getImageData8bits: function(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
-         const wP = RP,
-           IP = JP,
-           gP = PP.width,
-           jP = PP.height;
-         let vP, yP, zP, pP = 0;
-         const xP = new Uint8Array(gP * jP * 4);
-         for (zP = AP; zP !== sP; zP += fP)
-           for (yP = SP; yP !== lP; yP += GP, pP++) vP = wP[pP], xP[4 * (yP + gP * zP) + 3] = 255, xP[4 * (yP + gP * zP) + 2] = IP[3 * vP + 0], xP[4 * (yP + gP * zP) + 1] = IP[3 * vP + 1], xP[4 * (yP + gP * zP) + 0] = IP[3 * vP + 2];
+       JSModuleURL: `${Rt.j._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${Rt.j._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
+     };
+     let kt = null,
+       mt = null,
+       Tt = 0;
+     const Ot = async () => (kt || (kt = new Promise(((tt, pt) => {
+       mt ? tt(mt) : Rt.j.LoadFileAsync(Rt.j.GetBabylonScriptURL(et.WasmModuleURL)).then((ht => {
+         if ("function" !== typeof URL) return pt("Basis transcoder requires an environment with a URL constructor");
+         const Lt = URL.createObjectURL(new Blob([`(${Gt})()`], {
+           type: "application/javascript"
+         }));
+         mt = new Worker(Lt), async function(tt, pt, ht) {
+           return await new Promise(((Lt, At) => {
+             const bt = pt => {
+               "init" === pt.data.action ? (tt.removeEventListener("message", bt), Lt(tt)) : "error" === pt.data.action && At(pt.data.error || "error initializing worker")
+ ... (81 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L101-L156` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/676.js#L236-L237) · [Before (L101-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/676.js#L101-L156)

```diff
-       _getImageData16bits: function(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
-         const wP = RP,
-           IP = PP.width,
-           gP = PP.height;
-         let jP, vP, yP, zP = 0;
-         const pP = new Uint8Array(IP * gP * 4);
-         for (yP = AP; yP !== sP; yP += fP)
-           for (vP = SP; vP !== lP; vP += GP, zP += 2) {
-             jP = wP[zP + 0] + (wP[zP + 1] << 8);
-             const PP = 255 * ((31744 & jP) >> 10) / 31 | 0,
-               JP = 255 * ((992 & jP) >> 5) / 31 | 0,
-               RP = 255 * (31 & jP) / 31 | 0;
-             pP[4 * (vP + IP * yP) + 0] = PP, pP[4 * (vP + IP * yP) + 1] = JP, pP[4 * (vP + IP * yP) + 2] = RP, pP[4 * (vP + IP * yP) + 3] = 32768 & jP ? 0 : 255
-           }
-         return pP
-       },
- ... (40 more removed lines; see GitHub link above)
+       TranscodeAsync: rt,
+       LoadTextureFromTranscodeResult: Kt
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L162-L163` → after: `L243-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/676.js#L243-L261) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/676.js#L162-L163)

```diff
-       loadCubeData() {
-         throw ".env not supported in Cube."
+       loadCubeData(tt, pt, ht, Lt, At) {
+         if (Array.isArray(tt)) return;
+         const bt = pt.Vr().getCaps(),
+           Ut = {
+             supportedCompressionFormats: {
+               etc1: !!bt.etc1,
+               s3tc: !!bt.s3tc,
+               pvrtc: !!bt.pvrtc,
+               etc2: !!bt.etc2,
+               astc: !!bt.astc,
+               bc7: !!bt.bptc
+             }
+           };
+         rt(tt, Ut).then((tt => {
+           const ht = tt.fileInfo.images[0].levels.length > 1 && pt.generateMipMaps;
+           Kt(pt, tt), pt.Vr()._setCubeMapTextureParams(pt, ht), pt.isReady = !0, pt.onLoadedObservable.notifyObservers(pt), pt.onLoadedObservable.clear(), Lt && Lt()
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/676.js` (Changed code · before: `L166-L169` → after: `L264-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76f7b04c6bf192f0ec64508946b21fbb806011650bc52f51f70b61b43430d8a0) · [After (L264-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/676.js#L264-L282) · [Before (L166-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/676.js#L166-L169)

```diff
-         const AP = new Uint8Array(PP.buffer, PP.byteOffset, PP.byteLength),
-           SP = fP(AP);
-         RP(SP.width, SP.height, JP.generateMipMaps, !1, (() => {
-           sP(JP, AP)
+         const Lt = pt.Vr().getCaps(),
+           At = {
+             supportedCompressionFormats: {
+               etc1: !!Lt.etc1,
+               s3tc: !!Lt.s3tc,
+               pvrtc: !!Lt.pvrtc,
+               etc2: !!Lt.etc2,
+               astc: !!Lt.astc,
+               bc7: !!Lt.bptc
+             }
+           };
+         rt(tt, At).then((tt => {
+           const Lt = tt.fileInfo.images[0].levels[0],
+             Rt = tt.fileInfo.images[0].levels.length > 1 && pt.generateMipMaps;
+           ht(Lt.width, Lt.height, Rt, -1 !== tt.format, (() => {
+             Kt(pt, tt)
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/677.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/677.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L4-L7)

```diff
-   57923: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       ReadExrDataAsync: () => gJ,
-       _ExrTextureLoader: () => IJ
+   57985: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => it
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L9-L132` → after: `L8-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L8-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L8-L49) · [Before (L9-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L9-L132)

```diff
-     var AP = RP(42702),
-       fP = RP(41003),
-       sP = RP(44618);
-     const SP = 4,
-       GP = 4,
-       lP = 1,
-       wP = 2,
-       IP = 8,
-       gP = 65536,
-       jP = gP >> 3,
-       vP = 14,
-       yP = 65537,
-       zP = 1 << vP,
-       pP = zP - 1,
-       xP = 59,
-       LP = 63,
- ... (108 more removed lines; see GitHub link above)
+     var Lt = ht(41258),
+       Rt = ht(41225),
+       At = ht(45318),
+       bt = ht(44987),
+       Ut = ht(44771),
+       Gt = ht(42964),
+       et = ht(44968),
+       kt = ht(44993),
+       mt = ht(41239),
+       Tt = ht(44734),
+       Ot = ht(44943),
+       rt = ht(45031);
+     class ft {
+       get renderList() {
+         return this._renderList
+       }
+ ... (26 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L134-L163` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L51) · [Before (L134-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L134-L163)

```diff
-           }(PP, JP);
-         case "lineOrder":
-           return function(PP, JP) {
-             const RP = aP(PP, JP);
-             return nP[RP]
-           }(PP, JP);
-         case "float":
-           return mP(PP, JP);
-         case "v2f":
-           return function(PP, JP) {
-             return [mP(PP, JP), mP(PP, JP)]
-           }(PP, JP);
-         case "v3f":
-           return function(PP, JP) {
-             return [mP(PP, JP), mP(PP, JP), mP(PP, JP)]
-           }(PP, JP);
- ... (14 more removed lines; see GitHub link above)
+         }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L165-L170` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L53-L54) · [Before (L165-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L165-L170)

```diff
-     }
- 
-     function oP(PP) {
-       for (let JP = 1; JP < PP.length; JP++) {
-         const RP = PP[JP - 1] + PP[JP] - 128;
-         PP[JP] = RP
+       get renderPassIds() {
+         return this._renderPassIds
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L172-L213` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L56-L57) · [Before (L172-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L172-L213)

```diff
-     }
- 
-     function NP(PP, JP) {
-       let RP = 0,
-         AP = Math.floor((PP.length + 1) / 2),
-         fP = 0;
-       const sP = PP.length - 1;
-       for (; !(fP > sP) && (JP[fP++] = PP[RP++], !(fP > sP));) JP[fP++] = PP[AP++]
-     }! function(PP) {
-       PP[PP.NO_COMPRESSION = 0] = "NO_COMPRESSION", PP[PP.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", PP[PP.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", PP[PP.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", PP[PP.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", PP[PP.PXR24_COMPRESSION = 5] = "PX … [truncated]
-     }(ZP || (ZP = {})),
-     function(PP) {
-       PP[PP.INCREASING_Y = 0] = "INCREASING_Y", PP[PP.DECREASING_Y = 1] = "DECREASING_Y"
-     }(nP || (nP = {}));
-     const cP = 20000630;
- 
- ... (26 more removed lines; see GitHub link above)
+       get currentRefreshId() {
+         return this._currentRefreshId
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L215-L224` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L59-L60) · [Before (L215-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L215-L224)

```diff
-     }
-     const kP = 32768,
-       qP = 65535;
- 
-     function eP(PP, JP, RP, AP, fP) {
-       for (; RP < PP;) JP = JP << 8 | iP(AP, fP), RP += 8;
-       return {
-         l: JP >> (RP -= PP) & (1 << PP) - 1,
-         c: JP,
-         lc: RP
+       getActiveMeshes() {
+         return this._activeMeshes
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L226-L231` → after: `L62-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L62-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L62-L69) · [Before (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L226-L231)

```diff
-     }
- 
-     function dP(PP, JP, RP, AP) {
-       return {
-         c: PP = PP << 8 | iP(RP, AP),
-         lc: JP += 8
+       setMaterialForRendering(tt, pt) {
+         let ht;
+         ht = Array.isArray(tt) ? tt : [tt];
+         for (let Lt = 0; Lt < ht.length; ++Lt)
+           for (let tt = 0; tt < this.options.numPasses; ++tt) {
+             let Rt = ht[Lt];
+             ht[Lt].qJ && (Rt = ht[Lt].ckt), Rt.setMaterialForRenderPass(this._renderPassIds[tt], void 0 !== pt ? Array.isArray(pt) ? pt[tt] : pt : void 0)
+           }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L233-L239` → after: `L71-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L71-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L71-L159) · [Before (L233-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L233-L239)

```diff
-     }
- 
-     function KP(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
-       if (PP == JP) {
-         if (AP < 8) {
-           const PP = dP(RP, AP, fP, sP);
-           RP = PP.c, AP = PP.lc
+       _freezeActiveMeshes(tt) {
+         this._freezeActiveMeshesCancel = (0, Tt.e)((() => this._checkReadiness()), (() => {
+           if (this._freezeActiveMeshesCancel = null, tt)
+             for (let tt = 0; tt < this._activeMeshes.length; tt++) this._activeMeshes.data[tt]._freeze();
+           this._prepareRenderingManager(0, !0), this._isFrozen = !0
+         }), ((tt, pt) => {
+           this._freezeActiveMeshesCancel = null, pt ? (Gt.c.Error("ObjectRenderer: Timeout while waiting for the renderer to be ready."), tt && Gt.c.Error(tt)) : (Gt.c.Error("ObjectRenderer: An unexpected error occurred while waiting for the renderer to be ready."), tt && (Gt.c.E … [truncated]
+         }))
+       }
+       _unfreezeActiveMeshes() {
+         this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
+         for (let tt = 0; tt < this._activeMeshes.length; tt++) this._activeMeshes.data[tt]._unFreeze();
+         this._isFrozen = !1
+       }
+       constructor(tt, pt, ht) {
+         this._unObserveRenderList = null, this._renderListHasChanged = (tt, pt) => {
+ ... (73 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L241-L251` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L161) · [Before (L241-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L241-L251)

```diff
-         let PP = RP >> (AP -= 8);
-         if (PP = new Uint8Array([PP])[0], GP.value + PP > lP) return null;
-         const JP = SP[GP.value - 1];
-         for (; PP-- > 0;) SP[GP.value++] = JP
-       } else {
-         if (!(GP.value < lP)) return null;
-         SP[GP.value++] = PP
-       }
-       return {
-         c: RP,
-         lc: AP
+         this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L253-L275` → after: `L163-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L163-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L163-L181) · [Before (L253-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L253-L275)

```diff
-     }
-     const BP = new Array(59);
- 
-     function QP(PP, JP, RP, AP, fP, sP) {
-       const SP = JP;
-       let GP = 0,
-         lP = 0;
-       for (; AP <= fP; AP++) {
-         if (SP.value - JP.value > RP) return;
-         let wP = eP(6, GP, lP, PP, SP);
-         const IP = wP.l;
-         if (GP = wP.c, lP = wP.lc, sP[AP] = IP, IP == LP) {
-           if (SP.value - JP.value > RP) throw new Error("Error in HufUnpackEncTable");
-           wP = eP(8, GP, lP, PP, SP);
-           let IP = wP.l + HP;
-           if (GP = wP.c, lP = wP.lc, AP + IP > fP + 1) throw new Error("Error in HufUnpackEncTable");
- ... (7 more removed lines; see GitHub link above)
+       initRender(tt, pt) {
+         const ht = this.activeCamera ?? this._scene.activeCamera;
+         this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers … [truncated]
+       }
+       finishRender() {
+         const tt = this._scene;
+         this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (tt.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), tt._activeCamera = this._currentSceneCamera, this._currentSceneCamera  … [truncated]
+       }
+       render() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const ht = this._engine.currentRenderPassId;
+         this._engine.currentRenderPassId = this._renderPassIds[tt], this.onBeforeRenderObservable.notifyObservers(tt);
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(tt);
+         else {
+           const pt = this._prepareRenderingManager(tt),
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L277-L283` → after: `L183-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L183-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L183-L227) · [Before (L277-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L277-L283)

```diff
-       }! function(PP) {
-         for (let RP = 0; RP <= 58; ++RP) BP[RP] = 0;
-         for (let RP = 0; RP < yP; ++RP) BP[PP[RP]] += 1;
-         let JP = 0;
-         for (let RP = 58; RP > 0; --RP) {
-           const PP = JP + BP[RP] >> 1;
-           BP[RP] = JP, JP = PP
+         pt || this.onAfterRenderObservable.notifyObservers(tt), this._engine.currentRenderPassId = ht
+       }
+       _checkReadiness() {
+         const tt = this._scene,
+           pt = this._engine.currentRenderPassId;
+         let ht = !0;
+         tt.getViewMatrix() || tt.updateTransformMatrix();
+         const Lt = this.options.numPasses;
+         for (let Rt = 0; Rt < Lt && ht; Rt++) {
+           const pt = this.renderList ? this.renderList : tt.frameGraph ? tt.meshes : tt.getActiveMeshes().data,
+             At = this.renderList || tt.frameGraph ? pt.length : tt.getActiveMeshes().length;
+           this._engine.currentRenderPassId = this._renderPassIds[Rt], this.onBeforeRenderObservable.notifyObservers(Rt);
+           let bt = null,
+             Ut = At;
+           this.getCustomRenderList && (bt = this.getCustomRenderList(Rt, pt, At), bt && (Ut = bt.length)), bt || (bt = pt), this.options.doNotChangeAspectRatio || tt.updateTransformMatrix(!0);
+           for (let tt = 0; tt < Ut && ht; ++tt) {
+ ... (29 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L285-L287` → after: `L229-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L229-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L229-L241) · [Before (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L285-L287)

```diff
-         for (let RP = 0; RP < yP; ++RP) {
-           const JP = PP[RP];
-           JP > 0 && (PP[RP] = JP | BP[JP]++ << 6)
+         return this._engine.currentRenderPassId = pt, ht
+       }
+       _prepareRenderingManager() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const ht = this._scene;
+         let Lt, Rt, At = null;
+         const bt = this.renderList ? this.renderList : ht.frameGraph ? ht.meshes : ht.getActiveMeshes().data,
+           Ut = this.renderList || ht.frameGraph ? bt.length : ht.getActiveMeshes().length;
+         if (this.getCustomRenderList && (At = this.getCustomRenderList(tt, bt, Ut)), At) Lt = At.length, Rt = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !pt && !this._engine.isWebGPU) return bt;
+           this._defaultRenderListPrepared = !0, At = bt, Lt = Ut, Rt = !this.renderList || this.forceLayerMaskCheck
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L289-L332` → after: `L243-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L243-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L243-L251) · [Before (L289-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L289-L332)

```diff
-       }(sP)
-     }
- 
-     function CP(PP) {
-       return 63 & PP
-     }
- 
-     function MP(PP) {
-       return PP >> 6
-     }
- 
-     function UP(PP, JP, RP, AP, fP, sP) {
-       const SP = RP.value,
-         GP = hP(JP, RP),
-         lP = hP(JP, RP);
-       RP.value += 4;
- ... (28 more removed lines; see GitHub link above)
+         const Gt = ht.activeCamera,
+           et = this.cameraForLOD ?? Gt,
+           kt = ht.getBoundingBoxRenderer?.();
+         if (ht._activeMeshesFrozen && this._isFrozen) {
+           if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && kt) {
+             kt.reset();
+             for (let tt = 0; tt < this._activeBoundingBoxes.length; tt++) {
+               const pt = this._activeBoundingBoxes.data[tt];
+               kt.renderList.push(pt)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L336-L360` → after: `L256-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L256-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L256-L283) · [Before (L336-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L336-L360)

```diff
-       }(IP, GP, lP, gP),
-       function(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
-         let wP = 0,
-           IP = 0;
-         const gP = SP,
-           jP = Math.trunc(AP.value + (fP + 7) / 8);
-         for (; AP.value < jP;) {
-           let fP = dP(wP, IP, RP, AP);
-           for (wP = fP.c, IP = fP.lc; IP >= vP;) {
-             const SP = JP[wP >> IP - vP & pP];
-             if (SP.len) {
-               IP -= SP.len;
-               const PP = KP(SP.lit, sP, wP, IP, RP, AP, GP, lP, gP);
-               PP && (wP = PP.c, IP = PP.lc)
-             } else {
-               if (!SP.p) throw new Error("hufDecode issues");
- ... (9 more removed lines; see GitHub link above)
+         if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), kt && kt.reset(), this.renderMeshes) {
+           const tt = ht.getRenderId(),
+             pt = ht.getFrameId();
+           for (let bt = 0; bt < Lt; bt++) {
+             const Lt = At[bt];
+             if (Lt && !Lt.isBlocked) {
+               if (this.customIsReadyFunction) {
+                 if (!this.customIsReadyFunction(Lt, this.refreshRate, !1)) {
+                   this.resetRefreshCounter();
+                   continue
+                 }
+               } else if (!Lt.isReady(0 === this.refreshRate)) {
+                 this.resetRefreshCounter();
+                 continue
+               }
+               let At, bt;
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L367-L374` → after: `L290-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L290-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L290-L301) · [Before (L367-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L367-L374)

```diff
-         const yP = 8 - fP & 7;
-         for (wP >>= yP, IP -= yP; IP > 0;) {
-           const PP = JP[wP << vP - IP & pP];
-           if (!PP.len) throw new Error("HufDecode issues");
-           {
-             IP -= PP.len;
-             const JP = KP(PP.lit, sP, wP, IP, RP, AP, GP, lP, gP);
-             JP && (wP = JP.c, IP = JP.lc)
+         if (this.enableBoundingBoxRendering && kt && pt)
+           for (let mt = 0; mt < kt.renderList.length; mt++) {
+             const tt = kt.renderList.data[mt];
+             this._activeBoundingBoxes.push(tt)
+           }
+         if (this._scene.particlesEnabled && this.renderParticles) {
+           this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
+           const tt = this.particleSystemList || ht.eW;
+           for (let pt = 0; pt < tt.length; pt++) {
+             const ht = tt[pt],
+               Lt = ht.emitter;
+             ht.isStarted() && Lt && (!Lt.position || Lt.isEnabled()) && this._renderingManager.dispatchParticles(ht)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L377-L383` → after: `L305-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L305-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L305-L341) · [Before (L377-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L377-L383)

```diff
-       }(IP, gP, PP, RP, wP, lP, sP, fP, {
-         value: 0
-       })
-     }
- 
-     function tP(PP) {
-       return 65535 & PP
+         return At
+       }
+       get renderingManager() {
+         return this._renderingManager
+       }
+       setRenderingOrder(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(tt, pt, ht, Lt)
+       }
+       setRenderingAutoClearDepthStencil(tt, pt) {
+         let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(tt, pt, ht, Lt), this._renderingManager._useSceneAutoClearSetup = !1
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L385-L388` → after: `L343-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L343-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L343-L742) · [Before (L385-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L385-L388)

```diff
- 
-     function bP(PP) {
-       const JP = tP(PP);
-       return JP > 32767 ? JP - 65536 : JP
+     ft.REFRESHRATE_RENDER_ONCE = 0, ft.REFRESHRATE_RENDER_ONEVERYFRAME = 1, ft.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var Kt = ht(44716);
+     class it extends At.d {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(tt) {
+         this._objectRenderer.renderListPredicate = tt
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(tt) {
+         this._objectRenderer.renderList = tt
+       }
+       get particleSystemList() {
+ ... (384 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L390-L397` → after: `L744-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L744-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L744-L809) · [Before (L390-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L390-L397)

```diff
- 
-     function VP(PP, JP) {
-       const RP = bP(PP),
-         AP = bP(JP),
-         fP = RP + (1 & AP) + (AP >> 1);
-       return {
-         a: fP,
-         b: fP - AP
+     it.REFRESHRATE_RENDER_ONCE = ft.REFRESHRATE_RENDER_ONCE, it.REFRESHRATE_RENDER_ONEVERYFRAME = ft.REFRESHRATE_RENDER_ONEVERYFRAME, it.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = ft.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
+     Object.getOwnPropertyDescriptor(it.prototype, "noPrePassRenderer") || Object.defineProperty(it.prototype, "noPrePassRenderer", (0, Kt.g)("RenderTargetTexture", "noPrePassRenderer"))
+   },
+   57978: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => et,
+       g: () => kt
+     });
+     var Lt = ht(44980),
+       Rt = ht(42300),
+       At = ht(41258),
+       bt = ht(44692),
+       Ut = ht(45161);
+     const Gt = {
+       positions: [1, 1, -1, 1, -1, -1, 1, -1],
+       indices: [0, 1, 2, 0, 2, 3]
+ ... (50 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L400-L407` → after: `L812-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L812-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L812-L931) · [Before (L400-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L400-L407)

```diff
- 
-     function EP(PP, JP) {
-       const RP = tP(PP),
-         AP = tP(JP),
-         fP = RP - (AP >> 1) & qP;
-       return {
-         a: AP + fP - kP & qP,
-         b: fP
+     class kt {
+       static RegisterShaderCodeProcessing(tt, pt) {
+         pt ? kt._CustomShaderCodeProcessing[tt ?? ""] = pt : delete kt._CustomShaderCodeProcessing[tt ?? ""]
+       }
+       static _GetShaderCodeProcessing(tt) {
+         return kt._CustomShaderCodeProcessing[tt] ?? kt._CustomShaderCodeProcessing[""]
+       }
+       get name() {
+         return this.options.name
+       }
+       set name(tt) {
+         this.options.name = tt
+       }
+       isReady() {
+         return this._drawWrapper.effect?.isReady() ?? !1
+       }
+ ... (104 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L410-L442` → after: `L934-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L934-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L934-L990) · [Before (L410-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L410-L442)

```diff
- 
-     function uP(PP, JP, RP, AP, fP, sP, SP) {
-       const GP = SP < 16384,
-         lP = RP > fP ? fP : RP;
-       let wP, IP, gP = 1;
-       for (; gP <= lP;) gP <<= 1;
-       for (gP >>= 1, wP = gP, gP >>= 1; gP >= 1;) {
-         IP = 0;
-         const SP = IP + sP * (fP - wP),
-           lP = sP * gP,
-           jP = sP * wP,
-           vP = AP * gP,
-           yP = AP * wP;
-         let zP, pP, xP, LP;
-         for (; IP <= SP; IP += jP) {
-           let fP = IP;
- ... (17 more removed lines; see GitHub link above)
+     kt.ForceGLSL = !1, kt._CustomShaderCodeProcessing = {}
+   },
+   57996: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       Dispose: () => qt,
+       DumpData: () => it,
+       DumpDataAsync: () => Kt,
+       DumpFramebuffer: () => ft,
+       DumpTools: () => ot,
+       EncodeImageAsync: () => rt,
+       RegisterDumpTools: () => Qt
+     });
+     var Lt = ht(44827),
+       Rt = ht(57978),
+       At = ht(44928),
+       bt = ht(41267),
+ ... (41 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L445-L452` → after: `L993-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L993-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L993-L1049) · [Before (L445-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L445-L452)

```diff
-         if (fP & gP) {
-           let fP = IP;
-           const sP = IP + AP * (RP - wP);
-           for (; fP <= sP; fP += yP) {
-             const RP = fP + vP;
-             let AP;
-             AP = GP ? VP(PP[fP + JP], PP[RP + JP]) : EP(PP[fP + JP], PP[RP + JP]), zP = AP.a, PP[RP + JP] = AP.b, PP[fP + JP] = zP
-           }
+       }()), await mt
+     }
+     let Ot = (() => {
+       var tt;
+       let pt, ht = [];
+       return tt = class {
+         static async EncodeImageAsync(tt, pt, ht, Lt, Rt, bt) {
+           const Ut = await Tt(),
+             Gt = Ut.dumpEngine;
+           Gt.engine.setSize(pt, ht, !0);
+           const et = Gt.engine.createRawTexture(tt, pt, ht, 5, !1, !Rt, 1);
+           return Gt.renderer.setViewport(), Gt.renderer.applyEffectWrapper(Gt.wrapper), Gt.wrapper.effect._bindTexture("textureSampler", et), Gt.renderer.draw(), et.dispose(), await new Promise(((tt, pt) => {
+             At.j.ToBlob(Ut.canvas, (ht => {
+               ht ? tt(ht) : pt(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
+             }), Lt, bt)
+           }))
+ ... (41 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L454` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L1051) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L454)

```diff
-         wP = gP, gP >>= 1
+         ht = tt
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L456` → after: `L1053-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L1053-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L1053-L1056) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L456)

```diff
-       return IP
+       const Tt = await Ot.EncodeImageAsync(ht, tt, pt, Lt, Ut, mt);
+       void 0 !== Rt && At.j.DownloadBlob(Tt, Rt), Tt.type !== Lt && Gt.c.Warn(`DumpData: The requested mimeType '${Lt}' is not supported. The result has mimeType '${Tt.type}' instead.`);
+       const rt = await Tt.arrayBuffer();
+       return kt ? rt : `data:${Lt};base64,${(0,et.m)(rt)}`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L459-L460` → after: `L1059-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L1059-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L1059-L1063) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L459-L460)

```diff
-     function PJ(PP) {
-       return new DataView(PP.array.buffer, PP.offset.value, PP.size)
+     function it(tt, pt, ht, Lt) {
+       let Rt = arguments.length > 5 ? arguments[5] : void 0;
+       void 0 !== Rt || Lt || (Rt = ""), Kt(tt, pt, ht, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Rt, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
+         Lt && Lt(tt)
+       }))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L463-L486` → after: `L1066-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L1066-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L1066-L1069) · [Before (L463-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L463-L486)

```diff
-     function JJ(PP) {
-       const JP = PP.viewer.buffer.slice(PP.offset.value, PP.offset.value + PP.size),
-         RP = new Uint8Array(function(PP) {
-           let JP = PP.byteLength;
-           const RP = [];
-           let AP = 0;
-           const fP = new DataView(PP);
-           for (; JP > 0;) {
-             const PP = fP.getInt8(AP++);
-             if (PP < 0) {
-               const sP = -PP;
-               JP -= sP + 1;
-               for (let PP = 0; PP < sP; PP++) RP.push(fP.getUint8(AP++))
-             } else {
-               const sP = PP;
-               JP -= 2;
- ... (8 more removed lines; see GitHub link above)
+     function qt() {
+       mt && (mt?.then((tt => {
+         tt.canvas instanceof HTMLCanvasElement && tt.canvas.remove(), tt.dumpEngine && (tt.dumpEngine.engine.dispose(), tt.dumpEngine.renderer.dispose(), tt.dumpEngine.wrapper.dispose())
+       })), mt = null)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L489-L493` → after: `L1079-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L1079-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L1079-L1082) · [Before (L489-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L489-L493)

```diff
-     function RJ(PP) {
-       const JP = PP.array.slice(PP.offset.value, PP.offset.value + PP.size),
-         RP = fflate.unzlibSync(JP),
-         AP = new Uint8Array(RP.length);
-       return oP(RP), NP(RP, AP), new DataView(AP.buffer)
+     function Qt() {
+       if (It) return;
+       It = !0;
+       At.j.DumpData = it, At.j.DumpDataAsync = Kt, At.j.DumpFramebuffer = ft
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L495-L519` → after: `L1084-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L1084-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L1084-L1128) · [Before (L495-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L495-L519)

```diff
- 
-     function AJ(PP) {
-       const JP = PP.array.slice(PP.offset.value, PP.offset.value + PP.size),
-         RP = fflate.unzlibSync(JP),
-         AP = PP.lines * PP.channels * PP.width,
-         fP = 1 == PP.type ? new Uint16Array(AP) : new Uint32Array(AP);
-       let sP = 0,
-         SP = 0;
-       const GP = new Array(4);
-       for (let lP = 0; lP < PP.lines; lP++)
-         for (let JP = 0; JP < PP.channels; JP++) {
-           let JP = 0;
-           switch (PP.type) {
-             case 1:
-               GP[0] = sP, GP[1] = GP[0] + PP.width, sP = GP[1] + PP.width;
-               for (let AP = 0; AP < PP.width; ++AP) {
- ... (9 more removed lines; see GitHub link above)
+   },
+   57983: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Ot,
+       e: () => rt,
+       h: () => ft
+     });
+     var Lt = ht(45318),
+       Rt = ht(57985),
+       At = ht(44827),
+       bt = ht(57969),
+       Ut = ht(44854),
+       Gt = ht(57991),
+       et = ht(44835);
+     class kt extends bt.b {
+       getClassName() {
+ ... (29 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L521-L562` → after: `L1130-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L1130-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L1130-L1151) · [Before (L521-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L521-L562)

```diff
-       return new DataView(fP.buffer)
-     }
- 
-     function fJ(PP) {
-       const JP = PP.viewer,
-         RP = {
-           value: PP.offset.value
-         },
-         AP = new Uint16Array(PP.width * PP.scanlineBlockSize * (PP.channels * PP.type)),
-         fP = new Uint8Array(jP);
-       let sP = 0;
-       const SP = new Array(PP.channels);
-       for (let wP = 0; wP < PP.channels; wP++) SP[wP] = {}, SP[wP].start = sP, SP[wP].end = SP[wP].start, SP[wP].nx = PP.width, SP[wP].ny = PP.lines, SP[wP].size = PP.type, sP += SP[wP].nx * SP[wP].ny * SP[wP].size;
-       const GP = YP(JP, RP),
-         lP = YP(JP, RP);
-       if (lP >= jP) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
- ... (26 more removed lines; see GitHub link above)
+         set face(tt) {
+           this._effectWrapper.face = tt
+         }
+         getClassName() {
+           return "PassCubePostProcess"
+         }
+         constructor(tt, pt) {
+           let ht = arguments.length > 4 ? arguments[4] : void 0;
+           const Rt = {
+             size: "number" === typeof pt ? pt : void 0,
+             camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+             samplingMode: arguments.length > 3 ? arguments[3] : void 0,
+             engine: ht,
+             reusable: arguments.length > 5 ? arguments[5] : void 0,
+             textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
+             blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+ ... (6 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L564` → after: `L1153-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L1153-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L1153-L1202) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L564)

```diff
-       return new DataView(pP.buffer)
+         static _Parse(pt, ht, Lt, Rt) {
+           return Ut.d.Parse((() => new tt(pt.name, pt.options, ht, pt.renderTargetSamplingMode, pt._engine, pt.reusable)), pt, Lt, Rt)
+         }
+       }, (() => {
+         const Rt = "function" === typeof Symbol && Symbol.metadata ? Object.create(ht[Symbol.metadata] ?? null) : void 0;
+         pt = [(0, et.I)()], (0, At.h)(tt, null, pt, {
+           kind: "getter",
+           name: "face",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "face" in tt,
+             get: tt => tt.face
+           },
+           metadata: Rt
+         }, null, Lt), Rt && Object.defineProperty(tt, Symbol.metadata, {
+ ... (34 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L566-L653` → after: `L1204-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L1204-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L1204-L1344) · [Before (L566-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L566-L653)

```diff
-     var sJ, SJ = RP(44651);
-     ! function(PP) {
-       PP[PP.Float = 0] = "Float", PP[PP.HalfFloat = 1] = "HalfFloat"
-     }(sJ || (sJ = {}));
-     class GJ {}
-     async function lJ(PP, JP, RP, AP) {
-       const fP = {
-         size: 0,
-         viewer: JP,
-         array: new Uint8Array(JP.buffer),
-         offset: RP,
-         width: PP.dataWindow.xMax - PP.dataWindow.xMin + 1,
-         height: PP.dataWindow.yMax - PP.dataWindow.yMin + 1,
-         channels: PP.channels.length,
-         channelLineOffsets: {},
-         scanOrder: () => 0,
- ... (72 more removed lines; see GitHub link above)
+     async function rt(tt, pt, At) {
+       let Ut = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         Gt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
+         et = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         kt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+       await async function(tt) {
+         if (tt.isReady()) return;
+         if (tt.loadingError) throw new Error(tt.errorObject?.message || `Texture ${tt.name} errored while loading.`);
+         const pt = tt.onLoadObservable;
+         if (pt) return await new Promise((tt => pt.addOnce((() => tt()))));
+         const ht = tt._texture?.onLoadedObservable;
+         if (ht) return await new Promise((tt => ht.addOnce((() => tt()))));
+         throw new Error(`Cannot determine readiness of texture ${tt.name}.`)
+       }(tt);
+       const Tt = tt.getInternalTexture(),
+         Ot = tt.is3D || !!Tt?.is3D,
+ ... (125 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L656-L669` → after: `L1348-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L1348-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L1348-L1363) · [Before (L656-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L656-L669)

```diff
-       if (1 === fP.type) switch (AP) {
-         case sJ.Float:
-           fP.getter = OP, fP.inputSize = wP;
-           break;
-         case sJ.HalfFloat:
-           fP.getter = YP, fP.inputSize = wP
-       } else {
-         if (2 !== fP.type) throw new Error("Unsupported pixelType " + fP.type + " for " + PP.compression);
-         switch (AP) {
-           case sJ.Float:
-             fP.getter = mP, fP.inputSize = GP;
-             break;
-           case sJ.HalfFloat:
-             fP.getter = rP, fP.inputSize = GP
+       const ot = Kt * it,
+         It = 4 * ot;
+       if (qt.length !== It) {
+         const tt = 0 === ot ? 0 : qt.length / ot;
+         if (1 === tt || 2 === tt || 3 === tt) {
+           const pt = new Uint8Array(It);
+           for (let ht = 0, Lt = 0, Rt = 0; ht < ot; ht++, Rt += 4) {
+             const ht = qt[Lt++];
+             if (1 === tt) {
+               pt[Rt] = ht, pt[Rt + 1] = ht, pt[Rt + 2] = ht, pt[Rt + 3] = 255;
+               continue
+             }
+             const At = qt[Lt++];
+             2 !== tt ? (pt[Rt] = ht, pt[Rt + 1] = At, pt[Rt + 2] = qt[Lt++], pt[Rt + 3] = 255) : (pt[Rt] = ht, pt[Rt + 1] = At, pt[Rt + 2] = 0, pt[Rt + 3] = 255)
+           }
+           return pt
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L672-L687` → after: `L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L1366) · [Before (L672-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L672-L687)

```diff
-       fP.blockCount = fP.height / fP.scanlineBlockSize;
-       for (let GP = 0; GP < fP.blockCount; GP++) WP(JP, RP);
-       const lP = fP.width * fP.height * fP.outputChannels;
-       switch (AP) {
-         case sJ.Float:
-           fP.byteArray = new Float32Array(lP), fP.textureType = 1, SP && fP.byteArray.fill(1, 0, lP);
-           break;
-         case sJ.HalfFloat:
-           fP.byteArray = new Uint16Array(lP), fP.textureType = 2, SP && fP.byteArray.fill(15360, 0, lP);
-           break;
-         default:
-           throw new Error("Unsupported type: " + AP)
-       }
-       let IP = 0;
-       for (const GP of PP.channels) void 0 !== fP.decodeChannels[GP.name] && (fP.channelLineOffsets[GP.name] = IP * fP.width), IP += 2 * GP.pixelType;
-       return fP.bytesPerLine = fP.width * IP, fP.outLineWidth = fP.width * fP.outputChannels, "INCREASING_Y" === PP.lineOrder ? fP.scanOrder = PP => PP : fP.scanOrder = PP => fP.height - 1 - PP, 4 == fP.outputChannels ? (fP.format = 5, fP.linearSpace = !0) : (fP.format = 6, fP.li … [truncated]
+       return qt
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L689-L713` → after: `L1368-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L1368-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L1368-L1606) · [Before (L689-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L689-L713)

```diff
- 
-     function wJ(PP, JP, RP, AP) {
-       const fP = {
-         value: 0
-       };
-       for (let sP = 0; sP < PP.height / PP.scanlineBlockSize; sP++) {
-         const SP = TP(RP, AP) - JP.dataWindow.yMin;
-         PP.size = hP(RP, AP), PP.lines = SP + PP.scanlineBlockSize > PP.height ? PP.height - SP : PP.scanlineBlockSize;
-         const GP = PP.size < PP.lines * PP.bytesPerLine && PP.uncompress ? PP.uncompress(PP) : PJ(PP);
-         AP.value += PP.size;
-         for (let RP = 0; RP < PP.scanlineBlockSize; RP++) {
-           const AP = sP * PP.scanlineBlockSize,
-             SP = RP + PP.scanOrder(AP);
-           if (SP >= PP.height) continue;
-           const lP = RP * PP.bytesPerLine,
-             wP = (PP.height - 1 - SP) * PP.outLineWidth;
- ... (9 more removed lines; see GitHub link above)
+     const ft = {
+       CreateResizedCopy: function(tt, pt, ht) {
+         let At = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         const bt = tt.bJ(),
+           Ut = bt.Vr(),
+           Gt = new Rt.e("resized" + tt.name, {
+             width: pt,
+             height: ht
+           }, bt, !tt.noMipmap, !0, tt._texture.type, !1, tt.samplingMode, !1);
+         Gt.wrapU = tt.wrapU, Gt.wrapV = tt.wrapV, Gt.uOffset = tt.uOffset, Gt.vOffset = tt.vOffset, Gt.uScale = tt.uScale, Gt.vScale = tt.vScale, Gt.uAng = tt.uAng, Gt.vAng = tt.vAng, Gt.wAng = tt.wAng, Gt.coordinatesIndex = tt.coordinatesIndex, Gt.level = tt.level, Gt.anisotropi … [truncated]
+         const et = new kt("pass", 1, null, At ? Lt.d.BILINEAR_SAMPLINGMODE : Lt.d.NEAREST_SAMPLINGMODE, Ut, !1, 0);
+         return et.externalTextureSamplerBinding = !0, et.onEffectCreatedObservable.addOnce((pt => {
+           pt.executeWhenCompiled((() => {
+             et.onApply = function(pt) {
+               pt.setTexture("textureSampler", tt)
+             };
+ ... (223 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L717-L718` → after: `L1651-L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L1651-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L1651-L1952) · [Before (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L717-L718)

```diff
-         }
-       }
+           activate(tt) {
+             let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               ht = arguments.length > 2 ? arguments[2] : void 0;
+             const Lt = null === tt || void 0 !== tt.cameraRigMode ? tt || this.ypt : null,
+               Rt = Lt?.bJ() ?? tt,
+               At = Rt.Vr(),
+               bt = At.getCaps().maxTextureSize,
+               Ut = (pt ? pt.width : this._engine.getRenderWidth(!0)) * this._options | 0,
+               Gt = (pt ? pt.height : this._engine.getRenderHeight(!0)) * this._options | 0;
+             let et = this._options.width || Ut,
+               kt = this._options.height || Gt;
+             const mt = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
+             let Ot = null;
+             if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
+               if (this.adaptScaleToCurrentViewport) {
+                 const tt = At.currentViewport;
+ ... (286 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L720-L726` → after: `L1954-L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L1954-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L1954-L1964) · [Before (L720-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L720-L726)

```diff
-     GJ.DefaultOutputType = sJ.HalfFloat, GJ.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
-     class IJ {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(PP, JP, RP, AP, fP) {
-         throw ".exr not supported in Cube."
+   },
+   57991: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt,
+       e: () => At
+     });
+     var Lt = ht(57978),
+       Rt = ht(41251);
+     class At extends Lt.g {
+       _gatherImports(tt, pt) {
+         tt ? (this._webGPUReady = !0, pt.push(Promise.all([ht.e(737).then((() => ht(68621)))]))) : pt.push(Promise.all([ht.e(738).then((() => ht(68629)))])), super._gatherImports(tt, pt)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L728-L744` → after: `L1966-L1976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L1966-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L1966-L1976) · [Before (L728-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L728-L744)

```diff
-       loadData(PP, JP, RP) {
-         const fP = new DataView(PP.buffer),
-           sP = {
-             value: 0
-           },
-           SP = FP(fP, sP);
-         lJ(SP, fP, sP, GJ.DefaultOutputType).then((PP => {
-           wJ(PP, SP, fP, sP);
-           const AP = SP.dataWindow.xMax - SP.dataWindow.xMin + 1,
-             GP = SP.dataWindow.yMax - SP.dataWindow.yMin + 1;
-           RP(AP, GP, JP.generateMipMaps, !1, (() => {
-             const RP = JP.Ky();
-             JP.format = SP.format, JP.type = PP.textureType, JP.invertY = !1, JP._gammaSpace = !SP.linearSpace, PP.byteArray && RP._uploadDataToTextureDirectly(JP, PP.byteArray, 0, 0, void 0, !0)
-           }))
-         })).catch((PP => {
-           AP.e.Error("Failed to load EXR texture: ", PP)
- ... (1 more removed lines; see GitHub link above)
+       constructor(tt) {
+         let pt = arguments.length > 2 ? arguments[2] : void 0;
+         const ht = {
+           name: tt,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Rt.d.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: At.FragmentUrl,
+           ...pt
+         };
+         ht.engine || (ht.engine = Rt.d.LastCreatedEngine), super(ht)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L747-L765` → after: `L1979-L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L1979-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L1979-L1982) · [Before (L747-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L747-L765)

```diff
-     async function gJ(PP) {
-       const JP = new DataView(PP),
-         RP = {
-           value: 0
-         },
-         fP = FP(JP, RP);
-       try {
-         const PP = await lJ(fP, JP, RP, sJ.Float);
-         return wJ(PP, fP, JP, RP), PP.byteArray ? {
-           width: fP.dataWindow.xMax - fP.dataWindow.xMin + 1,
-           height: fP.dataWindow.yMax - fP.dataWindow.yMin + 1,
-           data: new Float32Array(PP.byteArray)
-         } : (AP.e.Error("Failed to decode EXR data: No byte array available."), {
-           width: 0,
-           height: 0,
-           data: null
- ... (3 more removed lines; see GitHub link above)
+     At.FragmentUrl = "pass";
+     class bt extends Lt.g {
+       _gatherImports(tt, pt) {
+         tt ? (this._webGPUReady = !0, pt.push(Promise.all([ht.e(739).then((() => ht(68638)))]))) : pt.push(Promise.all([ht.e(740).then((() => ht(68647)))])), super._gatherImports(tt, pt)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/677.js` (Changed code · before: `L767-L770` → after: `L1984-L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1R1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-844ffb0617872cc56d1d99d3496f4e88714bfd07bdfcac9a888a20d6090438c1) · [After (L1984-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/677.js#L1984-L2017) · [Before (L767-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/677.js#L767-L770)

```diff
-       return {
-         width: 0,
-         height: 0,
-         data: null
+       constructor(tt) {
+         super({
+           ...arguments.length > 2 ? arguments[2] : void 0,
+           name: tt,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || Rt.d.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: bt.FragmentUrl,
+           defines: "#define POSITIVEX"
+         }), this._face = 0
+       }
+       get face() {
+         return this._face
+       }
+       set face(tt) {
+         if (!(tt < 0 || tt > 5)) switch (this._face = tt, this._face) {
+ ... (18 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/678.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/678.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/678.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/678.js#L4-L6)

```diff
-   58099: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => SP
+   58007: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       _HDRTextureLoader: () => kt
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/678.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/678.js#L8-L14)

```diff
-     var AP = RP(44399);
-     const fP = "bumpVertex",
-       sP = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
+     var Lt = ht(41225);
+     class Rt {
+       static ConvertPanoramaToCubemap(tt, pt, ht, Lt) {
+         let Rt, At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           bt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!tt) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (tt.length != pt * ht * 3) {
+           if (tt.length != pt * ht * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           Rt = 4
+         } else Rt = 3;
+         return {
+           front: this.CreateCubemapTexture(Lt, this.FACE_FRONT, tt, pt, ht, At, bt, Rt),
+           back: this.CreateCubemapTexture(Lt, this.FACE_BACK, tt, pt, ht, At, bt, Rt),
+           left: this.CreateCubemapTexture(Lt, this.FACE_LEFT, tt, pt, ht, At, bt, Rt),
+           right: this.CreateCubemapTexture(Lt, this.FACE_RIGHT, tt, pt, ht, At, bt, Rt),
+           up: this.CreateCubemapTexture(Lt, this.FACE_UP, tt, pt, ht, At, bt, Rt),
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L16-L27` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/678.js#L76-L80) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/678.js#L16-L27)

```diff
-   },
-   57996: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "bumpVertexDeclaration",
-       sP = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
+ 
+     function At(tt, pt, ht, Lt, Rt, At) {
+       Rt > 0 ? (Rt = function(tt, pt) {
+         return pt > 1023 ? tt * Math.pow(2, 1023) * Math.pow(2, pt - 1023) : pt < -1074 ? tt * Math.pow(2, -1074) * Math.pow(2, pt + 1074) : tt * Math.pow(2, pt)
+       }(1, Rt - 136), tt[At + 0] = pt * Rt, tt[At + 1] = ht * Rt, tt[At + 2] = Lt * Rt) : (tt[At + 0] = 0, tt[At + 1] = 0, tt[At + 2] = 0)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L29-L41` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/678.js#L82-L86) · [Before (L29-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/678.js#L29-L41)

```diff
-   },
-   57947: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => SP
-     });
-     var AP = RP(44399);
-     RP(57942), RP(57945);
-     const fP = "defaultUboDeclaration",
-       sP = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
+ 
+     function bt(tt, pt) {
+       let ht, Lt = "";
+       for (let Rt = pt; Rt < tt.length - pt && (ht = String.fromCharCode(tt[Rt]), "\n" != ht); Rt++) Lt += ht;
+       return Lt
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/678.js` (Changed code · before: `L43-L104` → after: `L88-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1dR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ef83ebabfc71dcb61aa7c65a666a3735ed7bb631f4ed3b291007fe78c8083d1d) · [After (L88-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/678.js#L88-L171) · [Before (L43-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/678.js#L43-L104)

```diff
-   },
-   57931: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       defaultVertexShader: () => tP
-     });
-     var AP = RP(44399),
-       fP = RP(57935);
-     const sP = "defaultVertexDeclaration",
-       SP = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
-     AP.c.IncludesShadersStore[sP] || (AP.c.IncludesShadersStore[sP] = SP);
-     const GP = {
-       name: sP,
-       shader: SP
-     };
-     var lP = RP(57942),
-       wP = RP(57945),
- ... (46 more removed lines; see GitHub link above)
+ 
+     function Ut(tt) {
+       let pt = bt(tt, 0);
+       if ("#" != pt[0] || "?" != pt[1]) throw "Bad HDR Format.";
+       let ht = !1,
+         Lt = !1,
+         Rt = 0;
+       do {
+         Rt += pt.length + 1, pt = bt(tt, Rt), "FORMAT=32-bit_rle_rgbe" == pt ? Lt = !0 : 0 == pt.length && (ht = !0)
+       } while (!ht);
+       if (!Lt) throw "HDR Bad header format, unsupported FORMAT";
+       Rt += pt.length + 1, pt = bt(tt, Rt);
+       const At = /^-Y (.*) \+X (.*)$/g.exec(pt);
+       if (!At || At.length < 3) throw "HDR Bad header format, no size";
+       const Ut = parseInt(At[2]),
+         Gt = parseInt(At[1]);
+ ... (68 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/679.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/679.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L109-L110` → after: `L5-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L5-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/679.js#L5-L6) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/679.js#L109-L110)

```diff
-     RP.d(JP, {
-       c: () => SP
+     ht.r(pt), ht.d(pt, {
+       _KTXTextureLoader: () => rt
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L112-L118` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/679.js#L8-L47) · [Before (L112-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/679.js#L112-L118)

```diff
-     var AP = RP(44399);
-     const fP = "fogVertexDeclaration",
-       sP = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
+     var Lt = ht(42964);
+     class Rt {
+       constructor(tt, pt) {
+         if (this.data = tt, this.isInvalid = !1, !Rt.IsValid(tt)) return this.isInvalid = !0, void Lt.c.Error("texture missing KTX identifier");
+         const ht = Uint32Array.BYTES_PER_ELEMENT,
+           At = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * ht),
+           bt = 67305985 === At.getUint32(0, !0);
+         return this.glType = At.getUint32(1 * ht, bt), this.glTypeSize = At.getUint32(2 * ht, bt), this.glFormat = At.getUint32(3 * ht, bt), this.glInternalFormat = At.getUint32(4 * ht, bt), this.glBaseInternalFormat = At.getUint32(5 * ht, bt), this.pixelWidth = At.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(tt, pt) {
+         switch (this.loadType) {
+           case Rt.COMPRESSED_2D:
+             this._upload2DCompressedLevels(tt, pt);
+           case Rt.TEX_2D:
+           case Rt.COMPRESSED_3D:
+           case Rt.TEX_3D:
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L120-L131` → after: `L49-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L49-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/679.js#L49-L55) · [Before (L120-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/679.js#L120-L131)

```diff
-   },
-   57957: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "helperFunctions",
-       sP = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
+     Rt.HEADER_LEN = 64, Rt.COMPRESSED_2D = 0, Rt.COMPRESSED_3D = 1, Rt.TEX_2D = 2, Rt.TEX_3D = 3;
+     var At, bt, Ut, Gt = ht(58018),
+       et = ht(44928);
+ 
+     function kt(tt, pt) {
+       const ht = pt?.jsDecoderModule || KTX2DECODER;
+       tt && (tt.wasmBaseUrl && (ht.Transcoder.WasmBaseUrl = tt.wasmBaseUrl), tt.wasmUASTCToASTC && (ht.LiteTranscoder_UASTC_ASTC.WasmModuleURL = tt.wasmUASTCToASTC), tt.wasmUASTCToBC7 && (ht.LiteTranscoder_UASTC_BC7.WasmModuleURL = tt.wasmUASTCToBC7), tt.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L133-L144` → after: `L57-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L57-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/679.js#L57-L242) · [Before (L133-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/679.js#L133-L144)

```diff
-   },
-   57967: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "instancesDeclaration",
-       sP = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
+ 
+     function mt(tt) {
+       let pt;
+       "undefined" === typeof tt && "undefined" !== typeof KTX2DECODER && (tt = KTX2DECODER), onmessage = ht => {
+         if (ht.data) switch (ht.data.action) {
+           case "init": {
+             const Lt = ht.data.urls;
+             Lt && (Lt.jsDecoderModule && "undefined" === typeof tt && (importScripts(Lt.jsDecoderModule), tt = KTX2DECODER), kt(Lt)), ht.data.wasmBinaries && kt(void 0, {
+               ...ht.data.wasmBinaries,
+               jsDecoderModule: tt
+             }), pt = new tt.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
+           }
+           case "setDefaultDecoderOptions":
+ ... (170 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L146-L157` → after: `L244-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L244-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/679.js#L244-L290) · [Before (L146-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/679.js#L146-L157)

```diff
-   },
-   58055: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "instancesVertex",
-       sP = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
+ 
+     function Ot(tt) {
+       switch (tt) {
+         case 35916:
+           return 33776;
+         case 35918:
+           return 33778;
+         case 35919:
+           return 33779;
+         case 37493:
+           return 37492;
+         case 37497:
+           return 37496;
+         case 37495:
+           return 37494;
+         case 37840:
+ ... (31 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L159-L170` → after: `L292-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L292-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/679.js#L292-L391) · [Before (L159-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/679.js#L159-L170)

```diff
-   },
-   58014: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "lightVxFragmentDeclaration",
-       sP = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
+     Tt.URLConfig = {
+       jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
+       wasmUASTCToASTC: null,
+       wasmUASTCToBC7: null,
+       wasmUASTCToRGBA_UNORM: null,
+       wasmUASTCToRGBA_SRGB: null,
+       wasmUASTCToR8_UNORM: null,
+       wasmUASTCToRG8_UNORM: null,
+       jsMSCTranscoder: null,
+       wasmMSCTranscoder: null,
+       wasmZSTDDecoder: null
+     }, Tt.DefaultNumWorkers = Tt.GetDefaultNumWorkers(), Tt.DefaultDecoderOptions = new class {
+       constructor() {
+         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
+       }
+       get isDirty() {
+ ... (84 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L173` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/679.js#L394) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/679.js#L173)

```diff
-   58021: (PP, JP, RP) => {
+   58018: (tt, pt, ht) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L177-L183` → after: `L398-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L398-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/679.js#L398-L426) · [Before (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/679.js#L177-L183)

```diff
-     var AP = RP(44399);
-     const fP = "lightVxUboDeclaration",
-       sP = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
+     class Lt {
+       constructor(tt) {
+         this._pendingActions = new Array, this._workerInfos = tt.map((tt => ({
+           workerPromise: Promise.resolve(tt),
+           idle: !0
+         })))
+       }
+       dispose() {
+         for (const tt of this._workerInfos) tt.workerPromise.then((tt => {
+           tt.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(tt) {
+         this._executeOnIdleWorker(tt) || this._pendingActions.push(tt)
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L185-L196` → after: `L428-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L428-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/679.js#L428-L454) · [Before (L185-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/679.js#L185-L196)

```diff
-   },
-   58038: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "logDepthDeclaration",
-       sP = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
+     class Rt extends Lt {
+       constructor(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rt.DefaultOptions;
+         super([]), this._maxWorkers = tt, this._createWorkerAsync = pt, this._options = ht
+       }
+       push(tt) {
+         if (!this._executeOnIdleWorker(tt))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const pt = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(pt), this._execute(pt, tt)
+           } else this._pendingActions.push(tt)
+       }
+       _execute(tt, pt) {
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/679.js` (Changed code · before: `L198-L404` → after: `L456-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663aR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-213f3c79187874beb7e4cb0bcf39c2c1069710a9d0772ac702803a3138d9663a) · [After (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/679.js#L456-L457) · [Before (L198-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/679.js#L198-L404)

```diff
-   },
-   58132: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "logDepthVertex",
-       sP = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
-     }
-   },
-   57983: (PP, JP, RP) => {
-     RP.d(JP, {
- ... (191 more removed lines; see GitHub link above)
+     Rt.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/680.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/680.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/680.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/680.js#L4-L6)

```diff
-   58143: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => SP
+   58025: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       _TGATextureLoader: () => Ut
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L8-L40` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/680.js#L8-L24) · [Before (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/680.js#L8-L40)

```diff
-     var AP = RP(44399);
-     const fP = "decalFragmentDeclaration",
-       sP = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
-     }
-   },
-   58254: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "depthPrePass",
-       sP = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
- ... (17 more removed lines; see GitHub link above)
+     var Lt = ht(42964);
+ 
+     function Rt(tt) {
+       let pt = 0;
+       return {
+         id_length: tt[pt++],
+         colormap_type: tt[pt++],
+         image_type: tt[pt++],
+         colormap_index: tt[pt++] | tt[pt++] << 8,
+         colormap_length: tt[pt++] | tt[pt++] << 8,
+         colormap_size: tt[pt++],
+         origin: [tt[pt++] | tt[pt++] << 8, tt[pt++] | tt[pt++] << 8],
+         width: tt[pt++] | tt[pt++] << 8,
+         height: tt[pt++] | tt[pt++] << 8,
+         pixel_size: tt[pt++],
+         flags: tt[17]
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L42-L53` → after: `L26-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L26-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/680.js#L26-L85) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/680.js#L42-L53)

```diff
-   },
-   58171: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "lightUboDeclaration",
-       sP = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
+ 
+     function At(tt, pt) {
+       if (pt.length < 19) return void Lt.c.Error("Unable to load TGA file - Not enough data to contain header");
+       let ht = 18;
+       const At = Rt(pt);
+       if (At.id_length + ht > pt.length) return void Lt.c.Error("Unable to load TGA file - Not enough data");
+       ht += At.id_length;
+       let Ut, Gt = !1,
+         et = !1,
+         kt = !1;
+       switch (At.image_type) {
+         case 9:
+           Gt = !0;
+         case 1:
+           et = !0;
+           break;
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/680.js` (Changed code · before: `L182-L183` → after: `L88-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094cR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-80b5e33e3ca491042217b863177608f8c99d89e0572ce88b6b2758ec2e0f094c) · [After (L88-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/680.js#L88-L171) · [Before (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/680.js#L182-L183)

```diff
-       name: fP,
-       shader: sP
+       GetTGAHeader: Rt,
+       UploadContent: At,
+       _getImageData8bits: function(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
+         const et = ht,
+           kt = pt,
+           mt = tt.width,
+           Tt = tt.height;
+         let Ot, rt, ft, Kt = 0;
+         const it = new Uint8Array(mt * Tt * 4);
+         for (ft = Lt; ft !== At; ft += Rt)
+           for (rt = bt; rt !== Gt; rt += Ut, Kt++) Ot = et[Kt], it[4 * (rt + mt * ft) + 3] = 255, it[4 * (rt + mt * ft) + 2] = kt[3 * Ot + 0], it[4 * (rt + mt * ft) + 1] = kt[3 * Ot + 1], it[4 * (rt + mt * ft) + 0] = kt[3 * Ot + 2];
+         return it
+       },
+       _getImageData16bits: function(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
+         const et = ht,
+           kt = tt.width,
+ ... (68 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/681.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/681.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L4-L252` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/681.js#L4) · [Before (L4-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/681.js#L4-L252)

```diff
-   58239: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "bumpFragment",
-       sP = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
-     }
-   },
-   58221: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => SP
- ... (233 more removed lines; see GitHub link above)
+   58033: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L254` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/681.js#L6-L7) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/681.js#L254)

```diff
-       geometryPixelShader: () => mP
+       ReadExrDataAsync: () => Tp,
+       _ExrTextureLoader: () => mp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/681.js` (Changed code · before: `L256-L290` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e37ffb8cef19627001cf56e5d89c8a12e3dabcd4e7d6519e335c00779f382df7) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/681.js#L9-L771) · [Before (L256-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/681.js#L256-L290)

```diff
-     var AP = RP(44399),
-       fP = RP(58148),
-       sP = RP(58226);
-     const SP = "mrtFragmentDeclaration",
-       GP = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#ifdef MESH_BLEND_TAG\n#if {X}>0\n#if MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if {X}>1\n#if MESH … [truncated]
-     AP.c.IncludesShadersStore[SP] || (AP.c.IncludesShadersStore[SP] = GP);
-     const lP = {
-       name: SP,
-       shader: GP
-     };
-     var wP = RP(58219),
-       IP = RP(58189),
-       gP = RP(58221),
-       jP = RP(57957),
-       vP = RP(68532),
-       yP = RP(68729),
- ... (19 more removed lines; see GitHub link above)
+     var Lt = ht(42964),
+       Rt = ht(41267),
+       At = ht(44903);
+     const bt = 4,
+       Ut = 4,
+       Gt = 1,
+       et = 2,
+       kt = 8,
+       mt = 65536,
+       Tt = mt >> 3,
+       Ot = 14,
+       rt = 65537,
+       ft = 1 << Ot,
+       Kt = ft - 1,
+       it = 59,
+       qt = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/682.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/682.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/682.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/682.js#L4)

```diff
-   58070: (PP, JP, RP) => {
+   58195: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/682.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/682.js#L6)

```diff
-       b: () => SP
+       c: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/682.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/682.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "bakedVertexAnimation",
-       sP = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "bumpVertex",
+       At = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/682.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/682.js#L17)

```diff
-   57964: (PP, JP, RP) => {
+   58116: (tt, pt, ht) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/682.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/682.js#L21-L24)

```diff
-     var AP = RP(44399);
-     const fP = "bakedVertexAnimationDeclaration",
-       sP = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "bumpVertexDeclaration",
+       At = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/682.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/682.js#L30)

```diff
-   57962: (PP, JP, RP) => {
+   58065: (tt, pt, ht) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/682.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/682.js#L32)

```diff
-       c: () => SP
+       e: () => bt
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L34-L37` → after: `L34-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/682.js#L34-L38) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/682.js#L34-L37)

```diff
-     var AP = RP(44399);
-     const fP = "bonesDeclaration",
-       sP = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     ht(58053), ht(58058);
+     const Rt = "defaultUboDeclaration",
+       At = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L43-L45` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/682.js#L44-L46) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/682.js#L43-L45)

```diff
-   58064: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => SP
+   58035: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       defaultVertexShader: () => zt
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L47-L211` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/682.js#L48-L52) · [Before (L47-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/682.js#L47-L211)

```diff
-     var AP = RP(44399);
-     const fP = "bonesVertex",
-       sP = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
-     }
-   },
-   58099: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "bumpVertex",
-       sP = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
- ... (149 more removed lines; see GitHub link above)
+     var Lt = ht(44701),
+       Rt = ht(58044);
+     const At = "defaultVertexDeclaration",
+       bt = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     Lt.d.IncludesShadersStore[At] || (Lt.d.IncludesShadersStore[At] = bt);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L216-L219` → after: `L57-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L57-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/682.js#L57-L91) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/682.js#L216-L219)

```diff
-     var jP = RP(57942);
-     const vP = "geometryUboDeclaration",
-       yP = "#include<sceneUboDeclaration>\n";
-     AP.c.IncludesShadersStore[vP] || (AP.c.IncludesShadersStore[vP] = yP);
+     var Gt = ht(58053),
+       et = ht(58058),
+       kt = ht(58065),
+       mt = ht(58074),
+       Tt = ht(58078),
+       Ot = ht(58083),
+       rt = ht(58085),
+       ft = ht(58094),
+       Kt = ht(58100),
+       it = ht(58103),
+       qt = ht(58107),
+       ot = ht(58116),
+       It = ht(58119),
+       Qt = ht(58121),
+       Yt = ht(58126),
+       Bt = ht(58128),
+ ... (19 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/682.js` (Changed code · before: `L224-L237` → after: `L96-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340eR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-83a8300a62d018289fea9693a88bba1902dfb69c3b7e7f331c9aa4638a56340e) · [After (L96-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/682.js#L96-L101) · [Before (L224-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/682.js#L224-L237)

```diff
-     var pP = RP(58e3),
-       xP = RP(68516),
-       LP = RP(58042),
-       HP = RP(58046),
-       ZP = RP(58055),
-       nP = RP(58064),
-       DP = RP(58070),
-       TP = RP(58103),
-       hP = RP(58099);
-     const aP = "geometryVertexShader",
-       YP = "precision highp float;\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<morphTargetsVertexGlobalDeclaration>\n#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]\n#include<instancesDeclaration>\n#include<__decl__geom … [truncated]
-     AP.c.ShadersStore[aP] || (AP.c.ShadersStore[aP] = YP);
-     const iP = [fP.c, sP.e, SP.e, GP.c, lP.b, gP, jP.e, zP, pP.d, xP.d, LP.e, HP.e, ZP.b, nP.e, DP.b, TP.d, hP.c];
-     for (const mP of iP) AP.c.IncludesShadersStore[mP.name] || (AP.c.IncludesShadersStore[mP.name] = mP.shader);
+     var xt = ht(58215);
+     const Ht = "defaultVertexShader",
+       Vt = "#define CUSTOM_VERTEX_EXTENSION\n#include<__decl__defaultVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#endif\n#ifdef UV1\nattribute vec2 uv;\n#endif\n#include<uv … [truncated]
+     Lt.d.ShadersStore[Ht] || (Lt.d.ShadersStore[Ht] = Vt);
+     const ct = [Rt.d, Ut, Gt.e, et.b, kt.e, mt.d, Tt.d, Ot.c, rt.c, ft.c, Kt.b, it.b, qt.e, ot.e, It.e, Qt.b, Yt.c, Bt.c, Dt.b, Mt.b, Ct.e, jt.d, lt.c, Xt.d, st.e, dt.c, Wt.e, ut.c, Pt.d, gt.c, Ft.b, nt.d, vt.d, Zt.d, wt, xt.c];
+     for (const Et of ct) Lt.d.IncludesShadersStore[Et.name] || (Lt.d.IncludesShadersStore[Et.name] = Et.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/683.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/683.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330)

#### 1. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/683.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/683.js#L4)

```diff
-   57947: (PP, JP, RP) => {
+   58166: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/683.js` (Changed code · before: `L8-L87` → after: `L8-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-770768ea390e35c9b10b57dbb54ac26e39d26c7c3979a8801a9f25bea9eb8330) · [After (L8-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/683.js#L8-L401) · [Before (L8-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/683.js#L8-L87)

```diff
-     var AP = RP(44399);
-     RP(57942), RP(57945);
-     const fP = "defaultUboDeclaration",
-       sP = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
-     }
-   },
-   58136: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       defaultPixelShader: () => uP
-     });
-     var AP = RP(44399),
-       fP = RP(58143);
- ... (64 more removed lines; see GitHub link above)
+     var Lt = ht(44701);
+     const Rt = "bakedVertexAnimation",
+       At = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58085: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "bakedVertexAnimationDeclaration",
+       At = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+ ... (378 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/684.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/684.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36)

#### 1. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L4)

```diff
-   58235: (PP, JP, RP) => {
+   58221: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "clipPlaneFragment",
-       sP = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "decalFragmentDeclaration",
+       At = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L17)

```diff
-   58226: (PP, JP, RP) => {
+   58344: (tt, pt, ht) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L21-L24)

```diff
-     var AP = RP(44399);
-     const fP = "clipPlaneFragmentDeclaration",
-       sP = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "depthPrePass",
+       At = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L30` → after: `L30-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L30-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L30-L43) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L30)

```diff
-   58274: (PP, JP, RP) => {
+   58242: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "lightFragmentDeclaration",
+       At = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58249: (tt, pt, ht) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L34-L37` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L47-L50) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L34-L37)

```diff
-     var AP = RP(44399);
-     const fP = "fogFragment",
-       sP = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "lightUboDeclaration",
+       At = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L43` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L56) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L43)

```diff
-   58231: (PP, JP, RP) => {
+   58253: (tt, pt, ht) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L45` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L58) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L45)

```diff
-       d: () => SP
+       b: () => bt
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L47-L50` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L60-L63) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L47-L50)

```diff
-     var AP = RP(44399);
-     const fP = "fogFragmentDeclaration",
-       sP = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "ltcHelperFunctions",
+       At = "vec2 LTCUv( const in vec3 N,const in vec3 V,const in float roughness ) {const float LUTSIZE=64.0;const float LUTSCALE=( LUTSIZE-1.0 )/LUTSIZE;const float LUTBIAS=0.5/LUTSIZE;float dotNV=saturate( dot( N,V ) );vec2 uv=vec2( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+ … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L56` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L69) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L56)

```diff
-   57957: (PP, JP, RP) => {
+   58103: (tt, pt, ht) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L58` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L71) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L58)

```diff
-       c: () => SP
+       b: () => bt
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L60-L63` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L73-L76) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L60-L63)

```diff
-     var AP = RP(44399);
-     const fP = "helperFunctions",
-       sP = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "mainUVVaryingDeclaration",
+       At = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L69` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L82) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L69)

```diff
-   58201: (PP, JP, RP) => {
+   58058: (tt, pt, ht) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L71` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L84) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L71)

```diff
-       c: () => SP
+       b: () => bt
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L73-L76` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L86-L89) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L73-L76)

```diff
-     var AP = RP(44399);
-     const fP = "imageProcessingDeclaration",
-       sP = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "meshUboDeclaration",
+       At = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L82` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L95) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L82)

```diff
-   58205: (PP, JP, RP) => {
+   58233: (tt, pt, ht) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L86-L89` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L99-L102) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L86-L89)

```diff
-     var AP = RP(44399);
-     const fP = "imageProcessingFunctions",
-       sP = "#if defined(COLORGRADING) && !defined(COLORGRADING3D)\n/** \n* Polyfill for SAMPLE_TEXTURE_3D,which is unsupported in WebGL.\n* sampler3dSetting.x=textureOffset (0.5/textureSize).\n* sampler3dSetting.y=textureSize.\n*/\n#define inline\nvec3 sampleTexture3D(sampler2D c … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "oitDeclaration",
+       At = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L95` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L108) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L95)

```diff
-   58038: (PP, JP, RP) => {
+   58367: (tt, pt, ht) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L99-L102` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L112-L115) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L99-L102)

```diff
-     var AP = RP(44399);
-     const fP = "logDepthDeclaration",
-       sP = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "oitFragment",
+       At = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nfloat fragDepth=gl_FragCoord.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nuint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;\n#endif\nivec2 fragCoord=ivec2(gl_FragCoord.xy);ve … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L108` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L121) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L108)

```diff
-   58268: (PP, JP, RP) => {
+   58281: (tt, pt, ht) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L110` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L123) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L110)

```diff
-       d: () => SP
+       c: () => bt
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L112-L115` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L125-L128) · [Before (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L112-L115)

```diff
-     var AP = RP(44399);
-     const fP = "logDepthFragment",
-       sP = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "reflectionFunction",
+       At = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L121` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L134) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L121)

```diff
-   58148: (PP, JP, RP) => {
+   58273: (tt, pt, ht) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L123` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L136) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L123)

```diff
-       c: () => SP
+       b: () => bt
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L125-L128` → after: `L138-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L138-L141) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L125-L128)

```diff
-     var AP = RP(44399);
-     const fP = "objectIdFunctions",
-       sP = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "samplerFragmentDeclaration",
+       At = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L134` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L147) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L134)

```diff
-   58156: (PP, JP, RP) => {
+   58053: (tt, pt, ht) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L136` → after: `L149-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L149-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L149-L175) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L136)

```diff
-       b: () => SP
+       e: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "sceneUboDeclaration",
+       At = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58266: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => bt
+     });
+     var Lt = ht(44701);
+ ... (11 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/684.js` (Changed code · before: `L138-L142` → after: `L177-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-302ebc6772e4e531b0432377eebd3723a14b3c2bc3aace61ec4a23a68ae5bc36) · [After (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/684.js#L177-L180) · [Before (L138-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/684.js#L138-L142)

```diff
-     var AP = RP(44399);
-     RP(58148);
-     const fP = "prePassDeclaration",
-       sP = "#ifdef PREPASS\n#extension GL_EXT_draw_buffers : require\n#ifdef PREPASS_MESH_BLEND_TAG\n#if {X}>0\n#if PREPASS_MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if  … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "textureRepetitionFunctions",
+       At = "#if TEXTURE_REPETITION_MODE>0\nvec4 _texRepHash4(vec2 p) {return fract(sin(vec4(\n1.0+dot(p,vec2(37.0,17.0)),\n2.0+dot(p,vec2(11.0,47.0)),\n3.0+dot(p,vec2(41.0,29.0)),\n4.0+dot(p,vec2(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nvec4 _texRepSample … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/685.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/685.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83)

#### 1. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L4)

```diff
-   58235: (PP, JP, RP) => {
+   58328: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L6` → after: `L6-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L6-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L6-L19) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L6)

```diff
-       b: () => SP
+       d: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "bumpFragment",
+       At = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58311: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L8` → after: `L21-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L21-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L21-L48) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L8)

```diff
-     var AP = RP(44399);
+     var Lt = ht(44701);
+     ht(58273);
+     const Rt = "bumpFragmentFunctions",
+       At = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58302: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "bumpFragmentMainFunctions",
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L11` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L51) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L11)

```diff
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L17` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L57) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L17)

```diff
-   58226: (PP, JP, RP) => {
+   58313: (tt, pt, ht) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L19` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L59) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L19)

```diff
-       b: () => SP
+       d: () => bt
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L21` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L61) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L21)

```diff
-     var AP = RP(44399);
+     var Lt = ht(44701);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L24` → after: `L64-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L64-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L64-L77) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L24)

```diff
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58078: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "helperFunctions",
+       At = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L30` → after: `L83-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L83-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L83-L122) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L30)

```diff
-   58274: (PP, JP, RP) => {
+   58229: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "objectIdFunctions",
+       At = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   68926: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => bt
+ ... (24 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L34-L37` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L126-L129) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L34-L37)

```diff
-     var AP = RP(44399);
-     const fP = "fogFragment",
-       sP = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "openpbrIblFunctions",
+       At = "#ifdef REFLECTION\nvec3 sampleIrradiance(\nin vec3 surfaceNormal\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,in vec3 vEnvironmentIrradianceSH\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || ( … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L43` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L135) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L43)

```diff
-   58231: (PP, JP, RP) => {
+   68946: (tt, pt, ht) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L45` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L137) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L45)

```diff
-       d: () => SP
+       c: () => bt
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L47-L50` → after: `L139-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L139-L142) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L47-L50)

```diff
-     var AP = RP(44399);
-     const fP = "fogFragmentDeclaration",
-       sP = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "openpbrSubsurfaceLayerData",
+       At = "float subsurface_weight=vSubsurfaceWeight;vec3 subsurface_color=vSubsurfaceColor.rgb;float subsurface_radius=vSubsurfaceRadius;vec3 subsurface_radius_scale=vSubsurfaceRadiusScale;float subsurface_scatter_anisotropy=clamp(vSubsurfaceScatterAnisotropy,-0.9999,0.9999);\n … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L56` → after: `L148-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L148-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L148-L161) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L56)

```diff
-   57957: (PP, JP, RP) => {
+   68942: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "openpbrTransmissionLayerData",
+       At = "float transmission_weight=vTransmissionWeight;vec3 transmission_color=vTransmissionColor.rgb;float transmission_depth=vTransmissionDepth;vec3 transmission_scatter=vTransmissionScatter.rgb;float transmission_scatter_anisotropy=clamp(vTransmissionScatterAnisotropy,-0.99 … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   68693: (tt, pt, ht) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L60-L63` → after: `L165-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L165-L168) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L60-L63)

```diff
-     var AP = RP(44399);
-     const fP = "helperFunctions",
-       sP = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "pbrBRDFFunctions",
+       At = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L69` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L174) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L69)

```diff
-   58038: (PP, JP, RP) => {
+   68717: (tt, pt, ht) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L73-L76` → after: `L178-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L178-L181) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L73-L76)

```diff
-     var AP = RP(44399);
-     const fP = "logDepthDeclaration",
-       sP = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "pbrFragmentReflectionDeclaration",
+       At = "#ifdef REFLECTION\n#ifdef REFLECTIONMAP_3D\n#define sampleReflection(s,c) textureCube(s,c)\nuniform samplerCube reflectionSampler;\n#ifdef LODBASEDMICROSFURACE\n#define sampleReflectionLod(s,c,l) textureCubeLodEXT(s,c,l)\n#else\nuniform samplerCube reflectionSamplerLo … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L82` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L187) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L82)

```diff
-   58268: (PP, JP, RP) => {
+   68767: (tt, pt, ht) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L84` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L189) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L84)

```diff
-       d: () => SP
+       e: () => bt
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L86-L89` → after: `L191-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L191-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L191-L194) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L86-L89)

```diff
-     var AP = RP(44399);
-     const fP = "logDepthFragment",
-       sP = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "pbrIBLFunctions",
+       At = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfloat getLodFromAlphaG(float cubeMapDimensionPixels,float microsurfaceAverageSlope) {float microsurfaceAverageSlopeTexels=cubeMapDimensionPixels*microsurfaceAverageSlope;float lod=log2(microsurfaceAverageSlopeTexels); … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L95` → after: `L200-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L200-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L200-L252) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L95)

```diff
-   68320: (PP, JP, RP) => {
+   58281: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "reflectionFunction",
+       At = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58273: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => bt
+ ... (37 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/685.js` (Changed code · before: `L97-L118` → after: `L254-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-a1a56222bf17a0d12fd15d04bc9bea29d9c5733c0ea3bc550046ef8965334c83) · [After (L254-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/685.js#L254-L287) · [Before (L97-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/685.js#L97-L118)

```diff
-       skyPixelShader: () => xP
-     });
-     var AP = RP(44399),
-       fP = RP(58226),
-       sP = RP(58038),
-       SP = RP(58231),
-       GP = RP(57957),
-       lP = RP(58235),
-       wP = RP(58268),
-       IP = RP(58274);
-     const gP = "imageProcessingCompatibility",
-       jP = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
-     AP.c.IncludesShadersStore[gP] || (AP.c.IncludesShadersStore[gP] = jP);
-     const vP = {
-         name: gP,
-         shader: jP
- ... (6 more removed lines; see GitHub link above)
+       geometryPixelShader: () => Xt
+     });
+     var Lt = ht(44701),
+       Rt = ht(58229),
+       At = ht(58313);
+     const bt = "mrtFragmentDeclaration",
+       Ut = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#ifdef MESH_BLEND_TAG\n#if {X}>0\n#if MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if {X}>1\n#if MESH … [truncated]
+     Lt.d.IncludesShadersStore[bt] || (Lt.d.IncludesShadersStore[bt] = Ut);
+     const Gt = {
+       name: bt,
+       shader: Ut
+     };
+     var et = ht(58302),
+       kt = ht(58273),
+       mt = ht(58311),
+       Tt = ht(58078),
+ ... (18 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/686.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/686.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/686.js` (Changed code · before: `L4-L17` → after: `L4-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fb) · [After (L4-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/686.js#L4-L199) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/686.js#L4-L17)

```diff
-   57957: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => SP
-     });
-     var AP = RP(44399);
-     const fP = "helperFunctions",
-       sP = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
-     const SP = {
-       name: fP,
-       shader: sP
-     }
-   },
-   68372: (PP, JP, RP) => {
+   58166: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+     });
+     var Lt = ht(44701);
+     const Rt = "bakedVertexAnimation",
+       At = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
+     const bt = {
+       name: Rt,
+       shader: At
+     }
+   },
+   58085: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+ ... (180 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/686.js` (Changed code · before: `L19-L27` → after: `L201-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fbR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f498d45490f9335fd3496d127b31a603e3f7ad9f97e4b6dd7daab2b3481208fb) · [After (L201-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/686.js#L201-L237) · [Before (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/686.js#L19-L27)

```diff
-       rgbdDecodePixelShader: () => lP
-     });
-     var AP = RP(44399),
-       fP = RP(57957);
-     const sP = "rgbdDecodePixelShader",
-       SP = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
-     AP.c.ShadersStore[sP] || (AP.c.ShadersStore[sP] = SP);
-     const GP = [fP.c];
-     for (const wP of GP) AP.c.IncludesShadersStore[wP.name] || (AP.c.IncludesShadersStore[wP.name] = wP.shader);
+       geometryVertexShader: () => lt
+     });
+     var Lt = ht(44701),
+       Rt = ht(58083),
+       At = ht(58085),
+       bt = ht(58130),
+       Ut = ht(58133),
+       Gt = ht(58094);
+     const et = "geometryVertexDeclaration",
+       kt = "uniform mat4 viewProjection;uniform mat4 view;";
+     Lt.d.IncludesShadersStore[et] || (Lt.d.IncludesShadersStore[et] = kt);
+     const mt = {
+       name: et,
+       shader: kt
+     };
+     var Tt = ht(58053);
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/687.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/687.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/687.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/687.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/687.js#L4)

```diff
-   57957: (PP, JP, RP) => {
+   58065: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/687.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/687.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/687.js#L6)

```diff
-       c: () => SP
+       e: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/687.js` (Changed code · before: `L8-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/687.js#L8-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/687.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "helperFunctions",
-       sP = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     ht(58053), ht(58058);
+     const Rt = "defaultUboDeclaration",
+       At = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/687.js` (Changed code · before: `L17` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/687.js#L18) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/687.js#L17)

```diff
-   68383: (PP, JP, RP) => {
+   58217: (tt, pt, ht) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/687.js` (Changed code · before: `L19` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/687.js#L20) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/687.js#L19)

```diff
-       rgbdEncodePixelShader: () => lP
+       defaultPixelShader: () => tp
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/687.js` (Changed code · before: `L21-L27` → after: `L22-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-97f0f93d8f10397808ddc6c21dced29690e73aecf0969b4581b9a12364283fd2) · [After (L22-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/687.js#L22-L87) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/687.js#L21-L27)

```diff
-     var AP = RP(44399),
-       fP = RP(57957);
-     const sP = "rgbdEncodePixelShader",
-       SP = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     AP.c.ShadersStore[sP] || (AP.c.ShadersStore[sP] = SP);
-     const GP = [fP.c];
-     for (const wP of GP) AP.c.IncludesShadersStore[wP.name] || (AP.c.IncludesShadersStore[wP.name] = wP.shader);
+     var Lt = ht(44701),
+       Rt = ht(58221);
+     const At = "defaultFragmentDeclaration",
+       bt = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     Lt.d.IncludesShadersStore[At] || (Lt.d.IncludesShadersStore[At] = bt);
+     const Ut = {
+       name: At,
+       shader: bt
+     };
+     var Gt = ht(58053),
+       et = ht(58058),
+       kt = ht(58065),
+       mt = ht(58229),
+       Tt = ht(58231),
+       Ot = ht(58233),
+       rt = ht(58103),
+ ... (50 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/688.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/688.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L4)

```diff
-   58070: (PP, JP, RP) => {
+   58325: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L6)

```diff
-       b: () => SP
+       c: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L8-L11)

```diff
-     var AP = RP(44399);
-     const fP = "bakedVertexAnimation",
-       sP = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "clipPlaneFragment",
+       At = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L17)

```diff
-   57964: (PP, JP, RP) => {
+   58313: (tt, pt, ht) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L19)

```diff
-       e: () => SP
+       d: () => bt
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L21-L24)

```diff
-     var AP = RP(44399);
-     const fP = "bakedVertexAnimationDeclaration",
-       sP = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "clipPlaneFragmentDeclaration",
+       At = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L30)

```diff
-   57962: (PP, JP, RP) => {
+   58363: (tt, pt, ht) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L32)

```diff
-       c: () => SP
+       b: () => bt
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L34-L37)

```diff
-     var AP = RP(44399);
-     const fP = "bonesDeclaration",
-       sP = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "fogFragment",
+       At = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L43)

```diff
-   58064: (PP, JP, RP) => {
+   58322: (tt, pt, ht) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L45)

```diff
-       e: () => SP
+       b: () => bt
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L47-L50)

```diff
-     var AP = RP(44399);
-     const fP = "bonesVertex",
-       sP = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "fogFragmentDeclaration",
+       At = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L56)

```diff
-   58103: (PP, JP, RP) => {
+   58078: (tt, pt, ht) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L60-L63)

```diff
-     var AP = RP(44399);
-     const fP = "clipPlaneVertex",
-       sP = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "helperFunctions",
+       At = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L69)

```diff
-   58e3: (PP, JP, RP) => {
+   58286: (tt, pt, ht) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L71)

```diff
-       d: () => SP
+       b: () => bt
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L73-L76)

```diff
-     var AP = RP(44399);
-     const fP = "clipPlaneVertexDeclaration",
-       sP = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "imageProcessingDeclaration",
+       At = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L82)

```diff
-   58111: (PP, JP, RP) => {
+   58291: (tt, pt, ht) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L84)

```diff
-       c: () => SP
+       b: () => bt
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L86-L89` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L86-L89) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L86-L89)

```diff
-     var AP = RP(44399);
-     const fP = "fogVertex",
-       sP = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     var Lt = ht(44701);
+     const Rt = "imageProcessingFunctions",
+       At = "#if defined(COLORGRADING) && !defined(COLORGRADING3D)\n/** \n* Polyfill for SAMPLE_TEXTURE_3D,which is unsupported in WebGL.\n* sampler3dSetting.x=textureOffset (0.5/textureSize).\n* sampler3dSetting.y=textureSize.\n*/\n#define inline\nvec3 sampleTexture3D(sampler2D c … [truncated]
+     Lt.d.IncludesShadersStore[Rt] || (Lt.d.IncludesShadersStore[Rt] = At);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L95)

```diff
-   58009: (PP, JP, RP) => {
+   58135: (tt, pt, ht) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/688.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79dR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4bdebad2b5346a37a6543446100fa148f45f18fe2b0138399815df326ab7a79d) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/688.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/688.js#L97)

```diff
-       c: () => SP
+       e: () => bt
```
