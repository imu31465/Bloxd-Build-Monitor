# Changed — Bundle Modifications Report (Part 014 / 093)

- **Updated at**: `2026-12-30T00:03 JST`
- **Part**: `14 / 93` (**308** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/154.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/154.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L4-L21` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L4-L6) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L4-L21)

```diff
-   8575: (ZZ, fZ) => {
-     fZ.e = function(ZZ, fZ) {
-       if (ZZ && fZ) {
-         var QZ = Array.isArray(fZ) ? fZ : fZ.split(","),
-           aZ = ZZ.name || "",
-           sZ = (ZZ.type || "").toLowerCase(),
-           GZ = sZ.replace(/\/.*$/, "");
-         return QZ.some((function(ZZ) {
-           var fZ = ZZ.trim().toLowerCase();
-           return "." === fZ.charAt(0) ? aZ.toLowerCase().endsWith(fZ) : fZ.endsWith("/*") ? GZ === fZ.replace(/\/.*$/, "") : sZ === fZ
-         }))
-       }
-       return !0
-     }
-   },
-   8552: (ZZ, fZ, QZ) => {
- ... (2 more removed lines; see GitHub link above)
+   10492: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       default: () => dC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L23-L25` → after: `L8-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L8-L51) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L23-L25)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(8558),
-       GZ = QZ.n(sZ);
+     Ck(8701);
+     var Xk = Ck(62),
+       Sk = Ck(2092),
+       Tk = Ck(1510),
+       wk = Ck(1917),
+       ik = Ck(2019),
+       Gk = Ck(2007),
+       Vk = Ck(1411),
+       Yk = Ck(1414),
+       dk = Ck(1168),
+       uk = Ck(10500),
+       Kk = Ck(10505),
+       Qk = Ck(8040),
+       Jk = Ck(10522),
+       Pk = Ck(10454),
+       xk = Ck(10462),
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L27-L35` → after: `L53-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L53-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L53-L106) · [Before (L27-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L27-L35)

```diff
-     function pZ(ZZ, fZ, QZ, aZ) {
-       return new(QZ || (QZ = Promise))((function(sZ, GZ) {
-         function pZ(ZZ) {
-           try {
-             rZ(aZ.next(ZZ))
-           } catch (fZ) {
-             GZ(fZ)
-           }
-         }
+     function jk(kk) {
+       var ek, Ck;
+       let {
+         game: Xk,
+         opening: Sk,
+         dimmed: Gk,
+         failed: Vk,
+         onOpen: Yk
+       } = kk;
+       const {
+         t: dk
+       } = (0, Tk.D)();
+       return (0, qk.jsxs)("li", {
+         children: [(0, qk.jsxs)("button", {
+           type: "button",
+           className: "StudioMonetiseGame",
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L37-L41` → after: `L108-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L108-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L108-L134) · [Before (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L37-L41)

```diff
-         function yZ(ZZ) {
-           try {
-             rZ(aZ.throw(ZZ))
-           } catch (fZ) {
-             GZ(fZ)
+     function Lk(kk) {
+       let {
+         games: ek
+       } = kk;
+       const {
+         userContext: Ck
+       } = (0, Yk.b)(), Sk = (0, lk.useNavigatePreserveSearch)(), [Tk, wk] = (0, Xk.useState)(null), [ik, Gk] = (0, Xk.useState)(null), Vk = (0, ak.b)();
+       return (0, qk.jsx)(qk.Fragment, {
+         children: ek.map((kk => (0, qk.jsx)(jk, {
+           game: kk,
+           opening: Tk === kk.schematicId,
+           dimmed: null !== Tk && Tk !== kk.schematicId,
+           failed: ik === kk.schematicId,
+           onOpen: () => {
+             (async kk => {
+               if (null === Tk) {
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L43-L52` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L136-L137) · [Before (L43-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L43-L52)

```diff
-         }
- 
-         function rZ(ZZ) {
-           var fZ;
-           ZZ.done ? sZ(ZZ.value) : (fZ = ZZ.value, fZ instanceof QZ ? fZ : new QZ((function(ZZ) {
-             ZZ(fZ)
-           }))).then(pZ, yZ)
-         }
-         rZ((aZ = aZ.apply(ZZ, fZ || [])).next())
-       }))
+         }, kk.schematicId)))
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L55-L63` → after: `L179-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L179-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L179-L204) · [Before (L55-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L55-L63)

```diff
-     function yZ(ZZ, fZ) {
-       var QZ, aZ, sZ, GZ, pZ = {
-         label: 0,
-         sent: function() {
-           if (1 & sZ[0]) throw sZ[1];
-           return sZ[1]
-         },
-         trys: [],
-         ops: []
+     function hk() {
+       var kk, ek;
+       const {
+         t: Ck
+       } = (0, Tk.D)(), {
+         userContext: Sk
+       } = (0, Yk.b)(), [ik, Vk] = (0, Rk.o)(), dk = null !== (kk = null === (ek = ik.get(rk)) || void 0 === ek ? void 0 : ek.trim()) && void 0 !== kk ? kk : "", [uk, Kk] = (0, Xk.useState)(dk), [Jk, Pk] = (0, Xk.useState)(!1), [xk, ck] = (0, Xk.useState)(null), yk = (0, Xk.useRef … [truncated]
+         const ek = ++yk.current;
+         Pk(!0), async function(kk, ek) {
+           const [Ck, Xk] = await Promise.allSettled([ek.length > Ak.g ? null : (0, Qk.l)(kk, ek), Mk(kk, ek)]);
+           for (const Sk of [Ck, Xk]) "rejected" === Sk.status && console.error("Failed to search for a creator", Sk.reason);
+           return {
+             player: Ck,
+             games: Xk
+           }
+         }(Sk, kk).then((kk => {
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L65-L71` → after: `L206-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L206-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L206-L249) · [Before (L65-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L65-L71)

```diff
-       return GZ = {
-         next: yZ(0),
-         throw: yZ(1),
-         return: yZ(2)
-       }, "function" === typeof Symbol && (GZ[Symbol.iterator] = function() {
-         return this
-       }), GZ;
+       return (0, Xk.useEffect)((() => {
+         Kk(dk), null !== Uk.current && (Uk.current.value = dk), "" === dk ? (yk.current++, ck(null), Pk(!1)) : pk(dk)
+       }), [dk]), (0, Zk.d)(lk, Jk), (0, qk.jsxs)(nk.e, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+         className: "StudioMonetiseSection StudioMonetiseCreatorFinder",
+         children: [(0, qk.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, qk.jsx)(wk.c, {
+             name: "magnifying-glass"
+           }), Ck("creatorMonetise:findTitle")]
+         }), (0, qk.jsxs)("div", {
+           className: "StudioMonetiseCreatorFinderSearch",
+           children: [(0, qk.jsx)(fk.c, {
+             domRef: Uk,
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L73-L128` → after: `L251-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L251-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L251-L278) · [Before (L73-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L73-L128)

```diff
-       function yZ(yZ) {
-         return function(rZ) {
-           return function(yZ) {
-             if (QZ) throw new TypeError("Generator is already executing.");
-             for (; GZ && (GZ = 0, yZ[0] && (pZ = 0)), pZ;) try {
-               if (QZ = 1, aZ && (sZ = 2 & yZ[0] ? aZ.return : yZ[0] ? aZ.throw || ((sZ = aZ.return) && sZ.call(aZ), 0) : aZ.next) && !(sZ = sZ.call(aZ, yZ[1])).done) return sZ;
-               switch (aZ = 0, sZ && (yZ = [2 & yZ[0], sZ.value]), yZ[0]) {
-                 case 0:
-                 case 1:
-                   sZ = yZ;
-                   break;
-                 case 4:
-                   return pZ.label++, {
-                     value: yZ[1],
-                     done: !1
-                   };
- ... (40 more removed lines; see GitHub link above)
+     function Hk(kk) {
+       let {
+         canEdit: ek
+       } = kk;
+       const {
+         t: Ck
+       } = (0, Tk.D)(), Xk = (0, Pk.l)(), Sk = (0, qk.jsxs)(qk.Fragment, {
+         children: [Ck("creatorMonetise:noGamesLink"), (0, qk.jsx)(wk.c, {
+           name: "arrow-right"
+         })]
+       });
+       return (0, qk.jsxs)(nk.e, {
+         level: 2,
+         surface: "panel",
+         className: "StudioMonetiseSection StudioMonetiseNoGames",
+         children: [(0, qk.jsx)(wk.c, {
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L132-L151` → after: `L281-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L281-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L281-L320) · [Before (L132-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L132-L151)

```diff
-     function rZ(ZZ, fZ) {
-       var QZ = "function" === typeof Symbol && ZZ[Symbol.iterator];
-       if (!QZ) return ZZ;
-       var aZ, sZ, GZ = QZ.call(ZZ),
-         pZ = [];
-       try {
-         for (;
-           (void 0 === fZ || fZ-- > 0) && !(aZ = GZ.next()).done;) pZ.push(aZ.value)
-       } catch (yZ) {
-         sZ = {
-           error: yZ
-         }
-       } finally {
-         try {
-           aZ && !aZ.done && (QZ = GZ.return) && QZ.call(GZ)
-         } finally {
- ... (4 more removed lines; see GitHub link above)
+     function vk(kk) {
+       let {
+         game: ek
+       } = kk;
+       const {
+         t: Ck
+       } = (0, Tk.D)(), Xk = (0, Pk.l)(), Sk = ek.products.filter((kk => "membership" === kk.kind)).length, ik = ek.products.filter(Dk.j).length, Gk = ek.products.filter(tk.u).length;
+       return (0, qk.jsx)("li", {
+         children: (0, qk.jsxs)(lk.LinkPreserveSearch, {
+           className: "StudioMonetiseGame",
+           to: (0, xk.i)(ek.schematicId, Xk),
+           children: [(0, qk.jsxs)("span", {
+             className: "StudioMonetiseGameText",
+             children: [(0, qk.jsx)("span", {
+               className: "StudioMonetiseGameTitle",
+               children: ek.published ? ek.name : Ck("creatorMonetise:gameDraft", {
+ ... (24 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L154-L157` → after: `L323-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L323-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L323-L376) · [Before (L154-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L154-L157)

```diff
-     function NZ(ZZ, fZ, QZ) {
-       if (QZ || 2 === arguments.length)
-         for (var aZ, sZ = 0, GZ = fZ.length; sZ < GZ; sZ++) !aZ && sZ in fZ || (aZ || (aZ = Array.prototype.slice.call(fZ, 0, sZ)), aZ[sZ] = fZ[sZ]);
-       return ZZ.concat(aZ || Array.prototype.slice.call(fZ))
+     function mk(kk) {
+       let {
+         owner: ek,
+         justAccepted: Ck,
+         state: Xk
+       } = kk;
+       const {
+         t: Sk
+       } = (0, Tk.D)(), Gk = null === ek, Vk = "loaded" === Xk.status ? Xk.data : null, Yk = null === Vk ? 0 : (0, Ik.e)(Vk);
+       return (0, qk.jsxs)(qk.Fragment, {
+         children: [Ck && (0, qk.jsxs)("div", {
+           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
+           children: [(0, qk.jsx)(wk.c, {
+             name: "circle-check"
+           }), Sk("creatorMonetise:accepted")]
+         }), "monetiseRevoked" === (null === ek || void 0 === ek ? void 0 : ek.tab) && (0, qk.jsxs)("div", {
+ ... (38 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L159-L242` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L378-L380) · [Before (L159-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L159-L242)

```diff
-     Object.create;
-     "function" === typeof SuppressedError && SuppressedError;
-     var gZ = new Map([
-       ["aac", "audio/aac"],
-       ["abw", "application/x-abiword"],
-       ["arc", "application/x-freearc"],
-       ["avif", "image/avif"],
-       ["avi", "video/x-msvideo"],
-       ["azw", "application/vnd.amazon.ebook"],
-       ["bin", "application/octet-stream"],
-       ["bmp", "image/bmp"],
-       ["bz", "application/x-bzip"],
-       ["bz2", "application/x-bzip2"],
-       ["cda", "application/x-cdf"],
-       ["csh", "application/x-csh"],
-       ["css", "text/css"],
- ... (68 more removed lines; see GitHub link above)
+     var Ok = Ck(8626),
+       gk = Ck(10286),
+       Nk = Ck(10730);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L245-L268` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L383-L385) · [Before (L245-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L245-L268)

```diff
-       var QZ = function(ZZ) {
-         var fZ = ZZ.name;
-         if (fZ && -1 !== fZ.lastIndexOf(".") && !ZZ.type) {
-           var QZ = fZ.split(".").pop().toLowerCase(),
-             aZ = gZ.get(QZ);
-           aZ && Object.defineProperty(ZZ, "type", {
-             value: aZ,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
-           })
-         }
-         return ZZ
-       }(ZZ);
-       if ("string" !== typeof QZ.path) {
-         var aZ = ZZ.webkitRelativePath;
- ... (8 more removed lines; see GitHub link above)
+       const Ck = new Set(kk);
+       for (const Xk of ek) Ck.add(Xk.product.schematicId);
+       return [...Ck]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L273` → after: `L389-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L389-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L389-L399) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L273)

```diff
-       return "object" === typeof ZZ && null !== ZZ
+       let {
+         items: ek,
+         games: Ck
+       } = kk;
+       return Ck.flatMap((kk => {
+         const Ck = ek.filter((ek => ek.product.schematicId === kk));
+         return 0 === Ck.length ? [] : [{
+           schematicId: kk,
+           items: Ck
+         }]
+       }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L277-L279` → after: `L403-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L403-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L403-L408) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L277-L279)

```diff
-       return hZ(ZZ.target.files).map((function(ZZ) {
-         return IZ(ZZ)
-       }))
+       var ek;
+       let {
+         schematicId: Ck,
+         items: Xk
+       } = kk;
+       return null !== (ek = Xk[0].gameName) && void 0 !== ek ? ek : Ck
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L283-L296` → after: `L412-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L412-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L412-L428) · [Before (L283-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L283-L296)

```diff
-       return pZ(this, void 0, void 0, (function() {
-         return yZ(this, (function(fZ) {
-           switch (fZ.label) {
-             case 0:
-               return [4, Promise.all(ZZ.map((function(ZZ) {
-                 return ZZ.getFile()
-               })))];
-             case 1:
-               return [2, fZ.sent().map((function(ZZ) {
-                 return IZ(ZZ)
-               }))]
-           }
-         }))
-       }))
+       let {
+         items: ek,
+         gamesWithMore: Ck,
+         cursor: Xk
+       } = kk;
+       return {
+         games: Fk({
+           items: ek,
+           games: Bk([], ek)
+         }).map((kk => ({
+           ...kk,
+           more: Ck.includes(kk.schematicId) ? {
+             from: null
+           } : null
+         }))),
+         cursor: Xk
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L299-L317` → after: `L434-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L434-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L434-L499) · [Before (L299-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L299-L317)

```diff
-     function qZ(ZZ, fZ) {
-       return pZ(this, void 0, void 0, (function() {
-         var QZ;
-         return yZ(this, (function(aZ) {
-           switch (aZ.label) {
-             case 0:
-               return ZZ.items ? (QZ = hZ(ZZ.items).filter((function(ZZ) {
-                 return "file" === ZZ.kind
-               })), "drop" !== fZ ? [2, QZ] : [4, Promise.all(QZ.map(oZ))]) : [3, 2];
-             case 1:
-               return [2, zZ(nZ(aZ.sent()))];
-             case 2:
-               return [2, zZ(hZ(ZZ.files).map((function(ZZ) {
-                 return IZ(ZZ)
-               })))]
-           }
- ... (3 more removed lines; see GitHub link above)
+     function oe() {}
+     const Te = (0, Xk.memo)((function(kk) {
+       var ek, Ck;
+       let {
+         game: Xk,
+         counts: Sk,
+         players: ik,
+         assets: Gk,
+         review: Vk,
+         footer: Yk
+       } = kk;
+       const {
+         t: dk
+       } = (0, Tk.D)(), {
+         schematicId: uk,
+         items: Kk
+ ... (50 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L320-L322` → after: `L502-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L502-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L502-L542) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L320-L322)

```diff
-       return ZZ.filter((function(ZZ) {
-         return -1 === CZ.indexOf(ZZ.name)
-       }))
+       let {
+         icon: ek,
+         title: Ck,
+         failed: Xk,
+         empty: Sk,
+         more: Tk,
+         status: Vk,
+         hasGames: Yk,
+         loadingMore: dk,
+         onMore: uk,
+         children: Kk
+       } = kk;
+       return (0, qk.jsxs)(nk.e, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+ ... (25 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L326-L331` → after: `L547-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L547-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L547-L556) · [Before (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L326-L331)

```diff
-       if (null === ZZ) return [];
-       for (var fZ = [], QZ = 0; QZ < ZZ.length; QZ++) {
-         var aZ = ZZ[QZ];
-         fZ.push(aZ)
-       }
-       return fZ
+       const [ek, Ck] = (0, Xk.useState)(!1);
+       return [ek, (0, Xk.useCallback)((ek => {
+         Ck(!0), ek.catch((ek => {
+           console.error(`Failed to load more: ${kk}`, ek), ie.NotificationProvider.showAlertPopup({
+             title: kk
+           })
+         })).finally((() => {
+           Ck(!1)
+         }))
+       }), [kk])]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L335-L337` → after: `L561-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L561-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L561-L617) · [Before (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L335-L337)

```diff
-       if ("function" !== typeof ZZ.webkitGetAsEntry) return JZ(ZZ);
-       var fZ = ZZ.webkitGetAsEntry();
-       return fZ && fZ.isDirectory ? bZ(fZ) : JZ(ZZ)
+       const {
+         userContext: ek,
+         isUserContextUpdating: Ck
+       } = (0, Yk.b)(), [Sk, Tk] = (0, Xk.useState)(0), [wk, ik] = (0, Xk.useState)(0);
+       (0, Xk.useEffect)((() => {
+         const kk = setTimeout((() => {
+           ik(Sk)
+         }), Ve);
+         return () => {
+           clearTimeout(kk)
+         }
+       }), [Sk]);
+       const [Gk, Vk] = (0, gk.i)((async () => ee(await (0, Jk.w)(ek, null))), [ek, wk], kk && !Ck, "Failed to load creator products on sale", {
+         keepOnReload: () => !0,
+         keepOnFailedReload: !0
+       }), dk = (0, Xk.useCallback)((async kk => {
+ ... (41 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L340-L343` → after: `L703-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L703-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L703-L718) · [Before (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L340-L343)

```diff
-     function nZ(ZZ) {
-       return ZZ.reduce((function(ZZ, fZ) {
-         return NZ(NZ([], rZ(ZZ), !1), rZ(Array.isArray(fZ) ? nZ(fZ) : [fZ]), !1)
-       }), [])
+     function ye() {
+       const {
+         t: kk
+       } = (0, Tk.D)(), {
+         userContext: ek
+       } = (0, Yk.b)(), Ck = (0, Pk.l)(), Xk = ek.isLoggedIn();
+       return (0, qk.jsx)(Gk._, {
+         className: "StudioMonetiseFix",
+         disabled: Ck,
+         onClick: Ck ? void 0 : () => {
+           Xk ? Je.g.openAccountSettings() : (0, Pe.f)({
+             titleKey: "creatorMonetise:logInTitle"
+           })
+         },
+         children: kk(Xk ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
+       })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L346-L350` → after: `L721-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L721-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L721-L733) · [Before (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L346-L350)

```diff
-     function JZ(ZZ) {
-       var fZ = ZZ.getAsFile();
-       if (!fZ) return Promise.reject("".concat(ZZ, " is not a File"));
-       var QZ = IZ(fZ);
-       return Promise.resolve(QZ)
+     function Ue() {
+       const {
+         t: kk
+       } = (0, Tk.D)(), ek = (0, Pk.l)();
+       return (0, qk.jsx)(Gk._, {
+         className: "StudioMonetiseFix",
+         disabled: ek,
+         href: Ek.x.myGames,
+         onClick: () => {
+           (0, lk.navigatePreserveSearch)(Ek.x.myGames)
+         },
+         children: kk("studio:myGames")
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L354-L356` → after: `L737-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L737-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L737-L770) · [Before (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L354-L356)

```diff
-       return pZ(this, void 0, void 0, (function() {
-         return yZ(this, (function(fZ) {
-           return [2, ZZ.isDirectory ? bZ(ZZ) : AZ(ZZ)]
+       let {
+         status: ek,
+         isOwn: Ck
+       } = kk;
+       const {
+         t: Xk
+       } = (0, Tk.D)();
+       return (0, qk.jsx)("ul", {
+         className: "StudioMonetiseRequirementList",
+         children: Qk.g.map((kk => {
+           const Sk = ek.requirements[kk];
+           return (0, qk.jsxs)(nk.e, {
+             level: 2,
+             surface: "card",
+             as: "li",
+             className: Qe()("StudioMonetiseRequirement", {
+ ... (18 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L358` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L772) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L358)

```diff
-       }))
+       })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L362-L388` → after: `L776-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L776-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L776-L830) · [Before (L362-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L362-L388)

```diff
-       var fZ = ZZ.createReader();
-       return new Promise((function(ZZ, QZ) {
-         var aZ = [];
-         ! function sZ() {
-           var GZ = this;
-           fZ.readEntries((function(fZ) {
-             return pZ(GZ, void 0, void 0, (function() {
-               var GZ, pZ, rZ;
-               return yZ(this, (function(yZ) {
-                 switch (yZ.label) {
-                   case 0:
-                     if (fZ.length) return [3, 5];
-                     yZ.label = 1;
-                   case 1:
-                     return yZ.trys.push([1, 3, , 4]), [4, Promise.all(aZ)];
-                   case 2:
- ... (11 more removed lines; see GitHub link above)
+       let {
+         status: ek,
+         isOwn: Ck,
+         onAccepted: Sk
+       } = kk;
+       const {
+         t: ik
+       } = (0, Tk.D)(), [Vk, Yk] = (0, Xk.useState)(!1), dk = null !== ek.agreement, Kk = (0, Pk.l)(), {
+         unmetCount: Jk,
+         canAccept: xk
+       } = (0, Qk.u)(ek, Ck && !Kk), ck = function(kk) {
+         return 0 === kk ? null : 1 === kk ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
+       }(Jk);
+       return (0, qk.jsxs)(qk.Fragment, {
+         children: [(0, qk.jsxs)(nk.e, {
+           level: 2,
+ ... (39 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L390-L394` → after: `L832-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L832-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L832-L930) · [Before (L390-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L390-L394)

```diff
-           }), (function(ZZ) {
-             QZ(ZZ)
-           }))
-         }()
-       }))
+           }), Ck && dk && (0, qk.jsx)("p", {
+             className: "StudioMonetiseReaccept",
+             children: ik("creatorMonetise:reacceptLine")
+           }), !dk && (Jk > 0 || !Ck) && (0, qk.jsx)(Re, {
+             status: ek,
+             isOwn: Ck
+           }), Ck && (0, qk.jsx)("div", {
+             className: "StudioMonetiseAcceptRow",
+             children: (0, qk.jsxs)(Gk.i, {
+               className: "StudioMonetiseAccept",
+               disabled: !xk,
+               onClick: Kk ? void 0 : () => {
+                 Yk(!0)
+               },
+               children: [(0, qk.jsx)(wk.c, {
+                 name: 0 === Jk ? Qk.r.icon : "lock"
+ ... (83 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L398-L409` → after: `L946-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L946-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L946-L952) · [Before (L398-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L398-L409)

```diff
-       return pZ(this, void 0, void 0, (function() {
-         return yZ(this, (function(fZ) {
-           return [2, new Promise((function(fZ, QZ) {
-             ZZ.file((function(QZ) {
-               var aZ = IZ(QZ, ZZ.fullPath);
-               fZ(aZ)
-             }), (function(ZZ) {
-               QZ(ZZ)
-             }))
-           }))]
-         }))
-       }))
+       const ek = Me.find((ek => ek > kk));
+       if (void 0 !== ek) return ek;
+       const {
+         fromUsd: Ck,
+         stepUsd: Xk
+       } = je.reduce(((ek, Ck) => Ck.fromUsd <= kk ? Ck : ek));
+       return Ck + (Math.floor((kk - Ck) / Xk) + 1) * Xk
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L414-L420` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L956) · [Before (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L414-L420)

```diff
-       return function(ZZ) {
-         if (Array.isArray(ZZ)) return EZ(ZZ)
-       }(ZZ) || function(ZZ) {
-         if ("undefined" !== typeof Symbol && null != ZZ[Symbol.iterator] || null != ZZ["@@iterator"]) return Array.from(ZZ)
-       }(ZZ) || dZ(ZZ) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return Math.round(kk * be)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L423-L429` → after: `L959-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L959-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L959-L968) · [Before (L423-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L423-L429)

```diff
-     function LZ(ZZ, fZ) {
-       var QZ = Object.keys(ZZ);
-       if (Object.getOwnPropertySymbols) {
-         var aZ = Object.getOwnPropertySymbols(ZZ);
-         fZ && (aZ = aZ.filter((function(fZ) {
-           return Object.getOwnPropertyDescriptor(ZZ, fZ).enumerable
-         }))), QZ.push.apply(QZ, aZ)
+     function he(kk) {
+       const ek = [];
+       for (let Ck = Le(0);; Ck = Le(Ck)) {
+         const Xk = ze(Ck),
+           Sk = kk >= Xk;
+         if (ek.push({
+             payoutUsd: Ck,
+             barSuperGems: Xk,
+             reached: Sk
+           }), !Sk) return ek
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L434-L441` → after: `L983-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L983-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L983-L1032) · [Before (L434-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L434-L441)

```diff
-     function eZ(ZZ) {
-       for (var fZ = 1; fZ < arguments.length; fZ++) {
-         var QZ = null != arguments[fZ] ? arguments[fZ] : {};
-         fZ % 2 ? LZ(Object(QZ), !0).forEach((function(fZ) {
-           MZ(ZZ, fZ, QZ[fZ])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ZZ, Object.getOwnPropertyDescriptors(QZ)) : LZ(Object(QZ)).forEach((function(fZ) {
-           Object.defineProperty(ZZ, fZ, Object.getOwnPropertyDescriptor(QZ, fZ))
-         }))
+     function Ie(kk, ek) {
+       let {
+         visible: Ck,
+         fading: Xk
+       } = ek;
+       const {
+         milestones: Sk,
+         rolledOver: Tk,
+         barPosition: wk
+       } = kk, ik = Sk.length - 1, Gk = Math.max(0, ik - (Ck - 1)), Vk = 0 === Gk ? 0 : Sk[Gk - 1].payoutUsd, Yk = 0 === Gk ? 0 : Sk[Gk - 1].barSuperGems, dk = Ck + Xk, uk = [];
+       for (let lk = Gk, pk = Vk; uk.length < dk; lk++) {
+         var Kk, Qk;
+         const kk = lk < Sk.length ? Sk[lk] : null;
+         pk = null !== (Kk = null === kk || void 0 === kk ? void 0 : kk.payoutUsd) && void 0 !== Kk ? Kk : Le(pk);
+         const ek = lk < ik ? "reached" : lk === ik ? "next" : "ahead",
+           Xk = Math.max(0, uk.length + 1 - Ck);
+ ... (34 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L446-L452` → after: `L1036-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1036-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L1036-L1037) · [Before (L446-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L446-L452)

```diff
-     function MZ(ZZ, fZ, QZ) {
-       return fZ in ZZ ? Object.defineProperty(ZZ, fZ, {
-         value: QZ,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ZZ[fZ] = QZ, ZZ
+     function te(kk) {
+       return kk < 1e4 ? kk.toLocaleString() : (0, Ee.e)(kk)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L455-L478` → after: `L1042-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1042-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L1042-L1062) · [Before (L455-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L455-L478)

```diff
-     function XZ(ZZ, fZ) {
-       return function(ZZ) {
-         if (Array.isArray(ZZ)) return ZZ
-       }(ZZ) || function(ZZ, fZ) {
-         var QZ = null == ZZ ? null : "undefined" !== typeof Symbol && ZZ[Symbol.iterator] || ZZ["@@iterator"];
-         if (null == QZ) return;
-         var aZ, sZ, GZ = [],
-           pZ = !0,
-           yZ = !1;
-         try {
-           for (QZ = QZ.call(ZZ); !(pZ = (aZ = QZ.next()).done) && (GZ.push(aZ.value), !fZ || GZ.length !== fZ); pZ = !0);
-         } catch (rZ) {
-           yZ = !0, sZ = rZ
-         } finally {
-           try {
-             pZ || null == QZ.return || QZ.return()
- ... (8 more removed lines; see GitHub link above)
+     function ve(kk) {
+       let {
+         line: ek
+       } = kk;
+       const {
+         t: Ck
+       } = (0, Tk.D)(), Xk = function(kk) {
+         return null !== kk.priceSuperGems && kk.barSuperGems < kk.priceSuperGems ? kk.priceSuperGems : null
+       }(ek);
+       return (0, qk.jsxs)("span", {
+         className: Qe()("CreatorPayoutLineCount", {
+           CreatorPayoutLineCountLost: null !== Xk && ek.barSuperGems <= 0
+         }),
+         children: [(0, qk.jsx)(xe.f, {}), null !== Xk && (0, qk.jsx)("s", {
+           className: "CreatorPayoutLineStruck",
+           children: Xk.toLocaleString()
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L482-L485` → after: `L1066-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1066-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L1066-L1071) · [Before (L482-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L482-L485)

```diff
-       if (ZZ) {
-         if ("string" === typeof ZZ) return EZ(ZZ, fZ);
-         var QZ = Object.prototype.toString.call(ZZ).slice(8, -1);
-         return "Object" === QZ && ZZ.constructor && (QZ = ZZ.constructor.name), "Map" === QZ || "Set" === QZ ? Array.from(ZZ) : "Arguments" === QZ || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(QZ) ? EZ(ZZ, fZ) : void 0
+       var Ck, Xk;
+       switch (ek.kind) {
+         case "adjustment":
+           return null !== (Ck = ek.note) && void 0 !== Ck ? Ck : kk("creatorPayout:lineAdjustment");
+         case "superGemSale":
+           return null !== (Xk = ek.productName) && void 0 !== Xk ? Xk : ek.sku
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L489-L492` → after: `L1118-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1118-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L1118-L1124) · [Before (L489-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L489-L492)

```diff
-     function EZ(ZZ, fZ) {
-       (null == fZ || fZ > ZZ.length) && (fZ = ZZ.length);
-       for (var QZ = 0, aZ = new Array(fZ); QZ < fZ; QZ++) aZ[QZ] = ZZ[QZ];
-       return aZ
+     function Be(kk) {
+       let {
+         children: ek
+       } = kk;
+       return (0, qk.jsx)(qk.Fragment, {
+         children: (0, ae.e)() && ek
+       })
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L494-L516` → after: `L1126-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1126-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L1126-L1194) · [Before (L494-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L494-L516)

```diff
-     var tZ = "file-invalid-type",
-       iZ = "file-too-large",
-       HZ = "file-too-small",
-       PZ = "too-many-files",
-       UZ = function(ZZ) {
-         ZZ = Array.isArray(ZZ) && 1 === ZZ.length ? ZZ[0] : ZZ;
-         var fZ = Array.isArray(ZZ) ? "one of ".concat(ZZ.join(", ")) : ZZ;
-         return {
-           code: tZ,
-           message: "File type must be ".concat(fZ)
-         }
-       },
-       kZ = function(ZZ) {
-         return {
-           code: iZ,
-           message: "File is larger than ".concat(ZZ, " ").concat(1 === ZZ ? "byte" : "bytes")
- ... (7 more removed lines; see GitHub link above)
+ 
+     function Fe(kk, ek, Ck) {
+       return (0, qk.jsx)(Oe, {
+         line: kk,
+         isOwn: Ck
+       }, ek)
+     }
+ 
+     function kC(kk) {
+       let {
+         progress: ek,
+         isOwn: Ck
+       } = kk;
+       const {
+         t: Sk
+       } = (0, Tk.D)(), [ik, Gk] = (0, Xk.useState)(!1), {
+ ... (53 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L519-L520` → after: `L1197-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1197-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L1197-L1198) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L519-L520)

```diff
-         code: PZ,
-         message: "Too many files"
+         visible: 3,
+         fading: 1
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L523-L525` → after: `L1236-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1236-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L1236-L1334) · [Before (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L523-L525)

```diff
-     function YZ(ZZ, fZ) {
-       var QZ = "application/x-moz-file" === ZZ.type || (0, WZ.e)(ZZ, fZ);
-       return [QZ, QZ ? null : UZ(fZ)]
+     function iC(kk) {
+       let {
+         track: ek
+       } = kk;
+       const {
+         t: Ck
+       } = (0, Tk.D)(), {
+         milestones: Xk,
+         fill: Sk,
+         filled: ik,
+         startUsd: Gk,
+         fadeFrom: Vk,
+         nextUsd: Yk
+       } = ek, dk = Xk.length, uk = {
+         transform: `translateX(${0===ik?"-100%":`max(${100*(ik-1)}%, -100% + ${SC}px)`})`
+       };
+ ... (83 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L528-L536` → after: `L1337-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1337-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L1337-L1393) · [Before (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L528-L536)

```diff
-     function OZ(ZZ, fZ, QZ) {
-       if (FZ(ZZ.size))
-         if (FZ(fZ) && FZ(QZ)) {
-           if (ZZ.size > QZ) return [!1, kZ(QZ)];
-           if (ZZ.size < fZ) return [!1, VZ(fZ)]
-         } else {
-           if (FZ(fZ) && ZZ.size < fZ) return [!1, VZ(fZ)];
-           if (FZ(QZ) && ZZ.size > QZ) return [!1, kZ(QZ)]
-         } return [!0, null]
+     function GC(kk) {
+       let {
+         progress: ek,
+         joined: Ck
+       } = kk;
+       const {
+         t: Xk
+       } = (0, Tk.D)(), Sk = Ie(ek, (0, dk.m)(Vk.l) ? TC : oC), {
+         fill: ik,
+         unlockedUsd: Yk
+       } = Sk;
+       return (0, qk.jsxs)(qk.Fragment, {
+         children: [(0, qk.jsx)(iC, {
+           track: Sk
+         }), Ck && (0, qk.jsxs)("div", {
+           className: "CreatorPayoutFoot",
+ ... (41 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L540` → after: `L1397-L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1397-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L1397-L1437) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L540)

```diff
-       return void 0 !== ZZ && null !== ZZ
+       let {
+         isOwn: ek,
+         joined: Ck,
+         state: Xk
+       } = kk;
+       const {
+         t: Sk
+       } = (0, Tk.D)();
+       let Gk = se;
+       return Ck && (Gk = "loaded" === Xk.status ? Xk.data : null), (0, qk.jsxs)(nk.e, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+         className: "StudioMonetiseSection StudioMonetisePayout",
+         children: [(0, qk.jsxs)("div", {
+           className: "CreatorPayoutTitleRow",
+ ... (25 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L544` → after: `L1441-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1441-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L1441-L1487) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L544)

```diff
-       return "function" === typeof ZZ.isPropagationStopped ? ZZ.isPropagationStopped() : "undefined" !== typeof ZZ.cancelBubble && ZZ.cancelBubble
+       var ek;
+       let {
+         load: {
+           state: Ck,
+           loadingMore: Sk,
+           loadMore: wk,
+           onProduct: ik,
+           onDeleted: Gk
+         }
+       } = kk;
+       const {
+         t: Vk
+       } = (0, Tk.D)(), Yk = (0, Ok.e)(), dk = "loaded" === Ck.status ? Ck.data : null, uk = (0, Xk.useMemo)((() => null === dk ? [] : Fk(dk)), [dk]), Kk = (0, Nk.i)(uk), Qk = (0, Xk.useMemo)((() => ({
+         onProduct: ik,
+         onDeleted: Gk
+       })), [ik, Gk]), Jk = null !== (ek = null === dk || void 0 === dk ? void 0 : dk.cursor) && void 0 !== ek ? ek : null;
+ ... (31 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L548-L550` → after: `L1491-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1491-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L1491-L1665) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L548-L550)

```diff
-       return ZZ.dataTransfer ? Array.prototype.some.call(ZZ.dataTransfer.types, (function(ZZ) {
-         return "Files" === ZZ || "application/x-moz-file" === ZZ
-       })) : !!ZZ.target && !!ZZ.target.files
+       let {
+         dbId: ek
+       } = kk;
+       const {
+         t: Ck
+       } = (0, Tk.D)(), Sk = (0, Pk.l)(), {
+         userContext: ck
+       } = (0, Yk.b)(), Ak = (0, Qk.v)(ek, {
+         refresh: !0
+       }), [yk, Uk] = (0, Xk.useState)(!1), [Rk, lk] = (0, Xk.useState)(!1), pk = (0, Xk.useRef)(null), nk = () => {
+         pk.current ??= Qk.e.prefetch(ck)
+       };
+       (0, Xk.useEffect)((() => () => {
+         var kk;
+         null === (kk = pk.current) || void 0 === kk || kk.call(pk)
+       }), []);
+ ... (159 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L554` → after: `L1679-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1679-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L1679-L1701) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L554)

```diff
-       ZZ.preventDefault()
+       let {
+         children: ek,
+         className: Ck,
+         padDefaultFocus: Sk = !1,
+         onScrolledToEnd: Gk
+       } = kk;
+       const Vk = (0, Xk.useRef)(null),
+         {
+           after: Yk
+         } = (0, wk.e)(Vk, "y");
+       return (0, Xk.useEffect)((() => {
+         Yk || null === Gk || void 0 === Gk || Gk()
+       }), [Yk, Gk]), (0, ik.jsx)("div", {
+         ref: Vk,
+         className: Tk()("ScrollToEndText", Ck, {
+           ScrollToEndTextMoreBelow: Yk
+ ... (7 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L557-L563` → after: `L1891-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1891-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L1891-L1911) · [Before (L557-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L557-L563)

```diff
-     function lZ() {
-       for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-       return function(ZZ) {
-         for (var QZ = arguments.length, aZ = new Array(QZ > 1 ? QZ - 1 : 0), sZ = 1; sZ < QZ; sZ++) aZ[sZ - 1] = arguments[sZ];
-         return fZ.some((function(fZ) {
-           return !TZ(ZZ) && fZ && fZ.apply(void 0, [ZZ].concat(aZ)), TZ(ZZ)
-         }))
+     function Sk(kk) {
+       let ek, Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof kk) {
+         if (!Number.isFinite(kk)) return "0";
+         if (Math.abs(kk) < 100) {
+           const ek = kk < 0 ? "-" : "",
+             Ck = Math.abs(kk);
+           return Ck >= 10 ? `${ek}${Ck.toFixed(1).replace(/\.0$/,"")}` : `${ek}${Ck.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         ek = BigInt(Math.floor(kk))
+       } else ek = kk;
+       const Sk = ek < 0n ? -ek : ek,
+         Tk = ek < 0n ? "-" : "",
+         wk = Sk.toString();
+       if (wk.length <= Ck) return `${Tk}${wk}`;
+       const ik = 3 * Math.floor((wk.length - 1) / 3);
+ ... (5 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L568` → after: `L1937-L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1937-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L1937-L1949) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L568)

```diff
-       return "audio/*" === ZZ || "video/*" === ZZ || "image/*" === ZZ || "text/*" === ZZ || /\w+\/[-+.\w]+/g.test(ZZ)
+       const ek = Math.abs(kk),
+         Ck = kk < 0 ? "-" : "";
+       for (const {
+           threshold: Xk,
+           suffix: Sk
+         }
+         of Tk)
+         if (ek >= Xk) {
+           const kk = ek / Xk;
+           if (kk >= 1e3) return `${Ck}${ek.toExponential(2).replace("e+","e")}`;
+           let Tk;
+           return Tk = kk >= 100 ? Math.floor(kk).toString() : kk >= 10 ? kk.toFixed(1).replace(/\.0$/, "") : kk.toFixed(2).replace(/\.?0+$/, ""), `${Ck}${Tk}${Sk}`
+         } return `${Ck}${ek}`
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L572` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L1977) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L572)

```diff
-       return /^.*\.[\w]+$/.test(ZZ)
+       return kk.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L580-L586` → after: `L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L1981) · [Before (L580-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L580-L586)

```diff
-       return function(ZZ) {
-         if (Array.isArray(ZZ)) return Gf(ZZ)
-       }(ZZ) || function(ZZ) {
-         if ("undefined" !== typeof Symbol && null != ZZ[Symbol.iterator] || null != ZZ["@@iterator"]) return Array.from(ZZ)
-       }(ZZ) || sf(ZZ) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return kk.replace(/\$/g, "\\$")
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L590-L612` → after: `L1986-L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1986-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L1986-L1992) · [Before (L590-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L590-L612)

```diff
-       return function(ZZ) {
-         if (Array.isArray(ZZ)) return ZZ
-       }(ZZ) || function(ZZ, fZ) {
-         var QZ = null == ZZ ? null : "undefined" !== typeof Symbol && ZZ[Symbol.iterator] || ZZ["@@iterator"];
-         if (null == QZ) return;
-         var aZ, sZ, GZ = [],
-           pZ = !0,
-           yZ = !1;
-         try {
-           for (QZ = QZ.call(ZZ); !(pZ = (aZ = QZ.next()).done) && (GZ.push(aZ.value), !fZ || GZ.length !== fZ); pZ = !0);
-         } catch (rZ) {
-           yZ = !0, sZ = rZ
-         } finally {
-           try {
-             pZ || null == QZ.return || QZ.return()
-           } finally {
- ... (7 more removed lines; see GitHub link above)
+       Gk.lastIndex = ek;
+       const Ck = Gk.exec(kk);
+       return Ck.index + Ck[0].length
+     }
+ 
+     function Yk(kk) {
+       return (0, Xk.q)(kk, /\s+/g, (0, Xk.l)(".!?")).flatMap((kk => kk.split("\n")))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L616-L620` → after: `L1996-L2000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1996-L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L1996-L2000) · [Before (L616-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L616-L620)

```diff
-       if (ZZ) {
-         if ("string" === typeof ZZ) return Gf(ZZ, fZ);
-         var QZ = Object.prototype.toString.call(ZZ).slice(8, -1);
-         return "Object" === QZ && ZZ.constructor && (QZ = ZZ.constructor.name), "Map" === QZ || "Set" === QZ ? Array.from(ZZ) : "Arguments" === QZ || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(QZ) ? Gf(ZZ, fZ) : void 0
-       }
+       let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ek;
+       const Xk = [...kk.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((kk => kk.index)),
+         Sk = Xk.filter((kk => kk < ek)),
+         Tk = Xk.find((kk => kk >= Ck));
+       return [0 === Sk.length ? 0 : Sk.at(-1) + 1, void 0 === Tk ? kk.length : Tk + 1]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L624-L626` → after: `L2004-L2005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2004-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L2004-L2005) · [Before (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L624-L626)

```diff
-       (null == fZ || fZ > ZZ.length) && (fZ = ZZ.length);
-       for (var QZ = 0, aZ = new Array(fZ); QZ < fZ; QZ++) aZ[QZ] = ZZ[QZ];
-       return aZ
+       const Ck = kk.charCodeAt(ek - 1);
+       return kk.slice(0, ek > 0 && ek < kk.length && Ck >= 55296 && Ck <= 56319 ? ek - 1 : ek)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L630-L637` → after: `L2009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L2009) · [Before (L630-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L630-L637)

```diff
-       var QZ = Object.keys(ZZ);
-       if (Object.getOwnPropertySymbols) {
-         var aZ = Object.getOwnPropertySymbols(ZZ);
-         fZ && (aZ = aZ.filter((function(fZ) {
-           return Object.getOwnPropertyDescriptor(ZZ, fZ).enumerable
-         }))), QZ.push.apply(QZ, aZ)
-       }
-       return QZ
+       return `${ek}${kk.replace(/\\/g,"\\\\").split(ek).join(`\\${ek}`)}${ek}`
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L641-L649` → after: `L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L2013) · [Before (L641-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L641-L649)

```diff
-       for (var fZ = 1; fZ < arguments.length; fZ++) {
-         var QZ = null != arguments[fZ] ? arguments[fZ] : {};
-         fZ % 2 ? pf(Object(QZ), !0).forEach((function(fZ) {
-           rf(ZZ, fZ, QZ[fZ])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ZZ, Object.getOwnPropertyDescriptors(QZ)) : pf(Object(QZ)).forEach((function(fZ) {
-           Object.defineProperty(ZZ, fZ, Object.getOwnPropertyDescriptor(QZ, fZ))
-         }))
-       }
-       return ZZ
+       return kk.charAt(0).toUpperCase() + kk.slice(1)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L652-L658` → after: `L2016-L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2016-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L2016-L2017) · [Before (L652-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L652-L658)

```diff
-     function rf(ZZ, fZ, QZ) {
-       return fZ in ZZ ? Object.defineProperty(ZZ, fZ, {
-         value: QZ,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ZZ[fZ] = QZ, ZZ
+     function Jk(kk) {
+       return Math.round(kk).toLocaleString("en-US")
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L662-L674` → after: `L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L2026) · [Before (L662-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L662-L674)

```diff
-       if (null == ZZ) return {};
-       var QZ, aZ, sZ = function(ZZ, fZ) {
-         if (null == ZZ) return {};
-         var QZ, aZ, sZ = {},
-           GZ = Object.keys(ZZ);
-         for (aZ = 0; aZ < GZ.length; aZ++) QZ = GZ[aZ], fZ.indexOf(QZ) >= 0 || (sZ[QZ] = ZZ[QZ]);
-         return sZ
-       }(ZZ, fZ);
-       if (Object.getOwnPropertySymbols) {
-         var GZ = Object.getOwnPropertySymbols(ZZ);
-         for (aZ = 0; aZ < GZ.length; aZ++) QZ = GZ[aZ], fZ.indexOf(QZ) >= 0 || Object.prototype.propertyIsEnumerable.call(ZZ, QZ) && (sZ[QZ] = ZZ[QZ])
-       }
-       return sZ
+       return Pk(kk).filter((kk => kk.length >= xk && !/\d/.test(kk))).map((kk => `${kk} ${ek}`))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L753-L1076` → after: `L2029-L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2029-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L2029-L2030) · [Before (L753-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L753-L1076)

```diff
-     function Kf() {
-       var ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-         fZ = yf(yf({}, If), ZZ),
-         QZ = fZ.accept,
-         sZ = fZ.disabled,
-         GZ = fZ.getFilesFromEvent,
-         pZ = fZ.maxSize,
-         yZ = fZ.minSize,
-         rZ = fZ.multiple,
-         NZ = fZ.maxFiles,
-         gZ = fZ.onDragEnter,
-         IZ = fZ.onDragLeave,
-         CZ = fZ.onDragOver,
-         KZ = fZ.onDrop,
-         vZ = fZ.onDropAccepted,
-         uZ = fZ.onDropRejected,
- ... (308 more removed lines; see GitHub link above)
+     function Ak(kk) {
+       return kk.split(/[\s:_]+/).filter((kk => "" !== kk)).map(wk).join("[`:_\\s]+")
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1079-L1112` → after: `L2033-L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2033-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L2033-L2034) · [Before (L1079-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L1079-L1112)

```diff
-     function vf(ZZ, fZ) {
-       switch (fZ.type) {
-         case "focus":
-           return yf(yf({}, ZZ), {}, {
-             isFocused: !0
-           });
-         case "blur":
-           return yf(yf({}, ZZ), {}, {
-             isFocused: !1
-           });
-         case "openDialog":
-           return yf(yf({}, Cf), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
-           return yf(yf({}, ZZ), {}, {
- ... (18 more removed lines; see GitHub link above)
+     function yk(kk) {
+       return Pk(kk.split(".").pop())
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1115` → after: `L2037-L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2037-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/154.js#L2037-L2049) · [Before (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/154.js#L1115)

```diff
-     function uf() {}
+     function Uk(kk) {
+       return kk.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+     }
+ 
+     function Rk(kk) {
+       let ek = null;
+       return () => {
+         const Ck = ek ??= kk();
+         return Ck.catch((() => {
+           ek === Ck && (ek = null)
+         })), Ck
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/155.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/155.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L5-L42` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L4-L14) · [Before (L5-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L5-L42)

```diff
-   9788: function(ZZ, fZ, QZ) {
-     var aZ;
-     ! function() {
-       var sZ, GZ = 1e9,
-         pZ = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         yZ = !0,
-         rZ = "[DecimalError] ",
-         NZ = rZ + "Invalid argument: ",
-         gZ = rZ + "Exponent out of range: ",
-         IZ = Math.floor,
- ... (22 more removed lines; see GitHub link above)
+   8827: (kk, ek) => {
+     ek.c = function(kk, ek) {
+       if (kk && ek) {
+         var Ck = Array.isArray(ek) ? ek : ek.split(","),
+           Xk = kk.name || "",
+           Sk = (kk.type || "").toLowerCase(),
+           Tk = Sk.replace(/\/.*$/, "");
+         return Ck.some((function(kk) {
+           var ek = kk.trim().toLowerCase();
+           return "." === ek.charAt(0) ? Xk.toLowerCase().endsWith(ek) : ek.endsWith("/*") ? Tk === ek.replace(/\/.*$/, "") : Sk === ek
+         }))
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L45-L196` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L27-L33) · [Before (L45-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L45-L196)

```diff
-       function nZ(ZZ) {
-         var fZ, QZ, aZ, sZ = ZZ.length - 1,
-           GZ = "",
-           pZ = ZZ[0];
-         if (sZ > 0) {
-           for (GZ += pZ, fZ = 1; fZ < sZ; fZ++)(QZ = 7 - (aZ = ZZ[fZ] + "").length) && (GZ += WZ(QZ)), GZ += aZ;
-           (QZ = 7 - (aZ = (pZ = ZZ[fZ]) + "").length) && (GZ += WZ(QZ))
-         } else if (0 === pZ) return "0";
-         for (; pZ % 10 === 0;) pZ /= 10;
-         return GZ + pZ
-       }
-       zZ.absoluteValue = zZ.abs = function() {
-         var ZZ = new this.constructor(this);
-         return ZZ.s && (ZZ.s = 1), ZZ
-       }, zZ.comparedTo = zZ.cmp = function(ZZ) {
-         var fZ, QZ, aZ, sZ, GZ = this;
- ... (136 more removed lines; see GitHub link above)
+     function wk(kk, ek, Ck, Xk) {
+       return new(Ck || (Ck = Promise))((function(Sk, Tk) {
+         function wk(kk) {
+           try {
+             Gk(Xk.next(kk))
+           } catch (ek) {
+             Tk(ek)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L232-L253` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L37-L41) · [Before (L232-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L232-L253)

```diff
-         function QZ(ZZ, fZ, QZ) {
-           for (var aZ = 0; QZ--;) ZZ[QZ] -= aZ, aZ = ZZ[QZ] < fZ[QZ] ? 1 : 0, ZZ[QZ] = aZ * vZ + ZZ[QZ] - fZ[QZ];
-           for (; !ZZ[0] && ZZ.length > 1;) ZZ.shift()
-         }
-         return function(aZ, sZ, GZ, pZ) {
-           var yZ, NZ, gZ, IZ, CZ, KZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, AZ, WZ, SZ, LZ, MZ = aZ.constructor,
-             XZ = aZ.s == sZ.s ? 1 : -1,
-             dZ = aZ.d,
-             EZ = sZ.d;
-           if (!aZ.s) return new MZ(aZ);
-           if (!sZ.s) throw Error(rZ + "Division by zero");
-           for (NZ = aZ.e - sZ.e, SZ = EZ.length, AZ = dZ.length, qZ = (uZ = new MZ(XZ)).d = [], gZ = 0; EZ[gZ] == (dZ[gZ] || 0);) ++gZ;
-           if (EZ[gZ] > (dZ[gZ] || 0) && --NZ, (nZ = null == GZ ? GZ = MZ.precision : pZ ? GZ + (bZ(aZ) - bZ(sZ)) + 1 : GZ) < 0) return new MZ(0);
-           if (nZ = nZ / 7 + 2 | 0, gZ = 0, 1 == SZ)
-             for (IZ = 0, EZ = EZ[0], nZ++;
-               (gZ < AZ || IZ) && nZ--; gZ++) JZ = IZ * vZ + (dZ[gZ] || 0), qZ[gZ] = JZ / EZ | 0, IZ = JZ % EZ | 0;
- ... (6 more removed lines; see GitHub link above)
+         function ik(kk) {
+           try {
+             Gk(Xk.throw(kk))
+           } catch (ek) {
+             Tk(ek)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L259-L272` → after: `L45-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L45-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L45-L49) · [Before (L259-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L259-L272)

```diff
-       function cZ(ZZ, fZ) {
-         var QZ, aZ, GZ, pZ, rZ, NZ = 0,
-           IZ = 0,
-           KZ = ZZ.constructor,
-           vZ = KZ.precision;
-         if (bZ(ZZ) > 16) throw Error(gZ + bZ(ZZ));
-         if (!ZZ.s) return new KZ(sZ);
-         for (null == fZ ? (yZ = !1, rZ = vZ) : rZ = fZ, pZ = new KZ(.03125); ZZ.abs().gte(.1);) ZZ = ZZ.times(pZ), IZ += 5;
-         for (rZ += Math.log(CZ(2, IZ)) / Math.LN10 * 2 + 5 | 0, QZ = aZ = GZ = new KZ(sZ), KZ.precision = rZ;;) {
-           if (aZ = eZ(aZ.times(ZZ), rZ), QZ = QZ.times(++NZ), nZ((pZ = GZ.plus(JZ(aZ, QZ, rZ))).d).slice(0, rZ) === nZ(GZ.d).slice(0, rZ)) {
-             for (; IZ--;) GZ = eZ(GZ.times(GZ), rZ);
-             return KZ.precision = vZ, null == fZ ? (yZ = !0, eZ(GZ, vZ)) : GZ
-           }
-           GZ = pZ
+         function Gk(kk) {
+           var ek;
+           kk.done ? Sk(kk.value) : (ek = kk.value, ek instanceof Ck ? ek : new Ck((function(kk) {
+             kk(ek)
+           }))).then(wk, ik)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L274-L279` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L51-L53) · [Before (L274-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L274-L279)

```diff
-       }
- 
-       function bZ(ZZ) {
-         for (var fZ = 7 * ZZ.e, QZ = ZZ.d[0]; QZ >= 10; QZ /= 10) fZ++;
-         return fZ
-       }
+         Gk((Xk = Xk.apply(kk, ek || [])).next())
+       }))
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L281-L284` → after: `L55-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L55-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L55-L71) · [Before (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L281-L284)

```diff
-       function AZ(ZZ, fZ, QZ) {
-         if (fZ > ZZ.LN10.sd()) throw yZ = !0, QZ && (ZZ.precision = QZ), Error(rZ + "LN10 precision limit exceeded");
-         return eZ(new ZZ(ZZ.LN10), fZ)
-       }
+     function ik(kk, ek) {
+       var Ck, Xk, Sk, Tk, wk = {
+         label: 0,
+         sent: function() {
+           if (1 & Sk[0]) throw Sk[1];
+           return Sk[1]
+         },
+         trys: [],
+         ops: []
+       };
+       return Tk = {
+         next: ik(0),
+         throw: ik(1),
+         return: ik(2)
+       }, "function" === typeof Symbol && (Tk[Symbol.iterator] = function() {
+         return this
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L287-L304` → after: `L74-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L74-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L74-L126) · [Before (L287-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L287-L304)

```diff
-         for (var fZ = ""; ZZ--;) fZ += "0";
-         return fZ
-       }
- 
-       function SZ(ZZ, fZ) {
-         var QZ, aZ, GZ, pZ, NZ, gZ, IZ, CZ, KZ, vZ = 1,
-           uZ = ZZ,
-           qZ = uZ.d,
-           zZ = uZ.constructor,
-           hZ = zZ.precision;
-         if (uZ.s < 1) throw Error(rZ + (uZ.s ? "NaN" : "-Infinity"));
-         if (uZ.eq(sZ)) return new zZ(0);
-         if (null == fZ ? (yZ = !1, CZ = hZ) : CZ = fZ, uZ.eq(10)) return null == fZ && (yZ = !0), AZ(zZ, CZ);
-         if (CZ += 10, zZ.precision = CZ, aZ = (QZ = nZ(qZ)).charAt(0), pZ = bZ(uZ), !(Math.abs(pZ) < 15e14)) return IZ = AZ(zZ, CZ + 2, hZ).times(pZ + ""), uZ = SZ(new zZ(aZ + "." + QZ.slice(1)), CZ - 10).plus(IZ), zZ.precision = hZ, null == fZ ? (yZ = !0, eZ(uZ, hZ)) : uZ;
-         for (; aZ < 7 && 1 != aZ || 1 == aZ && QZ.charAt(1) > 3;) aZ = (QZ = nZ((uZ = uZ.times(ZZ)).d)).charAt(0), vZ++;
-         for (pZ = bZ(uZ), aZ > 1 ? (uZ = new zZ("0." + QZ), pZ++) : uZ = new zZ(aZ + "." + QZ.slice(1)), gZ = NZ = uZ = JZ(uZ.minus(sZ), uZ.plus(sZ), CZ), KZ = eZ(uZ.times(uZ), CZ), GZ = 3;;) {
- ... (2 more removed lines; see GitHub link above)
+         return function(Gk) {
+           return function(ik) {
+             if (Ck) throw new TypeError("Generator is already executing.");
+             for (; Tk && (Tk = 0, ik[0] && (wk = 0)), wk;) try {
+               if (Ck = 1, Xk && (Sk = 2 & ik[0] ? Xk.return : ik[0] ? Xk.throw || ((Sk = Xk.return) && Sk.call(Xk), 0) : Xk.next) && !(Sk = Sk.call(Xk, ik[1])).done) return Sk;
+               switch (Xk = 0, Sk && (ik = [2 & ik[0], Sk.value]), ik[0]) {
+                 case 0:
+                 case 1:
+                   Sk = ik;
+                   break;
+                 case 4:
+                   return wk.label++, {
+                     value: ik[1],
+                     done: !1
+                   };
+                 case 5:
+ ... (37 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L308-L330` → after: `L132-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L132-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L132-L142) · [Before (L308-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L308-L330)

```diff
-       function LZ(ZZ, fZ) {
-         var QZ, aZ, sZ;
-         for ((QZ = fZ.indexOf(".")) > -1 && (fZ = fZ.replace(".", "")), (aZ = fZ.search(/e/i)) > 0 ? (QZ < 0 && (QZ = aZ), QZ += +fZ.slice(aZ + 1), fZ = fZ.substring(0, aZ)) : QZ < 0 && (QZ = fZ.length), aZ = 0; 48 === fZ.charCodeAt(aZ);) ++aZ;
-         for (sZ = fZ.length; 48 === fZ.charCodeAt(sZ - 1);) --sZ;
-         if (fZ = fZ.slice(aZ, sZ)) {
-           if (sZ -= aZ, QZ = QZ - aZ - 1, ZZ.e = IZ(QZ / 7), ZZ.d = [], aZ = (QZ + 1) % 7, QZ < 0 && (aZ += 7), aZ < sZ) {
-             for (aZ && ZZ.d.push(+fZ.slice(0, aZ)), sZ -= 7; aZ < sZ;) ZZ.d.push(+fZ.slice(aZ, aZ += 7));
-             aZ = 7 - (fZ = fZ.slice(aZ)).length
-           } else aZ -= sZ;
-           for (; aZ--;) fZ += "0";
-           if (ZZ.d.push(+fZ), yZ && (ZZ.e > qZ || ZZ.e < -qZ)) throw Error(gZ + QZ)
-         } else ZZ.s = 0, ZZ.e = 0, ZZ.d = [0];
-         return ZZ
-       }
- 
-       function eZ(ZZ, fZ, QZ) {
- ... (7 more removed lines; see GitHub link above)
+     function Gk(kk, ek) {
+       var Ck = "function" === typeof Symbol && kk[Symbol.iterator];
+       if (!Ck) return kk;
+       var Xk, Sk, Tk = Ck.call(kk),
+         wk = [];
+       try {
+         for (;
+           (void 0 === ek || ek-- > 0) && !(Xk = Tk.next()).done;) wk.push(Xk.value)
+       } catch (ik) {
+         Sk = {
+           error: ik
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L332-L345` → after: `L144-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L144-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L144-L242) · [Before (L332-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L332-L345)

```diff
-         if (void 0 !== QZ && (rZ = KZ / (GZ = CZ(10, pZ - sZ - 1)) % 10 | 0, NZ = fZ < 0 || void 0 !== zZ[uZ + 1] || KZ % GZ, NZ = QZ < 4 ? (rZ || NZ) && (0 == QZ || QZ == (ZZ.s < 0 ? 3 : 2)) : rZ > 5 || 5 == rZ && (4 == QZ || NZ || 6 == QZ && (aZ > 0 ? sZ > 0 ? KZ / CZ(10, pZ -  … [truncated]
-         if (0 == aZ ? (zZ.length = uZ, GZ = 1, uZ--) : (zZ.length = uZ + 1, GZ = CZ(10, 7 - aZ), zZ[uZ] = sZ > 0 ? (KZ / CZ(10, pZ - sZ) % CZ(10, sZ) | 0) * GZ : 0), NZ)
-           for (;;) {
-             if (0 == uZ) {
-               (zZ[0] += GZ) == vZ && (zZ[0] = 1, ++ZZ.e);
-               break
-             }
-             if (zZ[uZ] += GZ, zZ[uZ] != vZ) break;
-             zZ[uZ--] = 0, GZ = 1
-           }
-         for (aZ = zZ.length; 0 === zZ[--aZ];) zZ.pop();
-         if (yZ && (ZZ.e > qZ || ZZ.e < -qZ)) throw Error(gZ + bZ(ZZ));
-         return ZZ
-       }
+       } finally {
+         try {
+           Xk && !Xk.done && (Ck = Tk.return) && Ck.call(Tk)
+         } finally {
+           if (Sk) throw Sk.error
+         }
+       }
+       return wk
+     }
+ 
+     function Vk(kk, ek, Ck) {
+       if (Ck || 2 === arguments.length)
+         for (var Xk, Sk = 0, Tk = ek.length; Sk < Tk; Sk++) !Xk && Sk in ek || (Xk || (Xk = Array.prototype.slice.call(ek, 0, Sk)), Xk[Sk] = ek[Sk]);
+       return kk.concat(Xk || Array.prototype.slice.call(ek))
+     }
+     Object.create;
+ ... (83 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L347-L367` → after: `L244-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L244-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L244-L255) · [Before (L347-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L347-L367)

```diff
-       function MZ(ZZ, fZ) {
-         var QZ, aZ, sZ, GZ, pZ, rZ, NZ, gZ, IZ, CZ, KZ = ZZ.constructor,
-           uZ = KZ.precision;
-         if (!ZZ.s || !fZ.s) return fZ.s ? fZ.s = -fZ.s : fZ = new KZ(ZZ), yZ ? eZ(fZ, uZ) : fZ;
-         if (NZ = ZZ.d, CZ = fZ.d, aZ = fZ.e, gZ = ZZ.e, NZ = NZ.slice(), pZ = gZ - aZ) {
-           for ((IZ = pZ < 0) ? (QZ = NZ, pZ = -pZ, rZ = CZ.length) : (QZ = CZ, aZ = gZ, rZ = NZ.length), pZ > (sZ = Math.max(Math.ceil(uZ / 7), rZ) + 2) && (pZ = sZ, QZ.length = 1), QZ.reverse(), sZ = pZ; sZ--;) QZ.push(0);
-           QZ.reverse()
-         } else {
-           for ((IZ = (sZ = NZ.length) < (rZ = CZ.length)) && (rZ = sZ), sZ = 0; sZ < rZ; sZ++)
-             if (NZ[sZ] != CZ[sZ]) {
-               IZ = NZ[sZ] < CZ[sZ];
-               break
-             } pZ = 0
-         }
-         for (IZ && (QZ = NZ, NZ = CZ, CZ = QZ, fZ.s = -fZ.s), rZ = NZ.length, sZ = CZ.length - rZ; sZ > 0; --sZ) NZ[rZ++] = 0;
-         for (sZ = CZ.length; sZ > pZ;) {
- ... (5 more removed lines; see GitHub link above)
+     function dk(kk, ek) {
+       var Ck = function(kk) {
+         var ek = kk.name;
+         if (ek && -1 !== ek.lastIndexOf(".") && !kk.type) {
+           var Ck = ek.split(".").pop().toLowerCase(),
+             Xk = Yk.get(Ck);
+           Xk && Object.defineProperty(kk, "type", {
+             value: Xk,
+             writable: !1,
+             configurable: !1,
+             enumerable: !0
+           })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L369-L371` → after: `L257-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L257-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L257-L266) · [Before (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L369-L371)

```diff
-         for (; 0 === NZ[--rZ];) NZ.pop();
-         for (; 0 === NZ[0]; NZ.shift()) --aZ;
-         return NZ[0] ? (fZ.d = NZ, fZ.e = aZ, yZ ? eZ(fZ, uZ) : fZ) : new KZ(0)
+         return kk
+       }(kk);
+       if ("string" !== typeof Ck.path) {
+         var Xk = kk.webkitRelativePath;
+         Object.defineProperty(Ck, "path", {
+           value: "string" === typeof ek ? ek : "string" === typeof Xk && Xk.length > 0 ? Xk : kk.name,
+           writable: !1,
+           configurable: !1,
+           enumerable: !0
+         })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L374-L379` → after: `L272-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L272-L274) · [Before (L374-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L374-L379)

```diff
-       function XZ(ZZ, fZ, QZ) {
-         var aZ, sZ = bZ(ZZ),
-           GZ = nZ(ZZ.d),
-           pZ = GZ.length;
-         return fZ ? (QZ && (aZ = QZ - pZ) > 0 ? GZ = GZ.charAt(0) + "." + GZ.slice(1) + WZ(aZ) : pZ > 1 && (GZ = GZ.charAt(0) + "." + GZ.slice(1)), GZ = GZ + (sZ < 0 ? "e" : "e+") + sZ) : sZ < 0 ? (GZ = "0." + WZ(-sZ - 1) + GZ, QZ && (aZ = QZ - pZ) > 0 && (GZ += WZ(aZ))) : sZ >=  … [truncated]
-       }
+     function Kk(kk) {
+       return "object" === typeof kk && null !== kk
+     }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L381-L383` → after: `L276-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L276-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L276-L280) · [Before (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L381-L383)

```diff
-       function dZ(ZZ, fZ) {
-         if (ZZ.length > fZ) return ZZ.length = fZ, !0
-       }
+     function Qk(kk) {
+       return ck(kk.target.files).map((function(kk) {
+         return dk(kk)
+       }))
+     }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L385-L399` → after: `L282-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L282-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L282-L297) · [Before (L385-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L385-L399)

```diff
-       function EZ(ZZ) {
-         if (!ZZ || "object" !== typeof ZZ) throw Error(rZ + "Object expected");
-         var fZ, QZ, aZ, sZ = ["precision", 1, GZ, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-         for (fZ = 0; fZ < sZ.length; fZ += 3)
-           if (void 0 !== (aZ = ZZ[QZ = sZ[fZ]])) {
-             if (!(IZ(aZ) === aZ && aZ >= sZ[fZ + 1] && aZ <= sZ[fZ + 2])) throw Error(NZ + QZ + ": " + aZ);
-             this[QZ] = aZ
-           } if (void 0 !== (aZ = ZZ[QZ = "LN10"])) {
-           if (aZ != Math.LN10) throw Error(NZ + QZ + ": " + aZ);
-           this[QZ] = new this(aZ)
-         }
-         return this
-       }
-       pZ = function ZZ(fZ) {
-         var QZ, aZ, sZ;
+     function Jk(kk) {
+       return wk(this, void 0, void 0, (function() {
+         return ik(this, (function(ek) {
+           switch (ek.label) {
+             case 0:
+               return [4, Promise.all(kk.map((function(kk) {
+                 return kk.getFile()
+               })))];
+             case 1:
+               return [2, ek.sent().map((function(kk) {
+                 return dk(kk)
+               }))]
+           }
+         }))
+       }))
+     }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L401-L412` → after: `L299-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L299-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L299-L313) · [Before (L401-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L401-L412)

```diff
-         function GZ(ZZ) {
-           var fZ = this;
-           if (!(fZ instanceof GZ)) return new GZ(ZZ);
-           if (fZ.constructor = GZ, ZZ instanceof GZ) return fZ.s = ZZ.s, fZ.e = ZZ.e, void(fZ.d = (ZZ = ZZ.d) ? ZZ.slice() : ZZ);
-           if ("number" === typeof ZZ) {
-             if (0 * ZZ !== 0) throw Error(NZ + ZZ);
-             if (ZZ > 0) fZ.s = 1;
-             else {
-               if (!(ZZ < 0)) return fZ.s = 0, fZ.e = 0, void(fZ.d = [0]);
-               ZZ = -ZZ, fZ.s = -1
-             }
-             return ZZ === ~~ZZ && ZZ < 1e7 ? (fZ.e = 0, void(fZ.d = [ZZ])) : LZ(fZ, ZZ.toString())
+     function Pk(kk, ek) {
+       return wk(this, void 0, void 0, (function() {
+         var Ck;
+         return ik(this, (function(Xk) {
+           switch (Xk.label) {
+             case 0:
+               return kk.items ? (Ck = ck(kk.items).filter((function(kk) {
+                 return "file" === kk.kind
+               })), "drop" !== ek ? [2, Ck] : [4, Promise.all(Ck.map(Ak))]) : [3, 2];
+             case 1:
+               return [2, xk(yk(Xk.sent()))];
+             case 2:
+               return [2, xk(ck(kk.files).map((function(kk) {
+                 return dk(kk)
+               })))]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L414-L435` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L315-L317) · [Before (L414-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L414-L435)

```diff
-           if ("string" !== typeof ZZ) throw Error(NZ + ZZ);
-           if (45 === ZZ.charCodeAt(0) ? (ZZ = ZZ.slice(1), fZ.s = -1) : fZ.s = 1, !KZ.test(ZZ)) throw Error(NZ + ZZ);
-           LZ(fZ, ZZ)
-         }
-         if (GZ.prototype = zZ, GZ.ROUND_UP = 0, GZ.ROUND_DOWN = 1, GZ.ROUND_CEIL = 2, GZ.ROUND_FLOOR = 3, GZ.ROUND_HALF_UP = 4, GZ.ROUND_HALF_DOWN = 5, GZ.ROUND_HALF_EVEN = 6, GZ.ROUND_HALF_CEIL = 7, GZ.ROUND_HALF_FLOOR = 8, GZ.clone = ZZ, GZ.config = GZ.set = EZ, void 0 === fZ & … [truncated]
-           for (sZ = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], QZ = 0; QZ < sZ.length;) fZ.hasOwnProperty(aZ = sZ[QZ++]) || (fZ[aZ] = this[aZ]);
-         return GZ.config(fZ), GZ
-       }(pZ), pZ.default = pZ.Decimal = pZ, sZ = new pZ(1), void 0 === (aZ = function() {
-         return pZ
-       }.call(fZ, QZ, fZ, ZZ)) || (ZZ.exports = aZ)
-     }()
-   },
-   9383: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8860)(QZ(8696), "DataView");
-     ZZ.exports = aZ
-   },
- ... (6 more removed lines; see GitHub link above)
+         }))
+       }))
+     }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L438-L443` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L320-L322) · [Before (L438-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L438-L443)

```diff
-       var fZ = -1,
-         QZ = null == ZZ ? 0 : ZZ.length;
-       for (this.clear(); ++fZ < QZ;) {
-         var aZ = ZZ[fZ];
-         this.set(aZ[0], aZ[1])
-       }
+       return kk.filter((function(kk) {
+         return -1 === uk.indexOf(kk.name)
+       }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L455-L457` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L326-L327) · [Before (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L455-L457)

```diff
-       var fZ = -1,
-         QZ = null == ZZ ? 0 : ZZ.length;
-       for (this.clear(); ++fZ < QZ;) {
+       if (null === kk) return [];
+       for (var ek = [], Ck = 0; Ck < kk.length; Ck++) {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L459` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L329) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L459)

```diff
-         this.set(aZ[0], aZ[1])
+         ek.push(Xk)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L476-L481` → after: `L335-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L335-L337) · [Before (L476-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L476-L481)

```diff
-       var fZ = -1,
-         QZ = null == ZZ ? 0 : ZZ.length;
-       for (this.clear(); ++fZ < QZ;) {
-         var aZ = ZZ[fZ];
-         this.set(aZ[0], aZ[1])
-       }
+       if ("function" !== typeof kk.webkitGetAsEntry) return Uk(kk);
+       var ek = kk.webkitGetAsEntry();
+       return ek && ek.isDirectory ? lk(ek) : Uk(kk)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L499-L501` → after: `L341-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L341-L343) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L499-L501)

```diff
-       var fZ = -1,
-         QZ = null == ZZ ? 0 : ZZ.length;
-       for (this.__data__ = new aZ; ++fZ < QZ;) this.add(ZZ[fZ])
+       return kk.reduce((function(kk, ek) {
+         return Vk(Vk([], Gk(kk), !1), Gk(Array.isArray(ek) ? yk(ek) : [ek]), !1)
+       }), [])
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L514-L550` → after: `L347-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L347-L350) · [Before (L514-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L514-L550)

```diff
-       var fZ = this.__data__ = new aZ(ZZ);
-       this.size = fZ.size
-     }
-     NZ.prototype.clear = sZ, NZ.prototype.delete = GZ, NZ.prototype.get = pZ, NZ.prototype.has = yZ, NZ.prototype.set = rZ, ZZ.exports = NZ
-   },
-   8743: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8696).Symbol;
-     ZZ.exports = aZ
-   },
-   9254: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8696).Uint8Array;
-     ZZ.exports = aZ
-   },
-   9399: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8860)(QZ(8696), "WeakMap");
-     ZZ.exports = aZ
- ... (21 more removed lines; see GitHub link above)
+       var ek = kk.getAsFile();
+       if (!ek) return Promise.reject("".concat(kk, " is not a File"));
+       var Ck = dk(ek);
+       return Promise.resolve(Ck)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L552-L559` → after: `L352-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L352-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L352-L358) · [Before (L552-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L552-L559)

```diff
-   },
-   9289: ZZ => {
-     ZZ.exports = function(ZZ, fZ) {
-       for (var QZ = -1, aZ = null == ZZ ? 0 : ZZ.length, sZ = 0, GZ = []; ++QZ < aZ;) {
-         var pZ = ZZ[QZ];
-         fZ(pZ, QZ, ZZ) && (GZ[sZ++] = pZ)
-       }
-       return GZ
+ 
+     function Rk(kk) {
+       return wk(this, void 0, void 0, (function() {
+         return ik(this, (function(ek) {
+           return [2, kk.isDirectory ? lk(kk) : pk(kk)]
+         }))
+       }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L561-L565` → after: `L360-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L360-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L360-L394) · [Before (L561-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L561-L565)

```diff
-   },
-   9608: (ZZ, fZ, QZ) => {
-     var aZ = QZ(9611);
-     ZZ.exports = function(ZZ, fZ) {
-       return !!(null == ZZ ? 0 : ZZ.length) && aZ(ZZ, fZ, 0) > -1
+ 
+     function lk(kk) {
+       var ek = kk.createReader();
+       return new Promise((function(kk, Ck) {
+         var Xk = [];
+         ! function Sk() {
+           var Tk = this;
+           ek.readEntries((function(ek) {
+             return wk(Tk, void 0, void 0, (function() {
+               var Tk, wk, Gk;
+               return ik(this, (function(ik) {
+                 switch (ik.label) {
+                   case 0:
+                     if (ek.length) return [3, 5];
+                     ik.label = 1;
+                   case 1:
+ ... (19 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L567-L572` → after: `L396-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L396-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L396-L409) · [Before (L567-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L567-L572)

```diff
-   },
-   9635: ZZ => {
-     ZZ.exports = function(ZZ, fZ, QZ) {
-       for (var aZ = -1, sZ = null == ZZ ? 0 : ZZ.length; ++aZ < sZ;)
-         if (QZ(fZ, ZZ[aZ])) return !0;
-       return !1
+ 
+     function pk(kk) {
+       return wk(this, void 0, void 0, (function() {
+         return ik(this, (function(ek) {
+           return [2, new Promise((function(ek, Ck) {
+             kk.file((function(Ck) {
+               var Xk = dk(Ck, kk.fullPath);
+               ek(Xk)
+             }), (function(kk) {
+               Ck(kk)
+             }))
+           }))]
+         }))
+       }))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L574-L592` → after: `L411-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L411-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L411-L420) · [Before (L574-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L574-L592)

```diff
-   },
-   9306: (ZZ, fZ, QZ) => {
-     var aZ = QZ(9311),
-       sZ = QZ(9144),
-       GZ = QZ(8778),
-       pZ = QZ(9317),
-       yZ = QZ(9108),
-       rZ = QZ(9326),
-       NZ = Object.prototype.hasOwnProperty;
-     ZZ.exports = function(ZZ, fZ) {
-       var QZ = GZ(ZZ),
-         gZ = !QZ && sZ(ZZ),
-         IZ = !QZ && !gZ && pZ(ZZ),
-         CZ = !QZ && !gZ && !IZ && rZ(ZZ),
-         KZ = QZ || gZ || IZ || CZ,
-         vZ = KZ ? aZ(ZZ.length, String) : [],
- ... (3 more removed lines; see GitHub link above)
+     var nk = Ck(8827);
+ 
+     function fk(kk) {
+       return function(kk) {
+         if (Array.isArray(kk)) return Mk(kk)
+       }(kk) || function(kk) {
+         if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
+       }(kk) || rk(kk) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L594-L597` → after: `L422-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L422-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L422-L430) · [Before (L594-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L594-L597)

```diff
-   },
-   9016: ZZ => {
-     ZZ.exports = function(ZZ, fZ) {
-       for (var QZ = -1, aZ = null == ZZ ? 0 : ZZ.length, sZ = Array(aZ); ++QZ < aZ;) sZ[QZ] = fZ(ZZ[QZ], QZ, ZZ);
+ 
+     function Zk(kk, ek) {
+       var Ck = Object.keys(kk);
+       if (Object.getOwnPropertySymbols) {
+         var Xk = Object.getOwnPropertySymbols(kk);
+         ek && (Xk = Xk.filter((function(ek) {
+           return Object.getOwnPropertyDescriptor(kk, ek).enumerable
+         }))), Ck.push.apply(Ck, Xk)
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L600-L603` → after: `L433-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L433-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L433-L442) · [Before (L600-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L600-L603)

```diff
-   },
-   9135: ZZ => {
-     ZZ.exports = function(ZZ, fZ) {
-       for (var QZ = -1, aZ = fZ.length, sZ = ZZ.length; ++QZ < aZ;) ZZ[sZ + QZ] = fZ[QZ];
+ 
+     function ak(kk) {
+       for (var ek = 1; ek < arguments.length; ek++) {
+         var Ck = null != arguments[ek] ? arguments[ek] : {};
+         ek % 2 ? Zk(Object(Ck), !0).forEach((function(ek) {
+           qk(kk, ek, Ck[ek])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Zk(Object(Ck)).forEach((function(ek) {
+           Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
+         }))
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L606-L632` → after: `L445-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L445-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L445-L447) · [Before (L606-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L606-L632)

```diff
-   },
-   9247: ZZ => {
-     ZZ.exports = function(ZZ, fZ) {
-       for (var QZ = -1, aZ = null == ZZ ? 0 : ZZ.length; ++QZ < aZ;)
-         if (fZ(ZZ[QZ], QZ, ZZ)) return !0;
-       return !1
-     }
-   },
-   9687: ZZ => {
-     ZZ.exports = function(ZZ) {
-       return ZZ.split("")
-     }
-   },
-   8943: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8946);
-     ZZ.exports = function(ZZ, fZ) {
- ... (11 more removed lines; see GitHub link above)
+ 
+     function qk(kk, ek, Ck) {
+       return ek in kk ? Object.defineProperty(kk, ek, {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L635` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L452) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L635)

```diff
-       }) : ZZ[fZ] = QZ
+       }) : kk[ek] = Ck, kk
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L637-L649` → after: `L454-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L454-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L454-L478) · [Before (L637-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L637-L649)

```diff
-   },
-   9471: (ZZ, fZ, QZ) => {
-     var aZ = QZ(9477),
-       sZ = QZ(9493)(aZ);
-     ZZ.exports = sZ
-   },
-   9847: (ZZ, fZ, QZ) => {
-     var aZ = QZ(9471);
-     ZZ.exports = function(ZZ, fZ) {
-       var QZ = !0;
-       return aZ(ZZ, (function(ZZ, aZ, sZ) {
-         return QZ = !!fZ(ZZ, aZ, sZ)
-       })), QZ
+ 
+     function bk(kk, ek) {
+       return function(kk) {
+         if (Array.isArray(kk)) return kk
+       }(kk) || function(kk, ek) {
+         var Ck = null == kk ? null : "undefined" !== typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
+         if (null == Ck) return;
+         var Xk, Sk, Tk = [],
+           wk = !0,
+           ik = !1;
+         try {
+           for (Ck = Ck.call(kk); !(wk = (Xk = Ck.next()).done) && (Tk.push(Xk.value), !ek || Tk.length !== ek); wk = !0);
+         } catch (Gk) {
+           ik = !0, Sk = Gk
+         } finally {
+           try {
+ ... (9 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L651-L659` → after: `L480-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L480-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L480-L485) · [Before (L651-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L651-L659)

```diff
-   },
-   9756: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8735);
-     ZZ.exports = function(ZZ, fZ, QZ) {
-       for (var sZ = -1, GZ = ZZ.length; ++sZ < GZ;) {
-         var pZ = ZZ[sZ],
-           yZ = fZ(pZ);
-         if (null != yZ && (void 0 === rZ ? yZ === yZ && !aZ(yZ) : QZ(yZ, rZ))) var rZ = yZ,
-           NZ = pZ
+ 
+     function rk(kk, ek) {
+       if (kk) {
+         if ("string" === typeof kk) return Mk(kk, ek);
+         var Ck = Object.prototype.toString.call(kk).slice(8, -1);
+         return "Object" === Ck && kk.constructor && (Ck = kk.constructor.name), "Map" === Ck || "Set" === Ck ? Array.from(kk) : "Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck) ? Mk(kk, ek) : void 0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L663-L19343` → after: `L494-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L494-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L494-L497) · [Before (L663-L19343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L663-L19343)

```diff
-   },
-   9617: ZZ => {
-     ZZ.exports = function(ZZ, fZ, QZ, aZ) {
-       for (var sZ = ZZ.length, GZ = QZ + (aZ ? 1 : -1); aZ ? GZ-- : ++GZ < sZ;)
-         if (fZ(ZZ[GZ], GZ, ZZ)) return GZ;
-       return -1
-     }
-   },
-   9130: (ZZ, fZ, QZ) => {
-     var aZ = QZ(9135),
-       sZ = QZ(9140);
-     ZZ.exports = function ZZ(fZ, QZ, GZ, pZ, yZ) {
-       var rZ = -1,
-         NZ = fZ.length;
-       for (GZ || (GZ = sZ), yZ || (yZ = []); ++rZ < NZ;) {
-         var gZ = fZ[rZ];
- ... (18665 more removed lines; see GitHub link above)
+     var jk = "file-invalid-type",
+       Lk = "file-too-large",
+       zk = "file-too-small",
+       hk = "too-many-files",
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L19346-L19347` → after: `L502-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L502-L503) · [Before (L19346-L19347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L19346-L19347)

```diff
-           top: ZZ.top + window.scrollY - document.documentElement.clientTop,
-           left: ZZ.left + window.scrollX - document.documentElement.clientLeft
+           code: jk,
+           message: "File type must be ".concat(ek)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L19438-L19441` → after: `L508-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L508-L509) · [Before (L19438-L19441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L19438-L19441)

```diff
-           xmin: pZ,
-           xmax: yZ,
-           a: IZ,
-           b: (aZ - IZ * QZ) / fZ
+           code: Lk,
+           message: "File is larger than ".concat(kk, " ").concat(1 === kk ? "byte" : "bytes")
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L19551-L19625` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L514-L515) · [Before (L19551-L19625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L19551-L19625)

```diff
-           x: ZZ + Math.cos(-yZ * aZ) * QZ,
-           y: fZ + Math.sin(-yZ * aZ) * QZ
-         }
-       },
-       gZ = function(ZZ, fZ) {
-         var QZ = ZZ.x,
-           aZ = ZZ.y,
-           sZ = fZ.cx,
-           GZ = fZ.cy,
-           pZ = function(ZZ, fZ) {
-             var QZ = ZZ.x,
-               aZ = ZZ.y,
-               sZ = fZ.x,
-               GZ = fZ.y;
-             return Math.sqrt(Math.pow(QZ - sZ, 2) + Math.pow(aZ - GZ, 2))
-           }({
- ... (59 more removed lines; see GitHub link above)
+           code: zk,
+           message: "File is smaller than ".concat(kk, " ").concat(1 === kk ? "byte" : "bytes")
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L19708-L19715` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L518-L520) · [Before (L19708-L19715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L19708-L19715)

```diff
-       AZ = null,
-       WZ = null,
-       SZ = function ZZ(fZ) {
-         if (fZ === AZ && Array.isArray(WZ)) return WZ;
-         var QZ = [];
-         return KZ.Children.forEach(fZ, (function(fZ) {
-           pZ()(fZ) || ((0, vZ.isFragment)(fZ) ? QZ = QZ.concat(ZZ(fZ.props.children)) : QZ.push(fZ))
-         })), WZ = QZ, AZ = fZ, QZ
+       Ik = {
+         code: hk,
+         message: "Too many files"
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L19718-L19932` → after: `L523-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L523-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L523-L526) · [Before (L19718-L19932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L19718-L19932)

```diff
-     function LZ(ZZ, fZ) {
-       var QZ = [],
-         aZ = [];
-       return aZ = Array.isArray(fZ) ? fZ.map((function(ZZ) {
-         return bZ(ZZ)
-       })) : [bZ(fZ)], SZ(ZZ).forEach((function(ZZ) {
-         var fZ = sZ()(ZZ, "type.displayName") || sZ()(ZZ, "type.name"); - 1 !== aZ.indexOf(fZ) && QZ.push(ZZ)
-       })), QZ
-     }
- 
-     function eZ(ZZ, fZ) {
-       var QZ = LZ(ZZ, fZ);
-       return QZ && QZ[0]
-     }
-     var MZ = function(ZZ) {
-         if (!ZZ || !ZZ.props) return !1;
- ... (199 more removed lines; see GitHub link above)
+     function tk(kk, ek) {
+       var Ck = "application/x-moz-file" === kk.type || (0, nk.c)(kk, ek);
+       return [Ck, Ck ? null : Dk(ek)]
+     }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L19935` → after: `L529-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L529-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L529-L536) · [Before (L19935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L19935)

```diff
-       return !0 === fZ ? sZ()(ZZ, QZ) : pZ()(fZ) ? sZ()(ZZ, fZ) : ZZ
+       if (Hk(kk.size))
+         if (Hk(ek) && Hk(Ck)) {
+           if (kk.size > Ck) return [!1, Ek(Ck)];
+           if (kk.size < ek) return [!1, sk(ek)]
+         } else {
+           if (Hk(ek) && kk.size < ek) return [!1, sk(ek)];
+           if (Hk(Ck) && kk.size > Ck) return [!1, Ek(Ck)]
+         } return [!0, null]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L19951-L19955` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L540) · [Before (L19951-L19955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L19951-L19955)

```diff
-       return pZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
-         return typeof ZZ
-       } : function(ZZ) {
-         return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
-       }, pZ(ZZ)
+       return void 0 !== kk && null !== kk
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20006-L20036` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L544) · [Before (L20006-L20036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20006-L20036)

```diff
-       if ("object" === typeof ZZ && null !== ZZ) {
-         var fZ = ZZ.$$typeof;
-         switch (fZ) {
-           case aZ:
-             switch (ZZ = ZZ.type) {
-               case GZ:
-               case yZ:
-               case pZ:
-               case CZ:
-               case KZ:
-                 return ZZ;
-               default:
-                 switch (ZZ = ZZ && ZZ.$$typeof) {
-                   case gZ:
-                   case NZ:
-                   case IZ:
- ... (15 more removed lines; see GitHub link above)
+       return "function" === typeof kk.isPropagationStopped ? kk.isPropagationStopped() : "undefined" !== typeof kk.cancelBubble && kk.cancelBubble
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20038-L20042` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L546) · [Before (L20038-L20042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20038-L20042)

```diff
-   },
-   9036: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ(9045)
-   },
-   8669: (ZZ, fZ, QZ) => {
+ 
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20044-L20052` → after: `L548-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L548-L550) · [Before (L20044-L20052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20044-L20052)

```diff
-       var fZ, QZ, sZ = "";
-       if ("string" == typeof ZZ || "number" == typeof ZZ) sZ += ZZ;
-       else if ("object" == typeof ZZ)
-         if (Array.isArray(ZZ)) {
-           var GZ = ZZ.length;
-           for (fZ = 0; fZ < GZ; fZ++) ZZ[fZ] && (QZ = aZ(ZZ[fZ])) && (sZ && (sZ += " "), sZ += QZ)
-         } else
-           for (QZ in ZZ) ZZ[QZ] && (sZ && (sZ += " "), sZ += QZ);
-       return sZ
+       return kk.dataTransfer ? Array.prototype.some.call(kk.dataTransfer.types, (function(kk) {
+         return "Files" === kk || "application/x-moz-file" === kk
+       })) : !!kk.target && !!kk.target.files
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20054-L20059` → after: `L552-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L552-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L552-L554) · [Before (L20054-L20059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20054-L20059)

```diff
-     QZ.d(fZ, {
-       e: () => sZ
-     });
-     const sZ = function() {
-       for (var ZZ, fZ, QZ = 0, sZ = "", GZ = arguments.length; QZ < GZ; QZ++)(ZZ = arguments[QZ]) && (fZ = aZ(ZZ)) && (sZ && (sZ += " "), sZ += fZ);
-       return sZ
+ 
+     function Ok(kk) {
+       kk.preventDefault()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20071-L20094` → after: `L558-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L558-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L558-L563) · [Before (L20071-L20094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20071-L20094)

```diff
-       var ZZ, fZ, QZ = (0, sZ.d)().unknown(void 0),
-         pZ = QZ.domain,
-         yZ = QZ.range,
-         rZ = 0,
-         NZ = 1,
-         gZ = !1,
-         IZ = 0,
-         CZ = 0,
-         KZ = .5;
- 
-       function vZ() {
-         var QZ = pZ().length,
-           aZ = NZ < rZ,
-           sZ = aZ ? NZ : rZ,
-           GZ = aZ ? rZ : NZ;
-         ZZ = (GZ - sZ) / Math.max(1, QZ - IZ + 2 * CZ), gZ && (ZZ = Math.floor(ZZ)), sZ += (GZ - sZ - ZZ * (QZ - IZ)) * KZ, fZ = ZZ * (1 - IZ), gZ && (sZ = Math.round(sZ), fZ = Math.round(fZ));
- ... (8 more removed lines; see GitHub link above)
+       for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
+       return function(kk) {
+         for (var Ck = arguments.length, Xk = new Array(Ck > 1 ? Ck - 1 : 0), Sk = 1; Sk < Ck; Sk++) Xk[Sk - 1] = arguments[Sk];
+         return ek.some((function(ek) {
+           return !vk(kk) && ek && ek.apply(void 0, [kk].concat(Xk)), vk(kk)
+         }))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20122-L20125` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L568) · [Before (L20122-L20125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20122-L20125)

```diff
-       var fZ = ZZ.copy;
-       return ZZ.padding = ZZ.paddingOuter, delete ZZ.paddingInner, delete ZZ.paddingOuter, ZZ.copy = function() {
-         return pZ(fZ())
-       }, ZZ
+       return "audio/*" === kk || "video/*" === kk || "image/*" === kk || "text/*" === kk || /\w+\/[-+.\w]+/g.test(kk)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20128-L20129` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L571-L572) · [Before (L20128-L20129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20128-L20129)

```diff
-     function yZ() {
-       return pZ(GZ.apply(null, arguments).paddingInner(1))
+     function Bk(kk) {
+       return /^.*\.[\w]+$/.test(kk)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20131-L20143` → after: `L574-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L574-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L574-L586) · [Before (L20131-L20143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20131-L20143)

```diff
-   },
-   9742: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(ZZ);
-           break;
-         default:
-           this.range(fZ).domain(ZZ)
-       }
-       return this
+     var Fk = ["children"],
+       ke = ["open"],
+       ee = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
+       Ce = ["refKey", "onChange", "onClick"];
+ 
+     function Xe(kk) {
+       return function(kk) {
+         if (Array.isArray(kk)) return Te(kk)
+       }(kk) || function(kk) {
+         if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
+       }(kk) || oe(kk) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20147-L20192` → after: `L590-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L590-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L590-L612) · [Before (L20147-L20192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20147-L20192)

```diff
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           "function" === typeof ZZ ? this.interpolator(ZZ) : this.range(ZZ);
-           break;
-         default:
-           this.domain(ZZ), "function" === typeof fZ ? this.interpolator(fZ) : this.range(fZ)
-       }
-       return this
-     }
-     QZ.d(fZ, {
-       e: () => sZ,
-       g: () => aZ
-     })
-   },
- ... (30 more removed lines; see GitHub link above)
+       return function(kk) {
+         if (Array.isArray(kk)) return kk
+       }(kk) || function(kk, ek) {
+         var Ck = null == kk ? null : "undefined" !== typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
+         if (null == Ck) return;
+         var Xk, Sk, Tk = [],
+           wk = !0,
+           ik = !1;
+         try {
+           for (Ck = Ck.call(kk); !(wk = (Xk = Ck.next()).done) && (Tk.push(Xk.value), !ek || Tk.length !== ek); wk = !0);
+         } catch (Gk) {
+           ik = !0, Sk = Gk
+         } finally {
+           try {
+             wk || null == Ck.return || Ck.return()
+           } finally {
+ ... (7 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20197-L20202` → after: `L616-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L616-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L616-L620) · [Before (L20197-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20197-L20202)

```diff
-       let {
-         _intern: QZ,
-         _key: aZ
-       } = ZZ;
-       const sZ = aZ(fZ);
-       return QZ.has(sZ) ? QZ.get(sZ) : fZ
+       if (kk) {
+         if ("string" === typeof kk) return Te(kk, ek);
+         var Ck = Object.prototype.toString.call(kk).slice(8, -1);
+         return "Object" === Ck && kk.constructor && (Ck = kk.constructor.name), "Map" === Ck || "Set" === Ck ? Array.from(kk) : "Arguments" === Ck || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ck) ? Te(kk, ek) : void 0
+       }
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20206-L20211` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L624-L626) · [Before (L20206-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20206-L20211)

```diff
-       let {
-         _intern: QZ,
-         _key: aZ
-       } = ZZ;
-       const sZ = aZ(fZ);
-       return QZ.has(sZ) ? QZ.get(sZ) : (QZ.set(sZ, fZ), fZ)
+       (null == ek || ek > kk.length) && (ek = kk.length);
+       for (var Ck = 0, Xk = new Array(ek); Ck < ek; Ck++) Xk[Ck] = kk[Ck];
+       return Xk
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20215-L20220` → after: `L630-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L630-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L630-L637) · [Before (L20215-L20220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20215-L20220)

```diff
-       let {
-         _intern: QZ,
-         _key: aZ
-       } = ZZ;
-       const sZ = aZ(fZ);
-       return QZ.has(sZ) && (fZ = QZ.get(sZ), QZ.delete(sZ)), fZ
+       var Ck = Object.keys(kk);
+       if (Object.getOwnPropertySymbols) {
+         var Xk = Object.getOwnPropertySymbols(kk);
+         ek && (Xk = Xk.filter((function(ek) {
+           return Object.getOwnPropertyDescriptor(kk, ek).enumerable
+         }))), Ck.push.apply(Ck, Xk)
+       }
+       return Ck
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20224-L20241` → after: `L641-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L641-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L641-L647) · [Before (L20224-L20241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20224-L20241)

```diff
-       return null !== ZZ && "object" === typeof ZZ ? ZZ.valueOf() : ZZ
-     }
-     var rZ = QZ(9742);
-     const NZ = Symbol("implicit");
- 
-     function gZ() {
-       var ZZ = new aZ,
-         fZ = [],
-         QZ = [],
-         sZ = NZ;
- 
-       function GZ(aZ) {
-         let GZ = ZZ.get(aZ);
-         if (void 0 === GZ) {
-           if (sZ !== NZ) return sZ;
-           ZZ.set(aZ, GZ = fZ.push(aZ) - 1)
- ... (2 more removed lines; see GitHub link above)
+       for (var ek = 1; ek < arguments.length; ek++) {
+         var Ck = null != arguments[ek] ? arguments[ek] : {};
+         ek % 2 ? we(Object(Ck), !0).forEach((function(ek) {
+           Ge(kk, ek, Ck[ek])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : we(Object(Ck)).forEach((function(ek) {
+           Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
+         }))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20243-L20254` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L649) · [Before (L20243-L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20243-L20254)

```diff
-       return GZ.domain = function(QZ) {
-         if (!arguments.length) return fZ.slice();
-         fZ = [], ZZ = new aZ;
-         for (const aZ of QZ) ZZ.has(aZ) || ZZ.set(aZ, fZ.push(aZ) - 1);
-         return GZ
-       }, GZ.range = function(ZZ) {
-         return arguments.length ? (QZ = Array.from(ZZ), GZ) : QZ.slice()
-       }, GZ.unknown = function(ZZ) {
-         return arguments.length ? (sZ = ZZ, GZ) : sZ
-       }, GZ.copy = function() {
-         return gZ(fZ, QZ).unknown(sZ)
-       }, rZ.g.apply(GZ, arguments), GZ
+       return kk
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20263-L20264` → after: `L652-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L652-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L652-L658) · [Before (L20263-L20264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20263-L20264)

```diff
-     function aZ(ZZ) {
-       return "object" === typeof ZZ && "length" in ZZ ? ZZ : Array.from(ZZ)
+     function Ge(kk, ek, Ck) {
+       return ek in kk ? Object.defineProperty(kk, ek, {
+         value: Ck,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : kk[ek] = Ck, kk
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20266-L20269` → after: `L660-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L660-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L660-L667) · [Before (L20266-L20269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20266-L20269)

```diff
-   },
-   9697: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return function() {
+ 
+     function Ve(kk, ek) {
+       if (null == kk) return {};
+       var Ck, Xk, Sk = function(kk, ek) {
+         if (null == kk) return {};
+         var Ck, Xk, Sk = {},
+           Tk = Object.keys(kk);
+         for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || (Sk[Ck] = kk[Ck]);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20273-L20284` → after: `L676-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L676-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L676-L751) · [Before (L20273-L20284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20273-L20284)

```diff
-     QZ.d(fZ, {
-       b: () => aZ
-     })
-   },
-   9699: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => NZ
-     });
-     const aZ = Math.PI,
-       sZ = 2 * aZ,
-       GZ = 1e-6,
-       pZ = sZ - GZ;
+     var Ye = (0, Xk.forwardRef)((function(kk, ek) {
+       var Ck = kk.children,
+         Sk = Ke(Ve(kk, Fk)),
+         Tk = Sk.open,
+         wk = Ve(Sk, ke);
+       return (0, Xk.useImperativeHandle)(ek, (function() {
+         return {
+           open: Tk
+         }
+       }), [Tk]), Xk.createElement(Xk.Fragment, null, Ck(ie(ie({}, wk), {}, {
+         open: Tk
+       })))
+     }));
+     Ye.displayName = "Dropzone";
+     var de = {
+       disabled: !1,
+ ... (60 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20286-L20296` → after: `L753-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L753-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L753-L792) · [Before (L20286-L20296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20286-L20296)

```diff
-     function yZ(ZZ) {
-       this._ += ZZ[0];
-       for (let fZ = 1, QZ = ZZ.length; fZ < QZ; ++fZ) this._ += arguments[fZ] + ZZ[fZ]
-     }
-     class rZ {
-       constructor(ZZ) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == ZZ ? yZ : function(ZZ) {
-           let fZ = Math.floor(ZZ);
-           if (!(fZ >= 0)) throw new Error(`invalid digits: ${ZZ}`);
-           if (fZ > 15) return yZ;
-           const QZ = 10 ** fZ;
+     function Ke() {
+       var kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         ek = ie(ie({}, de), kk),
+         Ck = ek.accept,
+         Sk = ek.disabled,
+         Tk = ek.getFilesFromEvent,
+         wk = ek.maxSize,
+         ik = ek.minSize,
+         Gk = ek.multiple,
+         Vk = ek.maxFiles,
+         Yk = ek.onDragEnter,
+         dk = ek.onDragLeave,
+         uk = ek.onDragOver,
+         Kk = ek.onDrop,
+         Qk = ek.onDropAccepted,
+         Jk = ek.onDropRejected,
+ ... (24 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20298-L20299` → after: `L794-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L794-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L794-L835) · [Before (L20298-L20299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20298-L20299)

```diff
-             this._ += ZZ[0];
-             for (let fZ = 1, aZ = ZZ.length; fZ < aZ; ++fZ) this._ += Math.round(arguments[fZ] * QZ) / QZ + ZZ[fZ]
+             return Hk(kk) ? [{
+               description: "Files",
+               accept: Object.entries(kk).filter((function(kk) {
+                 var ek = bk(kk, 2),
+                   Ck = ek[0],
+                   Xk = ek[1],
+                   Sk = !0;
+                 return Nk(Ck) || (console.warn('Skipped "'.concat(Ck, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Sk = !1), Array.isArray(Xk) && Xk.every … [truncated]
+               })).reduce((function(kk, ek) {
+                 var Ck = bk(ek, 2),
+                   Xk = Ck[0],
+                   Sk = Ck[1];
+                 return ak(ak({}, kk), {}, qk({}, Xk, Sk))
+               }), {})
+             }] : kk
+           }(Ck)
+ ... (26 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20301-L20372` → after: `L837-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L837-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L837-L1076) · [Before (L20301-L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20301-L20372)

```diff
-         }(ZZ)
-       }
-       moveTo(ZZ, fZ) {
-         this._append`M${this._x0=this._x1=+ZZ},${this._y0=this._y1=+fZ}`
-       }
-       closePath() {
-         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
-       }
-       lineTo(ZZ, fZ) {
-         this._append`L${this._x1=+ZZ},${this._y1=+fZ}`
-       }
-       quadraticCurveTo(ZZ, fZ, QZ, aZ) {
-         this._append`Q${+ZZ},${+fZ},${this._x1=+QZ},${this._y1=+aZ}`
-       }
-       bezierCurveTo(ZZ, fZ, QZ, aZ, sZ, GZ) {
-         this._append`C${+ZZ},${+fZ},${+QZ},${+aZ},${this._x1=+sZ},${this._y1=+GZ}`
- ... (56 more removed lines; see GitHub link above)
+       }), [hk, ke, Lk, oe]);
+       var we = (0, Xk.useRef)([]),
+         Ye = function(kk) {
+           zk.current && zk.current.contains(kk.target) || (kk.preventDefault(), we.current = [])
+         };
+       (0, Xk.useEffect)((function() {
+         return yk && (document.addEventListener("dragover", Ok, !1), document.addEventListener("drop", Ye, !1)),
+           function() {
+             yk && (document.removeEventListener("dragover", Ok), document.removeEventListener("drop", Ye))
+           }
+       }), [zk, yk]), (0, Xk.useEffect)((function() {
+         return !Sk && Ak && zk.current && zk.current.focus(),
+           function() {}
+       }), [zk, Ak, Sk]);
+       var Ke = (0, Xk.useCallback)((function(kk) {
+           nk ? nk(kk) : console.error(kk)
+ ... (224 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20384-L20388` → after: `L1080-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1080-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/155.js#L1080-L1111) · [Before (L20384-L20388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/155.js#L20384-L20388)

```diff
-       if (!ZZ) {
-         if (aZ) throw new Error(sZ);
-         var QZ = "function" === typeof fZ ? fZ() : fZ,
-           GZ = QZ ? "".concat(sZ, ": ").concat(QZ) : sZ;
-         throw new Error(GZ)
+       switch (ek.type) {
+         case "focus":
+           return ie(ie({}, kk), {}, {
+             isFocused: !0
+           });
+         case "blur":
+           return ie(ie({}, kk), {}, {
+             isFocused: !1
+           });
+         case "openDialog":
+           return ie(ie({}, ue), {}, {
+             isFileDialogActive: !0
+           });
+         case "closeDialog":
+           return ie(ie({}, kk), {}, {
+             isFileDialogActive: !1
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/156.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/156.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L2)

```diff
- export const ids = [156, 710];
+ export const ids = [156];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L4` → after: `L5-L15878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L5-L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L5-L15878) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L4)

```diff
-   10817: (ZZ, fZ, QZ) => {
+   10031: function(kk, ek, Ck) {
+     var Xk;
+     ! function() {
+       var Sk, Tk = 1e9,
+         wk = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         ik = !0,
+         Gk = "[DecimalError] ",
+         Vk = Gk + "Invalid argument: ",
+         Yk = Gk + "Exponent out of range: ",
+         dk = Math.floor,
+ ... (15858 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L6` → after: `L15880-L19365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR15880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L15880-L19365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L15880-L19365) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L6)

```diff
-       default: () => KZ
+       scaleBand: () => Sk.c,
+       scaleDiverging: () => Go,
+       scaleDivergingLog: () => Vo,
+       scaleDivergingPow: () => uo,
+       scaleDivergingSqrt: () => Ko,
+       scaleDivergingSymlog: () => Yo,
+       scaleIdentity: () => ge,
+       scaleImplicit: () => VC.h,
+       scaleLinear: () => Oe,
+       scaleLog: () => oC,
+       scaleOrdinal: () => VC.d,
+       scalePoint: () => Sk.f,
+       scalePow: () => QC,
+       scaleQuantile: () => fC,
+       scaleQuantize: () => ZC,
+       scaleRadial: () => xC,
+ ... (3470 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L8` → after: `L19367-L19373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19367-L19373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19367-L19373) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L8)

```diff
-     var aZ = QZ(1360),
+     var Xk = Ck(9028),
+       Sk = Ck.n(Xk),
+       Tk = Ck(9042),
+       wk = Ck.n(Tk),
+       ik = Ck(9055),
+       Gk = Ck.n(ik),
+       Vk = Ck(9048),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L10-L17` → after: `L19375-L19523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19375-L19523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19375-L19523) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L10-L17)

```diff
-       GZ = QZ(7695),
-       pZ = QZ(1970),
-       yZ = QZ(1909),
-       rZ = QZ(1509),
-       NZ = QZ(10819),
-       gZ = QZ(7761),
-       IZ = QZ(10787),
-       CZ = QZ(1395);
+       dk = Ck(9269),
+       uk = Ck.n(dk),
+       Kk = function(kk) {
+         return 0 === kk ? 0 : kk > 0 ? 1 : -1
+       },
+       Qk = function(kk) {
+         return Sk()(kk) && kk.indexOf("%") === kk.length - 1
+       },
+       Jk = function(kk) {
+         return Yk()(kk) && !wk()(kk)
+       },
+       Pk = function(kk) {
+         return uk()(kk)
+       },
+       xk = function(kk) {
+         return Jk(kk) || Sk()(kk)
+ ... (133 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19-L42` → after: `L19525-L19533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19525-L19533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19525-L19533) · [Before (L19-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L19-L42)

```diff
-     function KZ() {
-       const {
-         t: ZZ
-       } = (0, rZ.J)(), fZ = (0, pZ.useNavigatePreserveSearch)(), {
-         label: QZ,
-         goBack: aZ
-       } = (0, gZ.l)();
-       return (0, CZ.jsxs)("div", {
-         className: sZ()("ShaderPackPublishPage AnimFadeIn", (0, GZ.n)()),
-         children: [(0, CZ.jsx)("div", {
-           className: "ShaderPackPublishBack",
-           children: (0, CZ.jsx)(yZ.b, {
-             onClick: aZ,
-             children: QZ
-           })
-         }), (0, CZ.jsx)("h1", {
- ... (8 more removed lines; see GitHub link above)
+     function wk(kk, ek, Ck) {
+       return (ek = function(kk) {
+         var ek = function(kk, ek) {
+           if ("object" != Xk(kk) || !kk) return kk;
+           var Ck = kk[Symbol.toPrimitive];
+           if (void 0 !== Ck) {
+             var Sk = Ck.call(kk, ek || "default");
+             if ("object" != Xk(Sk)) return Sk;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L44-L45` → after: `L19535-L19543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19535-L19543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19535-L19543) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L44-L45)

```diff
-         })]
-       })
+           return ("string" === ek ? String : Number)(kk)
+         }(kk, "string");
+         return "symbol" == Xk(ek) ? ek : ek + ""
+       }(ek)) in kk ? Object.defineProperty(kk, ek, {
+         value: Ck,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : kk[ek] = Ck, kk
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L48` → after: `L19633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19633) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L48)

```diff
-   10787: (ZZ, fZ, QZ) => {
+   9273: (kk, ek, Ck) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L50-L68` → after: `L19635-L19642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19635-L19642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19635-L19642) · [Before (L50-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L50-L68)

```diff
-       D: () => vZ,
-       F: () => AZ,
-       G: () => SZ,
-       I: () => CZ,
-       L: () => iZ,
-       O: () => EZ,
-       S: () => tZ,
-       T: () => NZ,
-       W: () => yZ,
-       Y: () => XZ,
-       _: () => dZ,
-       ab: () => qZ,
-       cb: () => WZ,
-       e: () => rZ,
-       g: () => uZ,
-       j: () => cZ,
- ... (3 more removed lines; see GitHub link above)
+       A: () => hk,
+       E: () => qk,
+       c: () => jk,
+       f: () => Zk,
+       h: () => ak,
+       k: () => lk,
+       o: () => Dk,
+       q: () => Mk,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L70-L71` → after: `L19644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19644) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L70-L71)

```diff
-       x: () => HZ,
-       z: () => IZ
+       x: () => Ek
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L73-L78` → after: `L19646-L19662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19646-L19662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19646-L19662) · [Before (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L73-L78)

```diff
-     var aZ = QZ(10789),
-       sZ = QZ(459),
-       GZ = QZ(7489),
-       pZ = QZ(7761);
-     const yZ = `${pZ.f}/publish`,
-       rZ = "/docs/shaders";
+     var Xk = Ck(9055),
+       Sk = Ck.n(Xk),
+       Tk = Ck(9269),
+       wk = Ck.n(Tk),
+       ik = Ck(9028),
+       Gk = Ck.n(ik),
+       Vk = Ck(9117),
+       Yk = Ck.n(Vk),
+       dk = Ck(8936),
+       uk = Ck.n(dk),
+       Kk = Ck(62),
+       Qk = Ck(9282),
+       Jk = Ck(9019),
+       Pk = Ck(9292),
+       xk = Ck(9299),
+       ck = ["children"],
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L80-L81` → after: `L19664-L19679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19664-L19679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19664-L19679) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L80-L81)

```diff
-     function NZ(ZZ) {
-       return `${pZ.f}/${encodeURIComponent(ZZ)}`
+     function yk(kk, ek) {
+       if (null == kk) return {};
+       var Ck, Xk, Sk = function(kk, ek) {
+         if (null == kk) return {};
+         var Ck = {};
+         for (var Xk in kk)
+           if (Object.prototype.hasOwnProperty.call(kk, Xk)) {
+             if (ek.indexOf(Xk) >= 0) continue;
+             Ck[Xk] = kk[Xk]
+           } return Ck
+       }(kk, ek);
+       if (Object.getOwnPropertySymbols) {
+         var Tk = Object.getOwnPropertySymbols(kk);
+         for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.indexOf(Ck) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
+       }
+       return Sk
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L85` → after: `L19683-L19687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19683-L19687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19683-L19687) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L85)

```diff
-       return ZZ.playerHasRank("developer") || ZZ.playerHasRank("admin")
+       return Uk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
+         return typeof kk
+       } : function(kk) {
+         return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
+       }, Uk(kk)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L87-L94` → after: `L19689-L19715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19689-L19715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19689-L19715) · [Before (L87-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L87-L94)

```diff
-     const IZ = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
-       CZ = {
-         terrain: "shaderPackListing:filterTerrain",
-         water: "shaderPackListing:filterWater",
-         models: "shaderPackListing:filterModels",
-         sky: "shaderPackListing:filterSky",
-         sunShadows: "shaderPackListing:filterShadows",
-         strict: "shaderPackListing:filterAllGames"
+     var Rk = {
+         click: "onClick",
+         mousedown: "onMouseDown",
+         mouseup: "onMouseUp",
+         mouseover: "onMouseOver",
+         mousemove: "onMouseMove",
+         mouseout: "onMouseOut",
+         mouseenter: "onMouseEnter",
+         mouseleave: "onMouseLeave",
+         touchcancel: "onTouchCancel",
+         touchend: "onTouchEnd",
+         touchmove: "onTouchMove",
+         touchstart: "onTouchStart",
+         contextmenu: "onContextMenu",
+         dblclick: "onDoubleClick"
+       },
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L98` → after: `L19719-L19725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19719-L19725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19719-L19725) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L98)

```diff
-       return ZZ.withFeatures.includes(fZ) ? "with" : ZZ.withoutFeatures.includes(fZ) ? "without" : null
+       var Ck = [],
+         Xk = [];
+       return Xk = Array.isArray(ek) ? ek.map((function(kk) {
+         return lk(kk)
+       })) : [lk(ek)], fk(kk).forEach((function(kk) {
+         var ek = Sk()(kk, "type.displayName") || Sk()(kk, "type.name"); - 1 !== Xk.indexOf(ek) && Ck.push(kk)
+       })), Ck
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L101-L102` → after: `L19728-L19818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19728-L19818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19728-L19818) · [Before (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L101-L102)

```diff
-     function vZ(ZZ) {
-       return null === ZZ ? "with" : "with" === ZZ ? "without" : null
+     function ak(kk, ek) {
+       var Ck = Zk(kk, ek);
+       return Ck && Ck[0]
+     }
+     var qk = function(kk) {
+         if (!kk || !kk.props) return !1;
+         var ek = kk.props,
+           Ck = ek.width,
+           Xk = ek.height;
+         return !(!(0, Jk.A)(Ck) || Ck <= 0 || !(0, Jk.A)(Xk) || Xk <= 0)
+       },
+       bk = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
+       rk = function(kk) {
+         return kk && kk.type && Gk()(kk.type) && bk.indexOf(kk.type) >= 0
+       },
+       Mk = function(kk) {
+ ... (75 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L106` → after: `L19833-L19837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19833-L19837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19833-L19837) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L106)

```diff
-       return "with" === ZZ ? "only" : null === ZZ ? "include" : void 0
+       return wk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
+         return typeof kk
+       } : function(kk) {
+         return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
+       }, wk(kk)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L110-L114` → after: `L19841-L19846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19841-L19846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19841-L19846) · [Before (L110-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L110-L114)

```diff
-       const QZ = KZ(ZZ, fZ),
-         aZ = ZZ => ZZ.filter((ZZ => ZZ !== fZ));
-       return {
-         withFeatures: null === QZ ? [...ZZ.withFeatures, fZ] : aZ(ZZ.withFeatures),
-         withoutFeatures: "with" === QZ ? [...ZZ.withoutFeatures, fZ] : aZ(ZZ.withoutFeatures)
+       var Ck = Object.keys(kk);
+       if (Object.getOwnPropertySymbols) {
+         var Xk = Object.getOwnPropertySymbols(kk);
+         ek && (Xk = Xk.filter((function(ek) {
+           return Object.getOwnPropertyDescriptor(kk, ek).enumerable
+         }))), Ck.push.apply(Ck, Xk)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L126-L137` → after: `L19852-L19858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19852-L19858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19852-L19858) · [Before (L126-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L126-L137)

```diff
-       var fZ, QZ, sZ;
-       const pZ = ZZ.get(zZ),
-         yZ = (null !== (fZ = ZZ.get(oZ)) && void 0 !== fZ ? fZ : bZ).split(","),
-         rZ = ZZ.get(JZ);
-       return {
-         section: "favourites" === pZ || "mine" === pZ ? pZ : "explore",
-         sort: null !== (QZ = aZ.z.find((fZ => fZ === ZZ.get(hZ)))) && void 0 !== QZ ? QZ : cZ,
-         withFeatures: IZ.filter((ZZ => yZ.includes(ZZ) && !yZ.includes(`-${ZZ}`))),
-         withoutFeatures: IZ.filter((ZZ => yZ.includes(`-${ZZ}`))),
-         searchQuery: (null === (sZ = ZZ.get(nZ)) || void 0 === sZ ? void 0 : sZ.slice(0, aZ.L)) || null,
-         pageNumber: (0, GZ.h)(ZZ.get(GZ.e)),
-         banned: "only" === rZ ? "with" : "include" === rZ ? null : "without"
+       for (var ek = 1; ek < arguments.length; ek++) {
+         var Ck = null != arguments[ek] ? arguments[ek] : {};
+         ek % 2 ? ik(Object(Ck), !0).forEach((function(ek) {
+           Vk(kk, ek, Ck[ek])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : ik(Object(Ck)).forEach((function(ek) {
+           Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
+         }))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L141-L157` → after: `L19863-L19881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19863-L19881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19863-L19881) · [Before (L141-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L141-L157)

```diff
-     function WZ(ZZ, fZ) {
-       var QZ;
-       const aZ = MZ(fZ);
-       (0, GZ.i)(ZZ, zZ, "explore" === fZ.section ? null : fZ.section), (0, GZ.i)(ZZ, hZ, fZ.sort === cZ ? null : fZ.sort), (0, GZ.i)(ZZ, oZ, aZ === bZ ? null : aZ), (0, GZ.i)(ZZ, nZ, fZ.searchQuery), (0, GZ.i)(ZZ, JZ, null !== (QZ = uZ(fZ.banned)) && void 0 !== QZ ? QZ : null), ( … [truncated]
-     }
- 
-     function SZ(ZZ) {
-       const fZ = new URLSearchParams;
-       return WZ(fZ, {
-         section: "explore",
-         sort: cZ,
-         withFeatures: "strict" === ZZ ? [ZZ] : [ZZ, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
- ... (1 more removed lines; see GitHub link above)
+     function Vk(kk, ek, Ck) {
+       return (ek = function(kk) {
+         var ek = function(kk, ek) {
+           if ("object" != wk(kk) || !kk) return kk;
+           var Ck = kk[Symbol.toPrimitive];
+           if (void 0 !== Ck) {
+             var Xk = Ck.call(kk, ek || "default");
+             if ("object" != wk(Xk)) return Xk;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === ek ? String : Number)(kk)
+         }(kk, "string");
+         return "symbol" == wk(ek) ? ek : ek + ""
+       }(ek)) in kk ? Object.defineProperty(kk, ek, {
+         value: Ck,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L159-L161` → after: `L19883-L19922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19883-L19922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19883-L19922) · [Before (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L159-L161)

```diff
- 
-     function LZ(ZZ) {
-       return MZ(ZZ) === bZ
+     var Yk = function(kk) {
+       var ek = kk.children,
+         Ck = kk.formattedGraphicalItems,
+         wk = kk.legendWidth,
+         ik = kk.legendContent,
+         Vk = (0, Tk.h)(ek, Xk.e);
+       if (!Vk) return null;
+       var Yk, dk = Xk.e.defaultProps,
+         uk = void 0 !== dk ? Gk(Gk({}, dk), Vk.props) : {};
+       return Yk = Vk.props && Vk.props.payload ? Vk.props && Vk.props.payload : "children" === ik ? (Ck || []).reduce((function(kk, ek) {
+         var Ck = ek.item,
+           Xk = ek.props,
+           Sk = Xk.sectors || Xk.data || [];
+         return kk.concat(Sk.map((function(kk) {
+           return {
+             type: Vk.props.iconType || Ck.props.legendType,
+ ... (24 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L164-L165` → after: `L19934-L19935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19934-L19935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19934-L19935) · [Before (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L164-L165)

```diff
-     function eZ(ZZ) {
-       return null !== ZZ.searchQuery || "with" === ZZ.banned || MZ(ZZ) !== bZ
+     function ik(kk, ek, Ck) {
+       return !0 === ek ? Sk()(kk, Ck) : wk()(ek) ? Sk()(kk, ek) : kk
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L169-L172` → after: `L19951-L19955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19951-L19955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19951-L19955) · [Before (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L169-L172)

```diff
-       return IZ.flatMap((fZ => {
-         const QZ = KZ(ZZ, fZ);
-         return "with" === QZ ? [fZ] : "without" === QZ ? [`-${fZ}`] : []
-       })).join(",")
+       return wk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
+         return typeof kk
+       } : function(kk) {
+         return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
+       }, wk(kk)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L174-L178` → after: `L19957-L19958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19957-L19958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19957-L19958) · [Before (L174-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L174-L178)

```diff
-     const XZ = {
-         popular: "shaderPackListing:sortPopular",
-         updated: "shaderPackListing:sortUpdated",
-         newest: "shaderPackListing:sortNewest"
-       },
+     var ik = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
+       Gk = ["points", "pathLength"],
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L180-L220` → after: `L19960-L19986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19960-L19986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19960-L19986) · [Before (L180-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L180-L220)

```diff
-         forest: "shaderPackListing:viewForest",
-         desert: "shaderPackListing:viewDesert",
-         water: "shaderPackListing:viewWater",
-         night: "shaderPackListing:viewNight",
-         cave: "shaderPackListing:viewCave"
-       };
- 
-     function EZ(ZZ) {
-       return Math.round(100 * Math.max(0, 1 - 1 / ZZ))
-     }
- 
-     function tZ(ZZ, fZ, QZ, sZ) {
-       const GZ = [];
-       ZZ.isBanned && GZ.push({
-         tone: "warning",
-         text: sZ("shaderPackListing:ownerBanned"),
- ... (25 more removed lines; see GitHub link above)
+         svg: ["viewBox", "children"],
+         polygon: Gk,
+         polyline: Gk
+       },
+       Yk = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
+       dk = function(kk, ek) {
+         if (!kk || "function" === typeof kk || "boolean" === typeof kk) return null;
+         var Ck = kk;
+         if ((0, Xk.isValidElement)(kk) && (Ck = kk.props), !Tk()(Ck)) return null;
+         var Sk = {};
+         return Object.keys(Ck).forEach((function(kk) {
+           Yk.includes(kk) && (Sk[kk] = ek || function(ek) {
+             return Ck[kk](Ck, ek)
+           })
+         })), Sk
+       },
+ ... (11 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L222-L227` → after: `L19988-L20003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19988-L20003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L19988-L20003) · [Before (L222-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L222-L227)

```diff
-       return ZZ.listed || GZ.push({
-         tone: "info",
-         text: sZ("shaderPackListing:ownerUnlisted"),
-         detail: null
-       }), GZ
-     }
+   },
+   9286: (kk, ek) => {
+     var Ck, Xk = Symbol.for("react.element"),
+       Sk = Symbol.for("react.portal"),
+       Tk = Symbol.for("react.fragment"),
+       wk = Symbol.for("react.strict_mode"),
+       ik = Symbol.for("react.profiler"),
+       Gk = Symbol.for("react.provider"),
+       Vk = Symbol.for("react.context"),
+       Yk = Symbol.for("react.server_context"),
+       dk = Symbol.for("react.forward_ref"),
+       uk = Symbol.for("react.suspense"),
+       Kk = Symbol.for("react.suspense_list"),
+       Qk = Symbol.for("react.memo"),
+       Jk = Symbol.for("react.lazy"),
+       Pk = Symbol.for("react.offscreen");
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L230` → after: `L20006-L20033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20006-L20033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20006-L20033) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L230)

```diff
-       return Math.max(1, Math.round(ZZ / 1024))
+       if ("object" === typeof kk && null !== kk) {
+         var ek = kk.$$typeof;
+         switch (ek) {
+           case Xk:
+             switch (kk = kk.type) {
+               case Tk:
+               case ik:
+               case wk:
+               case uk:
+               case Kk:
+                 return kk;
+               default:
+                 switch (kk = kk && kk.$$typeof) {
+                   case Yk:
+                   case Vk:
+                   case dk:
+ ... (12 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L232-L234` → after: `L20035-L20036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20035-L20036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20035-L20036) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L232-L234)

```diff
- 
-     function HZ(ZZ, fZ, QZ) {
-       return ZZ instanceof sZ.e && ZZ.errorMessageForUser ? ZZ.errorMessageForUser : fZ(QZ)
+     Ck = Symbol.for("react.module.reference"), ek.isFragment = function(kk) {
+       return xk(kk) === Tk
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L237` → after: `L20039-L20053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20039-L20053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20039-L20053) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L237)

```diff
-   10897: (ZZ, fZ, QZ) => {
+   9282: (kk, ek, Ck) => {
+     kk.exports = Ck(9286)
+   },
+   8914: (kk, ek, Ck) => {
+     function Xk(kk) {
+       var ek, Ck, Sk = "";
+       if ("string" == typeof kk || "number" == typeof kk) Sk += kk;
+       else if ("object" == typeof kk)
+         if (Array.isArray(kk)) {
+           var Tk = kk.length;
+           for (ek = 0; ek < Tk; ek++) kk[ek] && (Ck = Xk(kk[ek])) && (Sk && (Sk += " "), Sk += Ck)
+         } else
+           for (Ck in kk) kk[Ck] && (Sk && (Sk += " "), Sk += Ck);
+       return Sk
+     }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L239-L240` → after: `L20055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20055) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L239-L240)

```diff
-       b: () => sZ,
-       c: () => GZ
+       d: () => Sk
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L242-L247` → after: `L20057-L20059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20057-L20059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20057-L20059) · [Before (L242-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L242-L247)

```diff
-     var aZ = QZ(34);
-     const sZ = "shaderPack";
-     async function GZ() {
-       var ZZ;
-       let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (ZZ = await aZ.g.getItem(sZ, fZ)) && void 0 !== ZZ ? ZZ : null
+     const Sk = function() {
+       for (var kk, ek, Ck = 0, Sk = "", Tk = arguments.length; Ck < Tk; Ck++)(kk = arguments[Ck]) && (ek = Xk(kk)) && (Sk && (Sk += " "), Sk += ek);
+       return Sk
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L250` → after: `L20062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20062) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L250)

```diff
-   10789: (ZZ, fZ, QZ) => {
+   9979: (kk, ek, Ck) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L252-L270` → after: `L20064-L20065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20064-L20065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20064-L20065) · [Before (L252-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L252-L270)

```diff
-       D: () => yZ,
-       F: () => pZ,
-       I: () => aZ,
-       J: () => CZ,
-       L: () => gZ,
-       P: () => JZ,
-       T: () => IZ,
-       X: () => NZ,
-       b: () => uZ,
-       f: () => zZ,
-       h: () => qZ,
-       j: () => KZ,
-       l: () => nZ,
-       m: () => vZ,
-       q: () => bZ,
-       t: () => rZ,
- ... (3 more removed lines; see GitHub link above)
+       c: () => Tk,
+       f: () => ik
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L272-L290` → after: `L20067-L20068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20067-L20068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20067-L20068) · [Before (L272-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L272-L290)

```diff
-     const aZ = ["forest", "desert", "water", "night", "cave"];
-     const sZ = {
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
-       },
-       GZ = ["popular", "updated", "newest"],
- ... (3 more removed lines; see GitHub link above)
+     var Xk = Ck(9984),
+       Sk = Ck(9991);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L292-L293` → after: `L20070-L20118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20070-L20118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20070-L20118) · [Before (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L292-L293)

```diff
-     function NZ(ZZ, fZ) {
-       return ZZ.slice(0, fZ).replace(/[\uD800-\uDBFF]$/, "")
+     function Tk() {
+       var kk, ek, Ck = (0, Sk.d)().unknown(void 0),
+         wk = Ck.domain,
+         ik = Ck.range,
+         Gk = 0,
+         Vk = 1,
+         Yk = !1,
+         dk = 0,
+         uk = 0,
+         Kk = .5;
+ 
+       function Qk() {
+         var Ck = wk().length,
+           Xk = Vk < Gk,
+           Sk = Xk ? Vk : Gk,
+           Tk = Xk ? Gk : Vk;
+ ... (33 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L300-L302` → after: `L20122-L20125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20122-L20125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20122-L20125) · [Before (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L300-L302)

```diff
-       const fZ = ZZ,
-         QZ = null === fZ || void 0 === fZ ? void 0 : fZ.files;
-       return "number" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.apiVersion) && "string" === typeof fZ.name && (null === fZ.author || "string" === typeof fZ.author) && (void 0 === fZ.keepCircleShadows || "boolean" === typeof fZ.keepCircleShadows) && "object" === typeof … [truncated]
+       var ek = kk.copy;
+       return kk.padding = kk.paddingOuter, delete kk.paddingInner, delete kk.paddingOuter, kk.copy = function() {
+         return wk(ek())
+       }, kk
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L306-L311` → after: `L20134-L20141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20134-L20141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20134-L20141) · [Before (L306-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L306-L311)

```diff
-       return {
-         apiVersion: fZ.apiVersion,
-         name: ZZ.name,
-         author: ZZ.ownerName,
-         description: ZZ.description || null,
-         keepCircleShadows: !0 === fZ.keepCircleShadows
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(kk);
+           break;
+         default:
+           this.range(ek).domain(kk)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L317-L318` → after: `L20146-L20192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20146-L20192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20146-L20192) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L317-L318)

```diff
-     function zZ(ZZ) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(ZZ)}`
+     function Sk(kk, ek) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof kk ? this.interpolator(kk) : this.range(kk);
+           break;
+         default:
+           this.domain(kk), "function" === typeof ek ? this.interpolator(ek) : this.range(ek)
+       }
+       return this
+     }
+     Ck.d(ek, {
+       b: () => Sk,
+       e: () => Xk
+     })
+ ... (31 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L320-L321` → after: `L20194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20194) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L320-L321)

```diff
-     const hZ = "Screenshot generation failed.",
-       oZ = "Its screenshots couldn't be generated:";
+     Set;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L323-L325` → after: `L20196-L20202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20196-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20196-L20202) · [Before (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L323-L325)

```diff
-     function nZ(ZZ) {
-       var fZ;
-       return ZZ === hZ || null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.startsWith(oZ)) && void 0 !== fZ && fZ
+     function Sk(kk, ek) {
+       let {
+         _intern: Ck,
+         _key: Xk
+       } = kk;
+       const Sk = Xk(ek);
+       return Ck.has(Sk) ? Ck.get(Sk) : ek
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L329` → after: `L20206-L20211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20206-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20206-L20211) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L329)

```diff
-       return `shaderPacks/${ZZ}/${fZ}.json`
+       let {
+         _intern: Ck,
+         _key: Xk
+       } = kk;
+       const Sk = Xk(ek);
+       return Ck.has(Sk) ? Ck.get(Sk) : (Ck.set(Sk, ek), ek)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L332-L333` → after: `L20214-L20220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20214-L20220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20214-L20220) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L332-L333)

```diff
-     function cZ(ZZ, fZ, QZ, aZ) {
-       return null === fZ.renderId ? bZ(ZZ, fZ.baselineVersion, QZ, aZ) : `${ZZ}/${function(ZZ,fZ,QZ,aZ){return`shaderPacks/${ZZ}/${fZ}/${QZ}-${aZ}.webp`}(fZ.packId,fZ.renderId,QZ,aZ)}`
+     function wk(kk, ek) {
+       let {
+         _intern: Ck,
+         _key: Xk
+       } = kk;
+       const Sk = Xk(ek);
+       return Ck.has(Sk) && (ek = Ck.get(Sk), Ck.delete(Sk)), ek
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L336-L337` → after: `L20223-L20224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20223-L20224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20223-L20224) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L336-L337)

```diff
-     function bZ(ZZ, fZ, QZ, aZ) {
-       return `${ZZ}/${function(ZZ,fZ,QZ){return`shaderPacks/baseline/${ZZ}/${fZ}-${QZ}.webp`}(fZ,QZ,aZ)}`
+     function ik(kk) {
+       return null !== kk && "object" === typeof kk ? kk.valueOf() : kk
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L339-L341` → after: `L20226-L20227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20226-L20227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20226-L20227) · [Before (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L339-L341)

```diff
-   },
-   8564: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8567);
+     var Gk = Ck(9984);
+     const Vk = Symbol("implicit");
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L343` → after: `L20229-L20233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20229-L20233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20229-L20233) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L343)

```diff
-     function sZ() {}
+     function Yk() {
+       var kk = new Xk,
+         ek = [],
+         Ck = [],
+         Sk = Vk;
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L345-L350` → after: `L20235-L20239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20235-L20239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20235-L20239) · [Before (L345-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L345-L350)

```diff
-     function GZ() {}
-     GZ.resetWarningCache = sZ, ZZ.exports = function() {
-       function ZZ(ZZ, fZ, QZ, sZ, GZ, pZ) {
-         if (pZ !== aZ) {
-           var yZ = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw yZ.name = "Invariant Violation", yZ
+       function Tk(Xk) {
+         let Tk = kk.get(Xk);
+         if (void 0 === Tk) {
+           if (Sk !== Vk) return Sk;
+           kk.set(Xk, Tk = ek.push(Xk) - 1)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L354` → after: `L20263-L20269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20263-L20269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20263-L20269) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L354)

```diff
-       function fZ() {
+     function Xk(kk) {
+       return "object" === typeof kk && "length" in kk ? kk : Array.from(kk)
+     }
+   },
+   9934: (kk, ek, Ck) => {
+     function Xk(kk) {
+       return function() {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L384-L385` → after: `L20277-L20374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20277-L20374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20277-L20374) · [Before (L384-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L384-L385)

```diff
-   8558: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ(8564)()
+   9937: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Vk
+     });
+     const Xk = Math.PI,
+       Sk = 2 * Xk,
+       Tk = 1e-6,
+       wk = Sk - Tk;
+ 
+     function ik(kk) {
+       this._ += kk[0];
+       for (let ek = 1, Ck = kk.length; ek < Ck; ++ek) this._ += arguments[ek] + kk[ek]
+     }
+     class Gk {
+       constructor(kk) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == kk ? ik : function(kk) {
+ ... (82 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L387-L388` → after: `L20376-L20390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR20376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L20376-L20390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/156.js#L20376-L20390) · [Before (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/156.js#L387-L388)

```diff
-   8567: ZZ => {
-     ZZ.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   9774: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Tk
+     });
+     var Xk = !0,
+       Sk = "Invariant failed";
+ 
+     function Tk(kk, ek) {
+       if (!kk) {
+         if (Xk) throw new Error(Sk);
+         var Ck = "function" === typeof ek ? ek() : ek,
+           Tk = Ck ? "".concat(Sk, ": ").concat(Ck) : Sk;
+         throw new Error(Tk)
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/157.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/157.js#L2)

```diff
- export const ids = [157];
+ export const ids = [157, 714];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L4-L79` → after: `L4-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/157.js#L4-L42) · [Before (L4-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/157.js#L4-L79)

```diff
-   10941: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return aZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
-         return typeof ZZ
-       } : function(ZZ) {
-         return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
-       }, aZ(ZZ)
-     }
-     Object.defineProperty(fZ, "__esModule", {
-       value: !0
-     }), fZ.default = void 0;
-     var sZ = IZ(QZ(1360)),
-       GZ = function(ZZ, fZ) {
-         if (!fZ && ZZ && ZZ.__esModule) return ZZ;
-         if (null === ZZ || "object" !== aZ(ZZ) && "function" !== typeof ZZ) return {
-           default: ZZ
- ... (60 more removed lines; see GitHub link above)
+   11143: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       default: () => Kk
+     });
+     var Xk = Ck(1363),
+       Sk = Ck.n(Xk),
+       Tk = Ck(7963),
+       wk = Ck(2079),
+       ik = Ck(2007),
+       Gk = Ck(1510),
+       Vk = Ck(11152),
+       Yk = Ck(8025),
+       dk = Ck(11109),
+       uk = Ck(1402);
+ 
+     function Kk() {
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L81-L85` → after: `L44-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L44-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/157.js#L44-L111) · [Before (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/157.js#L81-L85)

```diff
-         }
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }
-       var GZ, pZ = !0,
-         yZ = !1;
+         })]
+       })
+     }
+   },
+   11109: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       B: () => pk,
+       C: () => fk,
+       E: () => uk,
+       I: () => Lk,
+       M: () => Mk,
+       P: () => jk,
+       Q: () => Vk,
+       T: () => ik,
+       U: () => bk,
+       V: () => rk,
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L87-L88` → after: `L113-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L113-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/157.js#L113-L276) · [Before (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/157.js#L87-L88)

```diff
-         s: function() {
-           QZ = QZ.call(ZZ)
+         withFeatures: null === Ck ? [...kk.withFeatures, ek] : Xk(kk.withFeatures),
+         withoutFeatures: "with" === Ck ? [...kk.withoutFeatures, ek] : Xk(kk.withoutFeatures)
+       }
+     }
+     const xk = "section",
+       ck = "sort",
+       Ak = "filters",
+       yk = "q",
+       Uk = "banned",
+       Rk = "popular",
+       lk = "strict";
+ 
+     function pk(kk) {
+       var ek, Ck, Sk;
+       const wk = kk.get(xk),
+         ik = (null !== (ek = kk.get(Ak)) && void 0 !== ek ? ek : lk).split(","),
+ ... (148 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L90-L92` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/157.js#L278-L280) · [Before (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/157.js#L90-L92)

```diff
-         n: function() {
-           var ZZ = QZ.next();
-           return pZ = ZZ.done, ZZ
+         large: {
+           width: 1920,
+           height: 1080
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L94-L183` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/157.js#L282-L284) · [Before (L94-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/157.js#L94-L183)

```diff
-         e: function(ZZ) {
-           yZ = !0, GZ = ZZ
-         },
-         f: function() {
-           try {
-             pZ || null == QZ.return || QZ.return()
-           } finally {
-             if (yZ) throw GZ
-           }
-         }
-       }
-     }
- 
-     function KZ(ZZ, fZ) {
-       (null == fZ || fZ > ZZ.length) && (fZ = ZZ.length);
-       for (var QZ = 0, aZ = new Array(fZ); QZ < fZ; QZ++) aZ[QZ] = ZZ[QZ];
- ... (74 more removed lines; see GitHub link above)
+         thumb: {
+           width: 640,
+           height: 360
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L186-L469` → after: `L287-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L287-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/157.js#L287-L341) · [Before (L186-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/157.js#L186-L469)

```diff
-       JZ = function(ZZ) {
-         ! function(ZZ, fZ) {
-           if ("function" !== typeof fZ && null !== fZ) throw new TypeError("Super expression must either be null or a function");
-           Object.defineProperty(ZZ, "prototype", {
-             value: Object.create(fZ && fZ.prototype, {
-               constructor: {
-                 value: ZZ,
-                 writable: !0,
-                 configurable: !0
-               }
-             }),
-             writable: !1
-           }), fZ && uZ(ZZ, fZ)
-         }(pZ, ZZ);
-         var fZ, QZ, aZ, GZ = qZ(pZ);
- 
- ... (268 more removed lines; see GitHub link above)
+       Tk = ["popular", "updated", "newest"],
+       wk = 3,
+       ik = 32,
+       Gk = 300;
+ 
+     function Vk(kk, ek) {
+       return kk.slice(0, ek).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const Yk = 64,
+       dk = 512,
+       uk = 18e5;
+ 
+     function Kk(kk) {
+       const ek = kk,
+         Ck = null === ek || void 0 === ek ? void 0 : ek.files;
+       return "number" === typeof(null === ek || void 0 === ek ? void 0 : ek.apiVersion) && "string" === typeof ek.name && (null === ek.author || "string" === typeof ek.author) && (void 0 === ek.keepCircleShadows || "boolean" === typeof ek.keepCircleShadows) && "object" === typeof … [truncated]
+ ... (39 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L512-L515` → after: `L384-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L384-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/157.js#L384-L387) · [Before (L512-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/157.js#L512-L515)

```diff
-   8558: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ(8564)()
-   },
-   8567: ZZ => {
+   8807: (kk, ek, Ck) => {
+     kk.exports = Ck(8813)()
+   },
+   8818: kk => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 1. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L5-L16` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/158.js#L4-L11) · [Before (L5-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/158.js#L5-L16)

```diff
-   42155: (ZZ, fZ) => {
-     var QZ = "anchor",
-       aZ = [9875],
-       sZ = "f13d",
-       GZ = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     fZ.b = {
-       prefix: "fas",
-       iconName: QZ,
-       icon: [576, 512, aZ, sZ, GZ]
-     }, fZ.f = fZ.b
-   },
-   11254: (ZZ, fZ) => {
+   11251: (kk, ek, Ck) => {
+     function Xk(kk) {
+       return Xk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
+         return typeof kk
+       } : function(kk) {
+         return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
+       }, Xk(kk)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L20-L28` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/158.js#L448-L449) · [Before (L20-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/158.js#L20-L28)

```diff
-     var QZ = "bolt",
-       aZ = [9889, "zap"],
-       sZ = "f0e7",
-       GZ = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     fZ.definition = {
-       prefix: "fas",
-       iconName: QZ,
-       icon: [448, 512, aZ, sZ, GZ]
-     }, fZ.faBolt = fZ.definition, fZ.prefix = "fas", fZ.iconName = QZ, fZ.width = 448, fZ.height = 512, fZ.ligatures = aZ, fZ.unicode = sZ, fZ.svgPathData = GZ, fZ.aliases = aZ
+     var Rk = Uk;
+     ek.default = Rk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L30-L39` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L451-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/158.js#L451-L457) · [Before (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/158.js#L30-L39)

```diff
-   11350: (ZZ, fZ) => {
-     var QZ = "circle",
-       aZ = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       sZ = "f111",
-       GZ = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     fZ.b = {
-       prefix: "fas",
-       iconName: QZ,
-       icon: [512, 512, aZ, sZ, GZ]
-     }, fZ.f = fZ.b
+   11247: (kk, ek, Ck) => {
+     var Xk;
+     ek.d = void 0;
+     var Sk = ((Xk = Ck(11251)) && Xk.__esModule ? Xk : {
+       default: Xk
+     }).default;
+     ek.d = Sk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L41-L118` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/158.js#L459) · [Before (L41-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/158.js#L41-L118)

```diff
-   42160: (ZZ, fZ) => {
-     var QZ = "cloud",
-       aZ = [9729],
-       sZ = "f0c2",
-       GZ = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     fZ.e = {
-       prefix: "fas",
-       iconName: QZ,
-       icon: [576, 512, aZ, sZ, GZ]
-     }, fZ.g = fZ.e
-   },
-   42165: (ZZ, fZ) => {
-     var QZ = "club",
-       aZ = [9827],
-       sZ = "f327",
-       GZ = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
- ... (62 more removed lines; see GitHub link above)
+   11257: (kk, ek) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L121-L129` → after: `L462-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L462-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/158.js#L462-L466) · [Before (L121-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/158.js#L121-L129)

```diff
-     });
-     var QZ = "plus",
-       aZ = [10133, 61543, "add"],
-       sZ = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
-     fZ.definition = {
-       prefix: "fas",
-       iconName: QZ,
-       icon: [448, 512, aZ, "2b", sZ]
-     }, fZ.faPlus = fZ.definition, fZ.prefix = "fas", fZ.iconName = QZ, fZ.width = 448, fZ.height = 512, fZ.ligatures = aZ, fZ.unicode = "2b", fZ.svgPathData = sZ, fZ.aliases = aZ
+     }), ek.capitalize = function(kk) {
+       return kk.charAt(0).toUpperCase() + kk.substr(1)
+     }, ek.clamp = function(kk, ek, Ck) {
+       return Math.min(Math.max(kk, ek), Ck)
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L131-L294` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/158.js#L468-L469) · [Before (L131-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/158.js#L131-L294)

```diff
-   12317: (ZZ, fZ) => {
-     var QZ = "snowflake",
-       aZ = [10052, 10054],
-       sZ = "f2dc",
-       GZ = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     fZ.b = {
-       prefix: "fas",
-       iconName: QZ,
-       icon: [512, 512, aZ, sZ, GZ]
-     }, fZ.e = fZ.b
-   },
-   42183: (ZZ, fZ) => {
-     var QZ = "spade",
-       aZ = [9824],
-       sZ = "f2f4",
-       GZ = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
- ... (148 more removed lines; see GitHub link above)
+   8813: (kk, ek, Ck) => {
+     var Xk = Ck(8818);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L337-L338` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/158.js#L512-L513) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/158.js#L337-L338)

```diff
-   8558: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ(8564)()
+   8807: (kk, ek, Ck) => {
+     kk.exports = Ck(8813)()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L340` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/158.js#L515) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/158.js#L340)

```diff
-   8567: ZZ => {
+   8818: kk => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L343-L345` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/158.js#L518-L520) · [Before (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/158.js#L343-L345)

```diff
-   42942: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => pZ
+   11255: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       default: () => pk
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L347-L353` → after: `L522-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L522-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/158.js#L522-L691) · [Before (L347-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/158.js#L347-L353)

```diff
-     var aZ = QZ(74);
-     const sZ = aZ.useLayoutEffect;
-     const GZ = function(ZZ) {
-       var fZ = (0, aZ.useRef)(ZZ);
-       return sZ((function() {
-         fZ.current = ZZ
-       })), fZ
+     var Xk = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function kk(kk, ek) {
+           var Ck = -1;
+           return kk.some((function(kk, Xk) {
+             return kk[0] === ek && (Ck = Xk, !0)
+           })), Ck
+         }
+         return function() {
+           function ek() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(ek.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (154 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L355-L357` → after: `L693-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L693-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/158.js#L693-L721) · [Before (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/158.js#L355-L357)

```diff
-     var pZ = function(ZZ) {
-       var fZ = GZ(ZZ);
-       (0, aZ.useEffect)((function() {
+ 
+     function xk(kk) {
+       return Sk ? Pk(kk) ? function(kk) {
+         var ek = kk.getBBox();
+         return ck(0, 0, ek.width, ek.height)
+       }(kk) : Jk(kk) : uk
+     }
+ 
+     function ck(kk, ek, Ck, Xk) {
+       return {
+         x: kk,
+         y: ek,
+         width: Ck,
+         height: Xk
+       }
+     }
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L359-L476` → after: `L723-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L723-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/158.js#L723-L791) · [Before (L359-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/158.js#L359-L476)

```diff
-           var QZ;
-           if (null != fZ.current && (QZ = fZ.current(ZZ)), ZZ.defaultPrevented && (ZZ.returnValue = ""), "string" === typeof QZ) return ZZ.returnValue = QZ, QZ
-         };
-         return window.addEventListener("beforeunload", ZZ),
-           function() {
-             window.removeEventListener("beforeunload", ZZ)
-           }
-       }), [])
-     }
-   },
-   42869: ZZ => {
-     var fZ, QZ = "undefined" !== typeof window ? window.navigator.userAgent : "",
-       aZ = /OS X/.test(QZ),
-       sZ = /Opera/.test(QZ),
-       GZ = !/like Gecko/.test(QZ) && !sZ,
-       pZ = ZZ.exports = {
- ... (102 more removed lines; see GitHub link above)
+           var ek = kk.x,
+             Ck = kk.y,
+             Xk = kk.width,
+             Sk = kk.height,
+             Tk = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
+             wk = Object.create(Tk.prototype);
+           return Yk(wk, {
+             x: ek,
+             y: Ck,
+             width: Xk,
+             height: Sk,
+             top: Ck,
+             right: ek + Xk,
+             bottom: Sk + Ck,
+             left: ek
+           }), wk
+ ... (53 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L478-L482` → after: `L793-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L793-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/158.js#L793-L799) · [Before (L478-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/158.js#L478-L482)

```diff
-     for (fZ = 58; fZ < 65; ++fZ) pZ[fZ] = String.fromCharCode(fZ);
-     for (fZ = 48; fZ < 58; ++fZ) pZ[fZ] = fZ - 48 + "";
-     for (fZ = 65; fZ < 91; ++fZ) pZ[fZ] = String.fromCharCode(fZ);
-     for (fZ = 96; fZ < 106; ++fZ) pZ[fZ] = "<num-" + (fZ - 96) + ">";
-     for (fZ = 112; fZ < 136; ++fZ) pZ[fZ] = "F" + (fZ - 111)
+     ["observe", "unobserve", "disconnect"].forEach((function(kk) {
+       lk.prototype[kk] = function() {
+         var ek;
+         return (ek = Rk.get(this))[kk].apply(ek, arguments)
+       }
+     }));
+     const pk = "undefined" !== typeof Tk.ResizeObserver ? Tk.ResizeObserver : lk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/159.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/159.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131)

#### 1. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/159.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/159.js#L2)

```diff
- export const ids = [159, 160];
+ export const ids = [159];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L5-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L5-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/159.js#L5-L343) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/159.js#L4)

```diff
-   8580: (ZZ, fZ, QZ) => {
+   42350: (kk, ek) => {
+     var Ck = "anchor",
+       Xk = [9875],
+       Sk = "f13d",
+       Tk = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     ek.d = {
+       prefix: "fas",
+       iconName: Ck,
+       icon: [576, 512, Xk, Sk, Tk]
+     }, ek.g = ek.d
+   },
+   11530: (kk, ek) => {
+     Object.defineProperty(ek, "__esModule", {
+       value: !0
+     });
+     var Ck = "bolt",
+ ... (323 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L6-L7` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/159.js#L345) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/159.js#L6-L7)

```diff
-       d: () => pZ,
-       f: () => GZ
+       d: () => wk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L9-L17` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L347-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/159.js#L347-L366) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/159.js#L9-L17)

```diff
-     var aZ = QZ(1514),
-       sZ = QZ(1957);
-     async function GZ(ZZ, fZ) {
-       try {
-         return await sZ.c.getGame(ZZ, fZ, !0)
-       } catch (QZ) {
-         if ((0, sZ.e)(QZ)) throw QZ;
-         return console.error("Failed to get game, asking again", QZ), await sZ.c.getGame(ZZ, fZ, !0)
-       }
+     var Xk = Ck(62);
+     const Sk = Xk.useLayoutEffect;
+     const Tk = function(kk) {
+       var ek = (0, Xk.useRef)(kk);
+       return Sk((function() {
+         ek.current = kk
+       })), ek
+     };
+     var wk = function(kk) {
+       var ek = Tk(kk);
+       (0, Xk.useEffect)((function() {
+         var kk = function(kk) {
+           var Ck;
+           if (null != ek.current && (Ck = ek.current(kk)), kk.defaultPrevented && (kk.returnValue = ""), "string" === typeof Ck) return kk.returnValue = Ck, Ck
+         };
+         return window.addEventListener("beforeunload", kk),
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L19-L238` → after: `L368-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L368-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/159.js#L368-L476) · [Before (L19-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/159.js#L19-L238)

```diff
-     async function pZ(ZZ) {
-       const fZ = await fetch(`${aZ.clientSideServerUrls.s3Url}/${ZZ}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === fZ.status || 403 === fZ.status) return null;
-       if (!fZ.ok) throw new Error(`Failed to download the texture pack (${fZ.status})`);
-       return await fZ.json()
-     }
-   },
-   13607: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => CZ,
-       g: () => rZ,
-       i: () => NZ,
- ... (204 more removed lines; see GitHub link above)
+   },
+   43040: kk => {
+     var ek, Ck = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       Xk = /OS X/.test(Ck),
+       Sk = /Opera/.test(Ck),
+       Tk = !/like Gecko/.test(Ck) && !Sk,
+       wk = kk.exports = {
+         0: Xk ? "<menu>" : "<UNK>",
+         1: "<mouse 1>",
+         2: "<mouse 2>",
+         3: "<break>",
+         4: "<mouse 3>",
+         5: "<mouse 4>",
+         6: "<mouse 5>",
+         8: "<backspace>",
+         9: "<tab>",
+ ... (93 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L240-L248` → after: `L478-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L478-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/159.js#L478-L482) · [Before (L240-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/159.js#L240-L248)

```diff
-       return {
-         target: {
-           ...await (0, CZ.g)(gZ, qZ, QZ, !1),
-           postCookies: oZ
-         },
-         matchedAt: vZ,
-         freshMs: CZ.e
-       }
-     }
+     for (ek = 58; ek < 65; ++ek) wk[ek] = String.fromCharCode(ek);
+     for (ek = 48; ek < 58; ++ek) wk[ek] = ek - 48 + "";
+     for (ek = 65; ek < 91; ++ek) wk[ek] = String.fromCharCode(ek);
+     for (ek = 96; ek < 106; ++ek) wk[ek] = "<num-" + (ek - 96) + ">";
+     for (ek = 112; ek < 136; ++ek) wk[ek] = "F" + (ek - 111)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/160.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/160.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160];
+ export const ids = [160, 161];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/160.js#L4)

```diff
-   8580: (ZZ, fZ, QZ) => {
+   8836: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/160.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/160.js#L6)

```diff
-       d: () => pZ,
+       e: () => wk,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/160.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/160.js#L9-L10)

```diff
-     var aZ = QZ(1514),
-       sZ = QZ(1957);
+     var Xk = Ck(1522),
+       Sk = Ck(2058);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/160.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/160.js#L20)

```diff
-       const fZ = await fetch(`${aZ.clientSideServerUrls.s3Url}/${ZZ}`, {
+       const ek = await fetch(`${Xk.clientSideServerUrls.s3Url}/${kk}`, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/160.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/160.js#L26)

```diff
-       if (!fZ.ok) throw new Error(`Failed to download the texture pack (${fZ.status})`);
+       if (!ek.ok) throw new Error(`Failed to download the texture pack (${ek.status})`);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L30` → after: `L30-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L30-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/160.js#L30-L131) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/160.js#L30)

```diff
-   44920: (ZZ, fZ, QZ) => {
+   13922: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => uk,
+       e: () => Gk,
+       f: () => Vk,
+       j: () => dk,
+       m: () => Kk
+     });
+     var Xk = Ck(417),
+       Sk = Ck(1552),
+       Tk = Ck(2529);
+     const wk = 5e3;
+ 
+     function ik(kk) {
+       return kk.code !== Xk.k.REQUEST_TO_MATCHMAKING || !0 === kk.debugResult.ik ? null : void 0 !== kk.debugResult.error ? (0, Tk.e)(kk.debugResult.error) ? "unreachable" : null : kk.message === Xk.o || kk.message === Xk.j ? "noServer" : null
+     }
+ ... (86 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L34` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/160.js#L135) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/160.js#L34)

```diff
-     var aZ = QZ(8580);
+     var Xk = Ck(8836);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L39` → after: `L140-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L140-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/160.js#L140-L246) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/160.js#L39)

```diff
-         fetchPack: aZ.d
+         fetchPack: Xk.e
+       }
+     }
+   },
+   56161: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       fetchGuestContext: () => Qk,
+       guestJoinTarget: () => Uk,
+       guestJoinWithPack: () => Pk,
+       guestPackForGame: () => Jk,
+       invalidateGuestTrafficCode: () => yk
+     });
+     var Xk = Ck(1552),
+       Sk = Ck(1522),
+       Tk = Ck(2058),
+       wk = Ck(116),
+ ... (91 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/161.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/161.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161, 166, 205];
+ export const ids = [161];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/161.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/161.js#L4)

```diff
-   8610: (ZZ, fZ, QZ) => {
+   8836: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/161.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/161.js#L6-L7)

```diff
-       c: () => gZ,
-       e: () => NZ
+       e: () => wk,
+       f: () => Tk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L9-L17` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/161.js#L9-L17) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/161.js#L9-L17)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1909),
-       GZ = QZ(1509),
-       pZ = QZ(116),
-       yZ = QZ(6489),
-       rZ = QZ(1395);
- 
-     function NZ() {
-       return !(0, pZ.isMobile)()
+     var Xk = Ck(1522),
+       Sk = Ck(2058);
+     async function Tk(kk, ek) {
+       try {
+         return await Sk.c.getGame(kk, ek, !0)
+       } catch (Ck) {
+         if ((0, Sk.e)(Ck)) throw Ck;
+         return console.error("Failed to get game, asking again", Ck), await Sk.c.getGame(kk, ek, !0)
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L208-L878` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/161.js#L38-L39) · [Before (L208-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/161.js#L208-L878)

```diff
-         loading: QZ,
-         error: GZ,
-         setError: pZ,
-         onFiles: async function(QZ) {
-           if (!yZ.current) {
-             yZ.current = !0, sZ(!0), pZ(null);
-             try {
-               await ZZ(await (0, gZ.e)(QZ))
-             } catch (aZ) {
-               aZ instanceof IZ.e ? pZ((0, CZ.h)(fZ, aZ.translationKey, aZ.params)) : (console.error("Failed to load the shader pack", aZ), pZ(fZ("shaderPack:unexpectedError")))
-             } finally {
-               yZ.current = !1, sZ(!1)
-             }
-           }
-         }
-       }
- ... (655 more removed lines; see GitHub link above)
+         packKey: async ek => (await (0, Xk.f)(kk, ek)).customTexturePackKey,
+         fetchPack: Xk.e
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/162.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/162.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567)

#### 1. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162, 294];
+ export const ids = [162, 167, 206];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L4)

```diff
-   39908: (ZZ, fZ, QZ) => {
+   8867: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L6-L52` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L6-L7) · [Before (L6-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L6-L52)

```diff
-       c: () => pZ
-     });
-     var aZ = QZ(74);
-     const sZ = 2e3,
-       GZ = 10;
- 
-     function pZ(ZZ) {
-       let {
-         waiting: fZ,
-         store: QZ,
-         data: pZ,
-         arrived: yZ,
-         onArrived: rZ,
-         onGaveUp: NZ
-       } = ZZ;
-       const gZ = (0, aZ.useRef)({
- ... (31 more removed lines; see GitHub link above)
+       e: () => Yk,
+       f: () => Vk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L54-L58` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L9-L11) · [Before (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L54-L58)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(92),
-       GZ = QZ(1422),
-       pZ = QZ(1200),
-       yZ = QZ(4573),
+     var Xk = Ck(62),
+       Sk = Ck(2007),
+       Tk = Ck(1510),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L60-L473` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L13-L14) · [Before (L60-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L60-L473)

```diff
-       NZ = QZ(1509),
-       gZ = QZ(2637),
-       IZ = QZ(7392),
-       CZ = QZ(1853),
-       KZ = QZ(20),
-       vZ = QZ(1364),
-       uZ = QZ(1381),
-       qZ = QZ(1900),
-       zZ = QZ(481),
-       hZ = QZ(472),
-       oZ = QZ(826),
-       nZ = QZ(39603),
-       JZ = QZ(2586),
-       cZ = QZ(5588),
-       bZ = QZ(1845),
-       AZ = QZ(34),
- ... (398 more removed lines; see GitHub link above)
+       ik = Ck(6703),
+       Gk = Ck(1402);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L476-L481` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L17) · [Before (L476-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L476-L481)

```diff
-       return null !== xf || null !== Rf || performance.now() < wf || (xf = (0, Tf.o)(Ff.Y).catch((ZZ => (console.warn("The player reports flag couldn't be read", ZZ), null))).then((ZZ => {
-         xf = null;
-         const fZ = Bf();
-         var QZ;
-         null === ZZ || ZZ.ZC ? (wf = performance.now() + 6e4, mf = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.on) && void 0 !== QZ ? QZ : null) : Rf = ZZ.on, Bf() !== fZ && ZQ()
-       }))), Bf()
+       return !(0, wk.isMobile)()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L516-L520` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L22-L24) · [Before (L516-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L516-L520)

```diff
-         kind: QZ,
-         category: aZ,
-         severity: sZ,
-         text: GZ,
-         files: pZ
+         disabled: ek,
+         openFolderPicker: Ck,
+         onFiles: wk
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L522-L613` → after: `L26-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L26-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L26-L48) · [Before (L522-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L522-L613)

```diff
-       if (!(QZ in xZ)) return "invalid";
-       if (!xZ[QZ].includes(aZ)) return "badCategory";
-       if (! function(ZZ, fZ) {
-           return void 0 === fZ || null === fZ ? "bug" !== ZZ : wZ.includes(fZ)
-         }(QZ, sZ)) return "badSeverity";
-       if (GZ.length < fZ.minTextLength) return "textTooShort";
-       if (GZ.length > fZ.maxTextLength) return "textTooLong";
-       if (pZ.length > fZ.maxFiles) return "tooManyAttachments";
-       for (const yZ of pZ) {
-         if (!fZ.contentTypes.includes(yZ.type)) return "attachmentTypeNotAllowed";
-         if (yZ.size < 1) return "invalid";
-         if (yZ.size > fZ.maxFileBytes) return "attachmentTooLarge"
-       }
-       return null
-     }
-     async function GQ(ZZ, fZ) {
- ... (76 more removed lines; see GitHub link above)
+       const {
+         t: Yk
+       } = (0, Tk.D)(), dk = (0, Xk.useRef)(null);
+       return (0, Gk.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, Gk.jsx)("input", {
+           ref: dk,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(kk) {
+             const ek = Array.from(kk.target.files);
+             kk.target.value = "", wk(ek)
+           }
+         }), Vk() && (0, Gk.jsx)(Sk.d, {
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L615-L675` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L50-L52) · [Before (L615-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L615-L675)

```diff
-           aZ = sQ(QZ, aQ());
-         if (null !== aZ) return {
-           ok: !1,
-           reason: "refused",
-           refusal: aZ
-         };
-         const sZ = QZ.files.map((ZZ => ({
-             contentType: ZZ.type,
-             byteLength: ZZ.size
-           }))),
-           GZ = await Of(QZ.game).catch((ZZ => (console.warn("A player report's context couldn't be read", ZZ), {}))),
-           pZ = {
-             kind: QZ.kind,
-             category: QZ.category,
-             text: QZ.text,
-             attachments: sZ,
- ... (45 more removed lines; see GitHub link above)
+           children: Yk("general:chooseZip")
+         })]
+       })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L677-L687` → after: `L54-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L54-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L54-L70) · [Before (L677-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L677-L687)

```diff
-     var gQ = QZ(39617),
-       IQ = QZ(39620),
-       CQ = QZ(1909),
-       KQ = QZ(1829),
-       vQ = QZ(7695),
-       uQ = QZ(2253),
-       qQ = QZ(1923),
-       zQ = QZ(10927),
-       hQ = QZ(39653),
-       oQ = QZ(4801),
-       nQ = QZ(1395);
+   },
+   11154: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => ik,
+       d: () => Gk
+     });
+     var Xk = Ck(1917),
+       Sk = Ck(8853),
+       Tk = Ck(1402);
+     const wk = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L691` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L74-L76) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L691)

```diff
-         setApplySettingsCallback: fZ
+         diagnostics: ek,
+         more: Ck = 0,
+         t: Xk
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L693-L740` → after: `L78-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L78-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L78-L94) · [Before (L693-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L693-L740)

```diff
-       const {
-         clientEscMenuOptions: QZ
-       } = (0, KZ.p)(["clientEscMenuOptions"]), [sZ, GZ] = (0, aZ.useState)(!1), [pZ, yZ] = (0, aZ.useState)(!1), [rZ, NZ] = (0, aZ.useState)(6400), [gZ, IZ] = (0, aZ.useState)(3600), [CZ, vZ] = (0, aZ.useState)(!1), [uZ, qZ] = (0, aZ.useState)(!1);
- 
-       function zZ(ZZ) {
-         const fZ = "screenshot" === ZZ ? yZ : GZ;
-         fZ(!0);
-         const QZ = CZ ? "normals" : uZ ? "depth" : null;
-         hQ.devTools.downloadScene(ZZ, {
-           width: rZ,
-           height: gZ,
-           colouring: QZ
-         }).catch((ZZ => {
-           console.error("Couldn't download the scene", ZZ)
-         })).finally((() => {
-           fZ(!1)
- ... (32 more removed lines; see GitHub link above)
+       return (0, Tk.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [ek.map(((kk, ek) => {
+           const Ck = (0, Sk.f)(kk),
+             ik = function(kk, ek) {
+               const Ck = (0, Sk.b)(null !== kk && void 0 !== kk ? kk : []);
+               if (0 === Ck.length) return null;
+               return Ck.map((kk => kk.map((kk => ek(wk[kk]))).join(", "))).join("; ")
+             }(kk.variants, Xk);
+           return (0, Tk.jsxs)("li", {
+             children: [Ck && (0, Tk.jsx)("span", {
+               className: "ShaderPackDiagnosticLocation",
+               children: Ck
+             }), kk.message, ik && (0, Tk.jsx)("span", {
+               className: "ShaderPackDiagnosticVariants",
+               children: Xk("shaderPack:onlyIn", {
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L822-L825` → after: `L97-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L97-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L97-L101) · [Before (L822-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L822-L825)

```diff
-           }), (0, nQ.jsx)("div", {
-             className: "SettingBox SettingsBoxWarning",
-             children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
-           })]
+           }, ek)
+         })), Ck > 0 && (0, Tk.jsx)("li", {
+           children: Xk("shaderPack:moreErrors", {
+             count: String(Ck)
+           })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L839-L840` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L106-L110) · [Before (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L839-L840)

```diff
-     function dQ() {
-       const {
+     function Gk(kk) {
+       let {
+         className: ek,
+         label: Ck,
+         diagnostics: Sk,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L842-L862` → after: `L112-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L112-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L112-L121) · [Before (L842-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L842-L862)

```diff
-       } = (0, NZ.J)(), {
-         userContext: fZ
-       } = (0, GZ.d)(), QZ = (0, MQ.useNavigatePreserveSearch)();
-       return (0, nQ.jsxs)("div", {
-         className: "AccountSettingsInGameNameRow",
-         children: [(0, nQ.jsx)("div", {
-           className: "AccountSettingsInGameName",
-           children: (0, LQ.e)(fZ.getPlayerName(), !rZ.featureFlags.canSeeRealPlayerNames)
-         }), (0, nQ.jsxs)(CQ.U, {
-           className: "AccountSettingsEditName",
-           title: ZZ("playerProfile:changeName"),
-           onClick: () => {
-             (0, XQ.j)(), QZ((0, eQ.i)({
-               name: fZ.getPlayerName()
-             }), {
-               state: XQ.d
- ... (5 more removed lines; see GitHub link above)
+       } = kk;
+       return 0 === Sk.length ? null : (0, Tk.jsxs)(Tk.Fragment, {
+         children: [(0, Tk.jsxs)("div", {
+           className: ek,
+           children: [(0, Tk.jsx)(Xk.c, {
+             name: "triangle-exclamation"
+           }), " ", wk(Ck)]
+         }), (0, Tk.jsx)(ik, {
+           diagnostics: Sk,
+           t: wk
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L866-L881` → after: `L125-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L125-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L125-L142) · [Before (L866-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L866-L881)

```diff
-     var EQ = QZ(4807),
-       tQ = QZ(2858),
-       iQ = QZ(2994),
-       HQ = QZ(39498),
-       PQ = QZ(1957),
-       UQ = QZ(167),
-       kQ = QZ(437),
-       VQ = QZ(4438),
-       DQ = QZ(2798),
-       YQ = QZ(7212),
-       OQ = QZ(1540),
-       FQ = QZ(5113),
-       TQ = QZ(1782),
-       RQ = QZ(4988),
-       mQ = QZ(5662),
-       lQ = QZ(5577);
+   },
+   11156: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => Jk,
+       d: () => Pk
+     });
+     var Xk = Ck(62),
+       Sk = Ck(1363),
+       Tk = Ck.n(Sk),
+       wk = Ck(8803),
+       ik = Ck(2019),
+       Gk = Ck(1917),
+       Vk = Ck(1510),
+       Yk = Ck(11162),
+       dk = Ck(6782),
+       uk = Ck(8853),
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L885` → after: `L146-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L146-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L146-L149) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L885)

```diff
-         preview: fZ
+         busy: ek,
+         disabled: Ck,
+         onFiles: Xk,
+         footer: Sk
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L889-L1321` → after: `L153-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L153-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L153-L163) · [Before (L889-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L889-L1321)

```diff
-       } = (0, NZ.J)(), aZ = (0, mQ.c)().retiredRankRefundTextKey, sZ = (0, lQ.k)(fZ, aZ), GZ = fZ.premiumCurrency.toLocaleString();
-       return (0, nQ.jsx)(nQ.Fragment, {
-         children: QZ(aZ, {
-           time: sZ,
-           amount: GZ,
-           superFriendLimit: (0, OQ.b)([kQ.q.rank]),
-           friendLimit: (0, OQ.b)([])
-         })
-       })
-     }
- 
-     function wQ(ZZ, fZ) {
-       TQ.NotificationProvider.showAlertPopup({
-         title: ZZ,
-         textOpts: fZ,
-         confirmText: "general:ok",
- ... (417 more removed lines; see GitHub link above)
+       } = (0, Vk.D)(), {
+         getRootProps: dk,
+         getInputProps: uk,
+         isDragActive: Jk,
+         open: Pk
+       } = (0, wk.c)({
+         onDrop: Xk,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: Ck
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1324-L1582` → after: `L166-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L166-L170) · [Before (L1324-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L1324-L1582)

```diff
-         className: "DeleteAccountSubtitle",
-         children: [QZ(fZ.message, {
-           date: sZ(fZ.erasesAt),
-           until: sZ(fZ.keptUntil),
-           reviewDate: sZ(fZ.reviewAt)
-         }), (0, nQ.jsx)("div", {
-           className: "DeleteAccountSubtitleNote",
-           children: QZ("auth:accountDeletionFooter")
-         })]
-       })
-     }
-     var ps = QZ(7708);
- 
-     function ys() {
-       const {
-         userContext: ZZ,
- ... (243 more removed lines; see GitHub link above)
+         ...dk({
+           className: Tk()("ShaderPackDropZone", {
+             ActiveDrag: Jk,
+             Disabled: Ck
+           })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1584-L1640` → after: `L172-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L172-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L172-L175) · [Before (L1584-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L1584-L1640)

```diff
-         VZ = vZ !== pf.NULL_USER_CONTEXT && !vZ.isLoggedIn() && 0 !== (null === kZ || void 0 === kZ ? void 0 : kZ.length),
-         [DZ, YZ] = (0, aZ.useState)([]),
-         [OZ, FZ] = (0, aZ.useState)(!1),
-         TZ = vZ.playerHasRank("youtuber"),
-         RZ = (0, aZ.useCallback)((() => PQ.c.getPlayerProfile(vZ, {
-           lowerCaseName: vZ.getPlayerName().toLowerCase()
-         }).then((ZZ => {
-           YZ(ZZ.socialLinks)
-         })).catch((ZZ => {
-           console.error("Failed to refresh social links", ZZ)
-         }))), [vZ]);
-       (0, aZ.useEffect)((() => {
-         const ZZ = setInterval(CZ, 1e3);
-         return () => {
-           clearInterval(ZZ)
-         }
- ... (41 more removed lines; see GitHub link above)
+         children: [(0, Qk.jsx)("input", {
+           ...uk({
+             webkitdirectory: "true"
+           })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1642-L1709` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L177-L178) · [Before (L1642-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L1642-L1709)

```diff
-           ref: UZ,
-           className: Aa()("AccountSettingsLockable", {
-             AccountSettingsLocked: QZ
-           }),
-           "data-pad-ignore": QZ || void 0,
-           children: [!QZ && (0, nQ.jsxs)("div", {
-             className: "SettingBox SetAccountNameDiv SmallTextLight",
-             children: [mZ, (0, nQ.jsx)(HQ.c, {})]
-           }), (0, nQ.jsx)(zQ.b, {
-             label: (() => {
-               if ((0, OQ.l)(yZ)) {
-                 const ZZ = (0, NZ.r)(pZ.code, "general:timeLeft"),
-                   fZ = (0, UQ.W)(ZZ, Date.now(), yZ + OQ.i);
-                 return `${sZ("settingsMenu:hideSocialLocation")} (${sZ("general:timeLeft",{time:fZ})})`
-               }
-               return sZ("settingsMenu:hideSocialLocation")
- ... (52 more removed lines; see GitHub link above)
+           className: "ShaderPackDropZoneBody",
+           children: [ek && (0, Qk.jsx)(ik.b, {}), !ek && (0, Qk.jsxs)(Qk.Fragment, {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1711-L1713` → after: `L180-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L180-L182) · [Before (L1711-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L1711-L1713)

```diff
-               className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
-               children: (0, nQ.jsx)(VQ.d, {
-                 tierId: oZ.id
+               className: "ShaderPackDropZoneIcon",
+               children: (0, Qk.jsx)(Gk.c, {
+                 name: "up-from-bracket"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1715-L1762` → after: `L184-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L184-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L184-L190) · [Before (L1715-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L1715-L1762)

```diff
-             }), null !== eZ && (0, nQ.jsx)(YQ.b, {
-               className: "AccountSettingsHyperRankRetired SmallTextBold",
-               until: eZ,
-               timeLeft: MZ ? XZ : void 0
-             }), (0, nQ.jsxs)("div", {
-               className: "AccountSettingsHyperRankProlongContainer",
-               children: [(0, nQ.jsxs)(CQ.k, {
-                 className: "AccountSettingsHyperRankProlong",
-                 onClick: () => {
-                   (0, Ia.t)({
-                     mode: "self",
-                     source: "accountSettings",
-                     openItem: "superRank"
-                   })
-                 },
-                 children: [(0, nQ.jsx)(VQ.g, {}), sZ(null !== eZ ? "store:upgradeToHyperRank" : cZ.getKey)]
- ... (32 more removed lines; see GitHub link above)
+             }), (0, Qk.jsx)("div", {
+               className: "ShaderPackDropZoneInstructions",
+               children: Yk((0, Kk.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+             }), (0, Qk.jsx)(Kk.e, {
+               disabled: Ck,
+               openFolderPicker: Pk,
+               onFiles: Xk
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1967-L1985` → after: `L193-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L193-L196) · [Before (L1967-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L1967-L1985)

```diff
-         }), (0, nQ.jsx)(zQ.b, {
-           label: QZ("settingsMenu:legacyNavigationBar"),
-           checked: sZ.legacyNavigationBar,
-           onClick: ZZ => {
-             KZ.e.setClientEscMenuOptions({
-               legacyNavigationBar: ZZ
-             })
-           },
-           circleInfoText: QZ("settingsMenu:legacyNavigationBarInfo")
-         }), (0, nQ.jsx)(zQ.b, {
-           label: QZ("newHud:setting"),
-           checked: sZ.experimentalNewHud,
-           onClick: ZZ => {
-             KZ.e.setClientEscMenuOptions({
-               experimentalNewHud: ZZ
-             }), (0, iZ.reportAnalyticsClick)({
- ... (3 more removed lines; see GitHub link above)
+         }), Sk && (0, Qk.jsx)("div", {
+           className: "ShaderPackDropZoneFooter",
+           onDrop: kk => {
+             kk.preventDefault()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1987` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L198) · [Before (L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L1987)

```diff
-           circleInfoText: QZ("newHud:settingInfo")
+           children: Sk
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L16946-L16956` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L205-L206) · [Before (L16946-L16956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L16946-L16956)

```diff
-         threshold: rZ,
-         suffix: NZ
-       } = aZ[aZ.length - yZ / 3], gZ = sZ / rZ, IZ = Number(1000n * (sZ % rZ) / rZ), CZ = Number(gZ) + IZ / 1e3;
-       let KZ;
-       return KZ = CZ >= 100 ? Math.floor(CZ).toString() : CZ >= 10 ? CZ.toFixed(1).replace(/\.0$/, "") : CZ.toFixed(2).replace(/\.?0+$/, ""), `${GZ}${KZ}${NZ}`
-     }
-     const GZ = aZ.map((ZZ => {
-       let {
-         threshold: fZ,
-         suffix: QZ
-       } = ZZ;
+         t: ek
+       } = (0, Vk.D)(), [Ck, Sk] = (0, Xk.useState)(!1), [Tk, wk] = (0, Xk.useState)(null), ik = (0, Xk.useRef)(!1);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L16958-L16973` → after: `L208-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L208-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L208-L221) · [Before (L16958-L16973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L16958-L16973)

```diff
-         threshold: Number(fZ),
-         suffix: QZ
-       }
-     })).filter((ZZ => {
-       let {
-         threshold: fZ
-       } = ZZ;
-       return Number.isFinite(fZ)
-     }));
- 
-     function pZ(ZZ) {
-       const fZ = Math.abs(ZZ),
-         QZ = ZZ < 0 ? "-" : "";
-       for (const {
-           threshold: aZ,
-           suffix: sZ
+         loading: Ck,
+         error: Tk,
+         setError: wk,
+         onFiles: async function(Ck) {
+           if (!ik.current) {
+             ik.current = !0, Sk(!0), wk(null);
+             try {
+               await kk(await (0, Yk.b)(Ck))
+             } catch (Xk) {
+               Xk instanceof dk.c ? wk((0, uk.i)(ek, Xk.translationKey, Xk.params)) : (console.error("Failed to load the shader pack", Xk), wk(ek("shaderPack:unexpectedError")))
+             } finally {
+               ik.current = !1, Sk(!1)
+             }
+           }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L16975-L16981` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L223) · [Before (L16975-L16981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L16975-L16981)

```diff
-         of GZ)
-         if (fZ >= aZ) {
-           const ZZ = fZ / aZ;
-           if (ZZ >= 1e3) return `${QZ}${fZ.toExponential(2).replace("e+","e")}`;
-           let GZ;
-           return GZ = ZZ >= 100 ? Math.floor(ZZ).toString() : ZZ >= 10 ? ZZ.toFixed(1).replace(/\.0$/, "") : ZZ.toFixed(2).replace(/\.?0+$/, ""), `${QZ}${GZ}${sZ}`
-         } return `${QZ}${fZ}`
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L16984` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L226) · [Before (L16984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L16984)

```diff
-   39603: (ZZ, fZ, QZ) => {
+   8853: (kk, ek, Ck) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L16986` → after: `L228-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L228-L230) · [Before (L16986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L16986)

```diff
-       d: () => sZ
+       b: () => ik,
+       f: () => wk,
+       i: () => Tk
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L16988` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L232-L233) · [Before (L16988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L16988)

```diff
-     var aZ = QZ(913);
+     var Xk = Ck(8856);
+     const Sk = [kk => kk.strict ? "strict" : "nonStrict", kk => kk.program];
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L16990-L16991` → after: `L235-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L235-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L235-L239) · [Before (L16990-L16991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L16990-L16991)

```diff
-     function sZ(ZZ) {
-       return [Math.max(aZ.h.maxChunkHorizAddDistance, ZZ[0]), Math.max(aZ.h.maxChunkVertAddDistance, ZZ[1])]
+     function Tk(kk, ek) {
+       let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Xk = {};
+       for (const Sk in Ck) Xk[Sk] = `\0${Sk}\0`;
+       return kk(ek, Xk).replace(/\0(\w+)\0/g, ((kk, ek) => Ck[ek]))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17011-L17012` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L243) · [Before (L17011-L17012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17011-L17012)

```diff
-       var fZ;
-       return !yZ.has(ZZ) && !rZ.test(ZZ) && (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.name) === ZZ
+       return null === kk.file ? null : kk.line > 0 ? `${kk.file}:${kk.line}` : kk.file
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17016` → after: `L247-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L247-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L247-L250) · [Before (L17016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17016)

```diff
-       return NZ.has(ZZ)
+       const ek = new Map(kk.map((kk => [Gk(kk).join("."), kk])));
+       if (0 === ek.size) return [];
+       const Ck = Yk([...ek.values()]);
+       return 0 === Ck[0].length ? [] : Ck
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17020` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L254) · [Before (L17020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17020)

```diff
-       return gZ(ZZ) || IZ(ZZ)
+       return Sk.map((ek => ek(kk)))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17022` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L256) · [Before (L17022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17022)

```diff
-     const KZ = ["SuperGem", "MemberCore"];
+     const Vk = Sk.map((kk => new Set(Xk.c.map(kk)).size));
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17025-L17030` → after: `L259-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L259-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L259-L269) · [Before (L17025-L17030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17025-L17030)

```diff
-       return KZ.includes(ZZ)
-     }
-     let uZ = null;
- 
-     function qZ() {
-       return null === uZ && (sZ.d.finish(), uZ = Object.keys(sZ.e).filter(gZ).sort(((ZZ, fZ) => Number(void 0 === sZ.e[ZZ].type) - Number(void 0 === sZ.e[fZ].type)))), uZ
+       const ek = Sk.map((ek => new Set(kk.map(ek)))),
+         Ck = ek.reduce(((kk, ek) => kk * ek.size), 1),
+         Xk = ek.every(((kk, ek) => 1 === kk.size || kk.size === Vk[ek]));
+       if (Ck === kk.length && Xk) return [Sk.filter(((kk, Ck) => 1 === ek[Ck].size)).map((ek => ek(kk[0])))];
+       let Tk = null;
+       for (let wk = 0; wk < Sk.length; wk++) {
+         if (1 === ek[wk].size) continue;
+         const Ck = dk(kk, Sk[wk]).flatMap(Yk);
+         (null === Tk || Ck.length < Tk.length) && (Tk = Ck)
+       }
+       return Tk
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17033-L17035` → after: `L272-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L272-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L272-L279) · [Before (L17033-L17035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17033-L17035)

```diff
-     function zZ(ZZ) {
-       var fZ, QZ;
-       return ("GrayscaleArmour" === (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.type) || Object.hasOwn(GZ.e, ZZ)) && null !== (QZ = (0, GZ.i)(ZZ)) && void 0 !== QZ ? QZ : null
+     function dk(kk, ek) {
+       const Ck = new Map;
+       for (const Sk of kk) {
+         var Xk;
+         const kk = ek(Sk);
+         Ck.set(kk, [...null !== (Xk = Ck.get(kk)) && void 0 !== Xk ? Xk : [], Sk])
+       }
+       return [...Ck.values()]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17038` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L282) · [Before (L17038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17038)

```diff
-   39803: (ZZ, fZ, QZ) => {
+   11211: (kk, ek, Ck) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17040-L17043` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L284) · [Before (L17040-L17043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17040-L17043)

```diff
-       e: () => IZ,
-       g: () => pZ,
-       h: () => NZ,
-       l: () => rZ
+       d: () => uk
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17045-L17120` → after: `L286-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L286-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L286-L293) · [Before (L17045-L17120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17045-L17120)

```diff
-     var aZ = QZ(167);
-     const sZ = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
-       GZ = {
-         Damage: {
-           translationKey: "enchantments:damageDescription"
-         },
-         "Attack Speed": {
-           translationKey: "enchantments:attackSpeedDescription"
-         },
-         "Critical Damage": {
-           translationKey: "enchantments:criticalDamageDescription"
-         },
-         Protection: {
-           translationKey: "enchantments:protectionDescription"
-         },
-         Health: {
- ... (60 more removed lines; see GitHub link above)
+     var Xk = Ck(62),
+       Sk = Ck(11114),
+       Tk = Ck(1510),
+       wk = Ck(11109),
+       ik = Ck(1402);
+     const Gk = "\ue000",
+       Vk = "\ue001",
+       Yk = new RegExp(`([${Gk}${Vk}])`);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17123-L17182` → after: `L296-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L296-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L296-L306) · [Before (L17123-L17182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17123-L17182)

```diff
-       var fZ;
-       return null !== (fZ = GZ[ZZ]) && void 0 !== fZ ? fZ : {
-         translationKey: ""
-       }
-     }
-     const yZ = {
-       "Wood Enchanting Table": [{
-         min: 1,
-         max: 2
-       }, {
-         min: 3,
-         max: 4
-       }, {
-         min: 5,
-         max: 6
-       }],
- ... (44 more removed lines; see GitHub link above)
+       let {
+         href: ek,
+         text: Ck
+       } = kk;
+       return (0, ik.jsx)("a", {
+         className: "ShaderPackHelpLink",
+         href: ek,
+         target: "_blank",
+         rel: "noopener noreferrer",
+         children: Ck
+       })
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17186-L17187` → after: `L310-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L310-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L310-L330) · [Before (L17186-L17187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17186-L17187)

```diff
-       var fZ;
-       return !0 === (null === ZZ || void 0 === ZZ || null === (fZ = ZZ.customAttributes) || void 0 === fZ ? void 0 : fZ.cannotEnchant)
+       let {
+         className: ek
+       } = kk;
+       const {
+         t: Ck
+       } = (0, Tk.D)(), uk = Ck("shaderPackListing:bloxdhubHelp", {
+         site: Gk,
+         docs: Vk
+       }).split(Yk);
+       return (0, ik.jsx)("p", {
+         className: ek,
+         children: uk.map(((kk, ek) => kk === Gk ? (0, ik.jsx)(dk, {
+           href: Sk.i,
+           text: Sk.e
+         }, ek) : kk === Vk ? (0, ik.jsx)(dk, {
+           href: wk.b,
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17191-L17198` → after: `L356-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L356-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L356-L405) · [Before (L17191-L17198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17191-L17198)

```diff
-       const fZ = Math.sin(ZZ / 80),
-         QZ = ZZ => {
-           if (ZZ <= 0) return 0;
-           if (ZZ > 1) return 1;
-           let fZ = 0;
-           const QZ = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let aZ = 0; aZ < QZ.length; aZ++) {
-             fZ += (aZ % 2 === 0 ? 1 : -1) * QZ[aZ] * Math.pow(ZZ, 2 + aZ) / (2 + aZ)
+       var ek, Ck, dk;
+       let {
+         existing: yk,
+         onPublished: Rk
+       } = kk;
+       const {
+         t: lk
+       } = (0, Qk.D)(), {
+         userContext: pk,
+         isUserContextUpdating: nk
+       } = (0, Yk.b)(), [fk, Zk] = (0, Xk.useState)(null), [ak, qk] = (0, Xk.useState)(0), [bk, rk] = (0, Xk.useState)(null !== (ek = null === yk || void 0 === yk ? void 0 : yk.name) && void 0 !== ek ? ek : ""), Mk = (0, Xk.useRef)(bk), jk = (0, Xk.useRef)(""), Lk = kk => {
+         Mk.current = kk, rk(kk)
+       }, [zk, hk] = (0, Xk.useState)(null !== (Ck = null === yk || void 0 === yk ? void 0 : yk.description) && void 0 !== Ck ? Ck : ""), Dk = (0, Xk.useRef)(zk), Ek = (0, Xk.useRef)(""), sk = kk => {
+         Dk.current = kk, hk(kk)
+       }, [Ik, tk] = (0, Xk.useState)(!1), {
+         loading: Wk,
+ ... (34 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17200-L17217` → after: `L407-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L407-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L407-L494) · [Before (L17200-L17217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17200-L17217)

```diff
-           return 72 * fZ
-         },
-         aZ = .3 - .78 * fZ,
-         sZ = .5 - .78 * fZ,
-         GZ = .6 - .7 * fZ,
-         pZ = .8 - .6 * fZ;
-       let yZ = QZ(aZ),
-         rZ = QZ(sZ) - yZ,
-         NZ = QZ(GZ) - rZ - yZ,
-         gZ = QZ(pZ) - NZ - rZ - yZ;
-       aZ < .041 && (rZ /= 1 - yZ, NZ /= 1 - yZ, gZ /= 1 - yZ, yZ = 0), sZ < .041 && (yZ /= 1 - rZ, NZ /= 1 - rZ, gZ /= 1 - rZ, rZ = 0), GZ < .041 && (yZ /= 1 - NZ, rZ /= 1 - NZ, gZ /= 1 - NZ, NZ = 0), pZ < .041 && (yZ /= 1 - gZ, rZ /= 1 - gZ, NZ /= 1 - gZ, gZ = 0);
-       return {
-         commonProb: yZ,
-         uncommonProb: rZ,
-         rareProb: NZ,
-         epicProb: gZ,
- ... (2 more removed lines; see GitHub link above)
+         }), fk && (0, Ak.jsxs)("div", {
+           className: "ShaderPackPublishSummary",
+           children: [(0, Ak.jsx)("div", {
+             className: "ShaderPackPublishPackName",
+             children: fk.pack.manifest.name
+           }), (0, Ak.jsxs)("div", {
+             className: "ShaderPackPublishPackSize",
+             children: [lk("shaderPackListing:sizeValue", {
+               kilobytes: String((0, xk.I)(fk.sourceBytes))
+             }), " \xb7", " ", lk("shaderPackListing:filesValue", {
+               files: String(fk.pack.files.length)
+             })]
+           }), (0, Ak.jsx)(Uk, {
+             picked: fk
+           })]
+         }), !yk && (0, Ak.jsxs)(Ak.Fragment, {
+ ... (72 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17220` → after: `L497-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L497-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L497-L501) · [Before (L17220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17220)

```diff
-     function IZ(ZZ, fZ) {
+     function Uk(kk) {
+       var ek;
+       let {
+         picked: Ck
+       } = kk;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17222-L17227` → after: `L503-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L503-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L503-L533) · [Before (L17222-L17227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17222-L17227)

```diff
-         min: QZ,
-         max: sZ
-       } = yZ[ZZ][fZ], GZ = aZ.d.sampleUniformIntDistribution(QZ, sZ, "includeMax");
-       return {
-         ...gZ(GZ),
-         level: GZ
+         t: Xk
+       } = (0, Qk.D)(), {
+         validation: Sk
+       } = Ck;
+       if (null === Sk) return (0, Ak.jsx)("div", {
+         className: "ShaderPackPublishNote",
+         children: Xk("shaderPackListing:publishUnchecked")
+       });
+       if (!Sk.ok) {
+         const {
+           forWarnings: kk,
+           errors: ek,
+           warnings: Ck
+         } = (0, Pk.c)(Sk);
+         return (0, Ak.jsxs)(Ak.Fragment, {
+           children: [(0, Ak.jsxs)("div", {
+ ... (15 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17231-L17239` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L555) · [Before (L17231-L17239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17231-L17239)

```diff
-   10251: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ,
-       h: () => sZ
-     });
-     const aZ = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       sZ = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
-   },
-   10380: (ZZ, fZ, QZ) => {
+   8856: (kk, ek, Ck) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17241-L17242` → after: `L557-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L557-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L557-L559) · [Before (L17241-L17242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17241-L17242)

```diff
-       d: () => sZ,
-       g: () => GZ
+       b: () => Xk.k,
+       c: () => Sk,
+       e: () => Xk.p
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17244-L17246` → after: `L561-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L561-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L561-L565) · [Before (L17244-L17246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17244-L17246)

```diff
-     var aZ = QZ(10310);
-     const sZ = "Air",
-       GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     var Xk = Ck(8863);
+     const Sk = [!1, !0].flatMap((kk => ["terrain", "liquid", "model", "sky"].map((ek => ({
+       strict: kk,
+       program: ek
+     })))))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17248` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L567) · [Before (L17248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17248)

```diff
-   39965: (ZZ, fZ, QZ) => {
+   11176: (kk, ek, Ck) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17250` → after: `L569-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L569-L570) · [Before (L17250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17250)

```diff
-       b: () => aZ
+       b: () => wk,
+       shaderPackTextures: () => ik
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17252` → after: `L572-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L572-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L572-L590) · [Before (L17252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17252)

```diff
-     const aZ = 10
+     var Xk = Ck(8863);
+     let Sk = null,
+       Tk = null;
+ 
+     function wk() {
+       return Tk ??= Promise.all([Ck.e(102), Ck.e(178)]).then((() => Ck(44566))).then((kk => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: ek,
+           textureNameToIndex: Ck,
+           textureAnimationData: Tk
+         } = kk;
+         return Sk ??= (0, Xk.m)(Ck, Tk, ek), Sk
+       })), Tk
+     }
+ 
+     function ik() {
+ ... (3 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17254` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L592) · [Before (L17254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17254)

```diff
-   39613: (ZZ, fZ, QZ) => {
+   11187: (kk, ek, Ck) => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17256-L17259` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L594-L595) · [Before (L17256-L17259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17256-L17259)

```diff
-       d: () => aZ,
-       g: () => sZ,
-       h: () => yZ,
-       i: () => GZ,
+       c: () => Yk,
+       f: () => Kk,
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17262-L17286` → after: `L598-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L598-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L598-L604) · [Before (L17262-L17286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17262-L17286)

```diff
-     const aZ = 4194304,
-       sZ = 16777216,
-       GZ = 25,
-       pZ = 4096,
-       yZ = 8192
-   },
-   39610: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ,
-       g: () => rZ,
-       h: () => sZ,
-       i: () => yZ,
-       k: () => pZ,
-       m: () => gZ,
-       n: () => NZ,
-       r: () => IZ
- ... (9 more removed lines; see GitHub link above)
+     var Xk = Ck(6471),
+       Sk = Ck(11193),
+       Tk = Ck(11200),
+       wk = Ck(11176),
+       ik = Ck(775);
+     const Gk = 100,
+       Vk = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17289` → after: `L607-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L607-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L607-L697) · [Before (L17289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17289)

```diff
-       return Math.ceil(ZZ / 16384 * 1e3)
+       var ek;
+       const Ck = null !== (ek = kk.warnings) && void 0 !== ek ? ek : [],
+         Xk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && Vk.some((ek => kk.message.includes(ek))) && Ck.some((ek => ek.file === kk.file && ek.line === kk.line))));
+       return Xk ? {
+         forWarnings: Xk,
+         errors: Ck,
+         warnings: []
+       } : {
+         forWarnings: Xk,
+         errors: kk.errors,
+         warnings: Ck
+       }
+     }
+ 
+     function dk(kk, ek, Ck) {
+       let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ik.z)();
+ ... (75 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17292-L17293` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L700) · [Before (L17292-L17293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17292-L17293)

```diff
-   39957: () => {},
-   8604: (ZZ, fZ, QZ) => {
+   8863: (kk, ek, Ck) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17295-L17296` → after: `L702-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L702-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L702-L703) · [Before (L17295-L17296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17295-L17296)

```diff
-       c: () => yZ,
-       e: () => pZ,
+       D: () => uk,
+       d: () => ik,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17298` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L705) · [Before (L17298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17298)

```diff
-       l: () => uZ,
+       k: () => Xk,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17300-L17303` → after: `L707-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L707-L710) · [Before (L17300-L17303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17300-L17303)

```diff
-       q: () => sZ,
-       s: () => GZ,
-       v: () => NZ,
-       y: () => gZ,
+       o: () => dk,
+       p: () => Sk,
+       t: () => Tk,
+       w: () => Vk,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17323` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L730) · [Before (L17323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17323)

```diff
-         if ("string" !== typeof aZ) return `${QZ} isn't text.`;
+         if ("string" !== typeof Xk) return `${Ck} isn't text.`;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17332` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L739) · [Before (L17332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17332)

```diff
-           if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
+           if (kk.length > ik) return `The pack has more than ${ik} .wgsl files.`;
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17340` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L747) · [Before (L17340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17340)

```diff
-             if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
+             if (ek.has(Ck)) return `The pack has two files at ${Ck}.`;
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17343` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L750) · [Before (L17343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17343)

```diff
-           return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
+           return uk(kk) > wk ? `The pack's .wgsl files are over ${wk/1024} KB in total.` : null
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17368-L17371` → after: `L775-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L775-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L775-L778) · [Before (L17368-L17371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17368-L17371)

```diff
-       if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
-       if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
-       if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
-       return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
+       if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
+       if (kk.length > Gk) return `A file path is over ${Gk} characters.`;
+       if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
+       return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17404` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/162.js#L811) · [Before (L17404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/162.js#L17404)

```diff
-           return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
+           return (ek[Ck]?.numAnimStates ?? 0) > 1 && !ik.has(Xk) ? Xk : kk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/163.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/163.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163, 166, 205];
+ export const ids = [163, 296];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L4)

```diff
-   8598: (ZZ, fZ, QZ) => {
+   40198: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L6` → after: `L6-L16110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L6-L16110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L6-L16110) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L6)

```diff
-       e: () => aZ.h,
+       c: () => wk
+     });
+     var Xk = Ck(62);
+     const Sk = 2e3,
+       Tk = 10;
+ 
+     function wk(kk) {
+       let {
+         waiting: ek,
+         store: Ck,
+         data: wk,
+         arrived: ik,
+         onArrived: Gk,
+         onGaveUp: Vk
+       } = kk;
+       const Yk = (0, Xk.useRef)({
+ ... (16089 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L8` → after: `L16112-L16392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16112-L16392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L16112-L16392) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L8)

```diff
-       k: () => aZ.q
+       l: () => Yk,
+       o: () => Gk
+     });
+     var Xk = Ck(26);
+     const Sk = 1500,
+       Tk = 1e3,
+       wk = {
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
+         },
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
+         },
+         recordingSaved: {
+ ... (265 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L10` → after: `L16394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L16394) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L10)

```diff
-     var aZ = QZ(8604);
+     var Xk = Ck(8863);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16` → after: `L16400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L16400) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L16)

```diff
-   44397: (ZZ, fZ, QZ) => {
+   11207: (kk, ek, Ck) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L19-L39` → after: `L16403-L16456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16403-L16456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L16403-L16456) · [Before (L19-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L19-L39)

```diff
-       installListedShaderPack: () => CZ
-     });
-     var aZ = QZ(10789),
-       sZ = QZ(8604),
-       GZ = QZ(1514),
-       pZ = QZ(10843),
-       yZ = QZ(8598),
-       rZ = QZ(6251),
-       NZ = QZ(6261),
-       gZ = QZ(10893),
-       IZ = QZ(10875);
-     async function CZ(ZZ) {
-       const fZ = await (0, pZ.loadPageShaderPackCompiler)();
-       if (null === fZ) return {
-         kind: "failed",
-         reason: "compiler"
- ... (5 more removed lines; see GitHub link above)
+       e: () => Tk
+     });
+     var Xk = Ck(34);
+     const Sk = "shaderPack";
+     async function Tk() {
+       var kk;
+       let ek = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (kk = await Xk.d.getItem(Sk, ek)) && void 0 !== kk ? kk : null
+     }
+   },
+   39801: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => ck,
+       d: () => Vk,
+       g: () => Jk,
+       j: () => Qk
+ ... (38 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L43-L89` → after: `L16467-L16492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16467-L16492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L16467-L16492) · [Before (L43-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L43-L89)

```diff
-       const QZ = await async function(ZZ) {
-         let {
-           packId: fZ,
-           sourceHash: QZ
-         } = ZZ;
-         try {
-           const ZZ = await fetch(`${GZ.clientSideServerUrls.s3Url}/${(0,aZ.P)(fZ,QZ)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!ZZ.ok) return console.error(`Failed to download shader pack ${fZ} (${ZZ.status})`), null;
-           const sZ = await ZZ.json();
-           return "object" !== typeof sZ || null === sZ ? (console.error(`Shader pack ${fZ}'s source isn't an object`), null) : sZ
-         } catch (sZ) {
-           return console.error(`Failed to download shader pack ${fZ}`, sZ), null
- ... (31 more removed lines; see GitHub link above)
+       const Ck = await dk(kk, "/index/name/update", {
+         name: ek
+       });
+       return uk(Ck) ? Ck : "err" in Ck ? Kk(Ck.err) : Ck.nameExists ? {
+         outcome: "taken"
+       } : (kk.setPlayerName(ek), {
+         outcome: "changed",
+         name: ek
+       })
+     }
+ 
+     function Pk(kk, ek) {
+       let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const Xk = 1 === ek ? 1 : 10 ** (ek - 1),
+         Tk = String(Xk + Math.floor(Ck() * (10 ** ek - Xk)));
+       return `${kk.slice(0,Sk.g-ek)}${Tk}`
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L91-L95` → after: `L16494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L16494) · [Before (L91-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L91-L95)

```diff
-         kind: "loaded",
-         stored: (0, gZ.toStoredShaderPack)(KZ, CZ, {
-           packId: ZZ.packId,
-           sourceHash: ZZ.sourceHash
-         })
+         outcome: "taken"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L99` → after: `L16498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L16498) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L99)

```diff
-   10859: (ZZ, fZ, QZ) => {
+   40034: (kk, ek, Ck) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L101-L102` → after: `L16500-L16502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16500-L16502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L16500-L16502) · [Before (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L101-L102)

```diff
-       e: () => pZ,
-       shaderPackTextures: () => yZ
+       c: () => ik,
+       g: () => Tk,
+       h: () => wk
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L104-L106` → after: `L16504-L16533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16504-L16533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L16504-L16533) · [Before (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L104-L106)

```diff
-     var aZ = QZ(8604);
-     let sZ = null,
-       GZ = null;
+     var Xk = Ck(39878);
+     let Sk = null;
+ 
+     function Tk(kk) {
+       Sk = null === kk ? null : {
+         ...kk
+       }
+     }
+ 
+     function wk(kk) {
+       return null === Sk ? kk : {
+         horizontal: Math.min(kk.horizontal, Sk.horizontal),
+         vertical: Math.min(kk.vertical, Sk.vertical)
+       }
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L109-L116` → after: `L16536-L16537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16536-L16537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L16536-L16537) · [Before (L109-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L109-L116)

```diff
-       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: fZ,
-           textureNameToIndex: QZ,
-           textureAnimationData: GZ
-         } = ZZ;
-         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
-       })), GZ
+       var kk;
+       return null === (kk = Xk.b.get("showDistantNametags")) || void 0 === kk || kk
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L120` → after: `L16541-L16557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16541-L16557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L16541-L16557) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L120)

```diff
-       if (null === sZ) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       var kk;
+       return null !== (kk = function() {
+         const kk = new URLSearchParams(window.location.search).get(Tk),
+           ek = null === kk || "" === kk ? NaN : Number(kk);
+         return Number.isFinite(ek) && ek >= 0 ? Math.min(ek, wk) : null
+       }()) && void 0 !== kk ? kk : ik() ? 0 : Sk
+     }
+   },
+   10558: (kk, ek, Ck) => {
+     function Xk(kk) {
+       let ek = Tk[kk];
+       const Ck = kk.split(" ");
+       if (Ck.splice(Ck.length - 2, 2), Ck.length > 0) {
+         const kk = Ck.join(" "),
+           Xk = Sk[kk];
+         Xk && (ek = Xk)
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L124` → after: `L16590-L16754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16590-L16754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L16590-L16754) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L124)

```diff
-   10875: (ZZ, fZ, QZ) => {
+   10709: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => Xk
+     });
+     const Xk = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+ ... (149 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L128` → after: `L16757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L16757) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L128)

```diff
-       i: () => IZ
+       h: () => wk
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L130-L136` → after: `L16759-L16939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16759-L16939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L16759-L16939) · [Before (L130-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L130-L136)

```diff
-     var aZ = QZ(6268),
-       sZ = QZ(10884),
-       GZ = QZ(10893),
-       pZ = QZ(10859),
-       yZ = QZ(781);
-     const rZ = 100,
-       NZ = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     const Xk = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+       suffix: "SQig"
+     }, {
+       threshold: 10n ** 168n,
+       suffix: "QiQig"
+     }, {
+ ... (165 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L139-L149` → after: `L16942-L16961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16942-L16961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L16942-L16961) · [Before (L139-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L139-L149)

```diff
-       var fZ;
-       const QZ = null !== (fZ = ZZ.warnings) && void 0 !== fZ ? fZ : [],
-         aZ = ZZ.errors.length > 0 && 0 === ZZ.moreErrors && ZZ.errors.every((ZZ => null !== ZZ.file && NZ.some((fZ => ZZ.message.includes(fZ))) && QZ.some((fZ => fZ.file === ZZ.file && fZ.line === ZZ.line))));
-       return aZ ? {
-         forWarnings: aZ,
-         errors: QZ,
-         warnings: []
-       } : {
-         forWarnings: aZ,
-         errors: ZZ.errors,
-         warnings: QZ
+       let ek, Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof kk) {
+         if (!Number.isFinite(kk)) return "0";
+         if (Math.abs(kk) < 100) {
+           const ek = kk < 0 ? "-" : "",
+             Ck = Math.abs(kk);
+           return Ck >= 10 ? `${ek}${Ck.toFixed(1).replace(/\.0$/,"")}` : `${ek}${Ck.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         ek = BigInt(Math.floor(kk))
+       } else ek = kk;
+       const Sk = ek < 0n ? -ek : ek,
+         Tk = ek < 0n ? "-" : "",
+         wk = Sk.toString();
+       if (wk.length <= Ck) return `${Tk}${wk}`;
+       const ik = 3 * Math.floor((wk.length - 1) / 3);
+       if (ik < 3) return `${Tk}${wk}`;
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L153-L169` → after: `L16986-L16991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16986-L16991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L16986-L16991) · [Before (L153-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L153-L169)

```diff
-     function IZ(ZZ, fZ, QZ) {
-       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yZ.B)();
-       return CZ(ZZ, ZZ.bY(fZ, (0, pZ.shaderPackTextures)()), QZ, aZ)
-     }
-     async function CZ(ZZ, fZ, QZ, sZ) {
-       if (fZ.errors.length > 0) return vZ(ZZ, fZ.errors, fZ);
-       const GZ = await
-       function(ZZ) {
-         return (0, yZ.b)(ZZ, "validate the shader pack")
-       }(sZ);
-       if (!GZ) return null;
-       if (void 0 !== QZ && (0, aZ.p)(QZ)) return vZ(ZZ, [], fZ);
-       const pZ = await async function(ZZ) {
-         try {
-           return await ZZ.requestDevice()
-         } catch (fZ) {
- ... (1 more removed lines; see GitHub link above)
+     function wk(kk) {
+       const ek = Math.abs(kk),
+         Ck = kk < 0 ? "-" : "";
+       for (const {
+           threshold: Xk,
+           suffix: Sk
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L171-L202` → after: `L16993-L16999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16993-L16999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L16993-L16999) · [Before (L171-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L171-L202)

```diff
-       }(GZ);
-       if (!pZ) return null;
-       let rZ = !1;
-       pZ.lost.then((() => {
-         rZ = !0
-       }));
-       try {
-         const QZ = await Promise.all(fZ.validationModules.map((fZ => async function(ZZ, fZ, QZ) {
-           fZ.pushErrorScope("validation");
-           const aZ = fZ.createShaderModule({
-               code: QZ.code
-             }),
-             sZ = fZ.popErrorScope(),
-             {
-               messages: GZ
-             } = await aZ.getCompilationInfo(),
- ... (16 more removed lines; see GitHub link above)
+         of Tk)
+         if (ek >= Xk) {
+           const kk = ek / Xk;
+           if (kk >= 1e3) return `${Ck}${ek.toExponential(2).replace("e+","e")}`;
+           let Tk;
+           return Tk = kk >= 100 ? Math.floor(kk).toString() : kk >= 10 ? kk.toFixed(1).replace(/\.0$/, "") : kk.toFixed(2).replace(/\.?0+$/, ""), `${Ck}${Tk}${Sk}`
+         } return `${Ck}${ek}`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L204-L218` → after: `L17001-L17030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17001-L17030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L17001-L17030) · [Before (L204-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L204-L218)

```diff
-     async function KZ(ZZ, fZ) {
-       var QZ, aZ;
-       let rZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => fZ.bY((0, GZ.storedShaderPackFiles)(ZZ), (0, pZ.shaderPackTextures)());
-       if (!(0, GZ.shaderPackNeedsCheck)(ZZ, fZ) || (0, GZ.isOtherApiVersion)(ZZ) || null !== (QZ = ZZ.validation) && void 0 !== QZ && QZ.failedInGame) return ZZ;
-       const NZ = await CZ(fZ, rZ(), (0, sZ.shippedPresetOf)(ZZ), (0, yZ.B)());
-       if (!NZ) return ZZ;
-       const gZ = !1 === (null === (aZ = ZZ.validation) || void 0 === aZ ? void 0 : aZ.ok) && !ZZ.validation.fromRecheck,
-         IZ = {
-           ...ZZ,
-           validation: gZ ? NZ : {
-             ...NZ,
-             fromRecheck: !0
-           }
-         };
-       return await (0, GZ.replaceShaderPack)(ZZ, IZ, fZ) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IZ
+   },
+   39878: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Sk
+     });
+     var Xk = Ck(900);
+ 
+     function Sk(kk) {
+       return [Math.max(Xk.k.maxChunkHorizAddDistance, kk[0]), Math.max(Xk.k.maxChunkVertAddDistance, kk[1])]
+     }
+   },
+   10545: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Pk,
+       i: () => xk,
+       k: () => Qk,
+ ... (14 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L221-L229` → after: `L17033-L17043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17033-L17043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L17033-L17043) · [Before (L221-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L221-L229)

```diff
-     function vZ(ZZ, fZ, QZ) {
-       return {
-         headerVersion: (0, GZ.pageShaderPackValidationVersion)(ZZ),
-         ok: 0 === fZ.length,
-         errors: fZ.slice(0, rZ),
-         moreErrors: Math.max(0, fZ.length - rZ),
-         offInStrict: QZ.offInStrict,
-         warnings: QZ.warnings
-       }
+     function dk(kk) {
+       return Vk.has(kk)
+     }
+ 
+     function uk(kk) {
+       return Yk(kk) || dk(kk)
+     }
+     const Kk = ["SuperGem", "MemberCore"];
+ 
+     function Qk(kk) {
+       return Kk.includes(kk)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L232` → after: `L17093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L17093) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L232)

```diff
-   8604: (ZZ, fZ, QZ) => {
+   40075: (kk, ek, Ck) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L237` → after: `L17098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L17098) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L237)

```diff
-       l: () => uZ,
+       i: () => ik,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L240-L242` → after: `L17102-L17128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17102-L17128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L17102-L17128) · [Before (L240-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L240-L242)

```diff
-       s: () => GZ,
-       v: () => NZ,
-       y: () => gZ,
+       t: () => dk
+     });
+     var Xk = Ck(40078);
+     const Sk = "/v1/part",
+       Tk = "/v1/finish",
+       wk = "/v1/release",
+       ik = "/v1/relay",
+       Gk = Xk.b,
+       Vk = 6e4,
+       Yk = 15e3;
+ 
+     function dk(kk) {
+       return Math.ceil(kk / 16384 * 1e3)
+     }
+   },
+   40269: () => {},
+ ... (11 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L262` → after: `L17148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L17148) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L262)

```diff
-         if ("string" !== typeof aZ) return `${QZ} isn't text.`;
+         if ("string" !== typeof Xk) return `${Ck} isn't text.`;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L271` → after: `L17157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L17157) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L271)

```diff
-           if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
+           if (kk.length > ik) return `The pack has more than ${ik} .wgsl files.`;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L279` → after: `L17165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L17165) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L279)

```diff
-             if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
+             if (ek.has(Ck)) return `The pack has two files at ${Ck}.`;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L282` → after: `L17168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L17168) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L282)

```diff
-           return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
+           return uk(kk) > wk ? `The pack's .wgsl files are over ${wk/1024} KB in total.` : null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L307-L310` → after: `L17193-L17196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17193-L17196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L17193-L17196) · [Before (L307-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L307-L310)

```diff
-       if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
-       if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
-       if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
-       return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
+       if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
+       if (kk.length > Gk) return `A file path is over ${Gk} characters.`;
+       if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
+       return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L343` → after: `L17229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/163.js#L17229) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/163.js#L343)

```diff
-           return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
+           return (ek[Ck]?.numAnimStates ?? 0) > 1 && !ik.has(Xk) ? Xk : kk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/164.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/164.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L2)

```diff
- export const ids = [164, 166, 205, 206, 209];
+ export const ids = [164, 167, 206];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L4)

```diff
-   8598: (ZZ, fZ, QZ) => {
+   8856: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L6-L8)

```diff
-       e: () => aZ.h,
-       h: () => sZ,
-       k: () => aZ.q
+       b: () => Xk.k,
+       c: () => Sk,
+       e: () => Xk.p
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/164.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/164.js#L10)

```diff
-     var aZ = QZ(8604);
+     var Xk = Ck(8863);
```
