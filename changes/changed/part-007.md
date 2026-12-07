# Changed — Bundle Modifications Report (Part 007 / 084)

- **Updated at**: `2026-12-08T00:10 JST`
- **Part**: `7 / 84` (**293** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/134.js` (tjvbl.ddc90569 → c6caxy.bad429cd · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/134.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L2)

```diff
- export const ids = [134, 135];
+ export const ids = [134];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L4` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L4-L19) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L4)

```diff
-   6703: (FF, cF, IF) => {
+   7011: (bb, Lb) => {
+     Lb.e = function(bb, Lb) {
+       if (bb && Lb) {
+         var Qb = Array.isArray(Lb) ? Lb : Lb.split(","),
+           Yb = bb.name || "",
+           Vb = (bb.type || "").toLowerCase(),
+           Hb = Vb.replace(/\/.*$/, "");
+         return Qb.some((function(bb) {
+           var Lb = bb.trim().toLowerCase();
+           return "." === Lb.charAt(0) ? Yb.toLowerCase().endsWith(Lb) : Lb.endsWith("/*") ? Hb === Lb.replace(/\/.*$/, "") : Vb === Lb
+         }))
+       }
+       return !0
+     }
+   },
+   6988: (bb, Lb, Qb) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L6-L7` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L21) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L6-L7)

```diff
-       d: () => uF,
-       f: () => AF
+       c: () => XL
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L9-L11` → after: `L23-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L23-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L23-L136) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L9-L11)

```diff
-     var KF = IF(1400),
-       sF = IF(1756);
-     async function AF(FF, cF) {
+     var Yb = Qb(73),
+       Vb = Qb(6997),
+       Hb = Qb.n(Vb);
+ 
+     function Sb(bb, Lb, Qb, Yb) {
+       return new(Qb || (Qb = Promise))((function(Vb, Hb) {
+         function Sb(bb) {
+           try {
+             fb(Yb.next(bb))
+           } catch (Lb) {
+             Hb(Lb)
+           }
+         }
+ 
+         function rb(bb) {
+           try {
+ ... (98 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L13` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L138-L139) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L13)

```diff
-         return await sF.d.getGame(FF, cF, !0)
+         for (;
+           (void 0 === Lb || Lb-- > 0) && !(Yb = Hb.next()).done;) Sb.push(Yb.value)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L15-L16` → after: `L141-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L141-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L141-L149) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L15-L16)

```diff
-         if ((0, sF.g)(IF)) throw IF;
-         return console.error("Failed to get game, asking again", IF), await sF.d.getGame(FF, cF, !0)
+         Vb = {
+           error: rb
+         }
+       } finally {
+         try {
+           Yb && !Yb.done && (Qb = Hb.return) && Qb.call(Hb)
+         } finally {
+           if (Vb) throw Vb.error
+         }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L19-L22` → after: `L159-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L159-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L159-L255) · [Before (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L19-L22)

```diff
-     async function uF(FF) {
-       const cF = await fetch(`${KF.clientSideServerUrls.s3Url}/${FF}`, {
-         headers: {
-           Accept: "application/json"
+     Object.create;
+     "function" === typeof SuppressedError && SuppressedError;
+     var Ab = new Map([
+       ["aac", "audio/aac"],
+       ["abw", "application/x-abiword"],
+       ["arc", "application/x-freearc"],
+       ["avif", "image/avif"],
+       ["avi", "video/x-msvideo"],
+       ["azw", "application/vnd.amazon.ebook"],
+       ["bin", "application/octet-stream"],
+       ["bmp", "image/bmp"],
+       ["bz", "application/x-bzip"],
+       ["bz2", "application/x-bzip2"],
+       ["cda", "application/x-cdf"],
+       ["csh", "application/x-csh"],
+       ["css", "text/css"],
+ ... (81 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L24-L27` → after: `L257-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L257-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L257-L268) · [Before (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L24-L27)

```diff
-       });
-       if (404 === cF.status || 403 === cF.status) return null;
-       if (!cF.ok) throw new Error(`Failed to download the texture pack (${cF.status})`);
-       return await cF.json()
+         return bb
+       }(bb);
+       if ("string" !== typeof Qb.path) {
+         var Yb = bb.webkitRelativePath;
+         Object.defineProperty(Qb, "path", {
+           value: "string" === typeof Lb ? Lb : "string" === typeof Yb && Yb.length > 0 ? Yb : bb.name,
+           writable: !1,
+           configurable: !1,
+           enumerable: !0
+         })
+       }
+       return Qb
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L29-L41` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L270) · [Before (L29-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L29-L41)

```diff
-   },
-   10986: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => kF,
-       i: () => bF,
-       m: () => oF,
-       q: () => GF,
-       u: () => QF
-     });
-     var KF = IF(727),
-       sF = IF(1434),
-       AF = IF(2063);
-     const uF = 5e3;
+     var wb = [".DS_Store", "Thumbs.db"];
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L44` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L273) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L44)

```diff
-       return FF.code !== KF.j.REQUEST_TO_MATCHMAKING || !0 === FF.debugResult.NF ? null : void 0 !== FF.debugResult.error ? (0, AF.b)(FF.debugResult.error) ? "unreachable" : null : FF.message === KF.k ? "noServer" : null
+       return "object" === typeof bb && null !== bb
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L47-L53` → after: `L276-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L276-L279) · [Before (L47-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L47-L53)

```diff
-     function bF(FF, cF) {
-       return sF.b.errorWithCode(FF, KF.j.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== cF && Number.isFinite(cF) ? {
-           retryAfterMs: cF
-         } : {}
-       })
+     function Gb(bb) {
+       return ab(bb.target.files).map((function(bb) {
+         return Fb(bb)
+       }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L57-L60` → after: `L283-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L283-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L283-L316) · [Before (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L57-L60)

```diff
-       return sF.b.errorWithCode(String(FF), KF.j.REQUEST_TO_MATCHMAKING, {
-         error: FF,
-         severity: "medium"
-       })
+       return Sb(this, void 0, void 0, (function() {
+         return rb(this, (function(Lb) {
+           switch (Lb.label) {
+             case 0:
+               return [4, Promise.all(bb.map((function(bb) {
+                 return bb.getFile()
+               })))];
+             case 1:
+               return [2, Lb.sent().map((function(bb) {
+                 return Fb(bb)
+               }))]
+           }
+         }))
+       }))
+     }
+ 
+ ... (18 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L65` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L320-L322) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L65)

```diff
-       rF.add(FF)
+       return bb.filter((function(bb) {
+         return -1 === wb.indexOf(bb.name)
+       }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L67-L69` → after: `L324-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L324-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L324-L329) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L67-L69)

```diff
-     class kF {
-       constructor(FF, cF) {
-         this.joinSignal = FF, this.onWaiting = cF, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, rF.has(FF) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
+ 
+     function ab(bb) {
+       if (null === bb) return [];
+       for (var Lb = [], Qb = 0; Qb < bb.length; Qb++) {
+         var Yb = bb[Qb];
+         Lb.push(Yb)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L71-L93` → after: `L331-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L331-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L331-L405) · [Before (L71-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L71-L93)

```diff
-       async waitToAskAgain(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         if (this.joinSignal.aborted) return "left";
-         const IF = function(FF, cF) {
-             let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-             const KF = Math.min(Math.max(FF * 2 ** cF, 2e3), 15e3);
-             return Math.round(KF * (.75 + .5 * IF()))
-           }(FF, null === cF ? this.restartWaits : this.transientWaits),
-           KF = performance.now();
-         let sF;
-         return null === cF ? (this.deadline ??= KF + 18e4, sF = this.deadline) : (this.transientDeadline ??= cF + 6e4, sF = this.transientDeadline), KF + IF > sF ? "over" : (null === cF ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, a … [truncated]
-           function(FF, cF) {
-             if (cF.aborted) return Promise.resolve(!1);
-             return new Promise((IF => {
-               const KF = () => {
-                   clearTimeout(sF), IF(!1)
- ... (7 more removed lines; see GitHub link above)
+       return Lb
+     }
+ 
+     function lb(bb) {
+       if ("function" !== typeof bb.webkitGetAsEntry) return sb(bb);
+       var Lb = bb.webkitGetAsEntry();
+       return Lb && Lb.isDirectory ? zb(Lb) : sb(bb)
+     }
+ 
+     function Nb(bb) {
+       return bb.reduce((function(bb, Lb) {
+         return mb(mb([], fb(bb), !1), fb(Array.isArray(Lb) ? Nb(Lb) : [Lb]), !1)
+       }), [])
+     }
+ 
+     function sb(bb) {
+ ... (59 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L95` → after: `L407-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L407-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L407-L429) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L95)

```diff
-           }(IF, this.joinSignal) ? "again" : "left")
+           }))]
+         }))
+       }))
+     }
+     var gb = Qb(7011);
+ 
+     function Jb(bb) {
+       return function(bb) {
+         if (Array.isArray(bb)) return jb(bb)
+       }(bb) || function(bb) {
+         if ("undefined" !== typeof Symbol && null != bb[Symbol.iterator] || null != bb["@@iterator"]) return Array.from(bb)
+       }(bb) || ob(bb) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L97-L98` → after: `L431-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L431-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L431-L441) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L97-L98)

```diff
-       placed() {
-         this.shownWaiting && this.onWaiting(!1)
+       return Qb
+     }
+ 
+     function Kb(bb) {
+       for (var Lb = 1; Lb < arguments.length; Lb++) {
+         var Qb = null != arguments[Lb] ? arguments[Lb] : {};
+         Lb % 2 ? eb(Object(Qb), !0).forEach((function(Lb) {
+           pb(bb, Lb, Qb[Lb])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : eb(Object(Qb)).forEach((function(Lb) {
+           Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
+         }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L101-L124` → after: `L445-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L445-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L445-L472) · [Before (L101-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L101-L124)

```diff
-     async function QF(FF, cF, IF) {
-       let KF = FF,
-         AF = !1;
-       for (;;) {
-         var bF;
-         if (!KF.result.isError()) return IF.placed(), KF;
-         const FF = KF.result.asError(),
-           {
-             retryAfterMs: oF,
-             ...rF
-           } = FF.debugResult,
-           GF = void 0 === oF ? iF(FF) : null;
-         if (void 0 === oF && null === GF) return KF;
-         const kF = await IF.waitToAskAgain(null !== oF && void 0 !== oF ? oF : uF, null === GF ? null : null !== (bF = KF.askedAt) && void 0 !== bF ? bF : KF.at);
-         if ("left" === kF) return null;
-         if ("over" === kF) {
- ... (8 more removed lines; see GitHub link above)
+ 
+     function pb(bb, Lb, Qb) {
+       return Lb in bb ? Object.defineProperty(bb, Lb, {
+         value: Qb,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : bb[Lb] = Qb, bb
+     }
+ 
+     function Mb(bb, Lb) {
+       return function(bb) {
+         if (Array.isArray(bb)) return bb
+       }(bb) || function(bb, Lb) {
+         var Qb = null == bb ? null : "undefined" !== typeof Symbol && bb[Symbol.iterator] || bb["@@iterator"];
+         if (null == Qb) return;
+ ... (12 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L127` → after: `L475-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L475-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L475-L485) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L127)

```diff
-         AF ||= null !== GF, KF = await cF("unreachable" === GF)
+         return Hb
+       }(bb, Lb) || ob(bb, Lb) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function ob(bb, Lb) {
+       if (bb) {
+         if ("string" === typeof bb) return jb(bb, Lb);
+         var Qb = Object.prototype.toString.call(bb).slice(8, -1);
+         return "Object" === Qb && bb.constructor && (Qb = bb.constructor.name), "Map" === Qb || "Set" === Qb ? Array.from(bb) : "Arguments" === Qb || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qb) ? jb(bb, Lb) : void 0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L130-L135` → after: `L488-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L488-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L488-L537) · [Before (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L130-L135)

```diff
-   },
-   44289: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       gamePackSource: () => sF
-     });
-     var KF = IF(6703);
+ 
+     function jb(bb, Lb) {
+       (null == Lb || Lb > bb.length) && (Lb = bb.length);
+       for (var Qb = 0, Yb = new Array(Lb); Qb < Lb; Qb++) Yb[Qb] = bb[Qb];
+       return Yb
+     }
+     var Ib = "file-invalid-type",
+       Eb = "file-too-large",
+       Ob = "file-too-small",
+       Bb = "too-many-files",
+       hb = function(bb) {
+         bb = Array.isArray(bb) && 1 === bb.length ? bb[0] : bb;
+         var Lb = Array.isArray(bb) ? "one of ".concat(bb.join(", ")) : bb;
+         return {
+           code: Ib,
+           message: "File type must be ".concat(Lb)
+ ... (34 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L138-L141` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L540) · [Before (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L138-L141)

```diff
-       return {
-         packKey: async cF => (await (0, KF.f)(FF, cF)).customTexturePackKey,
-         fetchPack: KF.d
-       }
+       return void 0 !== bb && null !== bb
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L163-L164` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L543-L544) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L163-L164)

```diff
-     function QF() {
-       if (uF.featureFlags.useTurnstile) throw new rF.TurnstilePageError
+     function Wb(bb) {
+       return "function" === typeof bb.isPropagationStopped ? bb.isPropagationStopped() : "undefined" !== typeof bb.cancelBubble && bb.cancelBubble
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L167-L170` → after: `L547-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L547-L550) · [Before (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L167-L170)

```diff
-     function YF() {
-       return (0, oF.fetchAnonymousUserContext)(!0, {
-         canPrompt: !1
-       }).catch((FF => (console.warn("the guest context didn't load", FF), null)))
+     function Db(bb) {
+       return bb.dataTransfer ? Array.prototype.some.call(bb.dataTransfer.types, (function(bb) {
+         return "Files" === bb || "application/x-moz-file" === bb
+       })) : !!bb.target && !!bb.target.files
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L172-L178` → after: `L552-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L552-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L552-L563) · [Before (L172-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L172-L178)

```diff
-     async function zF(FF, cF, IF, KF) {
-       try {
-         const sF = await IF;
-         if (null === sF) return void console.warn(`the texture pack step for ${FF} has no guest context: the pack in play stays`);
-         await cF.packForGame(FF, (0, GF.gamePackSource)(sF), KF)
-       } catch (sF) {
-         console.warn(`the texture pack step for ${FF} failed: the pack in play stays`, sF)
+ 
+     function Ub(bb) {
+       bb.preventDefault()
+     }
+ 
+     function Zb() {
+       for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
+       return function(bb) {
+         for (var Qb = arguments.length, Yb = new Array(Qb > 1 ? Qb - 1 : 0), Vb = 1; Vb < Qb; Vb++) Yb[Vb - 1] = arguments[Vb];
+         return Lb.some((function(Lb) {
+           return !Wb(bb) && Lb && Lb.apply(void 0, [bb].concat(Yb)), Wb(bb)
+         }))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L181-L212` → after: `L566-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L566-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L566-L602) · [Before (L181-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L181-L212)

```diff
-     async function BF(FF, cF, IF, KF) {
-       QF();
-       const sF = YF();
-       return await IF(((cF, IF) => zF(FF, cF, sF, IF))), RF(FF, cF, KF(), await sF)
-     }
-     let JF = null,
-       SF = null;
-     async function VF() {
-       if ((null === JF || JF.hasExpired()) && (SF ??= (0, oF.fetchAnonymousUserContext)(!0, {
-           canPrompt: !1
-         }).then((FF => {
-           JF = FF
-         })).finally((() => {
-           SF = null
-         })), await SF), null === JF) throw new Error("no guest context to post as");
-       return JF.getMetricsCookies()
- ... (16 more removed lines; see GitHub link above)
+ 
+     function nb(bb) {
+       return "audio/*" === bb || "video/*" === bb || "image/*" === bb || "text/*" === bb || /\w+\/[-+.\w]+/g.test(bb)
+     }
+ 
+     function vb(bb) {
+       return /^.*\.[\w]+$/.test(bb)
+     }
+     var Rb = ["children"],
+       db = ["open"],
+       bL = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
+       LL = ["refKey", "onChange", "onClick"];
+ 
+     function QL(bb) {
+       return function(bb) {
+         if (Array.isArray(bb)) return HL(bb)
+ ... (21 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L214-L217` → after: `L604-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L604-L606) · [Before (L214-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L214-L217)

```diff
-             const uF = await AF.d.matchmakePlayer(FF, cF, IF, (0, iF.d)(), sF);
-             oF = "gameServerHost" in uF ? KF.b.value(uF) : (0, bF.i)(uF.failReason)
-           } catch (GF) {
-             oF = (0, bF.m)(GF)
+             Sb || null == Qb.return || Qb.return()
+           } finally {
+             if (rb) throw Vb
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L219-L222` → after: `L608-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L608-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L608-L835) · [Before (L219-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L219-L222)

```diff
-           return {
-             result: oF,
-             at: performance.now(),
-             askedAt: uF
+         }
+         return Hb
+       }(bb, Lb) || VL(bb, Lb) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function VL(bb, Lb) {
+       if (bb) {
+         if ("string" === typeof bb) return HL(bb, Lb);
+         var Qb = Object.prototype.toString.call(bb).slice(8, -1);
+         return "Object" === Qb && bb.constructor && (Qb = bb.constructor.name), "Map" === Qb || "Set" === Qb ? Array.from(bb) : "Arguments" === Qb || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qb) ? HL(bb, Lb) : void 0
+       }
+     }
+ 
+     function HL(bb, Lb) {
+ ... (212 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L224-L243` → after: `L837-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L837-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L837-L1004) · [Before (L224-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L224-L243)

```diff
-         }, uF = new bF.e((new AbortController).signal, (() => {})), oF = await (0, bF.u)(await sF(!1), sF, uF);
-         if (!oF.result.isError()) return oF.result.getValue();
-         const rF = oF.result.asError(),
-           {
-             error: GF
-           } = rF.debugResult;
-         if (GF instanceof Error) throw GF;
-         if (void 0 !== GF) throw new Error(rF.message);
-         throw new Error(`matchmaking refused: ${rF.message}`)
-       }(rF, cF, FF), YF = performance.now(), zF = sF.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(GF.gameServerHost);
-       if (zF.isError()) throw new Error(`no socket URL for ${GF.gameServerHost}: ${zF.asError().message}`);
-       const BF = {
-         endpoint: zF.getValue(),
-         gameNameWithVariation: GF.gameNameWithVariation,
-         lobbyName: GF.lobbyName
-       };
- ... (4 more removed lines; see GitHub link above)
+       }), [Bb, db, Eb, VL]);
+       var SL = (0, Yb.useRef)([]),
+         AL = function(bb) {
+           Ob.current && Ob.current.contains(bb.target) || (bb.preventDefault(), SL.current = [])
+         };
+       (0, Yb.useEffect)((function() {
+         return Nb && (document.addEventListener("dragover", Ub, !1), document.addEventListener("drop", AL, !1)),
+           function() {
+             Nb && (document.removeEventListener("dragover", Ub), document.removeEventListener("drop", AL))
+           }
+       }), [Ob, Nb]), (0, Yb.useEffect)((function() {
+         return !Vb && lb && Ob.current && Ob.current.focus(),
+           function() {}
+       }), [Ob, lb, Vb]);
+       var XL = (0, Yb.useCallback)((function(bb) {
+           gb ? gb(bb) : console.error(bb)
+ ... (152 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L245-L246` → after: `L1006-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1006-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/134.js#L1006-L1111) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/134.js#L245-L246)

```diff
-         matchedAt: YF,
-         freshMs: kF.d
+         eL = function(bb) {
+           return xb ? null : JL(bb)
+         },
+         KL = function(bb) {
+           return zb ? null : JL(bb)
+         },
+         pL = function(bb) {
+           Pb && bb.stopPropagation()
+         },
+         ML = (0, Yb.useMemo)((function() {
+           return function() {
+             var bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+               Lb = bb.refKey,
+               Qb = void 0 === Lb ? "ref" : Lb,
+               Yb = bb.role,
+               Hb = bb.onKeyDown,
+ ... (90 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/135.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/135.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L7` → after: `L4-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/135.js#L4-L446) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/135.js#L4-L7)

```diff
-   6703: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => uF,
-       f: () => AF
+   7038: (bb, Lb, Qb) => {
+     function Yb(bb) {
+       return Yb = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
+         return typeof bb
+       } : function(bb) {
+         return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
+       }, Yb(bb)
+     }
+     Object.defineProperty(Lb, "__esModule", {
+       value: !0
+     }), Lb.default = void 0;
+     var Vb = Fb(Qb(1385)),
+       Hb = function(bb, Lb) {
+         if (!Lb && bb && bb.__esModule) return bb;
+         if (null === bb || "object" !== Yb(bb) && "function" !== typeof bb) return {
+           default: bb
+ ... (427 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L9-L28` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/135.js#L448-L449) · [Before (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/135.js#L9-L28)

```diff
-     var KF = IF(1400),
-       sF = IF(1756);
-     async function AF(FF, cF) {
-       try {
-         return await sF.d.getGame(FF, cF, !0)
-       } catch (IF) {
-         if ((0, sF.g)(IF)) throw IF;
-         return console.error("Failed to get game, asking again", IF), await sF.d.getGame(FF, cF, !0)
-       }
-     }
-     async function uF(FF) {
-       const cF = await fetch(`${KF.clientSideServerUrls.s3Url}/${FF}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
- ... (4 more removed lines; see GitHub link above)
+     var xb = sb;
+     Lb.default = xb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L30` → after: `L451-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L451-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/135.js#L451-L518) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/135.js#L30)

```diff
-   44289: (FF, cF, IF) => {
+   7034: (bb, Lb, Qb) => {
+     var Yb;
+     Lb.b = void 0;
+     var Vb = ((Yb = Qb(7038)) && Yb.__esModule ? Yb : {
+       default: Yb
+     }).default;
+     Lb.b = Vb
+   },
+   7054: (bb, Lb) => {
+     Object.defineProperty(Lb, "__esModule", {
+       value: !0
+     }), Lb.capitalize = function(bb) {
+       return bb.charAt(0).toUpperCase() + bb.substr(1)
+     }, Lb.clamp = function(bb, Lb, Qb) {
+       return Math.min(Math.max(bb, Lb), Qb)
+     }
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L32` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/135.js#L520) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/135.js#L32)

```diff
-       gamePackSource: () => sF
+       default: () => Pb
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L34-L36` → after: `L522-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L522-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/135.js#L522-L701) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/135.js#L34-L36)

```diff
-     var KF = IF(6703);
- 
-     function sF(FF) {
+     var Yb = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function bb(bb, Lb) {
+           var Qb = -1;
+           return bb.some((function(bb, Yb) {
+             return bb[0] === Lb && (Qb = Yb, !0)
+           })), Qb
+         }
+         return function() {
+           function Lb() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(Lb.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (164 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L38-L41` → after: `L703-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L703-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/135.js#L703-L799) · [Before (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/135.js#L38-L41)

```diff
-         packKey: async cF => (await (0, KF.f)(FF, cF)).customTexturePackKey,
-         fetchPack: KF.d
-       }
-     }
+         x: bb,
+         y: Lb,
+         width: Qb,
+         height: Yb
+       }
+     }
+     var lb = function() {
+         function bb(bb) {
+           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = ab(0, 0, 0, 0), this.target = bb
+         }
+         return bb.prototype.isActive = function() {
+           var bb = ib(this.target);
+           return this.contentRect_ = bb, bb.width !== this.broadcastWidth || bb.height !== this.broadcastHeight
+         }, bb.prototype.broadcastRect = function() {
+           var bb = this.contentRect_;
+           return this.broadcastWidth = bb.width, this.broadcastHeight = bb.height, bb
+ ... (81 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/136.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/136.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00)

#### 1. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [136];
+ export const ids = [136, 141];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L4-L54) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L4)

```diff
-   6714: (FF, cF, IF) => {
+   7e3: (bb, Lb, Qb) => {
+     var Yb = Qb(7006);
+ 
+     function Vb() {}
+ 
+     function Hb() {}
+     Hb.resetWarningCache = Vb, bb.exports = function() {
+       function bb(bb, Lb, Qb, Vb, Hb, Sb) {
+         if (Sb !== Yb) {
+           var rb = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw rb.name = "Invariant Violation", rb
+         }
+       }
+ 
+       function Lb() {
+         return bb
+ ... (35 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L6-L9` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L56-L57) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L6-L9)

```diff
-       c: () => YF,
-       g: () => tF,
-       h: () => zF,
-       i: () => VF
+       b: () => Ab,
+       c: () => mb
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L11-L21` → after: `L59-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L59-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L59-L68) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L11-L21)

```diff
-     var KF = IF(83),
-       sF = IF(6722),
-       AF = IF(5628),
-       uF = IF(1600),
-       iF = IF(4794),
-       bF = IF(1294),
-       oF = IF.n(bF),
-       rF = IF(1590),
-       GF = IF(2029),
-       kF = IF(6745),
-       QF = IF(1490);
+     var Yb = Qb(73),
+       Vb = Qb(1811),
+       Hb = Qb(1477),
+       Sb = Qb(111),
+       rb = Qb(5178),
+       fb = Qb(1569);
+ 
+     function mb() {
+       return !(0, Sb.isMobile)()
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L31` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L73-L74) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L31)

```diff
-         note: rF
+         openFolderPicker: Qb,
+         onFiles: Sb
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L34-L65` → after: `L80-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L80-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L80-L100) · [Before (L34-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L34-L65)

```diff
-         "aria-disabled": bF || void 0,
-         "data-pad-focusable": !0,
-         className: oF()("SettingBox CheckboxContainer", {
-           [iF]: iF,
-           SettingBoxDisabled: bF
-         }),
-         onClick: () => {
-           bF || IF(!KF)
-         },
-         children: [(0, QF.jsxs)("div", {
-           className: "CheckboxInputAndText",
-           children: [(0, QF.jsx)("label", {
-             className: "CheckboxClickableLabel",
-             children: (0, QF.jsx)(AF.c, {
-               className: "SettingsCheckbox",
-               checked: KF,
- ... (16 more removed lines; see GitHub link above)
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, fb.jsx)("input", {
+           ref: Fb,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(bb) {
+             const Lb = Array.from(bb.target.files);
+             bb.target.value = "", Sb(Lb)
+           }
+         }), mb() && (0, fb.jsx)(Vb.e, {
+           disabled: Lb,
+           onClick: Qb,
+           children: Ab("general:chooseFolder")
+         }), (0, fb.jsx)(Vb.e, {
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L72-L87` → after: `L124-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L124-L126) · [Before (L72-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L72-L87)

```diff
-         name: cF,
-         onChange: IF,
-         min: sF,
-         max: AF,
-         step: iF,
-         initValue: bF,
-         circleInfoText: rF,
-         format: GF,
-         className: kF,
-         padStep: YF,
-         disabled: zF = !1,
-         selectableMax: BF,
-         cappedNote: JF,
-         note: VF,
-         onChangeComplete: tF,
-         labelAction: RF
+         diagnostics: Lb,
+         more: Qb = 0,
+         t: Yb
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L89-L132` → after: `L128-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L128-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L128-L150) · [Before (L89-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L89-L132)

```diff
-       const [pF, fF] = (0, KF.useState)(bF), MF = (0, KF.useRef)(bF);
-       (0, KF.useEffect)((() => {
-         MF.current = bF, fF(bF)
-       }), [bF]);
-       const eF = void 0 !== BF && BF < AF,
-         DF = eF ? {
-           "--slider-selectable": (BF - sF) / (AF - sF)
-         } : void 0,
-         LF = eF && JF ? JF : VF,
-         CF = (0, QF.jsxs)("div", {
-           className: "SliderText",
-           children: [`${cF}: ${GF?GF(pF):pF}`, rF && (0, QF.jsx)(uF.d, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: rF
-           })]
-         });
- ... (28 more removed lines; see GitHub link above)
+       return (0, Hb.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [Lb.map(((bb, Lb) => {
+           const Qb = (0, Vb.e)(bb),
+             rb = function(bb, Lb) {
+               const Qb = (0, Vb.b)(null !== bb && void 0 !== bb ? bb : []);
+               if (0 === Qb.length) return null;
+               return Qb.map((bb => bb.map((bb => Lb(Sb[bb]))).join(", "))).join("; ")
+             }(bb.variants, Yb);
+           return (0, Hb.jsxs)("li", {
+             children: [Qb && (0, Hb.jsx)("span", {
+               className: "ShaderPackDiagnosticLocation",
+               children: Qb
+             }), bb.message, rb && (0, Hb.jsx)("span", {
+               className: "ShaderPackDiagnosticVariants",
+               children: Yb("shaderPack:onlyIn", {
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L283-L286` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L160-L161) · [Before (L283-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L283-L286)

```diff
-         options: IF,
-         value: KF,
-         onChange: sF,
-         circleInfoText: AF
+         diagnostics: Vb,
+         t: Sb
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L288-L289` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L163) · [Before (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L288-L289)

```diff
-       return (0, QF.jsxs)("div", {
-         className: "SettingBox SegmentedSettingRow",
+       return 0 === Vb.length ? null : (0, Hb.jsxs)(Hb.Fragment, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L291-L300` → after: `L165-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L165-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L165-L171) · [Before (L291-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L291-L300)

```diff
-           className: "SliderText",
-           children: [cF, AF && (0, QF.jsx)(uF.d, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: AF
-           })]
-         }), (0, QF.jsx)(iF.e, {
-           ariaLabel: cF,
-           options: IF,
-           value: KF,
-           onChange: sF
+           className: Lb,
+           children: [(0, Hb.jsx)(Yb.b, {
+             name: "triangle-exclamation"
+           }), " ", Sb(Qb)]
+         }), (0, Hb.jsx)(rb, {
+           diagnostics: Vb,
+           t: Sb
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L305-L307` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L176-L179) · [Before (L305-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L305-L307)

```diff
-   8467: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       default: () => WF
+   8620: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Tb,
+       f: () => kb
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L309-L328` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L181-L182) · [Before (L309-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L309-L328)

```diff
-     var KF = IF(83),
-       sF = IF(1786),
-       AF = IF(8377),
-       uF = IF(432),
-       iF = IF(450),
-       bF = IF(1807),
-       oF = IF(1722),
-       rF = IF(1775),
-       GF = IF(1714),
-       kF = IF(1600),
-       QF = IF(1878),
-       YF = IF(4070),
-       zF = IF(4198),
-       BF = IF(5881),
-       JF = IF(1316),
-       SF = IF(1756),
- ... (4 more removed lines; see GitHub link above)
+     var Yb = Qb(73),
+       Vb = Qb(1385),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L330-L336` → after: `L184-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L184-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L184-L192) · [Before (L330-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L330-L336)

```diff
-       MF = IF(1625),
-       eF = IF(1590),
-       DF = IF(8373),
-       LF = IF(1490);
-     const CF = (0, KF.lazy)((() => Promise.all([IF.e(130), IF.e(99), IF.e(158), IF.e(156), IF.e(137)]).then((() => IF(8402))).then((FF => ({
-       default: FF.ShaderPackPublishForm
-     })))));
+       Sb = Qb(6988),
+       rb = Qb(1821),
+       fb = Qb(1729),
+       mb = Qb(1477),
+       Ab = Qb(8628),
+       Fb = Qb(5238),
+       wb = Qb(7066),
+       Xb = Qb(7070),
+       Gb = Qb(1569);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L340-L342` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L196-L198) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L340-L342)

```diff
-         details: cF,
-         owner: IF,
-         onChanged: sF
+         busy: Lb,
+         disabled: Qb,
+         onFiles: Yb
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L346-L477` → after: `L202-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L202-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L202-L234) · [Before (L346-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L346-L477)

```diff
-       } = (0, tF.F)(), iF = (0, rF.useNavigatePreserveSearch)(), {
-         userContext: bF
-       } = (0, JF.e)(), [kF, QF] = (0, KF.useState)(!1), [YF, zF] = (0, KF.useState)(null), [BF, VF] = (0, KF.useState)(!1), {
-         packId: RF,
-         name: pF,
-         description: xF,
-         live: aF
-       } = cF;
-       async function qF(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF;
-         QF(!0), zF(null);
-         try {
-           await FF(), cF()
-         } catch (IF) {
-           console.error("Failed to change a shader pack", IF), zF((0, DF.v)(IF, uF, "shaderPackListing:ownerActionFailed"))
-         } finally {
- ... (116 more removed lines; see GitHub link above)
+       } = (0, mb.F)(), {
+         getRootProps: Ab,
+         getInputProps: Fb,
+         isDragActive: wb,
+         open: Tb
+       } = (0, Sb.c)({
+         onDrop: Yb,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: Qb
+       });
+       return (0, Gb.jsxs)("div", {
+         ...Ab({
+           className: Hb()("ShaderPackDropZone", {
+             ActiveDrag: wb,
+ ... (17 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L479-L484` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L236-L237) · [Before (L479-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L479-L484)

```diff
-             onClick: () => {
-               qF((() => SF.d.setShaderPackBanned(bF, RF, !IF.isBanned)))
-             },
-             children: [(0, LF.jsx)(MF.b, {
-               name: IF.isBanned ? "circle-check" : "ban"
-             }), " ", IF.isBanned ? "Unban" : "Ban"]
+             openFolderPicker: Tb,
+             onFiles: Yb
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L516-L581` → after: `L246-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L246-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L246-L260) · [Before (L516-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L516-L581)

```diff
-       } = (0, tF.F)(), [sF] = (0, XF.k)(), [uF, iF] = (0, KF.useState)(sF), [bF, oF] = (0, KF.useState)(!1), [rF, GF] = (0, KF.useState)(!1), {
-         s3Url: kF
-       } = dF.clientSideServerUrls, {
-         width: QF,
-         height: YF
-       } = AF.w.large, zF = (0, AF.z)(kF, cF, uF, "large"), {
-         renderVersion: BF
-       } = cF;
-       return (0, LF.jsxs)("div", {
-         className: "ShaderPackPreviews",
-         children: [(0, LF.jsx)(lF.e, {
-           selected: uF,
-           onSelect: FF => {
-             iF(FF), oF(!1)
-           },
-           imageUrl: FF => (0, AF.z)(kF, cF, FF, "thumb")
- ... (50 more removed lines; see GitHub link above)
+       } = (0, mb.F)(), [Qb, Vb] = (0, Yb.useState)(!1), [Hb, Sb] = (0, Yb.useState)(null), rb = (0, Yb.useRef)(!1);
+       return {
+         loading: Qb,
+         error: Hb,
+         setError: Sb,
+         onFiles: async function(Qb) {
+           if (!rb.current) {
+             rb.current = !0, Vb(!0), Sb(null);
+             try {
+               await bb(await (0, Ab.d)(Qb))
+             } catch (Yb) {
+               Yb instanceof Fb.e ? Sb((0, wb.i)(Lb, Yb.translationKey, Yb.params)) : (console.error("Failed to load the shader pack", Yb), Sb(Lb("shaderPack:unexpectedError")))
+             } finally {
+               rb.current = !1, Vb(!1)
+             }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L583-L584` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L262-L263) · [Before (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L583-L584)

```diff
-         })]
-       })
+         }
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L587-L618` → after: `L275-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L275-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L275-L279) · [Before (L587-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L587-L618)

```diff
-     function OF(FF) {
-       let {
-         fullUrl: cF,
-         largeUrl: IF,
-         alt: sF,
-         onClose: AF
-       } = FF;
-       const uF = (0, KF.useRef)(null);
-       return (0, PF.u)("popup", uF, AF), (0, KF.useEffect)((() => {
-         function FF(FF) {
-           "Escape" === FF.key && (FF.stopPropagation(), AF())
-         }
-         return window.addEventListener("keydown", FF, !0), () => {
-           window.removeEventListener("keydown", FF, !0)
-         }
-       }), [AF]), (0, aF.createPortal)((0, LF.jsxs)("div", {
- ... (16 more removed lines; see GitHub link above)
+     function Hb(bb, Lb) {
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Yb = {};
+       for (const Vb in Qb) Yb[Vb] = `\0${Vb}\0`;
+       return bb(Lb, Yb).replace(/\0(\w+)\0/g, ((bb, Lb) => Qb[Lb]))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L623-L637` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L283-L284) · [Before (L623-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L623-L637)

```diff
-       let {
-         item: cF,
-         packUrl: IF,
-         baselineUrl: sF
-       } = FF;
-       const {
-         t: uF
-       } = (0, tF.F)(), [iF, bF] = (0, KF.useState)(50), oF = (0, KF.useRef)(!1), rF = (0, KF.useRef)(null), {
-         width: GF,
-         height: kF
-       } = AF.w.large;
- 
-       function QF(FF) {
-         bF((cF => (0, qF.e)(cF + FF, 0, 100)))
-       }
+       return null === bb.file ? null : bb.line > 0 ? `${bb.file}:${bb.line}` : bb.file
+     }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L639-L704` → after: `L286-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L286-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L286-L290) · [Before (L639-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L639-L704)

```diff
-       function YF(FF) {
-         const cF = FF.currentTarget.getBoundingClientRect();
-         bF((0, qF.e)((FF.clientX - cF.left) / cF.width * 100, 0, 100))
-       }
-       return (0, TF.g)(rF, {
-         adjust: FF => {
-           QF(FF * UF)
-         },
-         setFraction: FF => {
-           bF(100 * FF)
-         },
-         endDrag: () => {}
-       }), (0, LF.jsxs)("div", {
-         ref: rF,
-         className: "ShaderPackCompare",
-         "data-pad-slider": "",
- ... (50 more removed lines; see GitHub link above)
+     function rb(bb) {
+       const Lb = new Map(bb.map((bb => [fb(bb).join("."), bb])));
+       if (0 === Lb.size) return [];
+       const Qb = Ab([...Lb.values()]);
+       return 0 === Qb[0].length ? [] : Qb
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L708-L721` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L294) · [Before (L708-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L708-L721)

```diff
-       let {
-         side: cF,
-         onClick: IF,
-         children: KF
-       } = FF;
-       return (0, LF.jsx)("button", {
-         type: "button",
-         className: `ShaderPackStageButton ${cF}`,
-         onClick: IF,
-         children: (0, LF.jsx)("span", {
-           className: "ShaderPackStageButtonFace SmallTextBold",
-           children: KF
-         })
-       })
+       return Vb.map((Lb => Lb(bb)))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L723-L734` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L296) · [Before (L723-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L723-L734)

```diff
-     var nF = IF(6714),
-       ZF = IF(988),
-       jF = IF(1133),
-       NF = IF(4461);
-     const wF = {
-       compiler: "shaderPack:compilerUnavailable",
-       download: "shaderPackListing:useDownloadFailed",
-       apiVersion: "shaderPackListing:useOtherApiVersion",
-       invalid: "shaderPackListing:useInvalid",
-       errors: "shaderPackListing:useFailsHere",
-       save: "shaderPack:saveFailed"
-     };
+     const mb = Vb.map((bb => new Set(Yb.e.map(bb)).size));
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L737-L780` → after: `L299-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L299-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L299-L317) · [Before (L737-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L737-L780)

```diff
-       const {
-         userContext: cF
-       } = (0, JF.e)(), [sF, AF] = (0, KF.useState)(null), [uF, iF] = (0, KF.useState)(!1), [bF, oF] = (0, KF.useState)(!1), [rF, GF] = (0, KF.useState)(null), kF = null === FF || void 0 === FF ? void 0 : FF.packId, QF = null === FF || void 0 === FF ? void 0 : FF.sourceHash;
-       return (0, KF.useEffect)((() => {
-         if (iF(!1), GF(null), void 0 === kF) return;
-         let FF = !1;
-         return Promise.all([(0, VF.hasUsableWebGpuAdapter)(), (0, NF.i)()]).then((cF => {
-           let [IF, KF] = cF;
-           var sF;
-           FF || (AF(IF), iF((null === KF || void 0 === KF || null === (sF = KF.listing) || void 0 === sF ? void 0 : sF.packId) === kF && KF.listing.sourceHash === QF))
-         })).catch((cF => {
-           console.error("Failed to check whether this shader pack can be used", cF), FF || AF(!1)
-         })), () => {
-           FF = !0
-         }
-       }), [kF, QF]), {
- ... (28 more removed lines; see GitHub link above)
+       const Lb = Vb.map((Lb => new Set(bb.map(Lb)))),
+         Qb = Lb.reduce(((bb, Lb) => bb * Lb.size), 1),
+         Yb = Lb.every(((bb, Lb) => 1 === bb.size || bb.size === mb[Lb]));
+       if (Qb === bb.length && Yb) return [Vb.filter(((bb, Qb) => 1 === Lb[Qb].size)).map((Lb => Lb(bb[0])))];
+       let Hb = null;
+       for (let Sb = 0; Sb < Vb.length; Sb++) {
+         if (1 === Lb[Sb].size) continue;
+         const Qb = Fb(bb, Vb[Sb]).flatMap(Ab);
+         (null === Hb || Qb.length < Hb.length) && (Hb = Qb)
+       }
+       return Hb
+     }
+ 
+     function Fb(bb, Lb) {
+       const Qb = new Map;
+       for (const Vb of bb) {
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L786` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L346-L347) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L786)

```diff
-         packUse: cF
+         existing: lb,
+         onPublished: sb
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L828-L844` → after: `L354-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L354-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L354-L373) · [Before (L828-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L828-L844)

```diff
-       } = (0, JF.e)(), [kF, YF] = (0, KF.useState)(null), [zF, VF] = (0, KF.useState)(null), [RF, pF] = (0, KF.useState)(0), fF = (0, KF.useRef)(0);
- 
-       function MF() {
-         var FF;
-         null !== (FF = (0, rF.getPreviousLocation)()) && void 0 !== FF && FF.startsWith(DF.P) ? IF(-1) : IF(DF.P)
-       }(0, BF.b)(MF), (0, XF.e)(), (0, KF.useEffect)((() => {
-         if (iF || void 0 === AF) return;
-         const FF = ++fF.current;
-         VF(null), SF.d.getShaderPack(uF, AF).then((cF => {
-           fF.current === FF && YF(cF)
-         })).catch((cF => {
-           fF.current === FF && (console.error("Failed to get the shader pack", cF), YF(null), VF({
-             error: cF
-           }))
-         }))
-       }), [AF, uF, iF, RF]);
- ... (1 more removed lines; see GitHub link above)
+       } = (0, Ab.e)(), [Jb, eb] = (0, Yb.useState)(null), [Kb, pb] = (0, Yb.useState)(0), [Mb, ob] = (0, Yb.useState)(null !== (Lb = null === lb || void 0 === lb ? void 0 : lb.name) && void 0 !== Lb ? Lb : ""), jb = (0, Yb.useRef)(Mb), Ib = (0, Yb.useRef)(""), Eb = bb => {
+         jb.current = bb, ob(bb)
+       }, [Ob, Bb] = (0, Yb.useState)(null !== (Qb = null === lb || void 0 === lb ? void 0 : lb.description) && void 0 !== Qb ? Qb : ""), hb = (0, Yb.useRef)(Ob), tb = (0, Yb.useRef)(""), Cb = bb => {
+         hb.current = bb, Bb(bb)
+       }, [qb, ub] = (0, Yb.useState)(!1), {
+         loading: cb,
+         error: yb,
+         setError: Wb,
+         onFiles: Db
+       } = (0, wb.f)((async bb => {
+         const Lb = await (0, Tb.loadPageShaderPackCompiler)();
+         if (!Lb) return void Wb(zb("shaderPack:compilerUnavailable"));
+         const Qb = await (0, kb.g)(Lb, bb.files, !1);
+         if (eb({
+             pack: bb,
+             validation: Qb,
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L846-L858` → after: `L375-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L375-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L375-L386) · [Before (L846-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L846-L858)

```diff
-         },
-         CF = (null === kF || void 0 === kF ? void 0 : kF.packId) === AF ? kF : null,
-         aF = (0, XF.l)(),
-         qF = EF(null !== (FF = null === CF || void 0 === CF ? void 0 : CF.live) && void 0 !== FF ? FF : null),
-         PF = null !== CF && void 0 !== CF && CF.live ? (0, LF.jsx)(vF, {
-           item: CF.live,
-           favourites: aF,
-           packUse: qF
-         }) : null;
-       return (0, LF.jsxs)("article", {
-         className: "ShaderPackInformation AnimFadeIn",
-         children: [null !== CF && (0, LF.jsx)(QF.b, {
-           meta: (0, bF.X)(CF.name)
+         }
+       })), Ub = !gb && !Pb.isLoggedIn() && !Hb.d.offlineMode, Zb = Mb.trim(), nb = Zb.length < Vb.K, vb = null !== Jb && !1 !== (null === (Fb = Jb.validation) || void 0 === Fb ? void 0 : Fb.ok) && !cb && !nb && !Ub && !gb;
+       return (0, ab.jsxs)("div", {
+         className: "ShaderPackPublishForm",
+         children: [(0, ab.jsx)("p", {
+           className: "ShaderPackPublishIntro",
+           children: lb ? zb("shaderPackListing:uploadIntro", {
+             minutes: String(Vb.P / 6e4)
+           }) : zb("shaderPackListing:publishIntro")
+         }), (0, ab.jsx)(xb, {}), Ub && (0, ab.jsx)("div", {
+           className: "ShaderPackPublishNote Warning",
+           children: zb("shaderPackListing:publishNeedsLogin")
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L860-L869` → after: `L388-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L388-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L388-L406) · [Before (L860-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L860-L869)

```diff
-           onClick: MF,
-           children: cF("shaderPackListing:backToPacks")
-         }), null === CF && null === zF && (0, LF.jsx)("div", {
-           className: "ShaderPackInformationMessage",
-           children: (0, LF.jsx)(oF.b, {})
-         }), null !== zF && (0, LF.jsxs)("div", {
-           className: "ShaderPackInformationMessage",
-           children: [(0, DF.v)(zF.error, cF, "shaderPackListing:loadPackFailed"), (0, LF.jsx)(GF.e, {
-             onClick: eF,
-             children: cF("general:tryAgain")
+           busy: cb,
+           disabled: cb || qb,
+           onFiles: bb => {
+             eb(null), Db(bb)
+           }
+         }), Jb && (0, ab.jsxs)("div", {
+           className: "ShaderPackPublishSummary",
+           children: [(0, ab.jsx)("div", {
+             className: "ShaderPackPublishPackName",
+             children: Jb.pack.manifest.name
+           }), (0, ab.jsxs)("div", {
+             className: "ShaderPackPublishPackSize",
+             children: [zb("shaderPackListing:sizeValue", {
+               kilobytes: String((0, ib.P)(Jb.sourceBytes))
+             }), " \xb7", " ", zb("shaderPackListing:filesValue", {
+               files: String(Jb.pack.files.length)
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L871-L889` → after: `L408-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L408-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L408-L434) · [Before (L871-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L871-L889)

```diff
-         }), null !== CF && null === zF && (0, LF.jsxs)("div", {
-           className: "ShaderPackInformationBody",
-           children: [(0, LF.jsxs)("header", {
-             className: "ShaderPackInformationHeader",
-             children: [(0, LF.jsx)("h1", {
-               className: "FullyFancyText",
-               children: CF.name
-             }), PF]
-           }), CF.live && (0, LF.jsx)(HF, {
-             item: CF.live
-           }), CF.live && (0, LF.jsx)(Fc, {
-             item: CF.live,
-             ownerPreview: CF.ownerPreview,
-             bloxdhubSlug: CF.bloxdhubSlug,
-             actions: PF
-           }), CF.owner && (0, LF.jsx)(xF, {
- ... (3 more removed lines; see GitHub link above)
+         }), !lb && (0, ab.jsxs)(ab.Fragment, {
+           children: [(0, ab.jsxs)("label", {
+             className: "ShaderPackPublishField",
+             children: [(0, ab.jsx)("span", {
+               children: zb("general:name")
+             }), (0, ab.jsx)(mb.d, {
+               className: "ShaderPackPublishInput",
+               defaultValue: Mb,
+               maxLength: Vb.H,
+               onValueChange: Eb
+             }, Kb), Jb && nb && (0, ab.jsx)("span", {
+               className: "ShaderPackPublishHint",
+               children: zb("shaderPackListing:nameTooShort", {
+                 min: String(Vb.K)
+               })
+             })]
+ ... (11 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L891-L907` → after: `L436-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L436-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L436-L442) · [Before (L891-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L891-L907)

```diff
-         })]
-       })
-     }
- 
-     function vF(FF) {
-       let {
-         item: cF,
-         favourites: IF,
-         packUse: KF
-       } = FF;
-       const sF = IF.isFavourite(cF.packId);
-       return (0, LF.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [VF.featureFlags.settings.canUseShaderPacks && (0, LF.jsx)(gF, {
-           packUse: KF
-         }), (0, LF.jsx)(GF.v, {
- ... (1 more removed lines; see GitHub link above)
+         }), yb && (0, ab.jsx)("div", {
+           className: "ShaderPackPublishNote Error",
+           children: yb
+         }), (0, ab.jsxs)(fb.m, {
+           className: "ShaderPackPublishButton",
+           disabled: !vb,
+           loading: qb,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L909` → after: `L444-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L444-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L444-L474) · [Before (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L909)

```diff
-             IF.toggle(cF.packId)
+             !async function() {
+               var bb;
+               if (!Jb) return;
+               const {
+                 name: Lb,
+                 description: Qb
+               } = null !== lb && void 0 !== lb ? lb : {
+                 name: Zb,
+                 description: Ob.trim()
+               }, Yb = {
+                 packId: null !== (bb = null === lb || void 0 === lb ? void 0 : lb.packId) && void 0 !== bb ? bb : null,
+                 name: Lb,
+                 description: Qb,
+                 apiVersion: Jb.pack.manifest.apiVersion,
+                 files: (0, Sb.p)(Jb.pack.files),
+                 keepCircleShadows: !0 === Jb.pack.manifest.keepCircleShadows
+ ... (15 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L911-L912` → after: `L476-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L476-L478) · [Before (L911-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L911-L912)

```diff
-           isLiked: !0 === sF,
-           isLoading: null === sF
+           children: [(0, ab.jsx)(rb.b, {
+             name: "upload"
+           }), " ", zb(lb ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L919-L922` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L486) · [Before (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L919-L922)

```diff
-         item: cF,
-         ownerPreview: IF,
-         bloxdhubSlug: KF,
-         actions: sF
+         picked: Qb
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L926-L967` → after: `L490-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L490-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L490-L503) · [Before (L926-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L926-L967)

```diff
-       } = (0, tF.F)(), bF = (0, zF.o)(), oF = null === KF ? null : (0, AF.h)(KF);
-       return (0, LF.jsxs)("div", {
-         className: "ShaderPackFacts",
-         children: [cF.description && (0, LF.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: cF.description
-         }), (0, LF.jsxs)("div", {
-           className: "ShaderPackFeatureList",
-           children: [(null !== IF || null !== oF) && (0, LF.jsx)("div", {
-             className: "ShaderPackAuthor",
-             children: null !== IF ? (0, LF.jsxs)(LF.Fragment, {
-               children: [(0, LF.jsx)(YF.f, {
-                 playerSocialPreview: IF,
-                 showLocation: !1,
-                 linkToProfile: !0
-               }), null !== oF && (0, LF.jsx)("a", {
- ... (26 more removed lines; see GitHub link above)
+       } = (0, Gb.F)(), {
+         validation: Vb
+       } = Qb;
+       if (null === Vb) return (0, ab.jsx)("div", {
+         className: "ShaderPackPublishNote",
+         children: Yb("shaderPackListing:publishUnchecked")
+       });
+       if (!Vb.ok) {
+         const {
+           forWarnings: bb,
+           errors: Lb,
+           warnings: Qb
+         } = (0, kb.c)(Vb);
+         return (0, ab.jsxs)(ab.Fragment, {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L969-L1003` → after: `L505-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L505-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L505-L517) · [Before (L969-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L969-L1003)

```diff
-             children: [(0, LF.jsx)("dt", {
-               children: iF("shaderPackListing:downloads")
-             }), (0, LF.jsx)("dd", {
-               children: (0, uF.N)(cF.downloads)
-             })]
-           }), (0, LF.jsx)(cc, {
-             label: iF("shaderPackListing:updated"),
-             time: cF.listedUpdatedAt,
-             now: bF
-           }), (0, LF.jsx)(cc, {
-             label: iF("shaderPackListing:created"),
-             time: cF.publishedAt,
-             now: bF
-           }), null !== cF.gpuCost && (0, LF.jsxs)("div", {
-             children: [(0, LF.jsx)("dt", {
-               children: iF("shaderPackListing:lag")
- ... (19 more removed lines; see GitHub link above)
+             className: "ShaderPackPublishNote Error",
+             children: [(0, ab.jsx)(rb.b, {
+               name: "triangle-exclamation"
+             }), " ", Yb(bb ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
+           }), (0, ab.jsx)(Fb.d, {
+             diagnostics: Lb,
+             more: Vb.moreErrors,
+             t: Yb
+           }), (0, ab.jsx)(Fb.e, {
+             className: "ShaderPackPublishNote Warning",
+             label: "shaderPack:notEveryBrowser",
+             diagnostics: Qb,
+             t: Yb
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1026-L1034` → after: `L521-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L521-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L521-L537) · [Before (L1026-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L1026-L1034)

```diff
-       return (0, LF.jsx)(kF.h, {
-         tooltipInner: uF.toLocaleString(),
-         children: (0, LF.jsxs)("div", {
-           children: [(0, LF.jsx)("dt", {
-             children: cF
-           }), (0, LF.jsx)("dd", {
-             children: bF
-           })]
-         })
+       return (0, ab.jsxs)(ab.Fragment, {
+         children: [(0, ab.jsxs)("div", {
+           className: "ShaderPackPublishNote Ready",
+           children: [(0, ab.jsx)(rb.b, {
+             name: "circle-check"
+           }), " ", Yb("shaderPackListing:publishReady")]
+         }), (0, ab.jsx)(Fb.e, {
+           className: "ShaderPackPublishNote Warning",
+           label: "shaderPack:offInStrict",
+           diagnostics: Vb.offInStrict,
+           t: Yb
+         }), (0, ab.jsx)(Fb.e, {
+           className: "ShaderPackPublishNote Warning",
+           label: "shaderPack:notEveryBrowser",
+           diagnostics: null !== (Lb = Vb.warnings) && void 0 !== Lb ? Lb : [],
+           t: Yb
+ ... (1 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1037-L1045` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L540) · [Before (L1037-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L1037-L1045)

```diff
-   },
-   8382: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => iF
-     });
-     var KF = IF(1294),
-       sF = IF.n(KF),
-       AF = IF(1393),
-       uF = IF(1490);
+     const sb = "\0";
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1047-L1051` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L542) · [Before (L1047-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L1047-L1051)

```diff
-     function iF(FF) {
-       let {
-         item: cF,
-         className: IF
-       } = FF;
+     function xb() {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1054-L1060` → after: `L545-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L545-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L545-L557) · [Before (L1054-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L1054-L1060)

```diff
-       } = (0, AF.F)();
-       return null === cF.renderId || cF.previewsOutdated ? (0, uF.jsx)("div", {
-         className: sF()("ShaderPackPreviewsNotice", IF),
-         children: (0, uF.jsx)("span", {
-           children: KF(null === cF.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       } = (0, Gb.F)(), [Lb, Qb] = bb("shaderPackListing:bloxdhubHelp", {
+         site: sb
+       }).split(sb);
+       return (0, ab.jsxs)("p", {
+         className: "ShaderPackPublishIntro",
+         children: [Lb, (0, ab.jsx)("a", {
+           className: "ShaderPackPublishLink",
+           href: Vb.g,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: Vb.c
+         }), Qb]
+       })
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1063-L1065` → after: `L560-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L560-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L560-L562) · [Before (L1063-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L1063-L1065)

```diff
-   8396: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => oF
+   8602: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => Ab
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1067-L1072` → after: `L564-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L564-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L564-L570) · [Before (L1067-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L1067-L1072)

```diff
-     var KF = IF(1294),
-       sF = IF.n(KF),
-       AF = IF(8377),
-       uF = IF(1393),
-       iF = IF(8373),
-       bF = IF(1490);
+     var Yb = Qb(1889),
+       Vb = Qb(1811),
+       Hb = Qb(1477),
+       Sb = Qb(8610),
+       rb = Qb(8588),
+       fb = Qb(8567),
+       mb = Qb(1569);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1074-L1079` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L572) · [Before (L1074-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L1074-L1079)

```diff
-     function oF(FF) {
-       let {
-         selected: cF,
-         onSelect: IF,
-         imageUrl: KF
-       } = FF;
+     function Ab() {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1082-L1092` → after: `L575-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L575-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L575-L580) · [Before (L1082-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L1082-L1092)

```diff
-       } = (0, uF.F)();
-       return (0, bF.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: AF.L.map((FF => {
-           const AF = KF(FF);
-           return (0, bF.jsxs)("button", {
-             type: "button",
-             "aria-pressed": FF === cF,
-             className: sF()("ShaderPackViewOption", {
-               Selected: FF === cF
-             }),
+       } = (0, Hb.F)(), Lb = (0, Yb.useNavigatePreserveSearch)();
+       return (0, rb.e)(), (0, mb.jsxs)("div", {
+         className: "ShaderPackPublishPage AnimFadeIn",
+         children: [(0, mb.jsx)("div", {
+           className: "ShaderPackPublishBack",
+           children: (0, mb.jsx)(Vb.c, {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1094` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L582) · [Before (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L1094)

```diff
-               IF(FF)
+               Lb(fb.T)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1096-L1106` → after: `L584-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L584-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/136.js#L584-L596) · [Before (L1096-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/136.js#L1096-L1106)

```diff
-             children: [null !== AF && (0, bF.jsx)("img", {
-               src: AF,
-               alt: "",
-               loading: "lazy",
-               draggable: !1
-             }), (0, bF.jsx)("span", {
-               className: "SmallTextBold",
-               children: oF(iF.Y[FF])
-             })]
-           }, FF)
-         }))
+             children: bb("shaderPackListing:backToPacks")
+           })
+         }), (0, mb.jsx)("h1", {
+           className: "ShaderPackPublishTitle",
+           children: bb("shaderPackListing:publishTitle")
+         }), (0, mb.jsx)(Sb.ShaderPackPublishForm, {
+           existing: null,
+           onPublished: bb => {
+             Lb((0, fb.Y)(bb.packId), {
+               replace: !0
+             })
+           }
+         })]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/137.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/137.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [137];
+ export const ids = [137, 196];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L4-L7)

```diff
-   6758: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => rF,
-       d: () => oF
+   11140: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => ZL
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L9-L14` → after: `L8-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L8-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L8-L54) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L9-L14)

```diff
-     var KF = IF(83),
-       sF = IF(1714),
-       AF = IF(1393),
-       uF = IF(120),
-       iF = IF(4950),
-       bF = IF(1490);
+     var Yb = Qb(1905),
+       Vb = Qb(23),
+       Hb = Qb(6291),
+       Sb = Qb(73),
+       rb = Qb(1804);
+     var fb = Qb(2415),
+       mb = Qb(1889),
+       Ab = Qb(1694),
+       Fb = Qb(1477),
+       wb = Qb(11147),
+       Xb = Qb(11149),
+       Gb = Qb(11154),
+       Tb = Qb(6168),
+       kb = Qb(725),
+       ib = Qb(1403),
+       ab = Qb(1469),
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L17` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L57-L59) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L17)

```diff
-       return !(0, uF.isMobile)()
+       (0, Sb.useEffect)((() => {
+         nb.h.skipPlayWait()
+       }), [])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L22-L24` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L64-L65) · [Before (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L22-L24)

```diff
-         disabled: cF,
-         openFolderPicker: IF,
-         onFiles: uF
+         onApply: Lb,
+         onSkip: Qb
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L28-L51` → after: `L69-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L69-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L69-L90) · [Before (L28-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L28-L51)

```diff
-       } = (0, AF.F)(), GF = (0, KF.useRef)(null);
-       return (0, bF.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, bF.jsx)("input", {
-           ref: GF,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(FF) {
-             const cF = Array.from(FF.target.files);
-             FF.target.value = "", uF(cF)
-           }
-         }), oF() && (0, bF.jsx)(sF.e, {
-           disabled: cF,
-           onClick: IF,
- ... (8 more removed lines; see GitHub link above)
+       } = (0, Fb.F)();
+       return Rb(), (0, vb.jsx)(yb.g, {
+         icon: "download",
+         title: "customTexturePack:downloadTitle",
+         subtitle: (0, vb.jsxs)("div", {
+           className: "CustomTexturePackDownloaderSubtitleText",
+           children: [Yb("customTexturePack:downloadPrompt"), (0, vb.jsx)("div", {
+             className: "CustomTexturePackDownloaderWarningText",
+             children: Yb("customTexturePack:authorWarning")
+           }), (0, vb.jsx)("div", {
+             className: "CustomTexturePackDownloaderSecondaryText",
+             children: Yb("customTexturePack:existingPackSaved")
+           })]
+         }),
+         confirm: {
+           text: "general:apply",
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L74-L76` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L96-L97) · [Before (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L74-L76)

```diff
-         diagnostics: cF,
-         more: IF = 0,
-         t: KF
+         onRetry: Lb,
+         onSkip: Qb
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L78-L102` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L99-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L99-L110) · [Before (L78-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L78-L102)

```diff
-       return (0, AF.jsxs)("ul", {
-         className: "ShaderPackDiagnostics",
-         children: [cF.map(((FF, cF) => {
-           const IF = (0, sF.f)(FF),
-             iF = function(FF, cF) {
-               const IF = (0, sF.d)(null !== FF && void 0 !== FF ? FF : []);
-               if (0 === IF.length) return null;
-               return IF.map((FF => FF.map((FF => cF(uF[FF]))).join(", "))).join("; ")
-             }(FF.variants, KF);
-           return (0, AF.jsxs)("li", {
-             children: [IF && (0, AF.jsx)("span", {
-               className: "ShaderPackDiagnosticLocation",
-               children: IF
-             }), FF.message, iF && (0, AF.jsx)("span", {
-               className: "ShaderPackDiagnosticVariants",
-               children: KF("shaderPack:onlyIn", {
- ... (9 more removed lines; see GitHub link above)
+       return Rb(), (0, vb.jsx)(yb.g, {
+         icon: "face-worried",
+         title: "customTexturePack:errorTitle",
+         subtitle: "customTexturePack:checkFailed",
+         confirm: {
+           text: "general:tryAgain",
+           onClick: Lb
+         },
+         cancel: {
+           text: "customTexturePack:skip",
+           onClick: Qb
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L108-L111` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L176-L179) · [Before (L108-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L108-L111)

```diff
-         className: cF,
-         label: IF,
-         diagnostics: sF,
-         t: uF
+         schematicId: Lb,
+         texturePackKey: Qb,
+         fetched: Yb,
+         onClose: Vb
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L113-L122` → after: `L181-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L181-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L181-L730) · [Before (L113-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L113-L122)

```diff
-       return 0 === sF.length ? null : (0, AF.jsxs)(AF.Fragment, {
-         children: [(0, AF.jsxs)("div", {
-           className: cF,
-           children: [(0, AF.jsx)(KF.b, {
-             name: "triangle-exclamation"
-           }), " ", uF(IF)]
-         }), (0, AF.jsx)(iF, {
-           diagnostics: sF,
-           t: uF
-         })]
+       const [Hb, rb] = (0, Sb.useState)("prompt"), [fb, mb] = (0, Sb.useState)(null), Ab = (0, rL.e)();
+ 
+       function Fb() {
+         Vb()
+       }
+       return "prompt" === Hb ? (0, vb.jsx)(db, {
+         onApply: async function() {
+           rb("downloading");
+           try {
+             const bb = null !== Yb && void 0 !== Yb ? Yb : await wL(Lb, Qb);
+             if (!Ab.current) return;
+             if (!bb) return void Vb();
+             if ((0, qb.k)(bb.pack)) return void rb("refused");
+             const Hb = cb.b.toJson(),
+               Sb = cb.b.isUsingTemporaryTexturePack() ? "customGame" : "player";
+             if (cb.b.setFromJson(bb.pack, "customGame"), await cb.b.saveTemporaryTexturePack(bb.key), Ab.current) return void(0, sb.reloadBloxd)();
+ ... (534 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L126` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L734) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L126)

```diff
-   8410: (FF, cF, IF) => {
+   7019: (bb, Lb, Qb) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L128` → after: `L736-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L736-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L736-L762) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L128)

```diff
-       c: () => zF,
+       b: () => Sb,
+       f: () => Hb
+     });
+     var Yb = Qb(1484),
+       Vb = Qb(1868);
+     async function Hb(bb, Lb) {
+       try {
+         return await Vb.c.getGame(bb, Lb, !0)
+       } catch (Qb) {
+         if ((0, Vb.f)(Qb)) throw Qb;
+         return console.error("Failed to get game, asking again", Qb), await Vb.c.getGame(bb, Lb, !0)
+       }
+     }
+     async function Sb(bb) {
+       const Lb = await fetch(`${Yb.clientSideServerUrls.s3Url}/${bb}`, {
+         headers: {
+ ... (11 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L131-L142` → after: `L765-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L765-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L765-L777) · [Before (L131-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L131-L142)

```diff
-     var KF = IF(83),
-       sF = IF(1294),
-       AF = IF.n(sF),
-       uF = IF(6672),
-       iF = IF(1722),
-       bF = IF(1625),
-       oF = IF(1393),
-       rF = IF(8413),
-       GF = IF(4980),
-       kF = IF(6751),
-       QF = IF(6758),
-       YF = IF(1490);
+     var Yb = Qb(725),
+       Vb = Qb(901),
+       Hb = Qb(760),
+       Sb = Qb(1360),
+       rb = Qb(424),
+       fb = Qb(2415),
+       mb = Qb(3769),
+       Ab = Qb(1868),
+       Fb = Qb(1694),
+       wb = Qb(1403),
+       Xb = Qb(11149),
+       Gb = Qb(1889),
+       Tb = Qb(1916);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L144-L149` → after: `L779-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L779-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L779-L794) · [Before (L144-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L144-L149)

```diff
-     function zF(FF) {
-       let {
-         busy: cF,
-         disabled: IF,
-         onFiles: KF
-       } = FF;
+     function kb(bb, Lb) {
+       const Qb = !0 === Lb.debugResult.gameRefused,
+         Hb = Qb || Lb.code === Yb.m.REQUEST_TO_MATCHMAKING ? (0, Xb.m)(Lb.message) : null;
+       if (null !== Hb) return sb(bb, bb((0, Xb.s)(Hb)), bb(Xb.q[Hb])), !0;
+       if (Qb) return async function(bb) {
+         const {
+           gameNameWithVariation: Lb,
+           lobbyName: Qb,
+           shownLobbyName: Yb
+         } = fb.gameBridge.latest("connectedGame"), Vb = "classic" === Lb && (0, rb.z)(Qb) ? Yb : await (0, mb.d)(bb, Lb, Qb);
+         return "" !== Vb ? bb("general:cantJoinGame", {
+           game: Vb
+         }) : bb("general:cantJoinThisGame")
+       }(bb).then((Qb => {
+         sb(bb, Qb, Lb.message)
+       })), !0;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L151-L189` → after: `L796-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L796-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L796-L844) · [Before (L151-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L151-L189)

```diff
-         t: sF
-       } = (0, oF.F)(), {
-         getRootProps: rF,
-         getInputProps: GF,
-         isDragActive: kF,
-         open: zF
-       } = (0, uF.b)({
-         onDrop: KF,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: IF
-       });
-       return (0, YF.jsxs)("div", {
-         ...rF({
-           className: AF()("ShaderPackDropZone", {
- ... (23 more removed lines; see GitHub link above)
+         joinFailure: Sb
+       } = Lb.debugResult, Ab = "refused" === (null === Sb || void 0 === Sb ? void 0 : Sb.at) ? Sb.code : null;
+       return Ab === Vb.d.reviewLobbyEmpty.code ? (sb(bb, bb("general:cantJoinThisGame"), Vb.d.reviewLobbyEmpty.text), !0) : Ab === Vb.d.schematicNotPublished.code ? (async function(bb, Lb) {
+         const Qb = ab(),
+           Yb = await Nb(Qb);
+         if (null === Yb || Yb.gamePublished || !await async function(bb) {
+             const Lb = await wb.userContextManager.getCurrentUserContext();
+             return !Lb.playerHasRank("developer") || Lb.getPlayerName() === bb.owner.name
+           }(Yb)) return void sb(bb, bb("general:cantJoinThisGame"), Lb);
+         await lb(bb, "rocket-launch", bb("studio:gameNotPublishedTitle", {
+           game: Yb.name
+         }), bb("studio:publishInStudio"), Qb)
+       }(bb, Lb.message), !0) : (Ab === Vb.d.schematicBanned.code || Ab === Vb.d.customGameTakenDown.code) && (Nb(ab()).then((Lb => {
+         ib(bb, Lb)
+       })), !0)
+     }
+ ... (33 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L194-L210` → after: `L893-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L893-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L893-L938) · [Before (L194-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L194-L210)

```diff
-       const {
-         t: cF
-       } = (0, oF.F)(), [IF, sF] = (0, KF.useState)(!1), [AF, uF] = (0, KF.useState)(null), iF = (0, KF.useRef)(!1);
-       return {
-         loading: IF,
-         error: AF,
-         setError: uF,
-         onFiles: async function(IF) {
-           if (!iF.current) {
-             iF.current = !0, sF(!0), uF(null);
-             try {
-               await FF(await (0, rF.c)(IF))
-             } catch (KF) {
-               KF instanceof GF.e ? uF((0, kF.j)(cF, KF.translationKey, KF.params)) : (console.error("Failed to load the shader pack", KF), uF(cF("shaderPack:unexpectedError")))
-             } finally {
-               iF.current = !1, sF(!1)
- ... (1 more removed lines; see GitHub link above)
+       Sb.mark(bb)
+     }
+   },
+   11156: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Tb,
+       c: () => Gb,
+       f: () => Xb,
+       g: () => wb
+     });
+     const Yb = {
+       reason: "matchNotKept"
+     };
+     const Vb = "replays/m/",
+       Hb = "A-Za-z0-9_",
+       Sb = new RegExp(`^${Vb.replace(/\//g,"\\/")}\\d{8}\\/[${Hb}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+ ... (30 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L216` → after: `L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L952) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L216)

```diff
-   6751: (FF, cF, IF) => {
+   11163: (bb, Lb, Qb) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L218-L219` → after: `L954-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L954-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L954-L956) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L218-L219)

```diff
-       d: () => iF,
-       f: () => uF,
+       e: () => Sb,
+       g: () => mb,
+       h: () => Ab,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L222-L223` → after: `L959-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L959-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L959-L1071) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L222-L223)

```diff
-     var KF = IF(4443);
-     const sF = [FF => FF.strict ? "strict" : "nonStrict", FF => FF.program];
+     var Yb = Qb(30);
+     const Vb = 1500,
+       Hb = 1e3,
+       Sb = {
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
+         },
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
+         },
+         recordingSaved: {
+           text: "Recording saved",
+           type: "Success"
+         },
+ ... (97 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L225-L229` → after: `L1073-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1073-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L1073-L1074) · [Before (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L225-L229)

```diff
-     function AF(FF, cF) {
-       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const KF = {};
-       for (const sF in IF) KF[sF] = `\0${sF}\0`;
-       return FF(cF, KF).replace(/\0(\w+)\0/g, ((FF, cF) => IF[cF]))
+     function fb(bb) {
+       return bb instanceof Error && rb.has(bb.message) ? bb.message : void 0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L233` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L1078) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L233)

```diff
-       return null === FF.file ? null : FF.line > 0 ? `${FF.file}:${FF.line}` : FF.file
+       Yb.i.YF("hideBottomMessage", bb.text)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L237-L240` → after: `L1082-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1082-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L1082-L1088) · [Before (L237-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L237-L240)

```diff
-       const cF = new Map(FF.map((FF => [bF(FF).join("."), FF])));
-       if (0 === cF.size) return [];
-       const IF = rF([...cF.values()]);
-       return 0 === IF[0].length ? [] : IF
+       var Lb;
+       const Qb = null !== (Lb = bb.timeoutMs) && void 0 !== Lb ? Lb : "Error" === bb.type ? Vb : Hb;
+       Yb.i.YF("showBottomMessage", {
+         message: bb.text,
+         timeoutLength: Qb,
+         type: bb.type
+       })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L244` → after: `L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L1099) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L244)

```diff
-       return sF.map((cF => cF(FF)))
+       Yb = bb
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L248-L258` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L1102) · [Before (L248-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L248-L258)

```diff
-     function rF(FF) {
-       const cF = sF.map((cF => new Set(FF.map(cF)))),
-         IF = cF.reduce(((FF, cF) => FF * cF.size), 1),
-         KF = cF.every(((FF, cF) => 1 === FF.size || FF.size === oF[cF]));
-       if (IF === FF.length && KF) return [sF.filter(((FF, IF) => 1 === cF[IF].size)).map((cF => cF(FF[0])))];
-       let AF = null;
-       for (let uF = 0; uF < sF.length; uF++) {
-         if (1 === cF[uF].size) continue;
-         const IF = GF(FF, sF[uF]).flatMap(rF);
-         (null === AF || IF.length < AF.length) && (AF = IF)
-       }
+     function Hb() {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L263-L269` → after: `L1118-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1118-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L1118-L1141) · [Before (L263-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L263-L269)

```diff
-       const IF = new Map;
-       for (const sF of FF) {
-         var KF;
-         const FF = cF(sF);
-         IF.set(FF, [...null !== (KF = IF.get(FF)) && void 0 !== KF ? KF : [], sF])
-       }
-       return [...IF.values()]
+       return `${Lb}\n${null!==bb&&void 0!==bb?bb:""}`
+     }
+ 
+     function Sb(bb) {
+       null === bb && Vb++, Yb = bb
+     }
+ 
+     function rb() {
+       return Vb
+     }
+ 
+     function fb(bb) {
+       const Lb = Yb;
+       return Yb = null, null !== Lb && Lb.key === bb ? Lb.settled : null
+     }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L272` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L1144) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L272)

```diff
-   8402: (FF, cF, IF) => {
+   11168: (bb, Lb, Qb) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L274` → after: `L1146-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1146-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L1146-L1149) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L274)

```diff
-       ShaderPackPublishForm: () => VF
+       importClientLoad: () => Fb,
+       loadWasmPlay: () => Gb,
+       loadWasmPlayAhead: () => Tb,
+       loadWasmPreviews: () => kb
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L276-L430` → after: `L1151-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1151-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L1151-L1194) · [Before (L276-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L276-L430)

```diff
-     var KF = IF(83),
-       sF = IF(8377),
-       AF = IF(396),
-       uF = IF(4446),
-       iF = IF(1625),
-       bF = IF(1714),
-       oF = IF(1955),
-       rF = IF(1316),
-       GF = IF(8404),
-       kF = IF(8410),
-       QF = IF(1756),
-       YF = IF(1393),
-       zF = IF(8422),
-       BF = IF(8449),
-       JF = IF(8373),
-       SF = IF(1490);
- ... (139 more removed lines; see GitHub link above)
+     var Yb = Qb(5228),
+       Vb = Qb(2856),
+       Hb = Qb(2725),
+       Sb = Qb(6271),
+       rb = Qb(4551),
+       fb = Qb(6297),
+       mb = Qb(11171);
+     let Ab = null;
+ 
+     function Fb() {
+       return Promise.all([Qb.e(100), Qb.e(119), Qb.e(147), Qb.e(269), Qb.e(164), Qb.e(165), Qb.e(274), Qb.e(79)]).then((() => Qb(44847)))
+     }
+ 
+     function wb() {
+       return Promise.all([Qb.e(96), Qb.e(100), Qb.e(119), Qb.e(147), Qb.e(269), Qb.e(164), Qb.e(165), Qb.e(244), Qb.e(193), Qb.e(307), Qb.e(118), Qb.e(274), Qb.e(258), Qb.e(342), Qb.e(84)]).then((() => Qb(44865)))
+     }
+ ... (28 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L434-L437` → after: `L1210-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1210-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L1210-L1221) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L434-L437)

```diff
-       var cF;
-       let {
-         picked: IF
-       } = FF;
+       return !0 !== bb.Hb && !(0, rb.d)(bb.error)
+     }
+ 
+     function Ab(bb) {
+       const Lb = bb.asError(),
+         {
+           debugResult: Qb
+         } = Lb;
+       if (fb.has(Qb) || !mb(Qb)) return;
+       fb.add(Qb), console.log("Failed to join lobby:", Lb.message);
+       const rb = "timedOut" === Qb.gameServerUnreachable;
+       (0, Vb.reportClientError)("matchmake_failed", Lb.message, rb ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : Yb.m[Lb.code]);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L439-L441` → after: `L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L1223) · [Before (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L439-L441)

```diff
-         t: KF
-       } = (0, YF.F)(), {
-         validation: sF
+         error: Ab
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L443-L469` → after: `L1225-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1225-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L1225-L1227) · [Before (L443-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L443-L469)

```diff
-       if (null === sF) return (0, SF.jsx)("div", {
-         className: "ShaderPackPublishNote",
-         children: KF("shaderPackListing:publishUnchecked")
-       });
-       if (!sF.ok) {
-         const {
-           forWarnings: FF,
-           errors: cF,
-           warnings: IF
-         } = (0, BF.d)(sF);
-         return (0, SF.jsxs)(SF.Fragment, {
-           children: [(0, SF.jsxs)("div", {
-             className: "ShaderPackPublishNote Error",
-             children: [(0, SF.jsx)(iF.b, {
-               name: "triangle-exclamation"
-             }), " ", KF(FF ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
- ... (11 more removed lines; see GitHub link above)
+       if (Ab instanceof Hb.m && "default" !== Ab.packSource) {
+         const bb = (0, Sb.e)("js", "game" === Ab.packSource ? "game" : "page", (0, Sb.f)(Ab));
+         (0, Vb.reportClientError)("texture_pack", Ab, bb)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L490` → after: `L1230-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1230-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L1230-L1256) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L490)

```diff
-     const RF = "\0";
+   },
+   11149: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Hb,
+       g: () => fb,
+       k: () => Sb,
+       l: () => Ab,
+       m: () => Fb,
+       q: () => Xb,
+       s: () => wb
+     });
+     var Yb = Qb(901),
+       Vb = Qb(6206);
+ 
+     function Hb(bb) {
+       return Sb(bb) === Yb.d.gameOrPluginOnPlayerAuthRejected.code
+ ... (11 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L493-L506` → after: `L1259-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1259-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/137.js#L1259-L1318) · [Before (L493-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/137.js#L493-L506)

```diff
-       const {
-         t: FF
-       } = (0, YF.F)(), [cF, IF] = FF("shaderPackListing:bloxdhubHelp", {
-         site: RF
-       }).split(RF);
-       return (0, SF.jsxs)("p", {
-         className: "ShaderPackPublishIntro",
-         children: [cF, (0, SF.jsx)("a", {
-           className: "ShaderPackPublishLink",
-           href: sF.j,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: sF.d
-         }), IF]
+       return mb++, 1 === mb ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     }
+ 
+     function Fb(bb) {
+       var Lb;
+       return null !== (Lb = Object.keys(Vb.c).find((Lb => Vb.c[Lb] === bb))) && void 0 !== Lb ? Lb : null
+     }
+ 
+     function wb(bb) {
+       return "notWhitelisted" === bb ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const Xb = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
+ ... (44 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L3)

```diff
- export const ids = [138];
+ export const ids = [138, 139];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5-L19436` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L4) · [Before (L5-L19436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L5-L19436)

```diff
-   8009: function(FF, cF, IF) {
-     var KF;
-     ! function() {
-       var sF, AF = 1e9,
-         uF = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         iF = !0,
-         bF = "[DecimalError] ",
-         oF = bF + "Invalid argument: ",
-         rF = bF + "Exponent out of range: ",
-         GF = Math.floor,
- ... (19416 more removed lines; see GitHub link above)
+   7019: (bb, Lb, Qb) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19439-L19440` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L7) · [Before (L19439-L19440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19439-L19440)

```diff
-       d: () => kF,
-       g: () => oF
+       f: () => Hb
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19442-L19470` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L9-L16) · [Before (L19442-L19470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19442-L19470)

```diff
-     IF(7169), IF(83), IF(7015);
- 
-     function KF(FF) {
-       return KF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
-         return typeof FF
-       } : function(FF) {
-         return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
-       }, KF(FF)
-     }
- 
-     function sF(FF, cF) {
-       var IF = Object.keys(FF);
-       if (Object.getOwnPropertySymbols) {
-         var KF = Object.getOwnPropertySymbols(FF);
-         cF && (KF = KF.filter((function(cF) {
-           return Object.getOwnPropertyDescriptor(FF, cF).enumerable
- ... (13 more removed lines; see GitHub link above)
+     var Yb = Qb(1484),
+       Vb = Qb(1868);
+     async function Hb(bb, Lb) {
+       try {
+         return await Vb.c.getGame(bb, Lb, !0)
+       } catch (Qb) {
+         if ((0, Vb.f)(Qb)) throw Qb;
+         return console.error("Failed to get game, asking again", Qb), await Vb.c.getGame(bb, Lb, !0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19474-L19531` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L19-L22) · [Before (L19474-L19531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19474-L19531)

```diff
- 
-     function uF(FF, cF, IF) {
-       return (cF = function(FF) {
-         var cF = function(FF, cF) {
-           if ("object" != KF(FF) || !FF) return FF;
-           var IF = FF[Symbol.toPrimitive];
-           if (void 0 !== IF) {
-             var sF = IF.call(FF, cF || "default");
-             if ("object" != KF(sF)) return sF;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === cF ? String : Number)(FF)
-         }(FF, "string");
-         return "symbol" == KF(cF) ? cF : cF + ""
-       }(cF)) in FF ? Object.defineProperty(FF, cF, {
-         value: IF,
- ... (42 more removed lines; see GitHub link above)
+     async function Sb(bb) {
+       const Lb = await fetch(`${Yb.clientSideServerUrls.s3Url}/${bb}`, {
+         headers: {
+           Accept: "application/json"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19533-L19581` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L24-L28) · [Before (L19533-L19581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19533-L19581)

```diff
-       },
-       GF = function(FF, cF) {
-         var IF = cF.startAngle,
-           KF = cF.endAngle,
-           sF = Math.floor(IF / 360),
-           AF = Math.floor(KF / 360);
-         return FF + 360 * Math.min(sF, AF)
-       },
-       kF = function(FF, cF) {
-         var IF = FF.x,
-           KF = FF.y,
-           sF = rF({
-             x: IF,
-             y: KF
-           }, cF),
-           uF = sF.radius,
- ... (33 more removed lines; see GitHub link above)
+       });
+       if (404 === Lb.status || 403 === Lb.status) return null;
+       if (!Lb.ok) throw new Error(`Failed to download the texture pack (${Lb.status})`);
+       return await Lb.json()
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19583` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L30) · [Before (L19583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19583)

```diff
-   7179: (FF, cF, IF) => {
+   11192: (bb, Lb, Qb) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19585-L19587` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L32) · [Before (L19585-L19587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19585-L19587)

```diff
-       A: () => yF,
-       D: () => xF,
-       d: () => TF,
+       c: () => wb,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19590-L19594` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L35-L36) · [Before (L19590-L19594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19590-L19594)

```diff
-       k: () => fF,
-       o: () => lF,
-       s: () => PF,
-       t: () => dF,
-       w: () => HF
+       l: () => Fb,
+       n: () => Xb
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19596-L19630` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L38-L41) · [Before (L19596-L19630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19596-L19630)

```diff
-     var KF = IF(6924),
-       sF = IF.n(KF),
-       AF = IF(7169),
-       uF = IF.n(AF),
-       iF = IF(6903),
-       bF = IF.n(iF),
-       oF = IF(7015),
-       rF = IF.n(oF),
-       GF = IF(6822),
-       kF = IF.n(GF),
-       QF = IF(83),
-       YF = IF(7181),
-       zF = IF(6901),
-       BF = IF(7198),
-       JF = IF(7202),
-       SF = ["children"],
- ... (19 more removed lines; see GitHub link above)
+     var Yb = Qb(725),
+       Vb = Qb(1513),
+       Hb = Qb(2214);
+     const Sb = 5e3;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19633-L19637` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L44) · [Before (L19633-L19637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19633-L19637)

```diff
-       return RF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
-         return typeof FF
-       } : function(FF) {
-         return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
-       }, RF(FF)
+       return bb.code !== Yb.m.REQUEST_TO_MATCHMAKING || !0 === bb.debugResult.Hb ? null : void 0 !== bb.debugResult.error ? (0, Hb.h)(bb.debugResult.error) ? "unreachable" : null : bb.message === Yb.n || bb.message === Yb.l ? "noServer" : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19669-L19675` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L48-L53) · [Before (L19669-L19675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19669-L19675)

```diff
-       var IF = [],
-         KF = [];
-       return KF = Array.isArray(cF) ? cF.map((function(FF) {
-         return fF(FF)
-       })) : [fF(cF)], DF(FF).forEach((function(FF) {
-         var cF = sF()(FF, "type.displayName") || sF()(FF, "type.name"); - 1 !== KF.indexOf(cF) && IF.push(FF)
-       })), IF
+       return Vb.d.errorWithCode(bb, Yb.m.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         ...void 0 !== Lb && Number.isFinite(Lb) ? {
+           retryAfterMs: Lb
+         } : {}
+       })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19678-L19768` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L56-L60) · [Before (L19678-L19768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19678-L19768)

```diff
-     function CF(FF, cF) {
-       var IF = LF(FF, cF);
-       return IF && IF[0]
-     }
-     var xF = function(FF) {
-         if (!FF || !FF.props) return !1;
-         var cF = FF.props,
-           IF = cF.width,
-           KF = cF.height;
-         return !(!(0, zF.x)(IF) || IF <= 0 || !(0, zF.x)(KF) || KF <= 0)
-       },
-       aF = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
-       qF = function(FF) {
-         return FF && FF.type && bF()(FF.type) && aF.indexOf(FF.type) >= 0
-       },
-       PF = function(FF) {
- ... (75 more removed lines; see GitHub link above)
+     function mb(bb) {
+       return Vb.d.errorWithCode(String(bb), Yb.m.REQUEST_TO_MATCHMAKING, {
+         error: bb,
+         severity: "medium"
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19770-L19780` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L62) · [Before (L19770-L19780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19770-L19780)

```diff
-     IF.d(cF, {
-       e: () => KF
-     })
-   },
-   8021: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => rF
-     });
-     var KF = IF(7823),
-       sF = IF(7938),
-       AF = IF(7179);
+     const Ab = new WeakSet;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19783-L19787` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L65) · [Before (L19783-L19787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19783-L19787)

```diff
-       return uF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
-         return typeof FF
-       } : function(FF) {
-         return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
-       }, uF(FF)
+       Ab.add(bb)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19789-L19796` → after: `L67-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L67-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L67-L95) · [Before (L19789-L19796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19789-L19796)

```diff
- 
-     function iF(FF, cF) {
-       var IF = Object.keys(FF);
-       if (Object.getOwnPropertySymbols) {
-         var KF = Object.getOwnPropertySymbols(FF);
-         cF && (KF = KF.filter((function(cF) {
-           return Object.getOwnPropertyDescriptor(FF, cF).enumerable
-         }))), IF.push.apply(IF, KF)
+     class wb {
+       constructor(bb, Lb) {
+         this.joinSignal = bb, this.onWaiting = Lb, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Ab.has(bb) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
+       }
+       async waitToAskAgain(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         if (this.joinSignal.aborted) return "left";
+         const Qb = function(bb, Lb) {
+             let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+             const Yb = Math.min(Math.max(bb * 2 ** Lb, 2e3), 15e3);
+             return Math.round(Yb * (.75 + .5 * Qb()))
+           }(bb, null === Lb ? this.restartWaits : this.transientWaits),
+           Yb = performance.now();
+         let Vb;
+         return null === Lb ? (this.deadline ??= Yb + 18e4, Vb = this.deadline) : (this.transientDeadline ??= Lb + 6e4, Vb = this.transientDeadline), Yb + Qb > Vb ? "over" : (null === Lb ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, a … [truncated]
+           function(bb, Lb) {
+ ... (13 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19798-L19808` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L97-L98) · [Before (L19798-L19808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19798-L19808)

```diff
-       return IF
-     }
- 
-     function bF(FF) {
-       for (var cF = 1; cF < arguments.length; cF++) {
-         var IF = null != arguments[cF] ? arguments[cF] : {};
-         cF % 2 ? iF(Object(IF), !0).forEach((function(cF) {
-           oF(FF, cF, IF[cF])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : iF(Object(IF)).forEach((function(cF) {
-           Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
-         }))
+       placed() {
+         this.shownWaiting && this.onWaiting(!1)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19812-L19846` → after: `L101-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L101-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L101-L117) · [Before (L19812-L19846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19812-L19846)

```diff
- 
-     function oF(FF, cF, IF) {
-       return (cF = function(FF) {
-         var cF = function(FF, cF) {
-           if ("object" != uF(FF) || !FF) return FF;
-           var IF = FF[Symbol.toPrimitive];
-           if (void 0 !== IF) {
-             var KF = IF.call(FF, cF || "default");
-             if ("object" != uF(KF)) return KF;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === cF ? String : Number)(FF)
-         }(FF, "string");
-         return "symbol" == uF(cF) ? cF : cF + ""
-       }(cF)) in FF ? Object.defineProperty(FF, cF, {
-         value: IF,
- ... (19 more removed lines; see GitHub link above)
+     async function Xb(bb, Lb, Qb) {
+       let Yb = bb,
+         Hb = !1;
+       for (;;) {
+         var fb;
+         if (!Yb.result.isError()) return Qb.placed(), Yb;
+         const bb = Yb.result.asError(),
+           {
+             retryAfterMs: mb,
+             ...Ab
+           } = bb.debugResult,
+           Fb = void 0 === mb ? rb(bb) : null;
+         if (void 0 === mb && null === Fb) return Yb;
+         const wb = await Qb.waitToAskAgain(null !== mb && void 0 !== mb ? mb : Sb, null === Fb ? null : null !== (fb = Yb.askedAt) && void 0 !== fb ? fb : Yb.at);
+         if ("left" === wb) return null;
+         if ("over" === wb) {
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19848-L19851` → after: `L119-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L119-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L119-L124) · [Before (L19848-L19851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19848-L19851)

```diff
-             type: oF.props.iconType || IF.props.legendType,
-             value: FF.name,
-             color: FF.fill,
-             payload: FF
+             result: Vb.d.errorWithCode(bb.message, bb.code, {
+               ...Ab,
+               serverWaitEnded: !0
+             }),
+             at: Yb.at,
+             askedAt: Yb.askedAt
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19869-L19885` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L127-L128) · [Before (L19869-L19885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19869-L19885)

```diff
-       })), bF(bF(bF({}, kF), KF.d.getWithHeight(oF, uF)), {}, {
-         payload: rF,
-         item: oF
-       })
-     }
-   },
-   7755: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => iF
-     });
-     var KF = IF(7757),
-       sF = IF.n(KF),
-       AF = IF(7015),
-       uF = IF.n(AF);
- 
-     function iF(FF, cF, IF) {
- ... (1 more removed lines; see GitHub link above)
+         Hb ||= null !== Fb, Yb = await Lb("unreachable" === Fb)
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19888-L19894` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L131-L133) · [Before (L19888-L19894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19888-L19894)

```diff
-   7202: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => rF,
-       g: () => oF,
-       i: () => iF,
-       l: () => GF,
-       o: () => kF
+   45021: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       gamePackSource: () => Vb
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19896-L19953` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L135) · [Before (L19896-L19953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19896-L19953)

```diff
-     var KF = IF(83),
-       sF = IF(6822),
-       AF = IF.n(sF);
- 
-     function uF(FF) {
-       return uF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
-         return typeof FF
-       } : function(FF) {
-         return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
-       }, uF(FF)
-     }
-     var iF = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
-       bF = ["points", "pathLength"],
-       oF = {
-         svg: ["viewBox", "children"],
-         polygon: bF,
- ... (42 more removed lines; see GitHub link above)
+     var Yb = Qb(7019);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L19956-L19982` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L138-L140) · [Before (L19956-L19982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L19956-L19982)

```diff
-       if ("object" === typeof FF && null !== FF) {
-         var cF = FF.$$typeof;
-         switch (cF) {
-           case KF:
-             switch (FF = FF.type) {
-               case AF:
-               case iF:
-               case uF:
-               case kF:
-               case QF:
-                 return FF;
-               default:
-                 switch (FF = FF && FF.$$typeof) {
-                   case rF:
-                   case oF:
-                   case GF:
- ... (11 more removed lines; see GitHub link above)
+       return {
+         packKey: async Lb => (await (0, Yb.f)(bb, Lb)).customTexturePackKey,
+         fetchPack: Yb.b
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L20012-L20015` → after: `L144-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L144-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L144-L150) · [Before (L20012-L20015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L20012-L20015)

```diff
-   7940: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => AF,
-       c: () => iF
+   58182: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       fetchGuestContext: () => Gb,
+       guestJoinTarget: () => sb,
+       guestJoinWithPack: () => kb,
+       guestPackForGame: () => Tb,
+       invalidateGuestTrafficCode: () => Nb
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L20017-L20018` → after: `L152-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L152-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L152-L161) · [Before (L20017-L20018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L20017-L20018)

```diff
-     var KF = IF(7947),
-       sF = IF(7956);
+     var Yb = Qb(1513),
+       Vb = Qb(1484),
+       Hb = Qb(1868),
+       Sb = Qb(111),
+       rb = Qb(39924),
+       fb = Qb(11192),
+       mb = Qb(1403),
+       Ab = Qb(39413),
+       Fb = Qb(45021),
+       wb = Qb(44869);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L20021-L20075` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L164) · [Before (L20021-L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L20021-L20075)

```diff
-       var FF, cF, IF = (0, sF.e)().unknown(void 0),
-         uF = IF.domain,
-         iF = IF.range,
-         bF = 0,
-         oF = 1,
-         rF = !1,
-         GF = 0,
-         kF = 0,
-         QF = .5;
- 
-       function YF() {
-         var IF = uF().length,
-           KF = oF < bF,
-           sF = KF ? oF : bF,
-           AF = KF ? bF : oF;
-         FF = (AF - sF) / Math.max(1, IF - GF + 2 * kF), rF && (FF = Math.floor(FF)), sF += (AF - sF - FF * (IF - GF)) * QF, cF = FF * (1 - GF), rF && (sF = Math.round(sF), cF = Math.round(cF));
- ... (39 more removed lines; see GitHub link above)
+       if (Sb.featureFlags.useTurnstile) throw new Ab.TurnstilePageError
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L20079-L20161` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L168-L170) · [Before (L20079-L20161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L20079-L20161)

```diff
-       return uF(AF.apply(null, arguments).paddingInner(1))
-     }
-   },
-   7947: (FF, cF, IF) => {
-     function KF(FF, cF) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(FF);
-           break;
-         default:
-           this.range(cF).domain(FF)
-       }
-       return this
-     }
- ... (67 more removed lines; see GitHub link above)
+       return (0, mb.fetchAnonymousUserContext)(!0, {
+         canPrompt: !1
+       }).catch((bb => (console.warn("the guest context didn't load", bb), null)))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L20163-L20191` → after: `L172-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L172-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L172-L178) · [Before (L20163-L20191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L20163-L20191)

```diff
- 
-     function uF(FF, cF) {
-       let {
-         _intern: IF,
-         _key: KF
-       } = FF;
-       const sF = KF(cF);
-       return IF.has(sF) && (cF = IF.get(sF), IF.delete(sF)), cF
-     }
- 
-     function iF(FF) {
-       return null !== FF && "object" === typeof FF ? FF.valueOf() : FF
-     }
-     var bF = IF(7947);
-     const oF = Symbol("implicit");
- 
- ... (13 more removed lines; see GitHub link above)
+     async function Tb(bb, Lb, Qb, Yb) {
+       try {
+         const Vb = await Qb;
+         if (null === Vb) return void console.warn(`the texture pack step for ${bb} has no guest context: the pack in play stays`);
+         await Lb.packForGame(bb, (0, Fb.gamePackSource)(Vb), Yb)
+       } catch (Vb) {
+         console.warn(`the texture pack step for ${bb} failed: the pack in play stays`, Vb)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L20206-L20214` → after: `L181-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L181-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L181-L184) · [Before (L20206-L20214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L20206-L20214)

```diff
-   },
-   8023: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => KF
-     });
-     Array.prototype.slice;
- 
-     function KF(FF) {
-       return "object" === typeof FF && "length" in FF ? FF : Array.from(FF)
+     async function kb(bb, Lb, Qb, Yb) {
+       Xb();
+       const Vb = Gb();
+       return await Qb(((Lb, Qb) => Tb(bb, Lb, Vb, Qb))), sb(bb, Lb, Yb(), await Vb)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L20216-L20221` → after: `L186-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L186-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L186-L196) · [Before (L20216-L20221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L20216-L20221)

```diff
-   },
-   7896: (FF, cF, IF) => {
-     function KF(FF) {
-       return function() {
-         return FF
-       }
+     let ib = null,
+       ab = null;
+     async function lb() {
+       if ((null === ib || ib.hasExpired()) && (ab ??= (0, mb.fetchAnonymousUserContext)(!0, {
+           canPrompt: !1
+         }).then((bb => {
+           ib = bb
+         })).finally((() => {
+           ab = null
+         })), await ab), null === ib) throw new Error("no guest context to post as");
+       return ib.getMetricsCookies()
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L20223-L20238` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L198-L200) · [Before (L20223-L20238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L20223-L20238)

```diff
-     IF.d(cF, {
-       d: () => KF
-     })
-   },
-   7902: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => oF
-     });
-     const KF = Math.PI,
-       sF = 2 * KF,
-       AF = 1e-6,
-       uF = sF - AF;
- 
-     function iF(FF) {
-       this._ += FF[0];
-       for (let cF = 1, IF = FF.length; cF < IF; ++cF) this._ += arguments[cF] + FF[cF]
+     async function Nb() {
+       var bb;
+       await (null === (bb = ib) || void 0 === bb ? void 0 : bb.invalidateTrafficCode())
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L20240-L20249` → after: `L202-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L202-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L202-L217) · [Before (L20240-L20249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L20240-L20249)

```diff
-     class bF {
-       constructor(FF) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == FF ? iF : function(FF) {
-           let cF = Math.floor(FF);
-           if (!(cF >= 0)) throw new Error(`invalid digits: ${FF}`);
-           if (cF > 15) return iF;
-           const IF = 10 ** cF;
-           return function(FF) {
-             this._ += FF[0];
-             for (let cF = 1, KF = FF.length; cF < KF; ++cF) this._ += Math.round(arguments[cF] * IF) / IF + FF[cF]
+     async function sb(bb, Lb, Qb) {
+       let Sb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       Xb();
+       const Ab = null !== Sb && void 0 !== Sb ? Sb : await (0, mb.fetchAnonymousUserContext)(!0, {
+         canPrompt: !1
+       });
+       if (ib = Ab, Ab.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
+       const Fb = await async function(bb, Lb, Qb) {
+         const Vb = async Vb => {
+           const Sb = performance.now();
+           let mb;
+           try {
+             const Sb = await Hb.c.matchmakePlayer(bb, Lb, Qb, (0, rb.b)(), Vb);
+             mb = "gameServerHost" in Sb ? Yb.d.value(Sb) : (0, fb.f)(Sb.failReason)
+           } catch (Fb) {
+             mb = (0, fb.j)(Fb)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L20251-L20338` → after: `L219-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L219-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/138.js#L219-L246) · [Before (L20251-L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/138.js#L20251-L20338)

```diff
-         }(FF)
-       }
-       moveTo(FF, cF) {
-         this._append`M${this._x0=this._x1=+FF},${this._y0=this._y1=+cF}`
-       }
-       closePath() {
-         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
-       }
-       lineTo(FF, cF) {
-         this._append`L${this._x1=+FF},${this._y1=+cF}`
-       }
-       quadraticCurveTo(FF, cF, IF, KF) {
-         this._append`Q${+FF},${+cF},${this._x1=+IF},${this._y1=+KF}`
-       }
-       bezierCurveTo(FF, cF, IF, KF, sF, AF) {
-         this._append`C${+FF},${+cF},${+IF},${+KF},${this._x1=+sF},${this._y1=+AF}`
- ... (72 more removed lines; see GitHub link above)
+           return {
+             result: mb,
+             at: performance.now(),
+             askedAt: Sb
+           }
+         }, Sb = new fb.c((new AbortController).signal, (() => {})), mb = await (0, fb.n)(await Vb(!1), Vb, Sb);
+         if (!mb.result.isError()) return mb.result.getValue();
+         const Ab = mb.result.asError(),
+           {
+             error: Fb
+           } = Ab.debugResult;
+         if (Fb instanceof Error) throw Fb;
+         if (void 0 !== Fb) throw new Error(Ab.message);
+         throw new Error(`matchmaking refused: ${Ab.message}`)
+       }(Ab, Lb, bb), Gb = performance.now(), Tb = Vb.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Fb.gameServerHost);
+       if (Tb.isError()) throw new Error(`no socket URL for ${Fb.gameServerHost}: ${Tb.asError().message}`);
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/139.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/139.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226)

#### 1. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L5-L30` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/139.js#L4-L7) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/139.js#L5-L30)

```diff
-   8244: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       Graph: () => OF,
-       debug: () => xI,
-       default: () => qI,
-       graphlib: () => AF,
-       layout: () => QI,
-       util: () => aI,
-       version: () => Ac
-     });
-     var KF = Object.defineProperty,
-       sF = (FF, cF, IF) => ((FF, cF, IF) => cF in FF ? KF(FF, cF, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: IF
- ... (10 more removed lines; see GitHub link above)
+   7019: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb,
+       f: () => Hb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L32-L606` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/139.js#L9-L11) · [Before (L32-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/139.js#L32-L606)

```diff
-     var uF = Object.defineProperty,
-       iF = (FF, cF) => {
-         for (var IF in cF) uF(FF, IF, {
-           get: cF[IF],
-           enumerable: !0
-         })
-       },
-       bF = class {
-         constructor(FF) {
-           this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () … [truncated]
-         }
-         isDirected() {
-           return this._isDirected
-         }
-         isMultigraph() {
-           return this._isMultigraph
- ... (559 more removed lines; see GitHub link above)
+     var Yb = Qb(1484),
+       Vb = Qb(1868);
+     async function Hb(bb, Lb) {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L608` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/139.js#L13) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/139.js#L608)

```diff
-         aF(FF)
+         return await Vb.c.getGame(bb, Lb, !0)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L610-L1190` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/139.js#L15-L16) · [Before (L610-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/139.js#L610-L1190)

```diff
-         if (cF instanceof xF) return !1;
-         throw cF
-       }
-       return !0
-     }
- 
-     function PF(FF, cF, IF, KF, sF) {
-       Array.isArray(cF) || (cF = [cF]);
-       let AF = cF => {
-           var IF;
-           return null != (IF = FF.isDirected() ? FF.successors(cF) : FF.neighbors(cF)) ? IF : []
-         },
-         uF = {};
-       return cF.forEach((function(cF) {
-         if (!FF.hasNode(cF)) throw new Error("Graph does not have node: " + cF);
-         sF = TF(FF, cF, "post" === IF, uF, AF, KF, sF)
- ... (565 more removed lines; see GitHub link above)
+         if ((0, Vb.f)(Qb)) throw Qb;
+         return console.error("Failed to get game, asking again", Qb), await Vb.c.getGame(bb, Lb, !0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1198-L1250` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/139.js#L19-L22) · [Before (L1198-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/139.js#L1198-L1250)

```diff
-     var yc = function(FF) {
-       let cF = function(FF) {
-           let cF = {},
-             IF = 0;
- 
-           function KF(sF) {
-             let AF = IF;
-             FF.children(sF).forEach(KF), cF[sF] = {
-               low: AF,
-               lim: IF++
-             }
-           }
-           return FF.children(Kc).forEach(KF), cF
-         }(FF),
-         IF = FF.graph();
-       if (!Array.isArray(IF.dummyChains)) return;
- ... (37 more removed lines; see GitHub link above)
+     async function Sb(bb) {
+       const Lb = await fetch(`${Yb.clientSideServerUrls.s3Url}/${bb}`, {
+         headers: {
+           Accept: "application/json"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1252-L1275` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/139.js#L24-L27) · [Before (L1252-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/139.js#L1252-L1275)

```diff
-       }))
-     };
- 
-     function lc(FF) {
-       let cF = UF(FF, "root", {}, "_root"),
-         IF = function(FF) {
-           let cF = {};
- 
-           function IF(KF, sF) {
-             let AF = FF.children(KF);
-             AF && AF.length && AF.forEach((FF => IF(FF, sF + 1))), cF[KF] = sF
-           }
-           return FF.children(Kc).forEach((FF => IF(FF, 1))), cF
-         }(FF),
-         KF = Object.values(IF),
-         sF = NF(Math.max, KF) - 1,
- ... (8 more removed lines; see GitHub link above)
+       });
+       if (404 === Lb.status || 403 === Lb.status) return null;
+       if (!Lb.ok) throw new Error(`Failed to download the texture pack (${Lb.status})`);
+       return await Lb.json()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1277-L2003` → after: `L29-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/139.js#L29-L34) · [Before (L1277-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/139.js#L1277-L2003)

```diff
- 
-     function Hc(FF, cF, IF, KF, sF, AF, uF) {
-       var iF;
-       let bF = FF.children(uF);
-       if (!bF.length) return void(uF !== cF && FF.setEdge(cF, uF, {
-         weight: 0,
-         minlen: IF
-       }));
-       let oF = ZF(FF, "_bt"),
-         rF = ZF(FF, "_bb"),
-         GF = FF.node(uF);
-       FF.setParent(oF, uF), GF.borderTop = oF, FF.setParent(rF, uF), GF.borderBottom = rF, bF.forEach((iF => {
-         var bF;
-         Hc(FF, cF, IF, KF, sF, AF, iF);
-         let GF = FF.node(iF),
-           kF = GF.borderTop ? GF.borderTop : iF,
- ... (711 more removed lines; see GitHub link above)
+   },
+   45021: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       gamePackSource: () => Vb
+     });
+     var Yb = Qb(7019);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2006-L2014` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/139.js#L37-L39) · [Before (L2006-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/139.js#L2006-L2014)

```diff
-       return zI(FF, gF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), FF
-     }
- 
-     function YI(FF, cF, IF) {
-       let KF = cF;
-       for (; void 0 !== KF;) {
-         let cF = FF.parent(KF);
-         if (cF === IF) return KF;
-         KF = cF
+       return {
+         packKey: async Lb => (await (0, Yb.f)(bb, Lb)).customTexturePackKey,
+         fetchPack: Yb.b
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/140.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/140.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4-L22` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L4) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L4-L22)

```diff
-   39697: (FF, cF, IF) => {
-     function KF(FF, cF, IF, KF) {
-       return !(IF && !FF.aimable) && (!cF || FF.gun && "head" !== KF)
-     }
- 
-     function sF(FF) {
-       return Math.max(.1 * FF, 1)
-     }
- 
-     function AF(FF, cF) {
-       return !FF && cF
-     }
-     IF.d(cF, {
-       e: () => AF,
-       f: () => sF,
-       g: () => KF
- ... (3 more removed lines; see GitHub link above)
+   7026: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L25-L69` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L7-L9) · [Before (L25-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L25-L69)

```diff
-       e: () => uF
-     });
-     let KF = null;
-     const sF = {
-         crosshairAccuracy: [],
-         turnDamageIndicators: [],
-         turnSoundCues: []
-       },
-       AF = {
-         crosshairAccuracy: FF => {
-           const cF = sF.crosshairAccuracy.at(-1);
-           cF ? cF.hook(FF) : KF = FF
-         },
-         turnDamageIndicators: FF => {
-           var cF;
-           null === (cF = sF.turnDamageIndicators.at(-1)) || void 0 === cF || cF.hook(FF)
- ... (29 more removed lines; see GitHub link above)
+       g: () => Nb,
+       j: () => Tb,
+       k: () => lb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L71-L75` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L11-L21) · [Before (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L71-L75)

```diff
-     var KF = IF(26);
- 
-     function sF(FF, cF) {
-       return FF && !cF
-     }
+     var Yb = Qb(73),
+       Vb = Qb(7034),
+       Hb = Qb(5878),
+       Sb = Qb(1710),
+       rb = Qb(4449),
+       fb = Qb(1385),
+       mb = Qb.n(fb),
+       Ab = Qb(1694),
+       Fb = Qb(2169),
+       wb = Qb(7060),
+       Xb = Qb(1569);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L77-L3319` → after: `L23-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L23-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L23-L51) · [Before (L77-L3319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L77-L3319)

```diff
-     function AF() {
-       return sF(KF.c.get("isTouchScreen"), KF.c.get("clientEscMenuOptions").touchActionButtons)
-     }
-   },
-   40804: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => GF,
-       h: () => uF
-     });
-     var KF = IF(11308),
-       sF = IF(11284),
-       AF = IF(450);
-     const uF = {
-       "Maple Door": {
-         positions: [{
-           block: "Maple Door",
- ... (3227 more removed lines; see GitHub link above)
+     function Gb(bb) {
+       let {
+         label: Lb,
+         onClick: Qb,
+         checked: Yb,
+         circleInfoText: Vb,
+         className: rb,
+         disabled: fb,
+         note: Ab
+       } = bb;
+       return (0, Xb.jsxs)("div", {
+         "aria-disabled": fb || void 0,
+         "data-pad-focusable": !0,
+         className: mb()("SettingBox CheckboxContainer", {
+           [rb]: rb,
+           SettingBoxDisabled: fb
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L3321-L3364` → after: `L53-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L53-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L53-L59) · [Before (L3321-L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L3321-L3364)

```diff
-           },
-           cF = {};
-         for (let IF = 1; IF <= 4; IF++) {
-           const sF = 1 === IF ? "" : `|meta|rot${IF}`;
-           cF[`${KF.d[0].block}${sF}`] = {
-             positions: KF.d.map((cF => {
-               let {
-                 block: KF,
-                 y: AF,
-                 z: uF
-               } = cF;
-               return {
-                 block: `${KF}${sF}`,
-                 y: AF,
-                 ...FF[IF](uF)
-               }
- ... (28 more removed lines; see GitHub link above)
+           }), (0, Xb.jsxs)("div", {
+             className: "CheckboxText",
+             children: [Lb, Vb && (0, Xb.jsx)("span", {
+               onClick: bb => bb.stopPropagation(),
+               children: (0, Xb.jsx)(Sb.c, {
+                 className: "SettingsTextInputCircleInfo",
+                 hoverInfo: Vb
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L3366-L3741` → after: `L61-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L61-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L61-L67) · [Before (L3366-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L3366-L3741)

```diff
-             }
-           FF[IF] = {
-             positions: AF
-           }
-         }
-         return FF
-       }(),
-       "Solar Panel": {
-         positions: [{
-           block: "Solar Panel",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Solar Panel SE",
-           x: 1,
- ... (360 more removed lines; see GitHub link above)
+             })]
+           })]
+         }), Ab && (0, Xb.jsx)("div", {
+           className: "SettingNote",
+           children: Ab
+         })]
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L3879-L3880` → after: `L72-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L72-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L72-L89) · [Before (L3879-L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L3879-L3880)

```diff
-         dx: cF,
-         dz: IF
+         name: Lb,
+         onChange: Qb,
+         min: Vb,
+         max: Hb,
+         step: rb,
+         initValue: fb,
+         circleInfoText: Ab,
+         format: Fb,
+         formatLabel: wb = Fb,
+         className: Gb,
+         padStep: Tb,
+         disabled: kb = !1,
+         selectableMax: ib,
+         cappedNote: lb,
+         cappedNoteOnPush: Nb = !1,
+         note: sb,
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L3882-L4620` → after: `L91-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L91-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L91-L142) · [Before (L3882-L4620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L3882-L4620)

```diff
-       return [cF, 0, IF]
-     }));
- 
-     function iF(FF) {
-       const cF = KF.g[FF];
-       return !!cF && FF !== KF.d && !cF.model && !cF.HQ && !1 !== cF.solid && !cF.aB
-     }
-     class bF {
-       constructor(FF) {
-         this.model = FF, this.reshapeOffsets = [...uF, [0, -1, 0]]
-       }
-       handles(FF) {
-         const cF = KF.g[FF];
-         return (null === cF || void 0 === cF ? void 0 : cF.model) === this.model && void 0 !== cF.attachedTop
-       }
-       affects(FF) {
- ... (723 more removed lines; see GitHub link above)
+       const [Pb, gb] = (0, Yb.useState)(fb), Jb = (0, Yb.useRef)(fb), [eb, Kb] = (0, Yb.useState)(!1);
+       (0, Yb.useEffect)((() => {
+         fb !== Jb.current && Kb(!1), Jb.current = fb, gb(fb)
+       }), [fb]), (0, Yb.useEffect)((() => {
+         Kb(!1)
+       }), [ib]);
+       const pb = void 0 !== ib && ib < Hb,
+         Mb = pb ? {
+           "--slider-selectable": (ib - Vb) / (Hb - Vb)
+         } : void 0,
+         ob = pb && lb && (!Nb || eb) ? lb : sb,
+         jb = (0, Xb.jsxs)("div", {
+           className: "SliderText",
+           children: [`${Lb}: ${wb?wb(Pb):Pb}`, Ab && (0, Xb.jsx)(Sb.c, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: Ab
+ ... (36 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4623-L4624` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L146-L148) · [Before (L4623-L4624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L4623-L4624)

```diff
-     function SF(...FF) {
-       return FF[BF[12]] = BF[0], typeof rF !== BF[16] && rF ? (new rF).decode(new GF(FF[BF[2]])) : typeof kF !== BF[16] && kF ? kF.from(FF[BF[2]]).toString("utf-8") : zF(FF[BF[2]])
+     function ib(bb) {
+       var Lb;
+       return (null !== (Lb = String(bb).split(".")[1]) && void 0 !== Lb ? Lb : "").length
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4627-L4725` → after: `L151-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L151-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L151-L196) · [Before (L4627-L4725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L4627-L4725)

```diff
-     function VF() {}
-     CF(iF = {}, bF = ["Bp<C;(6|,{]jth%~WR,0]k0ZZsedEj6PO,fGm&/okV#?+T", "HV?G%?7Xnr,8~JK7GF", "HS^(l=*#us.(fBI,pD{Cc+I>vm<", ")V)OD;SF", "gVdwmk#F", '3VGYj_ool)p_rIr=Ps/Y.&"b})9#hIv9hk0d', "&9H8ZZurXs%#]i#=L9qZQ[_XN)OKRTF77,<Gg5(Y2z)0zuxP:b_S_.`UIXJ", "jk@ZVz]~M", "j;2@Z^L?M>tGg{ … [truncated]
-       CF(FF[BF[12]] = BF[2], FF[-BF[14]] = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }], FF[BF[13]] = BF[17], FF[BF[9]] = []);
-       try {
-         CF(FF[BF[13]] = Object, FF[BF[9]][BF[24]]("".__proto__.constructor.name))
-       } catch (bF) {}
-       FF: for (FF[BF[4]] = BF[2]; FF[BF[4]] < FF[-BF[14]][BF[12]]; FF[BF[4]]++) try {
-         for (FF[BF[13]] = FF[-BF[14]][FF[BF[4]]](), FF[BF[15]] = BF[2]; FF[BF[15]] < FF[BF[9]][BF[12]]; FF[BF[15]]++)
- ... (83 more removed lines; see GitHub link above)
+     function ab(bb) {
+       let {
+         value: Lb,
+         min: Qb,
+         max: Hb,
+         step: Sb,
+         onChange: rb,
+         orientation: fb,
+         reverse: mb,
+         setIsChanging: Ab,
+         tooltip: Fb,
+         labels: Gb,
+         handleLabel: Tb,
+         format: ab,
+         onChangeStart: lb,
+         onChangeComplete: Nb,
+ ... (30 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4727-L4729` → after: `L198-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L198-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L198-L220) · [Before (L4727-L4729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L4727-L4729)

```diff
- 
-         function zF(FF) {
-           return typeof iF[FF] === BF[16] ? iF[FF] = YF(bF[FF]) : iF[FF]
+       }), []);
+       const Kb = (0, Yb.useRef)(null),
+         pb = (0, Yb.useRef)((() => {}));
+       pb.current = () => {
+         null === Ab || void 0 === Ab || Ab(!1), null === Nb || void 0 === Nb || Nb()
+       }, (0, Yb.useLayoutEffect)((() => {
+         const bb = Kb.current,
+           Lb = zb.current;
+         let Qb = !1;
+         const Yb = () => {
+             bb.state.active && bb.handleEnd()
+           },
+           Vb = bb => {
+             Qb = Array.from(bb.touches).some((bb => bb.target instanceof Node && Lb.contains(bb.target))), "touchcancel" !== bb.type || Qb || Yb()
+           },
+           Hb = () => {
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4731-L4750` → after: `L222-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L222-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L222-L237) · [Before (L4731-L4750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L4731-L4750)

```diff
- 
-         function JF(...FF) {
-           CF(FF[BF[12]] = BF[2], FF[BF[1]] = function(...cF) {
-             return CF(cF[BF[12]] = BF[0], cF[BF[0]] = []), (cF[BF[2]] === BF[0] || cF[BF[2]] >= BF[15]) && FF[BF[0]](cF[BF[0]], [], cF[BF[2]], BF[2]), cF[BF[0]]
-           }, FF[BF[0]] = function(...cF) {
-             for (cF[BF[12]] = BF[15], cF[BF[56]] = cF[BF[4]]; cF[BF[56]] < cF[BF[26]]; cF[BF[56]]++) {
-               if (cF[BF[0]].length !== cF[BF[56]]) return;
-               for (cF[BF[1]] = BF[2]; cF[BF[1]] < cF[BF[26]]; cF[BF[1]]++) FF[-BF[57]](cF[BF[0]], [cF[BF[56]], cF[BF[1]]]) && (CF(cF[BF[0]].push([cF[BF[56]], cF[BF[1]]]), FF[BF[0]](cF[BF[2]], cF[BF[0]], cF[BF[26]], cF[BF[56]] + BF[0])), cF[BF[0]].length === cF[BF[26]] && cF[BF[2] … [truncated]
-             }
-           }, FF[BF[33]] = function(...FF) {
-             for (CF(FF[BF[12]] = BF[0], FF[BF[31]] = [], FF[-BF[3]] = FF[BF[2]].length), FF[-BF[5]] = BF[2]; FF[-BF[5]] < FF[-BF[3]]; FF[-BF[5]]++)
-               for (FF[BF[31]][FF[-BF[5]]] = "", FF[BF[15]] = BF[2]; FF[BF[15]] < FF[-BF[3]]; FF[BF[15]]++) FF[BF[31]][FF[-BF[5]]] += FF[BF[2]][FF[-BF[5]]][BF[0]] === FF[BF[15]] ? "Q" : ".";
-             return FF[BF[31]]
-           }, FF[-BF[57]] = function(...FF) {
-             for (CF(FF[BF[12]] = BF[26], FF[BF[31]] = FF[BF[2]].length), FF[BF[1]] = BF[2]; FF[BF[1]] < FF[BF[31]]; FF[BF[1]]++) {
-               if (FF[BF[2]][FF[BF[1]]][BF[2]] === FF[BF[0]][BF[2]] || FF[BF[2]][FF[BF[1]]][BF[0]] === FF[BF[0]][BF[0]]) return BF[58];
- ... (4 more removed lines; see GitHub link above)
+       }), []);
+       const Mb = (0, Yb.useRef)(!1);
+       return (0, wb.g)(Pb, {
+         adjust: bb => {
+           if (xb) return;
+           const Yb = null !== sb && void 0 !== sb ? sb : Math.max(Sb, Math.round((Hb - Qb) / 20 / Sb) * Sb),
+             Vb = Jb(Lb + bb * Yb * (mb ? -1 : 1));
+           Vb !== Lb && (null === lb || void 0 === lb || lb(), rb(Vb), null === Nb || void 0 === Nb || Nb())
+         },
+         setFraction: bb => {
+           if (xb) return;
+           const Yb = Jb(Qb + (mb ? 1 - bb : bb) * (Hb - Qb));
+           Yb !== Lb && (Mb.current || (Mb.current = !0, null === lb || void 0 === lb || lb()), rb(Yb))
+         },
+         endDrag: () => {
+           Mb.current && (Mb.current = !1, null === Nb || void 0 === Nb || Nb())
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4752-L4769` → after: `L239-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L239-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L239-L253) · [Before (L4752-L4769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L4752-L4769)

```diff
-         cF(125) + "7" in VF && JF(), CF(LF(RF, tF, DF), LF(pF, DF, tF), sF()[zF(126)](fF, DF, pF));
-         const eF = sF()[zF(BF[59])](DF),
-           xF = sF()[zF(BF[60])](tF, DF) / FF[BF[6]] / eF,
-           aF = Math[zF(BF[63])](xF, BF[2]) + BF[0];
-         if (FF[BF[6]] * FF[BF[6]] < sF()[BF[61]](pF)) {
-           function qF(FF) {
-             var cF, IF, KF, sF, AF, uF, iF;
-             for (CF(cF = "" + (FF || ""), IF = cF.length, KF = [], sF = BF[2], AF = BF[2], uF = -BF[0]), iF = BF[2]; iF < IF; iF++) {
-               var bF = '&lDfALUSCqJFZd}nI~4i(+B<PuyWp^@ko[aNHX.)jE>16{vh!:GOV,%75mb#x/];c2=8K"_st0TY9g3wz$RQM*r?|`e'.indexOf(cF[iF]);
-               if (bF !== -BF[0])
-                 if (uF < BF[2]) uF = bF;
-                 else {
-                   CF(uF += bF * BF[32], sF |= uF << AF, AF += (uF & BF[34]) > BF[35] ? BF[36] : BF[37]);
-                   do {
-                     CF(KF.push(sF & BF[11]), sF >>= BF[10], AF -= BF[10])
-                   } while (AF > BF[22]);
- ... (2 more removed lines; see GitHub link above)
+       }), (0, Xb.jsx)("div", {
+         ref: zb,
+         style: {
+           display: "contents"
+         },
+         children: (0, Xb.jsx)(Vb.b, {
+           ref: Kb,
+           value: Lb,
+           min: Qb,
+           max: Hb,
+           step: Sb,
+           onChange: (bb, Lb) => {
+             if ("keydown" !== Lb.type) {
+               if ("mousemove" === Lb.type && 0 === Lb.buttons) return void Kb.current.handleEnd();
+               if (Kb.current.state.limit <= 0) return
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4771-L4775` → after: `L255-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L255-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L255-L267) · [Before (L4771-L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L4771-L4775)

```diff
-             return uF > -BF[0] && KF.push((sF | uF << AF) & BF[11]), SF(KF)
-           }
- 
-           function PF(...FF) {
-             return FF[BF[12]] = BF[0], typeof iF[FF[BF[2]]] === BF[16] ? iF[FF[BF[2]]] = qF(bF[FF[BF[2]]]) : iF[FF[BF[2]]]
+             rb(Jb(bb))
+           },
+           orientation: fb,
+           reverse: mb,
+           tooltip: Fb,
+           labels: Gb,
+           handleLabel: Tb,
+           format: ab,
+           onChangeStart: () => {
+             null === lb || void 0 === lb || lb(), null === Ab || void 0 === Ab || Ab(!0)
+           },
+           onChangeComplete: () => {
+             pb.current()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4777-L4794` → after: `L269-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L269-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L269-L282) · [Before (L4777-L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L4777-L4794)

```diff
-           sF()[PF(130)](tF, tF, pF, aF)
-         }
-         CF(FF[BF[62]] = (0, AF.w)(FF[BF[62]], 1, Math[zF(BF[63])](BF[0], Math[zF(131)](BF[2], -xF, BF[0] - eF / FF[BF[6]]))), sF()[zF(132)](tF, tF, fF))
-       }
-       const rF = MF;
-       if (CF(sF()[cF(133)](rF, tF, DF), rF[BF[0]] = BF[2], FF[-BF[8]] = sF()[cF(134)](rF)), !oF) {
-         function TF(...FF) {
-           for (CF(FF[BF[12]] = BF[0], FF[BF[0]] = 'u":*9I4CKUWj1?b)vNkZz[5OHF0(BSriqwP6slR{T78XGtmY,2J^p!%_<&fhgE~/eDx>;.dcLyo`3Q@+}$=MA|Van]#', FF[BF[26]] = "" + (FF[BF[2]] || ""), FF[BF[4]] = FF[BF[26]].length, FF[BF[9]] = [], FF[BF[6]] = BF[2], FF[BF[40]] = BF[2], FF[BF[22]] = … [truncated]
-             if (FF[BF[39]] = FF[BF[0]].indexOf(FF[BF[26]][FF[BF[64]]]), FF[BF[39]] !== -BF[0])
-               if (FF[BF[22]] < BF[2]) FF[BF[22]] = FF[BF[39]];
-               else {
-                 CF(FF[BF[22]] += FF[BF[39]] * BF[32], FF[BF[6]] |= FF[BF[22]] << FF[BF[40]], FF[BF[40]] += (FF[BF[22]] & BF[34]) > BF[35] ? BF[36] : BF[37]);
-                 do {
-                   CF(FF[BF[9]].push(FF[BF[6]] & BF[11]), FF[BF[6]] >>= BF[10], FF[BF[40]] -= BF[10])
-                 } while (FF[BF[40]] > BF[22]);
-                 FF[BF[22]] = -BF[0]
- ... (2 more removed lines; see GitHub link above)
+         })
+       })
+     }
+     async function lb() {
+       const bb = Ab.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: ""
+       });
+       !0 === await bb.getResult() && (0, Fb.reloadBloxd)()
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4796-L4798` → after: `L284-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L284-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L284-L340) · [Before (L4796-L4798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L4796-L4798)

```diff
-         function dF(FF) {
-           return typeof iF[FF] === BF[16] ? iF[FF] = TF(bF[FF]) : iF[FF]
-         }
+     function Nb(bb) {
+       let {
+         label: Lb,
+         options: Qb,
+         value: Yb,
+         onChange: Vb,
+         circleInfoText: Hb
+       } = bb;
+       return (0, Xb.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, Xb.jsxs)("div", {
+           className: "SliderText",
+           children: [Lb, Hb && (0, Xb.jsx)(Sb.c, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: Hb
+           })]
+ ... (41 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4800-L4828` → after: `L342-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L342-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L342-L366) · [Before (L4800-L4828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L4800-L4828)

```diff
-         function XF(...FF) {
-           FF[BF[12]] = BF[2];
-           const cF = require("path"),
-             {
-               version: IF
-             } = require("../../package"),
-             {
-               version: KF
-             } = require("@redacted/enterprise-plugin/package"),
-             {
-               version: sF
-             } = require("@redacted/components/package"),
-             {
-               sdkVersion: AF
-             } = require("@redacted/enterprise-plugin");
-           require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), cF.resolve(__dirname, dF(136) + function(...FF) {
- ... (13 more removed lines; see GitHub link above)
+     function pb(bb) {
+       let {
+         details: Lb,
+         owner: Qb,
+         onChanged: Vb
+       } = bb;
+       const {
+         t: Sb
+       } = (0, Nb.F)(), rb = (0, Ab.useNavigatePreserveSearch)(), {
+         userContext: fb
+       } = (0, ib.e)(), [wb, Xb] = (0, Yb.useState)(!1), [Gb, Tb] = (0, Yb.useState)(null), [kb, lb] = (0, Yb.useState)(!1), {
+         packId: sb,
+         name: xb,
+         description: pb,
+         live: Mb
+       } = Lb;
+ ... (9 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4832-L4871` → after: `L369-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L369-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L369-L512) · [Before (L4832-L4871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L4832-L4871)

```diff
-       const GF = FF[BF[8]][cF(138) + cF(139) + cF(140)],
-         kF = GF ? Math[cF(141)](GF, FF[-BF[8]]) : FF[-BF[8]];
-       sF()[cF(142) + cF(143)](rF, rF);
-       const QF = FF[BF[22]] !== BF[45] && void 0 !== FF[BF[22]] ? FF[BF[22]] : FF[BF[8]][cF(144) + cF(145) + cF(146) + cF(147)];
-       if (kF > BF[2]) {
-         function yF(...FF) {
-           for (CF(FF[BF[12]] = BF[0], FF[-BF[30]] = 'KLbkUS+GRF6i^epJEHDf=]@>dXq8cmvzO(ajC3ns7oBY}N<#%).w!hM1Z:TQP&|5"ruxlt2W/_~0AV4*g$?;{`y9,I[', FF[BF[66]] = "" + (FF[BF[2]] || ""), FF[BF[4]] = FF[BF[66]].length, FF[BF[9]] = [], FF[BF[6]] = BF[2], FF[BF[8]] = BF[2], FF[BF[67]]  … [truncated]
-             if (FF[BF[5]] = FF[-BF[30]].indexOf(FF[BF[66]][FF[BF[10]]]), FF[BF[5]] !== -BF[0])
-               if (FF[BF[67]] < BF[2]) FF[BF[67]] = FF[BF[5]];
-               else {
-                 CF(FF[BF[67]] += FF[BF[5]] * BF[32], FF[BF[6]] |= FF[BF[67]] << FF[BF[8]], FF[BF[8]] += (FF[BF[67]] & BF[34]) > BF[35] ? BF[36] : BF[37]);
-                 do {
-                   CF(FF[BF[9]].push(FF[BF[6]] & BF[11]), FF[BF[6]] >>= BF[10], FF[BF[8]] -= BF[10])
-                 } while (FF[BF[8]] > BF[22]);
-                 FF[BF[67]] = -BF[0]
-               } return FF[BF[67]] > -BF[0] && FF[BF[9]].push((FF[BF[6]] | FF[BF[67]] << FF[BF[8]]) & BF[11]), SF(FF[BF[9]])
- ... (24 more removed lines; see GitHub link above)
+       const jb = (0, Jb.s)(fb);
+       return (0, eb.jsxs)("section", {
+         className: "ShaderPackOwnerPanel",
+         children: [(0, eb.jsx)("h2", {
+           className: "ShaderPackSectionTitle",
+           children: Sb("general:manage")
+         }), (0, Jb.V)(Qb, !(null === Mb || void 0 === Mb || !Mb.renderId), Date.now(), Sb).map((bb => (0, eb.jsxs)("div", {
+           className: zb()("ShaderPackOwnerNotice", {
+             Warning: "warning" === bb.tone
+           }),
+           children: [(0, eb.jsx)(Pb.b, {
+             name: "warning" === bb.tone ? "triangle-exclamation" : "circle-info"
+           }), (0, eb.jsxs)("div", {
+             children: [bb.text, bb.detail && (0, eb.jsx)("pre", {
+               className: "ShaderPackOwnerNoticeDetail",
+               children: bb.detail
+ ... (128 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4873-L4874` → after: `L514-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L514-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L514-L585) · [Before (L4873-L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L4873-L4874)

```diff
-           function mF(...FF) {
-             return FF[BF[12]] = BF[0], typeof iF[FF[BF[2]]] === BF[16] ? iF[FF[BF[2]]] = hF(bF[FF[BF[2]]]) : iF[FF[BF[2]]]
+     function tb(bb) {
+       let {
+         item: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, Nb.F)(), [Vb] = (0, Ob.i)(), [Sb, rb] = (0, Yb.useState)(Vb), [fb, mb] = (0, Yb.useState)(!1), [Ab, Fb] = (0, Yb.useState)(!1), {
+         s3Url: wb
+       } = Eb.clientSideServerUrls, {
+         width: Xb,
+         height: Gb
+       } = Hb.w.large, Tb = (0, Hb.A)(wb, Lb, Sb, "large"), {
+         renderVersion: kb
+       } = Lb;
+       return (0, eb.jsxs)("div", {
+         className: "ShaderPackPreviews",
+ ... (56 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4877-L4880` → after: `L591-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L591-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L591-L601) · [Before (L4877-L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L4877-L4880)

```diff
-           function nF(...FF) {
-             FF[BF[12]] = BF[2]
-           }
-           lF(151) + "F" in VF && nF(), OF *= FF[BF[26]][lF(152) + mF(153)]
+     function Cb(bb) {
+       let {
+         fullUrl: Lb,
+         largeUrl: Qb,
+         alt: Vb,
+         onClose: Hb
+       } = bb;
+       const Sb = (0, Yb.useRef)(null);
+       return (0, jb.o)("popup", Sb, Hb), (0, Yb.useEffect)((() => {
+         function bb(bb) {
+           "Escape" === bb.key && (bb.stopPropagation(), Hb())
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4882-L4894` → after: `L603-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L603-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L603-L616) · [Before (L4882-L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L4882-L4894)

```diff
-         let UF = FF[BF[26]][lF(154) + lF(155) + "ss"] * kF;
-         if (kF < .3) {
-           function ZF(...FF) {
-             for (CF(FF[BF[12]] = BF[0], FF[-BF[74]] = '8HXBh^i;Tr,W49[JgS5>:M=R/62#.sw3lb]VEUmze*tnQ(`cax<y~G+pvNkuLO7@0!AK$DPC{?&_IqdfZF%1}Y)"o|j', FF[BF[26]] = "" + (FF[BF[2]] || ""), FF[BF[18]] = FF[BF[26]].length, FF[BF[73]] = [], FF[BF[33]] = BF[2], FF[BF[40]] = BF[2], FF[BF … [truncated]
-               if (FF[BF[39]] = FF[-BF[74]].indexOf(FF[BF[26]][FF[BF[10]]]), FF[BF[39]] !== -BF[0])
-                 if (FF[BF[75]] < BF[2]) FF[BF[75]] = FF[BF[39]];
-                 else {
-                   CF(FF[BF[75]] += FF[BF[39]] * BF[32], FF[BF[33]] |= FF[BF[75]] << FF[BF[40]], FF[BF[40]] += (FF[BF[75]] & BF[34]) > BF[35] ? BF[36] : BF[37]);
-                   do {
-                     CF(FF[BF[73]].push(FF[BF[33]] & BF[11]), FF[BF[33]] >>= BF[10], FF[BF[40]] -= BF[10])
-                   } while (FF[BF[40]] > BF[22]);
-                   FF[BF[75]] = -BF[0]
-                 } return FF[BF[75]] > -BF[0] && FF[BF[73]].push((FF[BF[33]] | FF[BF[75]] << FF[BF[40]]) & BF[11]), SF(FF[BF[73]])
+         return window.addEventListener("keydown", bb, !0), () => {
+           window.removeEventListener("keydown", bb, !0)
+         }
+       }), [Hb]), (0, Mb.createPortal)((0, eb.jsxs)("div", {
+         ref: Sb,
+         className: "ShaderPackFullSize",
+         onClick: Hb,
+         children: [(0, eb.jsx)("img", {
+           className: "ShaderPackFullSizeImage",
+           src: Lb,
+           alt: Vb,
+           draggable: !1,
+           style: {
+             backgroundImage: `url(${Qb})`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4897-L4899` → after: `L626-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L626-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L626-L637) · [Before (L4897-L4899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L4897-L4899)

```diff
-           function jF(...FF) {
-             return FF[BF[12]] = BF[0], typeof iF[FF[BF[2]]] === BF[16] ? iF[FF[BF[2]]] = ZF(bF[FF[BF[2]]]) : iF[FF[BF[2]]]
-           }
+     function ub(bb) {
+       let {
+         item: Lb,
+         packUrl: Qb,
+         baselineUrl: Vb
+       } = bb;
+       const {
+         t: Sb
+       } = (0, Nb.F)(), [rb, fb] = (0, Yb.useState)(50), mb = (0, Yb.useRef)(!1), Ab = (0, Yb.useRef)(null), {
+         width: Fb,
+         height: wb
+       } = Hb.w.large;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4901-L4918` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L639-L640) · [Before (L4901-L4918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L4901-L4918)

```diff
-           function NF(...FF) {
-             CF(FF[BF[12]] = BF[2], FF[BF[31]] = function(...FF) {
-               for (CF(FF[BF[12]] = BF[0], FF[BF[31]] = FF[BF[2]].length, FF[BF[26]] = [], FF[BF[18]] = BF[2], FF[BF[70]] = BF[2], FF[BF[2]].sort(((FF, cF) => FF - cF))), FF[BF[33]] = BF[2]; FF[BF[33]] < FF[BF[31]]; FF[BF[33]]++)
-                 if (!(FF[BF[33]] > BF[2] && FF[BF[2]][FF[BF[33]]] === FF[BF[2]][FF[BF[33]] - BF[0]]))
-                   for (CF(FF[BF[18]] = FF[BF[33]] + BF[0], FF[BF[70]] = FF[BF[31]] - BF[0]); FF[BF[18]] < FF[BF[70]];)
-                     if (FF[BF[2]][FF[BF[33]]] + FF[BF[2]][FF[BF[18]]] + FF[BF[2]][FF[BF[70]]] < BF[2]) FF[BF[18]]++;
-                     else if (FF[BF[2]][FF[BF[33]]] + FF[BF[2]][FF[BF[18]]] + FF[BF[2]][FF[BF[70]]] > BF[2]) FF[BF[70]]--;
-               else {
-                 for (FF[BF[26]].push([FF[BF[2]][FF[BF[33]]], FF[BF[2]][FF[BF[18]]], FF[BF[2]][FF[BF[70]]]]); FF[BF[18]] < FF[BF[70]] && FF[BF[2]][FF[BF[18]]] === FF[BF[2]][FF[BF[18]] + BF[0]];) FF[BF[18]]++;
-                 for (; FF[BF[18]] < FF[BF[70]] && FF[BF[2]][FF[BF[70]]] === FF[BF[2]][FF[BF[70]] - BF[0]];) FF[BF[70]]--;
-                 CF(FF[BF[18]]++, FF[BF[70]]--)
-               }
-               return FF[BF[26]]
-             }, console.log(FF[BF[31]]))
-           }
-           jF(156) + "K" in VF && NF(), UF *= kF
- ... (2 more removed lines; see GitHub link above)
+       function Xb(bb) {
+         fb((Lb => (0, ob.f)(Lb + bb, 0, 100)))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5024-L5044` → after: `L643-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L643-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L643-L645) · [Before (L5024-L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5024-L5044)

```diff
-     function kF(FF, cF, IF) {
-       return {
-         meshItemName: `INTERNAL_MESH_${FF}`,
-         physicsState: {
-           type: KF.n.CAR,
-           tier: cF
-         },
-         validBlockIds: "solidBlocks",
-         meshSize: 4,
-         placeSound: null,
-         seats: [{
-           role: "driver",
-           localOffset: [0, .25, -.2]
-         }],
-         settings: {
-           effect: {
- ... (5 more removed lines; see GitHub link above)
+       function Gb(bb) {
+         const Lb = bb.currentTarget.getBoundingClientRect();
+         fb((0, ob.f)((bb.clientX - Lb.left) / Lb.width * 100, 0, 100))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5046-L5248` → after: `L647-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L647-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L647-L693) · [Before (L5046-L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5046-L5248)

```diff
-     }
-     const QF = {
-         Boat: {
-           meshItemName: "INTERNAL_MESH_Boat",
-           physicsState: {
-             type: KF.n.BOAT,
-             tier: KF.g.WOOD
-           },
-           validBlockIds: [iF, bF],
-           meshSize: 1.2,
-           placeSound: "splash1"
-         },
-         "Obsidian Boat": {
-           meshItemName: "INTERNAL_MESH_Obsidian Boat",
-           physicsState: {
-             type: KF.n.BOAT,
- ... (187 more removed lines; see GitHub link above)
+       return (0, Ib.g)(Ab, {
+         adjust: bb => {
+           Xb(bb * qb)
+         },
+         setFraction: bb => {
+           fb(100 * bb)
+         },
+         endDrag: () => {}
+       }), (0, eb.jsxs)("div", {
+         ref: Ab,
+         className: "ShaderPackCompare",
+         "data-pad-slider": "",
+         "data-pad-focusable": "",
+         role: "slider",
+         tabIndex: 0,
+         "aria-label": Sb("shaderPackListing:compare"),
+ ... (31 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5250-L5258` → after: `L695-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L695-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L695-L708) · [Before (L5250-L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5250-L5258)

```diff
-         },
-         Motorcycle: kF("Motorcycle", KF.k.KART)
-       },
-       YF = Object.values(QF).map((FF => FF.meshItemName));
- 
-     function zF(FF) {
-       for (const cF of sF.d)
-         if (QF[cF].meshItemName === FF) return cF;
-       return null
+         }), (0, eb.jsx)("div", {
+           className: "ShaderPackCompareLine"
+         }), (0, eb.jsx)("img", {
+           className: "ShaderPackComparePack",
+           src: Qb,
+           width: Fb,
+           height: wb,
+           alt: "",
+           draggable: !1
+         }), (0, eb.jsx)(Bb.e, {
+           item: Lb,
+           className: "ShaderPackCompareNotice"
+         })]
+       })
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5261-L5267` → after: `L711-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L711-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L711-L725) · [Before (L5261-L5267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5261-L5267)

```diff
-     function BF(FF, cF) {
-       const IF = FF.validBlockIds;
-       if (Array.isArray(IF)) return IF.includes(cF);
-       if (cF === oF) return !1;
-       if ("solidBlocks" === IF) return !0 !== AF.g[cF].HQ;
-       if ("solidBlocksOrFluid" === IF) return !0;
-       throw new Error(`Unsupported validBlockIds for ${cF}: ${JSON.stringify(IF)}`)
+     function cb(bb) {
+       let {
+         side: Lb,
+         onClick: Qb,
+         children: Yb
+       } = bb;
+       return (0, eb.jsx)("button", {
+         type: "button",
+         className: `ShaderPackStageButton ${Lb}`,
+         onClick: Qb,
+         children: (0, eb.jsx)("span", {
+           className: "ShaderPackStageButtonFace SmallTextBold",
+           children: Yb
+         })
+       })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5270-L5389` → after: `L732-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L732-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L732-L738) · [Before (L5270-L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5270-L5389)

```diff
-         meshAttachment: {
-           size: .12,
-           offset: [0, 1.8, -.24],
-           rotation: [0, 0, 0]
-         }
-       },
-       SF = {
-         "Yellow Balloon": {
-           ...JF,
-           physicsState: {
-             type: KF.n.BALLOON,
-             tier: KF.d.YELLOW
-           }
-         },
-         "White Balloon": {
-           ...JF,
- ... (104 more removed lines; see GitHub link above)
+       compiler: "shaderPack:compilerUnavailable",
+       download: "shaderPackListing:useDownloadFailed",
+       apiVersion: "shaderPackListing:useOtherApiVersion",
+       invalid: "shaderPackListing:useInvalid",
+       errors: "shaderPackListing:useFailsHere",
+       save: "shaderPack:saveFailed"
+     };
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5392-L5399` → after: `L741-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L741-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L741-L754) · [Before (L5392-L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5392-L5399)

```diff
-       var cF;
-       return null === FF || void 0 === FF ? null : null !== (cF = SF[FF]) && void 0 !== cF ? cF : null
-     }
-     const tF = {
-         meshAttachment: {
-           size: 3,
-           offset: [0, .72, .3],
-           rotation: [-Math.PI / 2, Math.PI, Math.PI]
+       const {
+         userContext: Lb
+       } = (0, ib.e)(), [Vb, Hb] = (0, Yb.useState)(null), [Sb, rb] = (0, Yb.useState)(!1), [fb, mb] = (0, Yb.useState)(!1), [Ab, Fb] = (0, Yb.useState)(null), wb = null === bb || void 0 === bb ? void 0 : bb.packId, Xb = null === bb || void 0 === bb ? void 0 : bb.sourceHash;
+       return (0, Yb.useEffect)((() => {
+         if (rb(!1), Fb(null), void 0 === wb) return;
+         let bb = !1;
+         return Promise.all([(0, lb.hasUsableWebGpuAdapter)(), (0, Ub.f)()]).then((Lb => {
+           let [Qb, Yb] = Lb;
+           var Vb;
+           bb || (Hb(Qb), rb((null === Yb || void 0 === Yb || null === (Vb = Yb.listing) || void 0 === Vb ? void 0 : Vb.packId) === wb && Yb.listing.sourceHash === Xb))
+         })).catch((Lb => {
+           console.error("Failed to check whether this shader pack can be used", Lb), bb || Hb(!1)
+         })), () => {
+           bb = !0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5401-L5429` → after: `L756-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L756-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L756-L783) · [Before (L5401-L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5401-L5429)

```diff
-       },
-       RF = {
-         "Wood Hang Glider": {
-           ...tF,
-           physicsState: {
-             type: KF.n.GLIDER,
-             tier: KF.l.WOOD
-           }
-         },
-         "Iron Hang Glider": {
-           ...tF,
-           physicsState: {
-             type: KF.n.GLIDER,
-             tier: KF.l.IRON
-           }
-         },
- ... (13 more removed lines; see GitHub link above)
+       }), [wb, Xb]), {
+         webGpuUsable: Vb,
+         inUse: Sb,
+         busy: fb,
+         errorKey: Ab,
+         use: () => {
+           null !== bb && async function(bb) {
+             mb(!0), Fb(null);
+             try {
+               const {
+                 installListedShaderPack: Yb
+               } = await Promise.all([Qb.e(100), Qb.e(163), Qb.e(161), Qb.e(335)]).then((() => Qb(44689))), Vb = await Yb({
+                 packId: bb.packId,
+                 sourceHash: bb.sourceHash,
+                 name: bb.name,
+                 ownerName: bb.ownerName,
+ ... (12 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5431` → after: `L785-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L785-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L785-L786) · [Before (L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5431)

```diff
-       };
+       }
+     }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5434-L5435` → after: `L789-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L789-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L789-L820) · [Before (L5434-L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5434-L5435)

```diff
-       var cF;
-       return null === FF || void 0 === FF ? null : null !== (cF = RF[FF]) && void 0 !== cF ? cF : null
+       let {
+         packUse: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, Nb.F)(), {
+         webGpuUsable: Yb,
+         inUse: Vb,
+         busy: Hb,
+         errorKey: Sb,
+         use: rb
+       } = Lb, fb = (0, Db.c)(), mb = Vb && !fb;
+       return (0, eb.jsxs)("div", {
+         className: "ShaderPackUse",
+         children: [(0, eb.jsxs)(Fb.m, {
+           disabled: !0 !== Yb || Vb || fb,
+ ... (16 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5440-L5441` → after: `L823-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L823-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L823-L896) · [Before (L5440-L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5440-L5441)

```diff
-     function eF(FF) {
-       return fF.has(FF)
+     function Rb() {
+       var bb;
+       const {
+         t: Lb
+       } = (0, Nb.F)(), Qb = (0, Ab.useNavigatePreserveSearch)(), {
+         packId: Hb
+       } = (0, Vb.B)(), {
+         userContext: Sb,
+         isUserContextUpdating: rb
+       } = (0, ib.e)(), [wb, Gb] = (0, Yb.useState)(null), [Tb, lb] = (0, Yb.useState)(null), [sb, xb] = (0, Yb.useState)(0), zb = (0, Yb.useRef)(0);
+ 
+       function Pb() {
+         var bb;
+         null !== (bb = (0, Ab.getPreviousLocation)()) && void 0 !== bb && bb.startsWith(Jb.T) ? Qb(-1) : Qb(Jb.T)
+       }(0, kb.c)(Pb), (0, Ob.e)(), (0, Yb.useEffect)((() => {
+         if (rb || void 0 === Hb) return;
+ ... (58 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5445` → after: `L900-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L900-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L900-L918) · [Before (L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5445)

```diff
-       return MF.has(FF)
+       let {
+         item: Lb,
+         favourites: Qb,
+         packUse: Yb
+       } = bb;
+       const Vb = Qb.isFavourite(Lb.packId);
+       return (0, eb.jsxs)("div", {
+         className: "ShaderPackInformationActions",
+         children: [lb.featureFlags.settings.canUseShaderPacks && (0, eb.jsx)(vb, {
+           packUse: Yb
+         }), (0, eb.jsx)(Fb.B, {
+           className: "ShaderPackInformationLike",
+           onClick: () => {
+             Qb.toggle(Lb.packId)
+           },
+           isLiked: !0 === Vb,
+ ... (3 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5449-L5451` → after: `L922-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L922-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L922-L1010) · [Before (L5449-L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5449-L5451)

```diff
-       return FF === KF.n.DEFAULT || function(FF) {
-         return fF.has(FF) || MF.has(FF)
-       }(FF)
+       let {
+         item: Lb,
+         ownerPreview: Qb,
+         bloxdhubSlug: Yb,
+         actions: Vb
+       } = bb;
+       const {
+         t: rb
+       } = (0, Nb.F)(), fb = (0, Tb.p)(), mb = null === Yb ? null : (0, Hb.d)(Yb);
+       return (0, eb.jsxs)("div", {
+         className: "ShaderPackFacts",
+         children: [Lb.description && (0, eb.jsx)("p", {
+           className: "ShaderPackDescription",
+           children: Lb.description
+         }), (0, eb.jsxs)("div", {
+           className: "ShaderPackFeatureList",
+ ... (73 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5455` → after: `L1014-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L1014-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L1014-L1039) · [Before (L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5455)

```diff
-       return !LF(FF) && FF !== KF.n.SLEEPING
+       let {
+         label: Lb,
+         time: Qb,
+         now: Yb
+       } = bb;
+       const {
+         t: Vb,
+         selectedLanguage: Hb
+       } = (0, Nb.F)(), Sb = new Date(Qb);
+       let fb = Sb.toLocaleDateString();
+       if (Yb - Qb <= 30 * rb.f) {
+         const bb = (0, Nb.p)(Hb.code, "shaderPackListing:timeAgo");
+         fb = Vb("shaderPackListing:timeAgo", {
+           time: (0, rb.fb)(bb, Qb, Yb)
+         })
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5458` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L1042) · [Before (L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5458)

```diff
-   8275: (FF, cF, IF) => {
+   8581: (bb, Lb, Qb) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5460-L5466` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L1044) · [Before (L5460-L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5460-L5466)

```diff
-       d: () => uF,
-       g: () => sF,
-       k: () => bF,
-       l: () => AF,
-       m: () => oF,
-       n: () => KF,
-       p: () => iF
+       e: () => rb
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5468-L5489` → after: `L1046-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L1046-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L1046-L1065) · [Before (L5468-L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5468-L5489)

```diff
-     let KF = function(FF) {
-         return FF[FF.DEFAULT = 0] = "DEFAULT", FF[FF.BOAT = 1] = "BOAT", FF[FF.GLIDER = 2] = "GLIDER", FF[FF.BALLOON = 3] = "BALLOON", FF[FF.SLEEPING = 4] = "SLEEPING", FF[FF.RIDING_MOB = 5] = "RIDING_MOB", FF[FF.CAR = 6] = "CAR", FF[FF.HOVERCRAFT = 7] = "HOVERCRAFT", FF
-       }({}),
-       sF = function(FF) {
-         return FF[FF.WOOD = 0] = "WOOD", FF[FF.OBSIDIAN = 1] = "OBSIDIAN", FF[FF.SPEED = 2] = "SPEED", FF
-       }({}),
-       AF = function(FF) {
-         return FF[FF.WOOD = 0] = "WOOD", FF[FF.IRON = 1] = "IRON", FF[FF.GOLD = 2] = "GOLD", FF[FF.DIAMOND = 3] = "DIAMOND", FF
-       }({}),
-       uF = function(FF) {
-         return FF[FF.YELLOW = 0] = "YELLOW", FF[FF.WHITE = 1] = "WHITE", FF[FF.RED = 2] = "RED", FF[FF.PURPLE = 3] = "PURPLE", FF[FF.PINK = 4] = "PINK", FF[FF.ORANGE = 5] = "ORANGE", FF[FF.MAGENTA = 6] = "MAGENTA", FF[FF.LIME = 7] = "LIME", FF[FF.LIGHT_GRAY = 8] = "LIGHT_GRAY", F … [truncated]
-       }({}),
-       iF = function(FF) {
-         return FF[FF.ROTATION_1 = 0] = "ROTATION_1", FF[FF.ROTATION_2 = 1] = "ROTATION_2", FF[FF.ROTATION_3 = 2] = "ROTATION_3", FF[FF.ROTATION_4 = 3] = "ROTATION_4", FF
-       }({}),
-       bF = function(FF) {
- ... (6 more removed lines; see GitHub link above)
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(1477),
+       Sb = Qb(1569);
+ 
+     function rb(bb) {
+       let {
+         item: Lb,
+         className: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Hb.F)();
+       return null === Lb.renderId || Lb.previewsOutdated ? (0, Sb.jsx)("div", {
+         className: Vb()("ShaderPackPreviewsNotice", Qb),
+         children: (0, Sb.jsx)("span", {
+ ... (4 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5491` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L1067) · [Before (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5491)

```diff
-   41221: (FF, cF, IF) => {
+   8597: (bb, Lb, Qb) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5493-L5496` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L1069) · [Before (L5493-L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5493-L5496)

```diff
-       c: () => AF,
-       g: () => uF,
-       k: () => sF,
-       n: () => iF
+       b: () => mb
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5498-L5500` → after: `L1071-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L1071-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L1071-L1076) · [Before (L5498-L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5498-L5500)

```diff
-     var KF = IF(455);
-     const sF = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...IF(736).q.map((FF => `${FF} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", " … [truncated]
-       AF = ["Obby RPG"];
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(8572),
+       Sb = Qb(1477),
+       rb = Qb(8567),
+       fb = Qb(1569);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5503-L5510` → after: `L1079-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L1079-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L1079-L1111) · [Before (L5503-L5510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5503-L5510)

```diff
-       const cF = FF.indexOf("|");
-       return -1 === cF ? {
-         item: FF,
-         clientPredictedThrower: null
-       } : {
-         item: FF.slice(0, cF),
-         clientPredictedThrower: FF.slice(cF + 1)
-       }
+       let {
+         selected: Lb,
+         onSelect: Qb,
+         imageUrl: Yb
+       } = bb;
+       const {
+         t: mb
+       } = (0, Sb.F)();
+       return (0, fb.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: Hb.L.map((bb => {
+           const Hb = Yb(bb);
+           return (0, fb.jsxs)("button", {
+             type: "button",
+             "aria-pressed": bb === Lb,
+             className: Vb()("ShaderPackViewOption", {
+ ... (17 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L5512` → after: `L1113-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L1113-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/140.js#L1113-L1143) · [Before (L5512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/140.js#L5512)

```diff
-     const iF = [...sF, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regener … [truncated]
+   },
+   7060: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Hb,
+       g: () => Sb
+     });
+     var Yb = Qb(73);
+     const Vb = new WeakMap,
+       Hb = bb => {
+         var Lb;
+         const Qb = bb.closest("[data-pad-slider]");
+         return Qb && null !== (Lb = Vb.get(Qb)) && void 0 !== Lb ? Lb : null
+       },
+       Sb = (bb, Lb) => {
+         const Qb = (0, Yb.useRef)(Lb);
+         Qb.current = Lb, (0, Yb.useEffect)((() => {
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/141.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/141.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417)

#### 1. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/141.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/141.js#L4)

```diff
-   8277: (FF, cF, IF) => {
+   7070: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/141.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/141.js#L6)

```diff
-       b: () => KF
+       b: () => Ab,
+       c: () => mb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L9-L47` → after: `L64-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L64-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/141.js#L64-L211) · [Before (L9-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/141.js#L9-L47)

```diff
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
-       musicVolumeLevel: .6,
- ... (23 more removed lines; see GitHub link above)
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
+ 
+     function rb(bb) {
+       let {
+         diagnostics: Lb,
+         more: Qb = 0,
+         t: Yb
+       } = bb;
+       return (0, Hb.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+ ... (132 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L49-L173` → after: `L213-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L213-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/141.js#L213-L507) · [Before (L49-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/141.js#L49-L173)

```diff
-       },
-       canCustomiseChar: !0,
-       defaultBlock: "Block of Gold",
-       cantChangeError: "You cannot modify this block",
-       cantBreakError: null,
-       cantBuildError: null,
-       touchscreenActionButton: null,
-       strictFluidBuckets: !0,
-       preserveProtectedFluidSources: !1,
-       fillBrokenBlocksWithWater: !1,
-       fluidFlow: !1,
-       canUseZoomKey: !0,
-       canAltAction: !0,
-       canSeeNametagsThroughWalls: !0,
-       showBasicMovementControls: !0,
-       survivalOnboarding: null,
- ... (109 more removed lines; see GitHub link above)
+       }
+     }
+   },
+   7066: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => rb,
+       e: () => Sb,
+       i: () => Hb
+     });
+     var Yb = Qb(4869);
+     const Vb = [bb => bb.strict ? "strict" : "nonStrict", bb => bb.program];
+ 
+     function Hb(bb, Lb) {
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Yb = {};
+       for (const Vb in Qb) Yb[Vb] = `\0${Vb}\0`;
+ ... (279 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/142.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/142.js` (71 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088)

#### 1. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L4` → after: `L5-L15126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L5-L15126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L5-L15126) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L4)

```diff
-   8304: (FF, cF, IF) => {
+   8224: function(bb, Lb, Qb) {
+     var Yb;
+     ! function() {
+       var Vb, Hb = 1e9,
+         Sb = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         rb = !0,
+         fb = "[DecimalError] ",
+         mb = fb + "Invalid argument: ",
+         Ab = fb + "Exponent out of range: ",
+         Fb = Math.floor,
+ ... (15106 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L7-L8` → after: `L15129-L15826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R15129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L15129-L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L15129-L15826) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L7-L8)

```diff
-       g: () => sF,
-       j: () => AF
+       e: () => Wb,
+       h: () => tb,
+       l: () => Cb,
+       o: () => qb
+     });
+     var Yb = Qb(73),
+       Vb = Qb(7326),
+       Hb = Qb.n(Vb),
+       Sb = Qb(8314),
+       rb = Qb.n(Sb),
+       fb = Qb(8318),
+       mb = Qb.n(fb),
+       Ab = Qb(8219),
+       Fb = Qb.n(Ab),
+       wb = Qb(8134),
+       Xb = Qb(7117),
+ ... (682 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L10-L13` → after: `L15828-L17816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R15828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L15828-L17816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L15828-L17816) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L10-L13)

```diff
-     var KF = IF(1180);
-     class sF extends Error {
-       constructor(FF) {
-         super("The game server didn't answer in time"), this.leg = FF, this.name = "SeatRequestTimedOut"
+     var Yb = {};
+     Qb.r(Yb), Qb.d(Yb, {
+       scaleBand: () => Vb.d,
+       scaleDiverging: () => fH,
+       scaleDivergingLog: () => mH,
+       scaleDivergingPow: () => FH,
+       scaleDivergingSqrt: () => wH,
+       scaleDivergingSymlog: () => AH,
+       scaleIdentity: () => ZL,
+       scaleImplicit: () => mQ.h,
+       scaleLinear: () => UL,
+       scaleLog: () => VQ,
+       scaleOrdinal: () => mQ.d,
+       scalePoint: () => Vb.h,
+       scalePow: () => GQ,
+       scaleQuantile: () => JQ,
+ ... (1973 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L16-L21` → after: `L18336-L18341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R18336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L18336-L18341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L18336-L18341) · [Before (L16-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L16-L21)

```diff
-     const AF = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
+ 
+     function rS(bb, Lb) {
+       if (bb) {
+         if ("string" === typeof bb) return fS(bb, Lb);
+         var Qb = Object.prototype.toString.call(bb).slice(8, -1);
+         return "Object" === Qb && bb.constructor && (Qb = bb.constructor.name), "Map" === Qb || "Set" === Qb ? Array.from(bb) : "Arguments" === Qb || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qb) ? fS(bb, Lb) : void 0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L23-L24` → after: `L18343-L18503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R18343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L18343-L18503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L18343-L18503) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L23-L24)

```diff
-       answer() {
-         this.answers++
+     }
+ 
+     function fS(bb, Lb) {
+       (null == Lb || Lb > bb.length) && (Lb = bb.length);
+       for (var Qb = 0, Yb = new Array(Lb); Qb < Lb; Qb++) Yb[Qb] = bb[Qb];
+       return Yb
+     }
+ 
+     function mS(bb) {
+       var Lb = SS(bb, 2),
+         Qb = Lb[0],
+         Yb = Lb[1],
+         Vb = Qb,
+         Hb = Yb;
+       return Qb > Yb && (Vb = Yb, Hb = Qb), [Vb, Hb]
+     }
+ ... (145 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L26-L28` → after: `L18505-L18515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R18505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L18505-L18515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L18505-L18515) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L26-L28)

```diff
-       add() {
-         this.count++;
-         for (const FF of this.waiting) FF()
+       return Qb
+     }
+ 
+     function zS(bb) {
+       for (var Lb = 1; Lb < arguments.length; Lb++) {
+         var Qb = null != arguments[Lb] ? arguments[Lb] : {};
+         Lb % 2 ? xS(Object(Qb), !0).forEach((function(Lb) {
+           PS(bb, Lb, Qb[Lb])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : xS(Object(Qb)).forEach((function(Lb) {
+           Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
+         }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L30-L31` → after: `L18517-L18553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R18517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L18517-L18553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L18517-L18553) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L30-L31)

```diff
-       remove() {
-         this.count--
+       return bb
+     }
+ 
+     function PS(bb, Lb, Qb) {
+       return (Lb = function(bb) {
+         var Lb = function(bb, Lb) {
+           if ("object" != lS(bb) || !bb) return bb;
+           var Qb = bb[Symbol.toPrimitive];
+           if (void 0 !== Qb) {
+             var Yb = Qb.call(bb, Lb || "default");
+             if ("object" != lS(Yb)) return Yb;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === Lb ? String : Number)(bb)
+         }(bb, "string");
+         return "symbol" == lS(Lb) ? Lb : Lb + ""
+ ... (21 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L33-L36` → after: `L18555-L18673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R18555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L18555-L18673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L18555-L18673) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L33-L36)

```diff
-       whenSlow(FF) {
-         return this.count > 0 || FF.aborted ? Promise.resolve(!FF.aborted) : new Promise((cF => {
-           const IF = () => {
-             this.waiting.delete(IF), cF(!FF.aborted)
+       return (Yb ? Vb.filter((function(bb) {
+         return !PH()(bb)
+       })) : Vb).map((function(bb) {
+         return (0, kS.q)(bb) || bb instanceof Date ? bb : ""
+       }))
+     }
+     var eS = function(bb) {
+         var Lb, Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+           Yb = arguments.length > 2 ? arguments[2] : void 0,
+           Vb = arguments.length > 3 ? arguments[3] : void 0,
+           Hb = -1,
+           Sb = null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.length) && void 0 !== Lb ? Lb : 0;
+         if (Sb <= 1) return 0;
+         if (Vb && "angleAxis" === Vb.axisType && Math.abs(Math.abs(Vb.range[1] - Vb.range[0]) - 360) <= 1e-6)
+           for (var rb = Vb.range, fb = 0; fb < Sb; fb++) {
+             var mb = fb > 0 ? Yb[fb - 1].coordinate : Yb[Sb - 1].coordinate,
+ ... (103 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L38-L40` → after: `L18675-L18834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R18675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L18675-L18834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L18675-L18834) · [Before (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L38-L40)

```diff
-           this.waiting.add(IF), FF.addEventListener("abort", IF, {
-             once: !0
-           })
+           fb = Hb.reduce((function(bb, Lb) {
+             var Qb = {
+                 item: Lb.item,
+                 position: {
+                   offset: Gb.offset + Gb.size + mb,
+                   size: Fb ? wb : Lb.barSize
+                 }
+               },
+               Yb = [].concat(NS(bb), [Qb]);
+             return Gb = Yb[Yb.length - 1].position, Lb.stackList && Lb.stackList.length && Lb.stackList.forEach((function(bb) {
+               Yb.push({
+                 item: bb,
+                 position: Gb
+               })
+             })), Yb
+           }), Ab)
+ ... (144 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L43-L47` → after: `L19078-L19219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19078-L19219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19078-L19219) · [Before (L43-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L43-L47)

```diff
-     };
-     class uF {
-       constructor(FF) {
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new KF.c(45e3, FF), this.slow = new KF.c(8e3, (() => {
-           this.countedSlow = !0, AF.add()
+       var fb = gS(Vb, PH()(Sb) ? Lb.dataKey : Sb);
+       return PH()(fb) ? null : Lb.scale(fb)
+     }
+     var RS = function(bb) {
+         var Lb = bb.axis,
+           Qb = bb.ticks,
+           Yb = bb.offset,
+           Vb = bb.bandSize,
+           Hb = bb.entry,
+           Sb = bb.index;
+         if ("category" === Lb.type) return Qb[Sb] ? Qb[Sb].coordinate + Yb : null;
+         var rb = gS(Hb, Lb.dataKey, Lb.domain[Sb]);
+         return PH()(rb) ? null : Lb.scale(rb) - Vb / 2 + Yb
+       },
+       dS = function(bb) {
+         var Lb = bb.numericAxis,
+ ... (126 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L50-L51` → after: `L19222-L19298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19222-L19298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19222-L19298) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L50-L51)

```diff
-       restart() {
-         AF.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       return bb
+     }
+ 
+     function rb(bb, Lb, Qb) {
+       return (Lb = function(bb) {
+         var Lb = function(bb, Lb) {
+           if ("object" != Vb(bb) || !bb) return bb;
+           var Qb = bb[Symbol.toPrimitive];
+           if (void 0 !== Qb) {
+             var Yb = Qb.call(bb, Lb || "default");
+             if ("object" != Vb(Yb)) return Yb;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === Lb ? String : Number)(bb)
+         }(bb, "string");
+         return "symbol" == Vb(Lb) ? Lb : Lb + ""
+ ... (61 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L53-L54` → after: `L19300-L19395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19300-L19395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19300-L19395) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L53-L54)

```diff
-       stop() {
-         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+   },
+   7224: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       C: () => Xb,
+       F: () => lb,
+       d: () => Jb,
+       f: () => Pb,
+       g: () => sb,
+       i: () => gb,
+       l: () => Nb,
+       m: () => xb,
+       n: () => zb,
+       p: () => kb,
+       q: () => ib,
+       u: () => Tb,
+       y: () => Gb
+ ... (80 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L56-L57` → after: `L19397-L19414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19397-L19414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19397-L19414) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L56-L57)

```diff
-       answered() {
-         this.stop(), AF.answer()
+   },
+   8005: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Yb
+     });
+     var Yb = {
+       isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
+       get: function(bb) {
+         return Yb[bb]
+       },
+       set: function(bb, Lb) {
+         if ("string" === typeof bb) Yb[bb] = Lb;
+         else {
+           var Qb = Object.keys(bb);
+           Qb && Qb.length && Qb.forEach((function(Lb) {
+             Yb[Lb] = bb[Lb]
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L59-L60` → after: `L19416-L19458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19416-L19458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19416-L19458) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L59-L60)

```diff
-       socketOpened() {
-         this.slow.stop(), this.uncountSlow(), AF.answer()
+     }
+   },
+   8263: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Yb
+     });
+     var Yb = function(bb, Lb) {
+       var Qb = bb.alwaysShow,
+         Yb = bb.ifOverflow;
+       return Qb && (Yb = "extendDomain"), Yb === Lb
+     }
+   },
+   7499: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Yb
+     });
+ ... (27 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L62-L63` → after: `L19460-L19470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19460-L19470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19460-L19470) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L62-L63)

```diff
-       uncountSlow() {
-         this.countedSlow && (this.countedSlow = !1, AF.remove())
+       return Qb
+     }
+ 
+     function Hb(bb) {
+       for (var Lb = 1; Lb < arguments.length; Lb++) {
+         var Qb = null != arguments[Lb] ? arguments[Lb] : {};
+         Lb % 2 ? Vb(Object(Qb), !0).forEach((function(Lb) {
+           Sb(bb, Lb, Qb[Lb])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : Vb(Object(Qb)).forEach((function(Lb) {
+           Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
+         }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L67` → after: `L19583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19583) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L67)

```diff
-   38743: (FF, cF, IF) => {
+   7501: (bb, Lb, Qb) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L70-L72` → after: `L19587-L19594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19587-L19594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19587-L19594) · [Before (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L70-L72)

```diff
-       g: () => sF,
-       k: () => AF,
-       l: () => uF
+       e: () => Kb,
+       f: () => zb,
+       j: () => hb,
+       n: () => jb,
+       o: () => Eb,
+       s: () => tb,
+       t: () => Bb,
+       w: () => pb
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L74-L75` → after: `L19596-L19630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19596-L19630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19596-L19630) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L74-L75)

```diff
-     const KF = 1024,
-       sF = 1024 * KF;
+     var Yb = Qb(7255),
+       Vb = Qb.n(Yb),
+       Hb = Qb(7495),
+       Sb = Qb.n(Hb),
+       rb = Qb(7233),
+       fb = Qb.n(rb),
+       mb = Qb(7326),
+       Ab = Qb.n(mb),
+       Fb = Qb(7138),
+       wb = Qb.n(Fb),
+       Xb = Qb(73),
+       Gb = Qb(7504),
+       Tb = Qb(7224),
+       kb = Qb(7516),
+       ib = Qb(7518),
+       ab = ["children"],
+ ... (19 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L78` → after: `L19633-L19675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19633-L19675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19633-L19675) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L78)

```diff
-       return 2 ** Math.floor(Math.log2(Math.max(1, FF / sF)))
+       return sb = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
+         return typeof bb
+       } : function(bb) {
+         return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
+       }, sb(bb)
+     }
+     var xb = {
+         click: "onClick",
+         mousedown: "onMouseDown",
+         mouseup: "onMouseUp",
+         mouseover: "onMouseOver",
+         mousemove: "onMouseMove",
+         mouseout: "onMouseOut",
+         mouseenter: "onMouseEnter",
+         mouseleave: "onMouseLeave",
+         touchcancel: "onTouchCancel",
+ ... (27 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L81-L82` → after: `L19678-L19768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19678-L19768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19678-L19768) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L81-L82)

```diff
-     function uF(FF) {
-       return (FF / sF).toFixed(1)
+     function Kb(bb, Lb) {
+       var Qb = eb(bb, Lb);
+       return Qb && Qb[0]
+     }
+     var pb = function(bb) {
+         if (!bb || !bb.props) return !1;
+         var Lb = bb.props,
+           Qb = Lb.width,
+           Yb = Lb.height;
+         return !(!(0, Tb.u)(Qb) || Qb <= 0 || !(0, Tb.u)(Yb) || Yb <= 0)
+       },
+       Mb = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
+       ob = function(bb) {
+         return bb && bb.type && fb()(bb.type) && Mb.indexOf(bb.type) >= 0
+       },
+       jb = function(bb) {
+ ... (75 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L85` → after: `L19774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19774) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L85)

```diff
-   39002: (FF, cF, IF) => {
+   8237: (bb, Lb, Qb) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L87-L93` → after: `L19776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19776) · [Before (L87-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L87-L93)

```diff
-       c: () => AF,
-       f: () => bF,
-       h: () => iF,
-       k: () => uF,
-       m: () => oF,
-       q: () => rF,
-       u: () => kF
+       d: () => Ab
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L95-L105` → after: `L19778-L19780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19778-L19780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19778-L19780) · [Before (L95-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L95-L105)

```diff
-     var KF = IF(879);
-     const sF = 32 * IF(38743).g,
-       AF = 6144,
-       uF = 4608,
-       iF = 512,
-       bF = function() {
-         const FF = kF(KF.g.maxChunkHorizAddDistance + 1, KF.g.maxChunkVertAddDistance + 1);
-         let cF = FF;
-         for (; GF(cF) < FF;) cF++;
-         return cF
-       }();
+     var Yb = Qb(8062),
+       Vb = Qb(8158),
+       Hb = Qb(7501);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L108` → after: `L19783-L19787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19783-L19787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19783-L19787) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L108)

```diff
-       return Math.floor(sF * FF / AF)
+       return Sb = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
+         return typeof bb
+       } : function(bb) {
+         return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
+       }, Sb(bb)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L111-L119` → after: `L19790-L19796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19790-L19796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19790-L19796) · [Before (L111-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L111-L119)

```diff
-     function rF(FF) {
-       const cF = GF(FF);
-       let IF = KF.g.maxChunkHorizAddDistance,
-         sF = KF.g.maxChunkVertAddDistance;
-       if (kF(IF + 1, sF + 1) <= cF) return null;
-       for (; kF(IF + 1, sF + 1) > cF && (IF > 0 || sF > 0);) IF > sF ? IF-- : sF--;
-       return {
-         horizontal: IF,
-         vertical: sF
+     function rb(bb, Lb) {
+       var Qb = Object.keys(bb);
+       if (Object.getOwnPropertySymbols) {
+         var Yb = Object.getOwnPropertySymbols(bb);
+         Lb && (Yb = Yb.filter((function(Lb) {
+           return Object.getOwnPropertyDescriptor(bb, Lb).enumerable
+         }))), Qb.push.apply(Qb, Yb)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L124` → after: `L19802-L19810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19802-L19810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19802-L19810) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L124)

```diff
-       return FF - Math.floor(FF / 6)
+       for (var Lb = 1; Lb < arguments.length; Lb++) {
+         var Qb = null != arguments[Lb] ? arguments[Lb] : {};
+         Lb % 2 ? rb(Object(Qb), !0).forEach((function(Lb) {
+           mb(bb, Lb, Qb[Lb])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : rb(Object(Qb)).forEach((function(Lb) {
+           Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
+         }))
+       }
+       return bb
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L127-L133` → after: `L19813-L19831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19813-L19831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19813-L19831) · [Before (L127-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L127-L133)

```diff
-     function kF(FF, cF) {
-       const IF = Math.max(FF, cF);
-       let KF = 0;
-       for (let sF = -IF; sF <= IF; sF++)
-         for (let AF = -IF; AF <= IF; AF++)
-           for (let uF = -IF; uF <= IF; uF++) QF(FF, cF, sF, AF, uF) && KF++;
-       return KF
+     function mb(bb, Lb, Qb) {
+       return (Lb = function(bb) {
+         var Lb = function(bb, Lb) {
+           if ("object" != Sb(bb) || !bb) return bb;
+           var Qb = bb[Symbol.toPrimitive];
+           if (void 0 !== Qb) {
+             var Yb = Qb.call(bb, Lb || "default");
+             if ("object" != Sb(Yb)) return Yb;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === Lb ? String : Number)(bb)
+         }(bb, "string");
+         return "symbol" == Sb(Lb) ? Lb : Lb + ""
+       }(Lb)) in bb ? Object.defineProperty(bb, Lb, {
+         value: Qb,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L136-L138` → after: `L19884-L19885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19884-L19885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19884-L19885) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L136-L138)

```diff
-     function QF(FF, cF, IF, KF, sF) {
-       const AF = IF * IF + sF * sF;
-       return FF === cF ? AF + KF * KF <= FF * FF : FF > cF ? Math.abs(KF) <= cF && AF + KF * KF <= FF * FF : AF <= FF * FF && AF + KF * KF <= cF * cF
+     function rb(bb, Lb, Qb) {
+       return !0 === Lb ? Vb()(bb, Qb) : Sb()(Lb) ? Vb()(bb, Lb) : bb
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L141` → after: `L19888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19888) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L141)

```diff
-   38993: (FF, cF, IF) => {
+   7518: (bb, Lb, Qb) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L143-L144` → after: `L19890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19890) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L143-L144)

```diff
-       e: () => LF,
-       g: () => ZF,
+       d: () => Ab,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L147-L209` → after: `L19893-L19898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19893-L19898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19893-L19898) · [Before (L147-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L147-L209)

```diff
-       k: () => XF,
-       m: () => hF,
-       n: () => OF
-     });
-     var KF = IF(879),
-       sF = IF(120),
-       AF = IF(810),
-       uF = IF(949),
-       iF = IF(4631),
-       bF = IF(5674),
-       oF = IF(1041),
-       rF = IF(1064),
-       GF = IF(5678),
-       kF = IF(5685),
-       QF = IF(39002),
-       YF = IF(39009),
- ... (47 more removed lines; see GitHub link above)
+       j: () => Fb,
+       l: () => wb
+     });
+     var Yb = Qb(73),
+       Vb = Qb(7138),
+       Hb = Qb.n(Vb);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L212-L213` → after: `L19901-L19905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19901-L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19901-L19905) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L212-L213)

```diff
-       var cF;
-       return SF + (0, YF.j)(null !== (cF = FF.jsFloor) && void 0 !== cF ? cF : null) - YF.f
+       return Sb = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
+         return typeof bb
+       } : function(bb) {
+         return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
+       }, Sb(bb)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L217` → after: `L19956-L19983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19956-L19983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19956-L19983) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L217)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SF) + FF * VF
+       if ("object" === typeof bb && null !== bb) {
+         var Lb = bb.$$typeof;
+         switch (Lb) {
+           case Yb:
+             switch (bb = bb.type) {
+               case Hb:
+               case rb:
+               case Sb:
+               case wb:
+               case Xb:
+                 return bb;
+               default:
+                 switch (bb = bb && bb.$$typeof) {
+                   case Ab:
+                   case mb:
+                   case Fb:
+ ... (12 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L219-L228` → after: `L19985-L19986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19985-L19986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19985-L19986) · [Before (L219-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L219-L228)

```diff
- 
-     function LF() {
-       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TF(),
-         cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AF.siteUsed;
-       if ("android" !== FF.os || "mobileAndroid" === cF) return !0;
-       const {
-         footprintBytes: IF,
-         basis: KF
-       } = MF(FF, eF(FF));
-       return "android" === KF || IF > 2 * JF
+     Qb = Symbol.for("react.module.reference"), Lb.isFragment = function(bb) {
+       return ib(bb) === Hb
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L230-L233` → after: `L19988-L20002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R19988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L19988-L20002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L19988-L20002) · [Before (L230-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L230-L233)

```diff
- 
-     function CF(FF, cF) {
-       const IF = Math.min(FF, DF(QF.c, cF));
-       return cF + Math.max(0, IF - cF) / 2
+   },
+   7504: (bb, Lb, Qb) => {
+     bb.exports = Qb(7511)
+   },
+   7117: (bb, Lb, Qb) => {
+     function Yb(bb) {
+       var Lb, Qb, Vb = "";
+       if ("string" == typeof bb || "number" == typeof bb) Vb += bb;
+       else if ("object" == typeof bb)
+         if (Array.isArray(bb)) {
+           var Hb = bb.length;
+           for (Lb = 0; Lb < Hb; Lb++) bb[Lb] && (Qb = Yb(bb[Lb])) && (Vb && (Vb += " "), Vb += Qb)
+         } else
+           for (Qb in bb) bb[Qb] && (Vb && (Vb += " "), Vb += Qb);
+       return Vb
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L235-L260` → after: `L20004-L20009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20004-L20009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20004-L20009) · [Before (L235-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L235-L260)

```diff
- 
-     function xF(FF, cF, IF) {
-       var sF, AF, uF, bF, oF;
-       let rF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const YF = eF(FF);
-       let {
-         footprintBytes: zF,
-         basis: BF,
-         namesLimit: JF
-       } = MF(FF, YF);
-       IF && (zF = CF(zF, YF), BF += "+killed", JF = !0), null !== cF && DF(cF, YF) < zF && (zF = DF(cF, YF), BF += "+learned", JF = !0), BF += (0, kF.B)(null !== (sF = FF.x32) && void 0 !== sF ? sF : null) + (0, GF.i)(null !== (AF = FF.lowRam) && void 0 !== AF ? AF : null) + (0,  … [truncated]
-       const tF = function(FF) {
-           let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SF;
-           const IF = Math.floor((FF - cF) / VF);
-           return Math.min(QF.c, Math.max(QF.h, IF))
-         }(zF, YF),
- ... (10 more removed lines; see GitHub link above)
+     Qb.d(Lb, {
+       c: () => Vb
+     });
+     const Vb = function() {
+       for (var bb, Lb, Qb = 0, Vb = "", Hb = arguments.length; Qb < Hb; Qb++)(bb = arguments[Qb]) && (Lb = Yb(bb)) && (Vb && (Vb += " "), Vb += Lb);
+       return Vb
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L262-L264` → after: `L20011-L20018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20011-L20018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20011-L20018) · [Before (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L262-L264)

```diff
-     let aF = null,
-       qF = null,
-       PF = null;
+   },
+   8164: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Hb,
+       h: () => rb
+     });
+     var Yb = Qb(8171),
+       Vb = Qb(8177);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L267-L276` → after: `L20021-L20044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20021-L20044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20021-L20044) · [Before (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L267-L276)

```diff
-       var FF, cF, IF;
-       return aF ??= {
-         os: (0, sF.getOperatingSystem)(),
-         deviceMemory: navigator.deviceMemory,
-         ...(0, uF.i)()
-       }, {
-         ...aF,
-         x32: null !== (FF = (0, kF.z)()) && void 0 !== FF ? FF : void 0,
-         lowRam: null !== (cF = (0, GF.g)()) && void 0 !== cF ? cF : void 0,
-         jsFloor: null !== (IF = (0, iF.e)()) && void 0 !== IF ? IF : void 0
+       var bb, Lb, Qb = (0, Vb.d)().unknown(void 0),
+         Sb = Qb.domain,
+         rb = Qb.range,
+         fb = 0,
+         mb = 1,
+         Ab = !1,
+         Fb = 0,
+         wb = 0,
+         Xb = .5;
+ 
+       function Gb() {
+         var Qb = Sb().length,
+           Yb = mb < fb,
+           Vb = Yb ? mb : fb,
+           Hb = Yb ? fb : mb;
+         bb = (Hb - Vb) / Math.max(1, Qb - Fb + 2 * wb), Ab && (bb = Math.floor(bb)), Vb += (Hb - Vb - bb * (Qb - Fb)) * Xb, Lb = bb * (1 - Fb), Ab && (Vb = Math.round(Vb), Lb = Math.round(Lb));
+ ... (8 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L280-L281` → after: `L20071-L20075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20071-L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20071-L20075) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L280-L281)

```diff
-     function dF() {
-       return xF(TF(), (0, bF.i)(), (0, oF.N)("wasm").length > 0, OF())
+     function Sb(bb) {
+       var Lb = bb.copy;
+       return bb.padding = bb.paddingOuter, delete bb.paddingInner, delete bb.paddingOuter, bb.copy = function() {
+         return Sb(Lb())
+       }, bb
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L285` → after: `L20079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20079) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L285)

```diff
-       return PF ??= (0, zF.n)(xF(TF(), null, !1, OF()).chunkCap), PF
+       return Sb(Hb.apply(null, arguments).paddingInner(1))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L287-L308` → after: `L20081-L20091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20081-L20091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20081-L20091) · [Before (L287-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L287-L308)

```diff
-     const yF = "wasmMemoryRecord",
-       lF = {
-         halvedAt: null,
-         reloadSpent: !1
-       };
- 
-     function HF() {
-       let FF = null;
-       try {
-         var cF;
-         FF = JSON.parse(null !== (cF = (0, rF.k)((0, rF.r)(), yF)) && void 0 !== cF ? cF : "null")
-       } catch {
-         return lF
-       }
-       if ("object" !== typeof FF || null === FF) return lF;
-       const {
- ... (6 more removed lines; see GitHub link above)
+   },
+   8171: (bb, Lb, Qb) => {
+     function Yb(bb, Lb) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(bb);
+           break;
+         default:
+           this.range(Lb).domain(bb)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L312-L313` → after: `L20096-L20106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20096-L20106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20096-L20106) · [Before (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L312-L313)

```diff
-     function OF() {
-       return null !== HF().halvedAt
+     function Vb(bb, Lb) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof bb ? this.interpolator(bb) : this.range(bb);
+           break;
+         default:
+           this.domain(bb), "function" === typeof Lb ? this.interpolator(Lb) : this.range(Lb)
+       }
+       return this
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L315-L322` → after: `L20108-L20141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20108-L20141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20108-L20141) · [Before (L315-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L315-L322)

```diff
- 
-     function UF(FF) {
-       const cF = (0, rF.r)(),
-         IF = JSON.stringify(FF);
-       try {
-         null === cF || void 0 === cF || cF.setItem(yF, IF)
-       } catch {
-         return !1
+     Qb.d(Lb, {
+       b: () => Vb,
+       f: () => Yb
+     })
+   },
+   8177: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Ab,
+       h: () => mb
+     });
+     class Yb extends Map {
+       constructor(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rb;
+         if (super(), Object.defineProperties(this, {
+             _intern: {
+               value: new Map
+ ... (18 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L327-L337` → after: `L20146-L20152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20146-L20152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20146-L20152) · [Before (L327-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L327-L337)

```diff
-     function hF() {
-       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
-         cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const IF = HF();
-       return null === IF.halvedAt ? UF({
-         halvedAt: FF,
-         reloadSpent: cF
-       }) ? (PF = null, qF = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : IF.reloadSpent ? "spent" : UF({
-         ...IF,
-         reloadSpent: !0
-       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
+     function Vb(bb, Lb) {
+       let {
+         _intern: Qb,
+         _key: Yb
+       } = bb;
+       const Vb = Yb(Lb);
+       return Qb.has(Vb) ? Qb.get(Vb) : Lb
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L340-L341` → after: `L20155-L20161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20155-L20161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20155-L20161) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L340-L341)

```diff
-     function mF() {
-       return qF ??= dF(), qF
+     function Hb(bb, Lb) {
+       let {
+         _intern: Qb,
+         _key: Yb
+       } = bb;
+       const Vb = Yb(Lb);
+       return Qb.has(Vb) ? Qb.get(Vb) : (Qb.set(Vb, Lb), Lb)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L344-L346` → after: `L20164-L20170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20164-L20170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20164-L20170) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L344-L346)

```diff
-     function nF() {
-       var FF;
-       return (null !== (FF = qF) && void 0 !== FF ? FF : dF()).basis
+     function Sb(bb, Lb) {
+       let {
+         _intern: Qb,
+         _key: Yb
+       } = bb;
+       const Vb = Yb(Lb);
+       return Qb.has(Vb) && (Lb = Qb.get(Vb), Qb.delete(Vb)), Lb
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L349-L350` → after: `L20173-L20174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20173-L20174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20173-L20174) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L349-L350)

```diff
-     function ZF(FF, cF) {
-       return FF.setChunkCap(cF.chunkCap)
+     function rb(bb) {
+       return null !== bb && "object" === typeof bb ? bb.valueOf() : bb
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L352-L365` → after: `L20176-L20177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20176-L20177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20176-L20177) · [Before (L352-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L352-L365)

```diff
-   },
-   39009: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => GF,
-       f: () => uF,
-       j: () => rF,
-       l: () => oF
-     });
-     var KF = IF(38743);
-     const sF = 216 * KF.g,
-       AF = 92 * KF.d,
-       uF = 64 * KF.g,
-       iF = 136 * KF.g,
-       bF = 16 * KF.g;
+     var fb = Qb(8171);
+     const mb = Symbol("implicit");
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L368-L370` → after: `L20180-L20183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20180-L20183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20180-L20183) · [Before (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L368-L370)

```diff
-       var FF, cF;
-       return null !== (FF = null === (cF = performance.memory) || void 0 === cF ? void 0 : cF.KV) && void 0 !== FF ? FF : null
-     }
+       var bb = new Yb,
+         Lb = [],
+         Qb = [],
+         Vb = mb;
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L372-L423` → after: `L20185-L20189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20185-L20189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20185-L20189) · [Before (L372-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L372-L423)

```diff
-     function rF(FF) {
-       return "floor" === FF ? iF : uF
-     }
-     class GF {
-       constructor(FF, cF) {
-         this.budgetBytes = FF, this.reads = cF, this.estimate = null, this.shedAt = null
-       }
-       read(FF) {
-         var cF;
-         const IF = this.reads.storedChunks(),
-           KF = this.reads.gpuBytes(),
-           uF = Math.max(null !== (cF = this.reads.jsHeapBytes()) && void 0 !== cF ? cF : 0, this.reads.jsHeapFloorBytes),
-           iF = sF + FF + uF + KF + IF * AF;
-         this.estimate = {
-           wasmBytes: FF,
-           jsHeapBytes: uF,
- ... (36 more removed lines; see GitHub link above)
+       function Hb(Yb) {
+         let Hb = bb.get(Yb);
+         if (void 0 === Hb) {
+           if (Vb !== mb) return Vb;
+           bb.set(Yb, Hb = Lb.push(Yb) - 1)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L428` → after: `L20207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20207) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L428)

```diff
-   39012: (FF, cF, IF) => {
+   8243: (bb, Lb, Qb) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L430-L437` → after: `L20209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20209) · [Before (L430-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L430-L437)

```diff
-       e: () => DF,
-       i: () => RF,
-       j: () => GF,
-       m: () => pF,
-       n: () => SF,
-       o: () => MF,
-       s: () => eF,
-       v: () => kF
+       c: () => Yb
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L439-L459` → after: `L20211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20211) · [Before (L439-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L439-L459)

```diff
-     var KF = IF(38743),
-       sF = IF(39002);
-     const AF = 64 * KF.d,
-       uF = 40 * KF.g,
-       iF = 36 * KF.g,
-       bF = 20 * KF.g,
-       oF = 2 * KF.g,
-       rF = 5 * KF.g;
- 
-     function GF(FF) {
-       return "footprint" !== FF && "gcPressure" !== FF
-     }
- 
-     function kF(FF) {
-       return GF(FF) ? "wasm memory was refused" : "gcPressure" === FF ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
-     }
- ... (5 more removed lines; see GitHub link above)
+     Array.prototype.slice;
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L462-L463` → after: `L20214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20214) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L462-L463)

```diff
-       const cF = BF + (0, sF.m)(FF) + FF * JF;
-       return Math.ceil((2 * zF + cF) / AF) * AF
+       return "object" === typeof bb && "length" in bb ? bb : Array.from(bb)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L465-L474` → after: `L20216-L20217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20216-L20217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20216-L20217) · [Before (L465-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L465-L474)

```diff
-     SF(sF.c), KF.g, KF.g, KF.g;
-     const VF = {
-         targetBytes: uF,
-         leastBytes: bF
-       },
-       tF = {
-         targetBytes: iF,
-         leastBytes: bF
-       };
- 
+   },
+   8114: (bb, Lb, Qb) => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L476-L478` → after: `L20219-L20220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20219-L20220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20219-L20220) · [Before (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L476-L478)

```diff
-       return {
-         targetBytes: FF,
-         leastBytes: 0
+       return function() {
+         return bb
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L483` → after: `L20237-L20238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20237-L20238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20237-L20238) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L483)

```diff
-       return FF >= sF.c ? VF : tF
+       this._ += bb[0];
+       for (let Lb = 1, Qb = bb.length; Lb < Qb; ++Lb) this._ += arguments[Lb] + bb[Lb]
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L497-L502` → after: `L20241-L20251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20241-L20251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20241-L20251) · [Before (L497-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L497-L502)

```diff
-       constructor(FF, cF, IF) {
-         let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eF;
-         this.memory = FF, this.readPeakStoredChunks = cF, this.onError = IF, this.clock = KF, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
+       constructor(bb) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == bb ? rb : function(bb) {
+           let Lb = Math.floor(bb);
+           if (!(Lb >= 0)) throw new Error(`invalid digits: ${bb}`);
+           if (Lb > 15) return rb;
+           const Qb = 10 ** Lb;
+           return function(bb) {
+             this._ += bb[0];
+             for (let Lb = 1, Yb = bb.length; Lb < Yb; ++Lb) this._ += Math.round(arguments[Lb] * Qb) / Qb + bb[Lb]
+           }
+         }(bb)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L504-L509` → after: `L20253-L20254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20253-L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20253-L20254) · [Before (L504-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L504-L509)

```diff
-       setShed(FF, cF, IF) {
-         this.shedding = {
-           shed: FF,
-           MG: cF,
-           readDistanceInUse: IF
-         }
+       moveTo(bb, Lb) {
+         this._append`M${this._x0=this._x1=+bb},${this._y0=this._y1=+Lb}`
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L511-L512` → after: `L20256-L20257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20256-L20257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20256-L20257) · [Before (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L511-L512)

```diff
-       shedDistanceInUse() {
-         return this.distanceInUse
+       closePath() {
+         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L514-L515` → after: `L20259-L20260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20259-L20260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20259-L20260) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L514-L515)

```diff
-       setFootprint(FF) {
-         this.footprint = FF
+       lineTo(bb, Lb) {
+         this._append`L${this._x1=+bb},${this._y1=+Lb}`
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L517-L522` → after: `L20262-L20263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20262-L20263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20262-L20263) · [Before (L517-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L517-L522)

```diff
-       setGcPressure(FF) {
-         this.gcPressure = {
-           highEpisode: FF,
-           shedEpisode: null,
-           nextAt: null
-         }
+       quadraticCurveTo(bb, Lb, Qb, Yb) {
+         this._append`Q${+bb},${+Lb},${this._x1=+Qb},${this._y1=+Yb}`
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L524-L527` → after: `L20265-L20266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20265-L20266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20265-L20266) · [Before (L524-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L524-L527)

```diff
-       setCeiling(FF) {
-         this.ceilingBytes = FF, this.call((() => {
-           this.memory.setCeiling(FF)
-         }), void 0)
+       bezierCurveTo(bb, Lb, Qb, Yb, Vb, Hb) {
+         this._append`C${+bb},${+Lb},${+Qb},${+Yb},${this._x1=+Vb},${this._y1=+Hb}`
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L529-L531` → after: `L20268-L20291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20268-L20291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20268-L20291) · [Before (L529-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L529-L531)

```diff
-       ceilingMayRefuse(FF, cF) {
-         var IF;
-         return MF(this.memory.memoryBytes(), FF, null !== (IF = this.ceilingBytes) && void 0 !== IF ? IF : cF)
+       arcTo(bb, Lb, Qb, Vb, Sb) {
+         if (bb = +bb, Lb = +Lb, Qb = +Qb, Vb = +Vb, (Sb = +Sb) < 0) throw new Error(`negative radius: ${Sb}`);
+         let rb = this._x1,
+           fb = this._y1,
+           mb = Qb - bb,
+           Ab = Vb - Lb,
+           Fb = rb - bb,
+           wb = fb - Lb,
+           Xb = Fb * Fb + wb * wb;
+         if (null === this._x1) this._append`M${this._x1=bb},${this._y1=Lb}`;
+         else if (Xb > Hb)
+           if (Math.abs(wb * mb - Ab * Fb) > Hb && Sb) {
+             let Gb = Qb - rb,
+               Tb = Vb - fb,
+               kb = mb * mb + Ab * Ab,
+               ib = Gb * Gb + Tb * Tb,
+ ... (8 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L533-L538` → after: `L20293-L20296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20293-L20296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20293-L20296) · [Before (L533-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L533-L538)

```diff
-       reserveAtJoin(FF) {
-         let {
-           targetBytes: cF,
-           leastBytes: IF
-         } = FF;
-         const KF = this.memory.memoryBytes(),
+       arc(bb, Lb, Qb, rb, fb, mb) {
+         if (bb = +bb, Lb = +Lb, mb = !!mb, (Qb = +Qb) < 0) throw new Error(`negative radius: ${Qb}`);
+         let Ab = Qb * Math.cos(rb),
+           Fb = Qb * Math.sin(rb),
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L540-L584` → after: `L20298-L20301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20298-L20301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20298-L20301) · [Before (L540-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L540-L584)

```diff
-           AF = Math.max(cF + (this.ballastOn() ? rF : 0), sF),
-           uF = this.call((() => this.memory.reserveUpFront(AF) ? "target" : AF > sF && this.memory.reserveUpFront(sF) ? "least" : "none"), "none");
-         if (this.stopped) return !1;
-         if ("target" !== uF) {
-           const FF = "least" === uF ? `took ${sF} bytes instead` : "frames grow it in steps";
-           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${AF} bytes was refused at ${KF} bytes; ${FF}`)
-         }
-         return this.joinReserveTaken = uF, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== uF && this.shedFor("joinReserve"), "none" !== uF
-       }
-       afterFrame() {
-         if (this.stopped) return;
-         const FF = this.clock.now(),
-           cF = null !== this.stepsHeldUntil && FF >= this.stepsHeldUntil;
-         if (cF && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
-         if (null === this.stepsHeldUntil && FF >= this.ballastCheckAt && (this.takeBallast(FF), this.stopped)) return;
-         const IF = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
- ... (29 more removed lines; see GitHub link above)
+           Xb = Lb + Fb,
+           Gb = 1 ^ mb,
+           Tb = mb ? rb - fb : fb - rb;
+         null === this._x1 ? this._append`M${wb},${Xb}` : (Math.abs(this._x1 - wb) > Hb || Math.abs(this._y1 - Xb) > Hb) && this._append`L${wb},${Xb}`, Qb && (Tb < 0 && (Tb = Tb % Vb + Vb), Tb > Sb ? this._append`A${Qb},${Qb},0,1,${Gb},${bb-Ab},${Lb-Fb}A${Qb},${Qb},0,1,${Gb},${thi … [truncated]
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L586-L591` → after: `L20303-L20304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20303-L20304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20303-L20304) · [Before (L586-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L586-L591)

```diff
-       noteWorker(FF, cF) {
-         const IF = this.workers.get(FF);
-         null !== IF && void 0 !== IF && IF.gone && (this.replacedRefusals.reserves += IF.stats.reservesRefused, this.replacedRefusals.allocations += IF.stats.allocationsRefused), this.workers.set(FF, {
-           stats: cF,
-           gone: !1
-         })
+       rect(bb, Lb, Qb, Yb) {
+         this._append`M${this._x0=this._x1=+bb},${this._y0=this._y1=+Lb}h${Qb=+Qb}v${+Yb}h${-Qb}Z`
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L593-L595` → after: `L20306-L20307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20306-L20307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20306-L20307) · [Before (L593-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L593-L595)

```diff
-       workerGone(FF) {
-         const cF = this.workers.get(FF);
-         cF && (cF.gone = !0)
+       toString() {
+         return this._
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L597-L634` → after: `L20309-L20319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20309-L20319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20309-L20319) · [Before (L597-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L597-L634)

```diff
-       details() {
-         var FF, cF;
-         const IF = this.memory.memoryBytes(),
-           sF = {
-             wasmMemoryNow: `${(0,KF.l)(IF)} MiB`,
-             wasmMemoryMiB: String(Math.floor(IF / KF.g))
-           };
-         null !== this.joinReserveTaken && (sF.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (sF.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
-         const AF = this.main;
-         if (AF) {
-           sF.wasmMemoryMain = LF(AF);
-           const FF = Math.max(0, AF.peakLiveBytes - this.ballastPeakBytes),
-             cF = 0 === this.peakStoredChunks ? "-" : (FF / this.peakStoredChunks / KF.d).toFixed(1);
-           sF.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${cF} KiB`
-         }
-         for (const [KF, {
- ... (22 more removed lines; see GitHub link above)
+     }
+ 
+     function mb(bb) {
+       let Lb = 3;
+       return bb.digits = function(Qb) {
+         if (!arguments.length) return Lb;
+         if (null == Qb) Lb = null;
+         else {
+           const bb = Math.floor(Qb);
+           if (!(bb >= 0)) throw new RangeError(`invalid digits: ${Qb}`);
+           Lb = bb
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L645-L695` → after: `L20322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20322) · [Before (L645-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L645-L695)

```diff
-       }
-       checkFootprint() {
-         null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
-       }
-       checkGcPressure(FF) {
-         const cF = this.gcPressure;
-         if (null === cF) return;
-         if (null !== cF.nextAt || "undefined" !== typeof document && document.hidden || (cF.nextAt = FF + 6e4), null === cF.nextAt || FF < cF.nextAt) return;
-         if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
-         const IF = cF.highEpisode();
-         null !== IF && IF !== cF.shedEpisode && (cF.shedEpisode = IF, cF.nextAt = FF + 3e4, this.shedFor("gcPressure"))
-       }
-       step() {
-         this.pendingSince = null, this.call((() => this.memory.reserveAhead(oF)), !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
-       }
-       ballastOn() {
- ... (35 more removed lines; see GitHub link above)
+       }, () => new fb(Lb)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L698-L700` → after: `L20333-L20339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20333-L20339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/142.js#L20333-L20339) · [Before (L698-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/142.js#L698-L700)

```diff
-     function LF(FF) {
-       const cF = (FF, cF) => `${FF}/${(0,KF.l)(cF)}`;
-       return `memory ${(0,KF.l)(FF.memoryBytes)} live ${(0,KF.l)(FF.liveBytes)} peak ${(0,KF.l)(FF.peakLiveBytes)} unused ${(0,KF.l)(FF.unusedBytes)} ceiling ${(0,KF.l)(FF.ceilingBytes)} MiB; grows upFront ${cF(FF.grows.upFront,FF.grownBytes.upFront)} ahead ${cF(FF.grows.ahead,FF … [truncated]
+     function Hb(bb, Lb) {
+       if (!bb) {
+         if (Yb) throw new Error(Vb);
+         var Qb = "function" === typeof Lb ? Lb() : Lb,
+           Hb = Qb ? "".concat(Vb, ": ").concat(Qb) : Vb;
+         throw new Error(Hb)
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/143.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/143.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L2)

```diff
- export const ids = [143, 748];
+ export const ids = [143];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L4)

```diff
-   39174: (FF, cF, IF) => {
+   8436: (bb, Lb, Qb) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L6` → after: `L7-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L7-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L7-L13) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L6)

```diff
-       default: () => Hc
+       Graph: () => Cb,
+       debug: () => pQ,
+       default: () => oQ,
+       graphlib: () => Hb,
+       layout: () => XQ,
+       util: () => MQ,
+       version: () => HL
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L8-L41` → after: `L15-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L15-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L15-L1193) · [Before (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L8-L41)

```diff
-     var KF = IF(440),
-       sF = IF(5310),
-       AF = IF(4338),
-       uF = IF(5339),
-       iF = IF(5337),
-       bF = IF(1393),
-       oF = IF(49),
-       rF = IF(2029),
-       GF = IF(1600),
-       kF = IF(1714),
-       QF = IF(1294),
-       YF = IF.n(QF),
-       zF = IF(1955),
-       BF = IF(83),
-       JF = IF(103),
-       SF = IF(3671),
- ... (18 more removed lines; see GitHub link above)
+     var Yb = Object.defineProperty,
+       Vb = (bb, Lb, Qb) => ((bb, Lb, Qb) => Lb in bb ? Yb(bb, Lb, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Qb
+       }) : bb[Lb] = Qb)(bb, "symbol" != typeof Lb ? Lb + "" : Lb, Qb),
+       Hb = {};
+     ((bb, Lb) => {
+       for (var Qb in Lb) Yb(bb, Qb, {
+         get: Lb[Qb],
+         enumerable: !0
+       })
+     })(Hb, {
+       Graph: () => Cb,
+       alg: () => ib
+ ... (1163 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L44-L58` → after: `L1196-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1196-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1196-L1208) · [Before (L44-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L44-L58)

```diff
-       var cF;
-       let {
-         eventName: IF,
-         children: KF
-       } = FF;
-       const {
-         t: sF
-       } = (0, bF.F)(), AF = LF.d[IF], [uF, iF] = (0, BF.useState)((() => Date.now() >= AF.endsAt.getTime())), [oF, rF] = (0, BF.useState)("overall"), GF = function(FF, cF) {
-         const {
-           userContext: IF,
-           isUserContextUpdating: KF
-         } = (0, RF.e)(), sF = `${FF}:${cF}`, [AF, uF] = (0, BF.useState)({
-           requestKey: sF,
-           leaderboard: {
-             status: "loading"
+       zL(bb)
+     }
+     var BL = function(bb) {
+       let Lb = function(bb) {
+           let Lb = {},
+             Qb = 0;
+ 
+           function Yb(Vb) {
+             let Hb = Qb;
+             bb.children(Vb).forEach(Yb), Lb[Vb] = {
+               low: Hb,
+               lim: Qb++
+             }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L60-L83` → after: `L1210-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1210-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1210-L1232) · [Before (L60-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L60-L83)

```diff
-         });
-         return (0, BF.useEffect)((() => {
-           if (KF) return;
-           let AF, iF = !1;
-           const bF = async () => {
-             if ("visible" === document.visibilityState) try {
-               const KF = await CF.d.getGameEventLeaderboard(IF, {
-                 event: FF,
-                 scope: cF
-               });
-               iF || uF({
-                 requestKey: sF,
-                 leaderboard: {
-                   status: "loaded",
-                   leaderboard: KF
-                 }
- ... (8 more removed lines; see GitHub link above)
+           return bb.children(YL).forEach(Yb), Lb
+         }(bb),
+         Qb = bb.graph();
+       if (!Array.isArray(Qb.dummyChains)) return;
+       Qb.dummyChains.forEach((Qb => {
+         let Yb = bb.node(Qb),
+           Vb = Yb.edgeObj,
+           Hb = function(bb, Lb, Qb, Yb) {
+             let Vb, Hb = [],
+               Sb = [],
+               rb = Math.min(Lb[Qb].low, Lb[Yb].low),
+               fb = Math.max(Lb[Qb].lim, Lb[Yb].lim);
+             Vb = Qb;
+             do {
+               Vb = bb.parent(Vb), Hb.push(Vb)
+             } while (Vb && (Lb[Vb].low > rb || fb > Lb[Vb].lim));
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L85-L88` → after: `L1234-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1234-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1234-L1244) · [Before (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L85-L88)

```diff
-             iF || (AF = setTimeout(bF, XF))
-           };
-           return bF(), () => {
-             iF = !0, clearTimeout(AF)
+           }(bb, Lb, Vb.v, Vb.w),
+           Sb = Hb.path,
+           rb = Hb.lca,
+           fb = 0,
+           mb = Sb[fb],
+           Ab = !0;
+         for (; Qb !== Vb.w;) {
+           if (Yb = bb.node(Qb), Ab) {
+             for (;
+               (mb = Sb[fb]) !== rb && bb.node(mb).maxRank < Yb.rank;) fb++;
+             mb === rb && (Ab = !1)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L90-L110` → after: `L1246-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1246-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1246-L1248) · [Before (L90-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L90-L110)

```diff
-         }), [FF, cF, sF, IF, KF]), AF.requestKey === sF ? AF.leaderboard : {
-           status: "loading"
-         }
-       }(IF, oF), kF = function(FF) {
-         const cF = (0, BF.useRef)(null),
-           IF = (0, BF.useRef)(0),
-           KF = (0, BF.useRef)(),
-           [sF, AF] = (0, BF.useState)({});
-         return (0, BF.useEffect)((() => {
-           const sF = null === FF || void 0 === FF ? void 0 : FF.entries;
-           if (!sF) return;
-           const uF = new Map(sF.map((FF => [FF.player.name, FF.value]))),
-             iF = cF.current;
-           if (cF.current = uF, null === iF) return;
-           const bF = {};
-           for (const [FF, cF] of uF) {
- ... (5 more removed lines; see GitHub link above)
+           if (!Ab) {
+             for (; fb < Sb.length - 1 && bb.node(Sb[fb + 1]).minRank <= Yb.rank;) fb++;
+             mb = Sb[fb]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L112-L252` → after: `L1250-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1250-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1250-L1253) · [Before (L112-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L112-L252)

```diff
-           0 !== Object.keys(bF).length && (AF(bF), clearTimeout(KF.current), KF.current = setTimeout((() => {
-             AF({})
-           }), yF))
-         }), [FF]), (0, BF.useEffect)((() => () => {
-           clearTimeout(KF.current)
-         }), []), sF
-       }("loaded" === GF.status ? GF.leaderboard : null), QF = function(FF) {
-         const [cF, IF] = (0, BF.useState)(null), KF = "loaded" === FF.status ? FF.leaderboard.goalProgress : void 0;
-         return (0, BF.useEffect)((() => {
-           KF && IF(KF)
-         }), [KF]), cF
-       }(GF), zF = aF.e[`profileEffect_${AF.prizePack}`], JF = zF ? null : (0, xF.c)(AF.prizePack);
-       if (uF) return null;
-       const SF = "loaded" === GF.status ? GF.leaderboard : null,
-         VF = null !== (cF = null === SF || void 0 === SF ? void 0 : SF.entries) && void 0 !== cF ? cF : null,
-         tF = null !== SF && void 0 !== SF && SF.own && null !== VF && !VF.some((FF => FF.isOwn)) ? SF.own : null;
- ... (125 more removed lines; see GitHub link above)
+           void 0 !== mb && bb.setParent(Qb, mb), Qb = bb.successors(Qb)[0]
+         }
+       }))
+     };
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L255-L305` → after: `L1256-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1256-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1256-L1258) · [Before (L255-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L255-L305)

```diff
-       let {
-         event: cF,
-         progress: IF
-       } = FF;
-       const {
-         t: KF
-       } = (0, bF.F)(), sF = null !== IF && cF.prizeGoals.some(((FF, cF) => IF[cF] >= FF.target));
-       let AF = 1 === cF.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return sF && (AF = "gameEvents:prizeEarned"), (0, dF.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, dF.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: KF(AF)
-         }), (0, dF.jsx)("div", {
-           className: "GameEventPanelGoalRow",
-           children: cF.prizeGoals.map(((FF, cF) => {
- ... (35 more removed lines; see GitHub link above)
+       let Lb = qb(bb, "root", {}, "_root"),
+         Qb = function(bb) {
+           let Lb = {};
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L307-L321` → after: `L1260-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1260-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1260-L1262) · [Before (L307-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L307-L321)

```diff
-     function ZF(FF) {
-       let {
-         gameNameWithVariation: cF
-       } = FF;
-       const IF = (0, OF.F)(cF),
-         [KF, sF] = (0, BF.useState)(null);
-       if ((0, BF.useEffect)((() => {
-           if (!IF) return;
-           let FF = !0;
-           return (0, UF.g)(IF).then((cF => {
-             FF && sF(cF)
-           })).catch((FF => {
-             console.error(`Failed to load the page copy for ${IF.name}`, FF)
-           })), () => {
-             FF = !1
+           function Qb(Yb, Vb) {
+             let Hb = bb.children(Yb);
+             Hb && Hb.length && Hb.forEach((bb => Qb(bb, Vb + 1))), Lb[Yb] = Vb
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L323-L399` → after: `L1264-L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1264-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1264-L1303) · [Before (L323-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L323-L399)

```diff
-         }), [IF]), !IF || !KF || KF.name !== IF.name) return null;
-       const AF = (0, UF.f)(KF),
-         uF = new Set((0, hF.d)((0, mF.o)()).map((FF => (0, OF.z)(FF)))),
-         iF = KF.similarGames.filter((FF => uF.has((0, OF.z)(FF))));
-       return (0, dF.jsx)("div", {
-         className: "GamePageContent",
-         children: (0, dF.jsxs)("div", {
-           className: "GamePageContentColumns",
-           children: [(0, dF.jsxs)("section", {
-             className: "GamePageContentSection",
-             children: [(0, dF.jsx)("h2", {
-               children: AF.whatIs
-             }), KF.whatIs.map((FF => (0, dF.jsx)("p", {
-               children: FF
-             }, FF)))]
-           }), (0, dF.jsxs)("section", {
- ... (61 more removed lines; see GitHub link above)
+           return bb.children(YL).forEach((bb => Qb(bb, 1))), Lb
+         }(bb),
+         Yb = Object.values(Qb),
+         Vb = Ub(Math.max, Yb) - 1,
+         Hb = 2 * Vb + 1;
+       bb.graph().nestingRoot = Lb, bb.edges().forEach((Lb => bb.edge(Lb).minlen *= Hb));
+       let Sb = function(bb) {
+         return bb.edges().reduce(((Lb, Qb) => Lb + bb.edge(Qb).weight), 0)
+       }(bb) + 1;
+       bb.children(YL).forEach((Yb => {
+         tL(bb, Lb, Hb, Sb, Vb, Qb, Yb)
+       })), bb.graph().nodeRankFactor = Hb
+     }
+ 
+     function tL(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+       var rb;
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L403-L426` → after: `L1310-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1310-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1310-L1319) · [Before (L403-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L403-L426)

```diff
-     var jF = IF(1625),
-       NF = IF(120),
-       wF = IF(1322),
-       EF = IF(36549),
-       gF = IF(1918),
-       WF = IF(1786),
-       vF = IF(1775),
-       Fc = IF(1876),
-       cc = IF(1728),
-       Ic = IF(1590),
-       Kc = IF(39181),
-       sc = IF(769),
-       Ac = IF(759),
-       uc = IF(450),
-       ic = IF(1277),
-       bc = IF(1800),
- ... (8 more removed lines; see GitHub link above)
+     var CL = function(bb) {
+       bb.children(YL).forEach((function Lb(Qb) {
+         let Yb = bb.children(Qb),
+           Vb = bb.node(Qb);
+         if (Yb.length && Yb.forEach(Lb), Vb && Object.hasOwn(Vb, "minRank")) {
+           Vb.borderLeft = [], Vb.borderRight = [];
+           for (let Lb = Vb.minRank, Yb = Vb.maxRank + 1; Lb < Yb; ++Lb) qL(bb, "borderLeft", "_bl", Qb, Vb, Lb), qL(bb, "borderRight", "_br", Qb, Vb, Lb)
+         }
+       }))
+     };
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L428-L449` → after: `L1321-L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1321-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1321-L1331) · [Before (L428-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L428-L449)

```diff
-     function Jc(FF) {
-       let {
-         preview: cF,
-         isBroken: IF
-       } = FF;
-       const KF = null === cF ? null : (0, AF.i)(cF, "small"),
-         uF = (0, sF.f)(null !== KF && void 0 !== KF ? KF : AF.r);
-       return null === cF ? (0, dF.jsx)("div", {
-         className: YF()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
-           FeaturedGamesPopupSlotThumbnailBroken: IF
-         }),
-         children: (0, dF.jsx)(jF.b, {
-           name: IF ? "triangle-exclamation" : "star"
-         })
-       }) : (0, dF.jsx)("div", {
-         className: YF()("FeaturedGamesPopupSlotThumbnail", iF.j),
- ... (6 more removed lines; see GitHub link above)
+     function qL(bb, Lb, Qb, Yb, Vb, Hb) {
+       let Sb = {
+           width: 0,
+           height: 0,
+           rank: Hb,
+           borderType: Lb
+         },
+         rb = Vb[Lb][Hb - 1],
+         fb = qb(bb, "border", Sb, Qb);
+       Vb[Lb][Hb] = fb, bb.setParent(fb, Yb), rb && bb.setEdge(rb, fb, {
+         weight: 1
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L454-L464` → after: `L1336-L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1336-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1336-L1342) · [Before (L454-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L454-L464)

```diff
-       let {
-         schematicId: cF,
-         gameName: IF
-       } = FF;
-       const {
-         userContext: sF
-       } = (0, RF.e)(), AF = (0, Bc.c)(), [uF, iF] = (0, BF.useState)(null), [bF, oF] = (0, BF.useState)(null), [rF, GF] = (0, BF.useState)(!1), QF = (0, BF.useCallback)((() => {
-         oF(null), CF.d.getFeaturedGames(sF).then((FF => {
-           AF.current && iF(FF.slots)
-         })).catch((FF => {
-           console.error("Failed to get featured games", FF), AF.current && oF("Failed to load featured games")
+       var Lb;
+       let Qb = null == (Lb = bb.graph().rankdir) ? void 0 : Lb.toLowerCase();
+       ("bt" === Qb || "rl" === Qb) && function(bb) {
+         bb.nodes().forEach((Lb => WL(bb.node(Lb)))), bb.edges().forEach((Lb => {
+           var Qb;
+           let Yb = bb.edge(Lb);
+           null == (Qb = Yb.points) || Qb.forEach(WL), Object.hasOwn(Yb, "y") && WL(Yb)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L466-L559` → after: `L1344-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1344-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1344-L1350) · [Before (L466-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L466-L559)

```diff
-       }), [sF, AF]);
-       (0, BF.useEffect)((() => {
-         QF()
-       }), [QF]);
-       const YF = (FF, cF) => {
-         rF || (GF(!0), CF.d.setFeaturedGame(sF, FF, cF).then((() => {
-           AF.current && QF()
-         })).catch((FF => {
-           console.error("Failed to set featured game", FF), AF.current && oF("Failed to update the featured slot")
-         })).finally((() => {
-           AF.current && GF(!1)
-         })))
-       };
-       return (0, dF.jsxs)("div", {
-         className: "FeaturedGamesPopupBody",
-         children: [(0, dF.jsx)("h1", {
- ... (78 more removed lines; see GitHub link above)
+       }(bb), ("lr" === Qb || "rl" === Qb) && (function(bb) {
+         bb.nodes().forEach((Lb => DL(bb.node(Lb)))), bb.edges().forEach((Lb => {
+           var Qb;
+           let Yb = bb.edge(Lb);
+           null == (Qb = Yb.points) || Qb.forEach(DL), Object.hasOwn(Yb, "x") && DL(Yb)
+         }))
+       }(bb), cL(bb))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L568-L590` → after: `L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1354) · [Before (L568-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L568-L590)

```diff
-       let {
-         customLobbies: cF,
-         favouriteLobbies: IF,
-         toggleLikeLobby: KF,
-         showReport: sF
-       } = FF;
-       const [AF, uF] = (0, BF.useState)(pc);
-       return (0, BF.useEffect)((() => {
-         if (AF >= cF.length) return;
-         let FF = !0;
-         return (0, Rc.g)().then((() => {
-           FF && uF(AF + fc)
-         })), () => {
-           FF = !1
-         }
-       }), [AF, cF.length]), (0, dF.jsx)(dF.Fragment, {
- ... (7 more removed lines; see GitHub link above)
+       bb.nodes().forEach((Lb => yL(bb.node(Lb)))), bb.edges().forEach((Lb => yL(bb.edge(Lb))))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L621-L639` → after: `L1357-L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1357-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1357-L1359) · [Before (L621-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L621-L639)

```diff
-     function Xc(FF, cF) {
-       const IF = kc.f[FF.schematicId];
-       return {
-         listedVariations: [],
-         backgroundImage: (0, AF.i)(FF, "large"),
-         badges: [],
-         category: FF.gameCategory,
-         title: void 0 !== (null === IF || void 0 === IF ? void 0 : IF.title) ? cF(IF.title) : FF.name,
-         variationTitle: null,
-         description: void 0 !== (null === IF || void 0 === IF ? void 0 : IF.description) ? cF(IF.description) : FF.description,
-         ownerSocialPreviewWithoutLocation: "owner" in FF ? FF.owner : null,
-         ccu: FF.ccu,
-         favourites: FF.favourites,
-         isFavourite: null,
-         useRejoinLastLobbyButton: "persistWorld" in FF ? FF.persistWorld : null,
-         showWorldsInsteadOfCustomLobbies: !1,
- ... (3 more removed lines; see GitHub link above)
+     function yL(bb) {
+       let Lb = bb.width;
+       bb.width = bb.height, bb.height = Lb
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L643-L650` → after: `L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/143.js#L1363) · [Before (L643-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/143.js#L643-L650)

```diff
-       var cF, IF, KF;
-       return null !== (cF = null !== (IF = (0, qc.j)() ? function(FF) {
-         for (const [cF, IF] of Object.entries(Pc)) {
-           const KF = [cF, ...IF.map((FF => (0, uc.fc)(cF, FF)))];
-           if (KF.includes(FF)) return KF
-         }
-         return null
-       }(FF) : null) && void 0 !== IF ? IF : null === (KF = kc.d[FF]) || void 0 === KF ? void 0 : KF.listedVariations) && void 0 !== cF ? cF : null
+       bb.y = -bb.y
```
