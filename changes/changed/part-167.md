# Changed — Bundle Modifications Report (Part 167 / 167)

- **Updated at**: `2026-12-05T00:18 JST`
- **Part**: `167 / 167` (**251** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 166](part-166.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb · continued)

- **File**: `bundles/bloxd.io/main.js` (1376 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1126. `bundles/bloxd.io/main.js` (Changed code · before: `L27432-L27433` → after: `L27545-L27562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27545-L27562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27545-L27562) · [Before (L27432-L27433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27432-L27433)

```diff
-           function bU(UU) {
-             return cU(LU[UU])
+           function ws() {
+             if (null === Ks) {
+               const ss = document.getElementById("root");
+               Ns.install({
+                 timers: window,
+                 listeners: EventTarget.prototype,
+                 isCalledFromRecaptcha: Es,
+                 frames: Xs(document),
+                 isAppElement: ds => null !== ss && ds instanceof Node && ss.contains(ds)
+               }), Ks = new Promise(((ss, ds) => {
+                 window.onRecaptchaLoaded = ss, (0, Bs.d)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${qs}`, {}, !1).catch((ss => {
+                   console.warn("Failed to load recaptcha:", ss), Ks = null, ds(ss)
+                 }))
+               })).then((() => {
+                 console.log("Recaptcha libraries loaded")
+               }))
+ ... (2 more added lines; see GitHub link above)
```

#### 1127. `bundles/bloxd.io/main.js` (Changed code · before: `L27437` → after: `L27566-L27573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27566-L27573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27566-L27573) · [Before (L27437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27437)

```diff
-             return hU(UU, uU, FU)
+             return new Promise(((fs, Bs) => {
+               const Gs = setTimeout((() => {
+                 Bs(new Error(`Recaptcha didn't ${xs} within ${ds} ms`))
+               }), ds);
+               Promise.resolve(ss).finally((() => {
+                 clearTimeout(Gs)
+               })).then(fs, Bs)
+             }))
```

#### 1128. `bundles/bloxd.io/main.js` (Changed code · before: `L27441-L27443` → after: `L27606-L27622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27606-L27622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27606-L27622) · [Before (L27441-L27443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27441-L27443)

```diff
-             var FU, tU;
-             const [aU, gU] = uU.split(":");
-             return Boolean(null === (FU = LU[UU].translations) || void 0 === FU || null === (tU = FU[aU]) || void 0 === tU ? void 0 : tU[gU])
+             let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+             return new Promise((function(Gs, Ys) {
+               const Xs = () => {
+                 console.log("Executing", ss);
+                 const xs = document.createElement("script");
+                 xs.src = ss, xs.async = !0, xs.type = "text/javascript", xs.onload = Gs, xs.onerror = ds => {
+                   Ys(new Error(`Failed to load script ${ss}`, {
+                     cause: ds
+                   }))
+                 };
+                 for (const ss in ds) xs.setAttribute(ss, ds[ss]);
+                 document.head.appendChild(xs)
+               };
+               !xs || Bs.c.get("requiredLibrariesLoaded") ? Xs() : fs.k.subscribe("requiredLibrariesLoaded", (() => {
+                 Xs()
+               }))
+ ... (1 more added lines; see GitHub link above)
```

#### 1129. `bundles/bloxd.io/main.js` (Changed code · before: `L27447-L27467` → after: `L27639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27639) · [Before (L27447-L27467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27447-L27467)

```diff
-             return CU(UU, uU) ? UU : AU.d.ENGLISH
-           }
- 
-           function iU(UU, uU, FU, tU) {
-             return new Date(FU).toLocaleString(vU(UU, uU), tU)
-           }
- 
-           function sU(UU) {
-             Object.assign(LU[AU.d.ENGLISH].translations, UU)
-           }
- 
-           function GU(UU, uU, FU) {
-             return yU(UU, uU, FU)
-           }
- 
-           function PU(UU, uU, FU) {
- ... (5 more removed lines; see GitHub link above)
+             return ds < ss || ds - ss > Ys
```

#### 1130. `bundles/bloxd.io/main.js` (Changed code · before: `L27471-L27537` → after: `L27643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27643) · [Before (L27471-L27537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27471-L27537)

```diff
-             const FU = UU.map((UU => "string" === typeof UU ? UU : `[[${UU.icon}]]`)).join("");
-             return uU ? FU : (0, WU.Eb)(FU)
-           }
- 
-           function yU(UU, uU, FU) {
-             const tU = LU[UU];
-             if (!uU) return [""];
-             if (2 !== uU.split(":").length || uU.includes(" ")) return [uU];
-             const aU = UU => {
-                 if (!UU) return {
-                   value: "",
-                   found: !1
-                 };
-                 if (2 !== UU.split(":").length) return {
-                   value: UU,
-                   found: !1
- ... (51 more removed lines; see GitHub link above)
+             return "object" !== typeof ss || null === ss || !Object.values(ss).some((ss => "number" === typeof(null === ss || void 0 === ss ? void 0 : ss.createdAt) && !Xs(ss.createdAt, ds)))
```

#### 1131. `bundles/bloxd.io/main.js` (Changed code · before: `L27539` → after: `L27645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27645) · [Before (L27539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27539)

```diff
-           const zU = new Map;
+           const Es = "whamm_";
```

#### 1132. `bundles/bloxd.io/main.js` (Changed code · before: `L27541-L27545` → after: `L27647-L27648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27647-L27648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27647-L27648) · [Before (L27541-L27545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27541-L27545)

```diff
-           function JU(UU) {
-             let uU = zU.get(UU);
-             return uU || (uU = {
-               code: UU
-             }, zU.set(UU, uU)), uU
+           function qs(ss) {
+             return `_${btoa(ss)}`
```

#### 1133. `bundles/bloxd.io/main.js` (Changed code · before: `L27550-L27553` → after: `L27651-L27652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27651-L27652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27651-L27652) · [Before (L27550-L27553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27550-L27553)

```diff
-           function jU() {
-             if (null !== SU) return JU(SU);
-             const UU = AU.h.get().getCurrentLanguageCode();
-             return JU(LU[UU].translations ? UU : AU.d.ENGLISH)
+           function Ns(ss, ds) {
+             return `${Es}${btoa(ss)}${qs(ds)}`
```

#### 1134. `bundles/bloxd.io/main.js` (Changed code · before: `L27557-L27562` → after: `L27656-L27658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27656-L27658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27656-L27658) · [Before (L27557-L27562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27557-L27562)

```diff
-             if (SU === UU) return;
-             SU = UU;
-             const uU = JU(UU);
-             (0, aU.unstable_batchedUpdates)((() => {
-               for (const UU of ZU) UU(uU)
-             }))
+             if ("object" !== typeof ss || null === ss) return !1;
+             const ds = qs(fs.c.ANONYMOUS);
+             return Object.keys(ss).some((ss => ss.startsWith(Es) && !ss.endsWith(ds)))
```

#### 1135. `bundles/bloxd.io/main.js` (Changed code · before: `L27565-L27568` → after: `L27662-L27663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27662-L27663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27662-L27663) · [Before (L27565-L27568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27565-L27568)

```diff
-           function rU(UU) {
-             LU[UU].translations ? QU(UU) : bU(UU).then((() => {
-               AU.h.get().getCurrentLanguageCode() === UU && QU(UU)
-             }))
+           function Ls() {
+             Bs.i.setItem(ws, (Date.now() + 6048e5).toString())
```

#### 1136. `bundles/bloxd.io/main.js` (Changed code · before: `L27572-L27579` → after: `L27667-L27672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27667-L27672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27667-L27672) · [Before (L27572-L27579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27572-L27579)

```diff
-             const [UU, uU] = (0, tU.useState)(jU);
-             (0, tU.useEffect)((() => (null === SU && (SU = jU().code, (0, AU.i)(rU), rU(AU.h.get().getCurrentLanguageCode())), ZU.add(uU), uU(jU()), () => {
-               ZU.delete(uU)
-             })), []);
-             return {
-               t: (0, tU.useCallback)(((uU, FU) => hU(UU.code, uU, FU)), [UU.code]),
-               tSegments: (0, tU.useCallback)(((uU, FU) => yU(UU.code, uU, FU)), [UU.code]),
-               selectedLanguage: UU
+             if (!Gs.featureFlags.useTurnstile) return !1;
+             const ss = Bs.i.getItem(ws);
+             try {
+               return (ss ? parseInt(ss) : 0) < Date.now()
+             } catch {
+               return !1
```

#### 1137. `bundles/bloxd.io/main.js` (Changed code · before: `L27582-L27586` → after: `L27675-L27681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27675-L27681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27675-L27681) · [Before (L27582-L27586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27582-L27586)

```diff
-         }, , , , , UU => {
-           UU.exports = JSON.parse('{"savePrompt":{"toastTitle":"Save your progress","toastAction":"Save","popupTitle":"Save your progress","popupBody":"You\'ve played {{minutes}} min. Guest progress is kept only in this browser.","popupBodyNoMinutes":"Guest progress is kept only  … [truncated]
-         }, , , , , , , , (UU, uU, FU) => {
-           FU.r(uU), FU.d(uU, {
-             clientSideServerUrls: () => LU
+         }, , (ss, ds, xs) => {
+           xs.d(ds, {
+             c: () => fs,
+             g: () => Xs,
+             k: () => Ys,
+             o: () => Gs,
+             r: () => Bs
```

#### 1138. `bundles/bloxd.io/main.js` (Changed code · before: `L27588-L27596` → after: `L27683-L27730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27683-L27730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27683-L27730) · [Before (L27588-L27596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27588-L27596)

```diff
-           var tU = FU(1492),
-             aU = FU(234),
-             gU = FU(1457),
-             pU = FU(147),
-             nU = FU(1444),
-             NU = FU(1471),
-             dU = FU(34),
-             AU = FU(1448);
-           const oU = "staticServerIndex";
+           let fs = function(ss) {
+             return ss.ANONYMOUS = "ANONYMOUS", ss.GOOGLE = "FIREBASE", ss.DISCORD = "DISCORD", ss.CRAZY_GAMES = "CRAZY_GAMES", ss.APPLE = "APPLE", ss.MICROSOFT = "MICROSOFT", ss.MSN = "MSN", ss.PLAY_GAMES = "PLAY_GAMES", ss.GAME_CENTER = "GAME_CENTER", ss
+           }({});
+           const Bs = [fs.GAME_CENTER, fs.PLAY_GAMES],
+             Gs = {
+               [fs.GOOGLE]: "google.com",
+               [fs.APPLE]: "apple.com",
+               [fs.MICROSOFT]: "microsoft.com",
+               [fs.PLAY_GAMES]: "playgames.google.com"
+             },
+             Ys = {
+               [fs.GOOGLE]: "Google",
+               [fs.DISCORD]: "Discord",
+               [fs.CRAZY_GAMES]: "CrazyGames",
+               [fs.APPLE]: "Apple",
+               [fs.MICROSOFT]: "Microsoft",
+ ... (32 more added lines; see GitHub link above)
```

#### 1139. `bundles/bloxd.io/main.js` (Changed code · before: `L27599-L27613` → after: `L27733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27733) · [Before (L27599-L27613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27599-L27613)

```diff
-               let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-               this.count = UU, this.storage = uU, this.random = FU, this.index = void 0;
-               const tU = uU.getItem(oU);
-               "number" === typeof tU && Number.isInteger(tU) && tU >= 1 && tU <= UU ? this.index = tU : (null !== tU && console.warn(`Stored static server ${String(tU)} is not one of 1-${UU}; picking again`), this.index = 1 + Math.floor(FU() * UU), uU.setItem(oU, this.index))
-             }
-             async check(UU) {
-               if (1 === this.count) return;
-               if (null === await KU(UU)) return;
-               const uU = 1 + Math.floor(this.random() * (this.count - 1)),
-                 FU = uU >= this.index ? uU + 1 : uU;
-               this.storage.setItem(oU, FU), await new Promise((UU => {
-                 setTimeout(UU, 3e3)
-               }));
-               const tU = await KU(UU);
-               null !== tU ? console.warn(`Static server ${this.index} failed its check twice (${tU}); static server ${FU} from the next page load`) : this.storage.setItem(oU, this.index)
+               this.fromMs = ss, this.watchesTasks = ds, this.blockedMs = 0, this.longestMs = 0, this.challengeTaskMs = 0, this.toMs = 1 / 0
```

#### 1140. `bundles/bloxd.io/main.js` (Changed code · before: `L27615-L27633` → after: `L27735-L27736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27735-L27736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27735-L27736) · [Before (L27615-L27633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27615-L27633)

```diff
-           }
-           async function KU(UU) {
-             const uU = await (0, AU.o)(`${UU}/version`, {
-               cache: "no-store"
-             }, 3e4, (async UU => UU.status));
-             return null === uU ? "no answer" : uU >= 200 && uU < 300 ? null : `HTTP ${uU}`
-           }
-           var xU = FU(281);
-           const LU = new class {
-             constructor() {
-               this.indexUrl = nU.c.urls.index, this.staticUrl = (() => {
-                 if ((0, aU.j)()) return "/no-cdn-static";
-                 const UU = new WU((0, aU.e)() ? 1 : 8, dU.g);
-                 console.log("Using static server index", UU.index);
-                 let uU = `https://static${UU.index}.bloxd.io`;
-                 return (0, pU.isDiscordClient)() ? uU = `https://${nU.c.discordDomain}/bloxd-static/${UU.index}` : (0, aU.e)() && (uU = `https://static${UU.index}.preprod.bloxd.io`), (0, xU.e)((() => {
- ... (3 more removed lines; see GitHub link above)
+             started(ss) {
+               return ss.startTime >= this.fromMs && ss.startTime <= this.toMs
```

#### 1141. `bundles/bloxd.io/main.js` (Changed code · before: `L27635-L27636` → after: `L27738-L27739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27738-L27739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27738-L27739) · [Before (L27635-L27636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27635-L27636)

```diff
-             getSocialUrl(UU) {
-               return (0, pU.isDiscordClient)() ? `https://${nU.c.discordDomain}/social/${UU}` : (0, gU.G)(UU)
+             addFrame(ss) {
+               this.started(ss) && (this.blockedMs += ss.blockingDuration, this.longestMs = Math.max(this.longestMs, ss.duration))
```

#### 1142. `bundles/bloxd.io/main.js` (Changed code · before: `L27638-L27654` → after: `L27741-L27747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27741-L27747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27741-L27747) · [Before (L27638-L27654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27638-L27654)

```diff
-             getServerWebSocketUrlFromServerUrl(UU) {
-               let uU = "";
-               if ((0, pU.isDiscordClient)()) {
-                 const FU = function(UU) {
-                   if ((0, aU.j)()) return "game";
-                   const uU = (0, NU.bb)(UU);
-                   if (null === uU) return null;
-                   const {
-                     subDomain: FU,
-                     domain: tU
-                   } = uU;
-                   return `game/${tU}/${FU}`
-                 }(UU);
-                 if (null === FU) return console.error("Invalid gameServerUrl for Discord client:", UU), tU.e.error("Badly formatted IP. Please report this error on Discord.");
-                 uU = `wss://${nU.c.discordDomain}/${FU}`
-               } else uU = `${LU.wsUrlPrefix}${UU}`;
- ... (1 more removed lines; see GitHub link above)
+             addTask(ss) {
+               this.started(ss) && function(ss) {
+                 var ds, xs, fs;
+                 if ("cross-origin-descendant" !== ss.name) return !1;
+                 const Bs = null !== (ds = null === (xs = ss.attribution) || void 0 === xs || null === (fs = xs[0]) || void 0 === fs ? void 0 : fs.containerSrc) && void 0 !== ds ? ds : "";
+                 return "" === Bs || Bs.startsWith("https://challenges.cloudflare.com/")
+               }(ss) && (this.challengeTaskMs += ss.duration)
```

#### 1143. `bundles/bloxd.io/main.js` (Changed code · before: `L27656-L27657` → after: `L27749-L27750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27749-L27750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27749-L27750) · [Before (L27656-L27657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27656-L27657)

```diff
-             getHttpUrlFromWebSocketUrl(UU) {
-               return UU.replace("wss://", "https://").replace("ws://", "http://")
+             end(ss) {
+               this.toMs = ss
```

#### 1144. `bundles/bloxd.io/main.js` (Changed code · before: `L27659-L27677` → after: `L27752-L27756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27752-L27756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27752-L27756) · [Before (L27659-L27677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27659-L27677)

```diff
-           }
-         }, , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             c: () => dU
-           });
-           var tU = FU(371),
-             aU = FU(221),
-             gU = FU(225),
-             pU = FU(234);
-           const nU = !1;
-           var NU = FU(147);
-           const dU = new class {
-             constructor(UU) {
-               this.Jo = UU, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
-               const uU = this.getIndexUrl(),
-                 FU = this.getS3Url(uU);
- ... (3 more removed lines; see GitHub link above)
+             read() {
+               return {
+                 blockedMs: this.blockedMs,
+                 longestMs: this.longestMs,
+                 crossOriginTaskMs: this.watchesTasks ? this.challengeTaskMs : null
```

#### 1145. `bundles/bloxd.io/main.js` (Changed code · before: `L27680-L27689` → after: `L27759-L27765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27759-L27765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27759-L27765) · [Before (L27680-L27689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27680-L27689)

```diff
-             getClientEnvironment() {
-               return nU ? tU.e.LOCAL : this.Jo.isPreprod ? tU.e.PREPROD : tU.e.PRODUCTION
-             }
-             getIndexUrl() {
-               var UU;
-               return null !== (UU = this.Jo.client) && void 0 !== UU && UU.isDiscord ? `https://${this.discordDomain}/index` : pU.b ? "https://bloxd.io" : (0, pU.j)() ? `http://${gU.b.localDomain}:${pU.f.indexServerPort}` : this.Jo.urls.productionIndexUrl()
-             }
-             getS3Url(UU) {
-               var uU;
-               return null !== (uU = this.Jo.client) && void 0 !== uU && uU.isDiscord ? `https://${this.discordDomain}/s3` : nU && gU.b.useLocalDatabase ? `${UU}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
+           }
+ 
+           function Ss(ss, ds) {
+             try {
+               return (0, ps.c)(ss, ds)
+             } catch {
+               return null
```

#### 1146. `bundles/bloxd.io/main.js` (Changed code · before: `L27691-L27709` → after: `L27767-L27774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27767-L27774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27767-L27774) · [Before (L27691-L27709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27691-L27709)

```diff
-             getDiscordClientId() {
-               if (nU) {
-                 const UU = "REACT_APP_SECRET_DEV_DISCORD_CLIENT_ID",
-                   uU = {
-                     NODE_ENV: "production",
-                     PUBLIC_URL: "",
-                     WDS_SOCKET_HOST: void 0,
-                     WDS_SOCKET_PATH: void 0,
-                     WDS_SOCKET_PORT: void 0,
-                     FAST_REFRESH: !0,
-                     REACT_APP_DEV_URLS: "false"
-                   } [UU];
-                 if (uU) {
-                   if (null !== uU.match(/^\d{19}$/)) return uU;
-                   console.warn(`The ${UU} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
-                 } else console.warn(`The ${UU} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
- ... (3 more removed lines; see GitHub link above)
+           }
+           var bs = xs(1518);
+           const Ws = "turnstileWidgetPopup";
+           class cs {
+             constructor(ss, ds, xs, fs) {
+               this.resolveInternal = ss, this.rejectInternal = ds, this.cData = xs, this.trigger = fs, this.settled = !1, this.outcome = "stopped", this.onFulfilled = void 0, this.onFulfilledPromise = new Promise((ss => {
+                 this.onFulfilled = ss
+               }))
```

#### 1147. `bundles/bloxd.io/main.js` (Changed code · before: `L27711-L27712` → after: `L27776-L27777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27776-L27777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27776-L27777) · [Before (L27711-L27712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27711-L27712)

```diff
-             getDiscordEmojiId() {
-               return nU ? "1329514793236955187" : "1329515631804022864"
+             resolve(ss) {
+               this.outcome = this.settled ? this.outcome : "passed", this.settled = !0, this.resolveInternal(ss), this.onFulfilled()
```

#### 1148. `bundles/bloxd.io/main.js` (Changed code · before: `L27714-L27720` → after: `L27779-L27781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27779-L27781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27779-L27781) · [Before (L27714-L27720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27714-L27720)

```diff
-           }({
-             isPreprod: (0, pU.e)(),
-             client: {
-               isDiscord: (0, NU.isDiscordClient)()
-             },
-             urls: {
-               productionIndexUrl: () => window.location.origin
+             reject(ss) {
+               let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "failed";
+               this.outcome = this.settled ? this.outcome : ds, this.settled = !0, this.rejectInternal(ss), this.onFulfilled()
```

#### 1149. `bundles/bloxd.io/main.js` (Changed code · before: `L27740-L27746` → after: `L27784-L27792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27784-L27792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27784-L27792) · [Before (L27740-L27746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27740-L27746)

```diff
- 
-           function gU(UU) {
-             var uU;
-             const FU = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.reason) && void 0 !== uU ? uU : UU && tU.get(UU);
-             if (void 0 !== FU && null !== FU) return FU;
-             const aU = new DOMException("signal is aborted without reason", "AbortError");
-             return null !== UU && void 0 !== UU && UU.aborted && tU.set(UU, aU), aU
+           const Hs = new Ys.e;
+           let vs = !1,
+             Us = 0,
+             Ts = 0,
+             ys = !1;
+           class Zs extends Error {
+             constructor(ss) {
+               super("Turnstile not loaded after 15 s, script " + (ss ? "loaded" : "pending"))
+             }
```

#### 1150. `bundles/bloxd.io/main.js` (Changed code · before: `L27750` → after: `L27796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27796) · [Before (L27750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27750)

```diff
-             if (null !== UU && void 0 !== UU && UU.aborted) throw gU(UU)
+             return ss instanceof Zs
```

#### 1151. `bundles/bloxd.io/main.js` (Changed code · before: `L27753-L27758` → after: `L27803-L27808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27803-L27808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27803-L27808) · [Before (L27753-L27758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27753-L27758)

```diff
-           function nU(UU) {
-             if ("function" === typeof AbortSignal.timeout) return AbortSignal.timeout(UU);
-             const uU = new AbortController;
-             return setTimeout((() => {
-               aU(uU, new DOMException("signal timed out", "TimeoutError"))
-             }), UU), uU.signal
+           function os() {
+             Us++, ts();
+             let ss = !1;
+             return () => {
+               ss || (ss = !0, Us--, ts())
+             }
```

#### 1152. `bundles/bloxd.io/main.js` (Changed code · before: `L27761-L27771` → after: `L27811-L27824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27811-L27824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27811-L27824) · [Before (L27761-L27771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27761-L27771)

```diff
-           function NU(UU) {
-             if ("function" === typeof AbortSignal.any) return AbortSignal.any(UU);
-             const uU = new AbortController,
-               FU = UU.find((UU => UU.aborted));
-             if (void 0 !== FU) return aU(uU, gU(FU)), uU.signal;
-             const tU = FU => {
-               for (const uU of UU) uU.removeEventListener("abort", tU);
-               aU(uU, gU(FU.target))
-             };
-             for (const aU of UU) aU.addEventListener("abort", tU);
-             return uU.signal
+           function ms(ss) {
+             const ds = os();
+             ! function(ss) {
+               let ds = !1,
+                 xs = !1;
+               const fs = () => {
+                 ds = !0, gs -= xs ? 1 : 0
+               };
+               ss.then(fs, fs), setTimeout((() => {
+                 xs = !ds, gs += xs ? 1 : 0, es ||= xs
+               }), 0)
+             }(ss), ls++;
+             for (const xs of [...zs]) xs();
+             ss.then(ds, ds)
```

#### 1153. `bundles/bloxd.io/main.js` (Changed code · before: `L27774-L27785` → after: `L27827-L27839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27827-L27839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27827-L27839) · [Before (L27774-L27785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27774-L27785)

```diff
-           function dU(UU, uU) {
-             const FU = new AbortController,
-               tU = () => {
-                 FU.abort()
-               },
-               aU = setTimeout(tU, UU);
-             return null !== uU && void 0 !== uU && uU.aborted && tU(), null === uU || void 0 === uU || uU.addEventListener("abort", tU, {
-               once: !0
-             }), {
-               signal: FU.signal,
-               clear: () => {
-                 clearTimeout(aU), null === uU || void 0 === uU || uU.removeEventListener("abort", tU)
+           function Is() {
+             if (0 === Ts && As) return () => {};
+             let ss = !1,
+               ds = null;
+             const xs = ls;
+             return (0, is.g)(Xs.u).then((fs => {
+               if (!0 === fs && !ss && ls === xs) {
+                 let ss = null;
+                 const xs = () => {
+                   var ds;
+                   zs.delete(xs), null === (ds = ss) || void 0 === ds || ds()
+                 };
+                 zs.add(xs), ss = os(), ds = xs
```

#### 1154. `bundles/bloxd.io/main.js` (Changed code · before: `L27787-L27800` → after: `L27841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27841) · [Before (L27787-L27800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27787-L27800)

```diff
-             }
-           }
-           class AU {
-             constructor(UU) {
-               this.outer = UU, this.controller = new AbortController, this.onOuterAbort = () => {
-                 aU(this.controller, gU(this.outer))
-               }, null !== UU && void 0 !== UU && UU.aborted ? this.onOuterAbort() : null === UU || void 0 === UU || UU.addEventListener("abort", this.onOuterAbort, {
-                 once: !0
-               })
-             }
-             get signal() {
-               return this.controller.signal
-             }
-             unfollow() {
+             }), Ks.Zw), () => {
```

#### 1155. `bundles/bloxd.io/main.js` (Changed code · before: `L27802` → after: `L27843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27843) · [Before (L27802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27802)

```diff
-               null === (UU = this.outer) || void 0 === UU || UU.removeEventListener("abort", this.onOuterAbort)
+               ss = !0, null === (xs = ds) || void 0 === xs || xs()
```

#### 1156. `bundles/bloxd.io/main.js` (Changed code · before: `L27805-L27819` → after: `L27846-L27934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27846-L27934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27846-L27934) · [Before (L27805-L27819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27805-L27819)

```diff
-           async function oU(UU, uU, FU, tU) {
-             const aU = new AbortController,
-               gU = setTimeout((() => {
-                 aU.abort()
-               }), FU);
-             try {
-               return await tU(await fetch(UU, {
-                 ...uU,
-                 signal: aU.signal
-               }))
-             } catch {
-               return null
-             } finally {
-               clearTimeout(gU)
-             }
+           const Qs = {
+               turnstileReadyPromise: Promise.resolve(),
+               whenTurnstileLoaded: async () => {},
+               getTurnstileToken: async () => "[TURNSTILE_DISABLED]",
+               showWidgetPopupWhile: () => {},
+               waitOnCheckFromPlay: () => () => {}
+             },
+             ks = Bs.featureFlags.useTurnstile ? function() {
+               let ss = !1,
+                 ds = !1,
+                 xs = !1,
+                 fs = !1;
+               const Bs = new Promise(((ds, Bs) => {
+                   window.onTurnstileLoaded = () => {
+                     ds()
+                   }, async function(ss) {
+ ... (73 more added lines; see GitHub link above)
```

#### 1157. `bundles/bloxd.io/main.js` (Changed code · before: `L27821-L27831` → after: `L27936-L27946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27936-L27946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27936-L27946) · [Before (L27821-L27831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27821-L27831)

```diff
-           async function WU(UU, uU) {
-             let FU;
-             const tU = new Promise((UU => {
-               FU = setTimeout((() => {
-                 UU(null)
-               }), uU)
-             }));
-             try {
-               return await Promise.race([UU, tU])
-             } finally {
-               clearTimeout(FU)
+           let hs = null,
+             Ds = 0;
+ 
+           function sj() {
+             if (null !== hs) {
+               try {
+                 window.turnstile.remove(hs)
+               } catch (ss) {
+                 console.error("Failed to remove Turnstile widget:", ss)
+               }
+               hs = null
```

#### 1158. `bundles/bloxd.io/main.js` (Changed code · before: `L27834` → after: `L27949-L28048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27949-L28048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27949-L28048) · [Before (L27834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27834)

```diff
-         }, , , , , , , , , (UU, uU, FU) => {
+           const jj = (0, fs.memo)((function() {
+               const {
+                 t: ss
+               } = (0, Gs.I)(), ds = async () => {
+                 var ss, ds;
+                 const xs = await Hs.dequeue();
+                 if (xs.settled) return;
+                 vs = !0, ys = !1, ts(!0), sj();
+                 const fs = ++Ds,
+                   Bs = {
+                     sitekey: null !== (ss = null === (ds = (0, Os.d)()) || void 0 === ds ? void 0 : ds.siteKey) && void 0 !== ss ? ss : rs.h,
+                     theme: "dark",
+                     action: "Greenlight",
+                     retry: "never",
+                     "refresh-expired": "never",
+                     cData: xs.cData,
+ ... (84 more added lines; see GitHub link above)
```

#### 1159. `bundles/bloxd.io/main.js` (Changed code · before: `L27837-L27839` → after: `L28052-L28054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28052-L28054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28052-L28054) · [Before (L27837-L27839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27837-L27839)

```diff
-             h: () => PU,
-             j: () => IU,
-             n: () => xU,
+             f: () => ps,
+             i: () => Vs,
+             m: () => is,
```

#### 1160. `bundles/bloxd.io/main.js` (Changed code · before: `L27841-L27842` → after: `L28056-L28058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28056-L28058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28056-L28058) · [Before (L27841-L27842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27841-L27842)

```diff
-             t: () => bU,
-             x: () => jU,
+             t: () => Ls.i,
+             F: () => Fs,
+             w: () => Ss,
```

#### 1161. `bundles/bloxd.io/main.js` (Changed code · before: `L27847-L27853` → after: `L28061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28061) · [Before (L27847-L27853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27847-L27853)

```diff
-             D: () => cU,
-             G: () => GU,
-             H: () => hU,
-             L: () => JU,
-             P: () => yU,
-             Q: () => SU,
-             T: () => rU
+             I: () => zs
```

#### 1162. `bundles/bloxd.io/main.js` (Changed code · before: `L27855-L27877` → after: `L28063-L28162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28063-L28162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28063-L28162) · [Before (L27855-L27877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27855-L27877)

```diff
-           var tU = FU(1462),
-             aU = FU(234),
-             gU = FU(721),
-             pU = FU(225);
-           const nU = new Set(["AMONG", "APRON", "BANAL", "BASS", "CANAL", "CHORE", "DRAPE", "ESSEX", "GRAPE", "KNOB", "LASS", "MASS", "PARSE", "PASS", "SASS", "SCRAP", "SCUM", "SHORE", "SNOB", "SPOON"]),
-             NU = new Map([
-               ["A", "4"],
-               ["B", "8"],
-               ["E", "3"],
-               ["G", "69"],
-               ["I", "1"],
-               ["L", "1"],
-               ["O", "0"],
-               ["S", "5"],
-               ["T", "7"],
-               ["Z", "2"]
- ... (7 more removed lines; see GitHub link above)
+           var fs = xs(66),
+             Bs = xs(88);
+           const Gs = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
+           var Ys = xs(1423);
+           const Xs = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAYAAABrGwT5AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsIAAA7CARUoSoAAAABBSURBVChTY/xepvSfgUzABKXJAhRpZvwPBFA2ChD274KyGBjebiyDstAASDM6EPLrxEqjg4FzNqNdp8eQiyoGBgAre0gr8ZXz2wAAAABJRU5ErkJggg==",
+             rs = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAYAAABrGwT5AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsQAAA7EAZUrDhsAAABOSURBVChTY3xi7fKfAQ1IrZFleBbyGMrDDZigNFgDDMA0IothA2DNMEXoignZDtYMU4SumCibQQBZI0wTUTajA0KaYACrZmLBkNTMwAAAOzUZkzVS4XoAAAAASUVO … [truncated]
+           var Es = xs(1429),
+             qs = xs(1477),
+             Ns = xs(744),
+             Ks = xs(447),
+             ws = xs(456),
+             Ls = xs(1492);
+           const Vs = {
+             [qs.d.ARABIC]: {
+               flagImg: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAYAAABrGwT5AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsIAAA7CARUoSoAAAABWSURBVChTY7Tr9PjPQCZggtLkAZDNIIwMcPGRaRCG22zf5QllMTAcLNsO5iOLYQMsUBqsAQRgGpD5MMNgNAxQFGAYmmE2ogNsXiDaZnQng8BAxTMDAwB4ck … [truncated]
+               translationsUrl: `${Es.clientSideServerUrls.staticUrl}/translations/ar.json`
+ ... (84 more added lines; see GitHub link above)
```

#### 1163. `bundles/bloxd.io/main.js` (Changed code · before: `L27883` → after: `L28166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28166) · [Before (L27883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27883)

```diff
-             return !nU.has(UU) && !nU.has(UU.slice(1)) && (AU.test(UU) || oU.test(UU))
+             return Hs(Vs[ss])
```

#### 1164. `bundles/bloxd.io/main.js` (Changed code · before: `L27888-L27889` → after: `L28169-L28170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28169-L28170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28169-L28170) · [Before (L27888-L27889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27888-L27889)

```diff
-           function LU(UU) {
-             return !(0, gU.Q)(UU) && Date.now() - UU < xU
+           function Os(ss, ds, xs) {
+             return bs(ss, ds, xs)
```

#### 1165. `bundles/bloxd.io/main.js` (Changed code · before: `L27897-L27898` → after: `L28173-L28176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28173-L28176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28173-L28176) · [Before (L27897-L27898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27897-L27898)

```diff
-           function vU(UU) {
-             return (0, KU.b)(UU) ? CU : qU
+           function ps(ss, ds) {
+             var xs, fs;
+             const [Bs, Gs] = ds.split(":");
+             return Boolean(null === (xs = Vs[ss].translations) || void 0 === xs || null === (fs = xs[Bs]) || void 0 === fs ? void 0 : fs[Gs])
```

#### 1166. `bundles/bloxd.io/main.js` (Changed code · before: `L27901-L27902` → after: `L28179-L28180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28179-L28180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28179-L28180) · [Before (L27901-L27902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27901-L27902)

```diff
-           function iU(UU) {
-             return sU(UU)
+           function us(ss, ds) {
+             return ps(ss, ds) ? ss : qs.d.ENGLISH
```

#### 1167. `bundles/bloxd.io/main.js` (Changed code · before: `L27905-L27907` → after: `L28183-L28184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28183-L28184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28183-L28184) · [Before (L27905-L27907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27905-L27907)

```diff
-           function sU(UU) {
-             const uU = Object.keys(aU.f.socialServerPorts).map((UU => Number(UU)));
-             return uU[(0, tU.b)(UU, 0, uU.length)]
+           function gs(ss, ds, xs, fs) {
+             return new Date(xs).toLocaleString(us(ss, ds), fs)
```

#### 1168. `bundles/bloxd.io/main.js` (Changed code · before: `L27911` → after: `L28188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28188) · [Before (L27911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27911)

```diff
-             return (0, aU.j)() ? `http://${pU.b.localDomain}:${aU.f.socialServerPorts[UU]}` : (0, aU.e)() ? `https://social${UU}.preprod.bloxd.io` : `https://social${UU}.bloxd.io`
+             Object.assign(Vs[qs.d.ENGLISH].translations, ss)
```

#### 1169. `bundles/bloxd.io/main.js` (Changed code · before: `L27914-L27915` → after: `L28191-L28192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28191-L28192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28191-L28192) · [Before (L27914-L27915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27914-L27915)

```diff
-           function PU(UU) {
-             return `social_updates_${UU}`
+           function Rs(ss, ds, xs) {
+             return cs(ss, ds, xs)
```

#### 1170. `bundles/bloxd.io/main.js` (Changed code · before: `L27924-L27925` → after: `L28195-L28196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28195-L28196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28195-L28196) · [Before (L27924-L27925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27924-L27925)

```diff
-           function SU(UU) {
-             return UU.replace(/[^0-9a-zA-Z]/g, "").toUpperCase()
+           function Ss(ss, ds, xs) {
+             return Ws(cs(ss, ds, xs), !0)
```

#### 1171. `bundles/bloxd.io/main.js` (Changed code · before: `L27931-L27936` → after: `L28199-L28200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28199-L28200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28199-L28200) · [Before (L27931-L27936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27931-L27936)

```diff
-           function rU(UU) {
-             const uU = [];
-             if ((0, gU.Q)(UU)) return uU.push("Party Code is empty"), uU;
-             UU.length < ZU && uU.push("Party Code is too short, must be at least 3 digits long"), UU.length > jU && uU.push("Party Code is too long, must be at most 6 digits long"), UU.match(/^[0-9A-Z]+$/) || uU.push("Party Code must only contain uppercase alphanumeric characters … [truncated]
-             const FU = Number.parseInt(UU[0], 36);
-             return Object.keys(aU.f.socialServerPorts).includes(String(FU)) || uU.push("First digit of Party Code must be valid Social Server index"), 0 === uU.length && WU(UU) && uU.push(QU), uU
+           function bs(ss, ds, xs) {
+             return Ws(cs(ss, ds, xs), !1)
```

#### 1172. `bundles/bloxd.io/main.js` (Changed code · before: `L27939-L27950` → after: `L28203-L28205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28203-L28205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28203-L28205) · [Before (L27939-L27950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27939-L27950)

```diff
-           function IU(UU) {
-             let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
-             const FU = Object.keys(aU.f.socialServerPorts),
-               gU = (0, tU.b)(UU, 0, Object.keys(aU.f.socialServerPorts).length),
-               pU = parseInt(FU[gU.toString()]).toString(36).toUpperCase(),
-               nU = 36 ** (uU - 1),
-               NU = (0, tU.b)(UU, 0, nU);
-             for (let tU = 0; tU < nU; tU++) {
-               const UU = `${pU}${((NU+tU)%nU).toString(36).toUpperCase()}`;
-               if (!WU(UU)) return UU
-             }
-             throw new Error(`Every Party Code with prefix ${pU} is profane`)
+           function Ws(ss, ds) {
+             const xs = ss.map((ss => "string" === typeof ss ? ss : `[[${ss.icon}]]`)).join("");
+             return ds ? xs : (0, Ks.Kb)(xs)
```

#### 1173. `bundles/bloxd.io/main.js` (Changed code · before: `L27952` → after: `L28207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28207) · [Before (L27952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27952)

```diff
-         }, , , , , (UU, uU, FU) => {
+ 
```

#### 1174. `bundles/bloxd.io/main.js` (Changed code · before: `L27954-L28011` → after: `L28209-L28264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28209-L28264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28209-L28264) · [Before (L27954-L28011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27954-L28011)

```diff
-             if (uU === FU) return uU;
-             let tU = 0,
-               aU = 0;
-             if (UU.length > 0)
-               for (; aU < UU.length;) tU = (tU << 5) - tU + UU.charCodeAt(aU++) | 0;
-             return Math.abs(tU) % (FU - uU) + uU
-           }
-           FU.d(uU, {
-             b: () => tU
-           })
-         }, , , , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             A: () => qU,
-             Bb: () => cU,
-             E: () => GU,
-             I: () => bU,
- ... (42 more removed lines; see GitHub link above)
+             const fs = Vs[ss];
+             if (!ds) return [""];
+             if (2 !== ds.split(":").length || ds.includes(" ")) return [ds];
+             const Bs = ss => {
+                 if (!ss) return {
+                   value: "",
+                   found: !1
+                 };
+                 if (2 !== ss.split(":").length) return {
+                   value: ss,
+                   found: !1
+                 };
+                 const ds = ss.split(":")[0],
+                   xs = ss.split(":")[1];
+                 if (fs.translations && fs.translations[ds] && fs.translations[ds][xs]) return {
+                   value: fs.translations[ds][xs],
+ ... (40 more added lines; see GitHub link above)
```

#### 1175. `bundles/bloxd.io/main.js` (Changed code · before: `L28014` → after: `L28267-L28270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28267-L28270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28267-L28270) · [Before (L28014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28014)

```diff
-             return !(0, dU.Q)((0, pU.Ce)(UU))
+             var ds;
+             return (0, Ns.P)(ss.translations) && (0, Ns.P)(ss.translationFetchInFlightPromise) ? (ss.translationFetchInFlightPromise = fetch(ss.translationsUrl).then((async ds => ds.ok ? ds.json() : (console.error(`Error fetching translations from ${ss.translationsUrl}`), {}))).c … [truncated]
+               ss.translations = ds
+             })), ss.translationFetchInFlightPromise) : null !== (ds = ss.translationFetchInFlightPromise) && void 0 !== ds ? ds : Promise.resolve()
```

#### 1176. `bundles/bloxd.io/main.js` (Changed code · before: `L28018` → after: `L28275-L28278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28275-L28278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28275-L28278) · [Before (L28018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28018)

```diff
-             return "string" === typeof UU && "" !== UU && !bU(UU)
+             let ds = vs.get(ss);
+             return ds || (ds = {
+               code: ss
+             }, vs.set(ss, ds)), ds
```

#### 1177. `bundles/bloxd.io/main.js` (Changed code · before: `L28021-L28023` → after: `L28283-L28286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28283-L28286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28283-L28286) · [Before (L28021-L28023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28021-L28023)

```diff
-           function CU(UU, uU) {
-             var FU, tU;
-             return !bU(uU) || null === (FU = null === (tU = (0, gU.k)(UU)) || void 0 === tU ? void 0 : tU.canJoinPublicRequestedLobbyName) || void 0 === FU || FU
+           function Zs() {
+             if (null !== Ts) return Us(Ts);
+             const ss = qs.h.get().getCurrentLanguageCode();
+             return Us(Vs[ss].translations ? ss : qs.d.ENGLISH)
```

#### 1178. `bundles/bloxd.io/main.js` (Changed code · before: `L28027` → after: `L28290-L28295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28290-L28295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28290-L28295) · [Before (L28027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28027)

```diff
-             return aU.m.lobbyNameIsGuild(UU) ? tU.b.DISCORD_GUILD : aU.j.lobbyNameIsDm(UU) ? tU.b.DISCORD_DM : tU.b.STANDARD
+             if (Ts === ss) return;
+             Ts = ss;
+             const ds = Us(ss);
+             (0, Bs.unstable_batchedUpdates)((() => {
+               for (const ss of ys) ss(ds)
+             }))
```

#### 1179. `bundles/bloxd.io/main.js` (Changed code · before: `L28031-L28042` → after: `L28299-L28301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28299-L28301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28299-L28301) · [Before (L28031-L28042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28031-L28042)

```diff
-             if ("string" === typeof UU) {
-               UU = (UU = (UU = UU.replace(/\|/g, "")).replace(/ /g, "")).replace(/\u2800/g, "");
-               const aU = (0, pU.Ce)(UU);
-               if (null !== aU) {
-                 var uU, FU, tU;
-                 "-" === UU.charAt(0) && (UU = UU.substring(1));
-                 const gU = (null !== (uU = null === (FU = UU.match(/^0+\d/)) || void 0 === FU || null === (tU = FU[0]) || void 0 === tU ? void 0 : tU.length) && void 0 !== uU ? uU : 1) - 1;
-                 UU = `${"0".repeat(gU)}${aU}`
-               }
-               return UU.toLowerCase()
-             }
-             return UU
+             Vs[ss].translations ? Cs(ss) : is(ss).then((() => {
+               qs.h.get().getCurrentLanguageCode() === ss && Cs(ss)
+             }))
```

#### 1180. `bundles/bloxd.io/main.js` (Changed code · before: `L28045-L28057` → after: `L28304-L28312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28304-L28312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28304-L28312) · [Before (L28045-L28057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28045-L28057)

```diff
-           function sU(UU) {
-             var uU, FU;
-             const tU = [],
-               aU = UU.baseOptions.name;
-             var pU;
-             "string" === typeof aU && (qU(aU) && "" !== aU.trim() && iU(aU) === aU && (pU = aU, !(0, xU.e)(pU)) || tU.push("Lobby name is not valid"));
-             const nU = UU.baseOptions.gameNameWithVariation;
-             GU(nU) || tU.push("Game name is not valid");
-             var NU;
-             if (null === (uU = null === (FU = (0, gU.k)(nU)) || void 0 === FU ? void 0 : FU.canCreateCustomLobbies) || void 0 === uU || uU || tU.push("This game does not support creating custom lobbies"), UU.listedOptions.emojis && (NU = UU.listedOptions.emojis, /^[\p{Emoji}]{1,3 … [truncated]
-               const uU = UU.worldOptions.voidDeathHeight,
-                 FU = UU.worldOptions.worldBorder;
-               UU.worldOptions.voidDeathHeight && (uU < AU.G || uU > AU.B) && tU.push(`Void Death Height must be between ${AU.G} and ${AU.B}`), UU.worldOptions.worldBorder && (FU < AU.I || FU > AU.F) && tU.push(`World Border must be between ${AU.I} and ${AU.F}`), UU.worldOptions.w … [truncated]
+           function zs() {
+             const [ss, ds] = (0, fs.useState)(Zs);
+             (0, fs.useEffect)((() => (null === Ts && (Ts = Zs().code, (0, qs.i)(As), As(qs.h.get().getCurrentLanguageCode())), ys.add(ds), ds(Zs()), () => {
+               ys.delete(ds)
+             })), []);
+             return {
+               t: (0, fs.useCallback)(((ds, xs) => bs(ss.code, ds, xs)), [ss.code]),
+               tSegments: (0, fs.useCallback)(((ds, xs) => cs(ss.code, ds, xs)), [ss.code]),
+               selectedLanguage: ss
```

#### 1181. `bundles/bloxd.io/main.js` (Changed code · before: `L28061-L28063` → after: `L28315-L28347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28315-L28347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28315-L28347) · [Before (L28061-L28063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28061-L28063)

```diff
- 
-           function GU(UU) {
-             return UU !== tU.l && (void 0 !== (0, xU.b)(gU.c, UU) || (0, nU.g)(UU))
+         }, , , , , ss => {
+           ss.exports = JSON.parse('{"savePrompt":{"toastTitle":"Save your progress","toastAction":"Save","popupTitle":"Save your progress","popupBody":"You\'ve played {{minutes}} min. Guest progress is kept only in this browser.","popupBodyNoMinutes":"Guest progress is kept only  … [truncated]
+         }, , , , , , (ss, ds, xs) => {
+           xs.r(ds), xs.d(ds, {
+             clientSideServerUrls: () => Vs
+           });
+           var fs = xs(1469),
+             Bs = xs(427),
+             Gs = xs(1455),
+             Ys = xs(803),
+             Xs = xs(1437),
+             rs = xs(439),
+             Es = xs(31),
+             qs = xs(1446);
+           const Ns = "staticServerIndex";
+           class Ks {
+ ... (17 more added lines; see GitHub link above)
```

#### 1182. `bundles/bloxd.io/main.js` (Changed code · before: `L28065-L28072` → after: `L28349-L28366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28349-L28366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28349-L28366) · [Before (L28065-L28072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28065-L28072)

```diff
- 
-           function PU(UU) {
-             let uU;
-             try {
-               const FU = /^[a-z]+:\/\//i.test(UU) ? UU : `https://${UU}`;
-               uU = new URL(FU).hostname
-             } catch {
-               return null
+           async function ws(ss) {
+             const ds = await (0, qs.l)(`${ss}/version`, {
+               cache: "no-store"
+             }, 3e4, (async ss => ss.status));
+             return null === ds ? "no answer" : ds >= 200 && ds < 300 ? null : `HTTP ${ds}`
+           }
+           var Ls = xs(883);
+           const Vs = new class {
+             constructor() {
+               this.indexUrl = Xs.b.urls.index, this.staticUrl = (() => {
+                 if ((0, Bs.l)()) return "/no-cdn-static";
+                 const ss = new Ks((0, Bs.e)() ? 1 : 8, Es.i);
+                 console.log("Using static server index", ss.index);
+                 let ds = `https://static${ss.index}.bloxd.io`;
+                 return (0, Ys.isDiscordClient)() ? ds = `https://${Xs.b.discordDomain}/bloxd-static/${ss.index}` : (0, Bs.e)() && (ds = `https://static${ss.index}.preprod.bloxd.io`), (0, Ls.d)((() => {
+                   ss.check(ds)
+ ... (2 more added lines; see GitHub link above)
```

#### 1183. `bundles/bloxd.io/main.js` (Changed code · before: `L28074-L28083` → after: `L28368-L28390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28368-L28390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28368-L28390) · [Before (L28074-L28083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28074-L28083)

```diff
-             const FU = uU.split(".");
-             if (3 !== FU.length) return null;
-             const [tU, aU, gU] = FU;
-             if (!/^[A-Za-z0-9-]+$/.test(tU)) return null;
-             const pU = Object.values(WU.i).find((UU => UU === `${aU}.${gU}`));
-             return void 0 === pU ? null : {
-               subDomain: tU,
-               domain: aU,
-               topLevelDomain: gU,
-               bloxdDomain: pU
+             getSocialUrl(ss) {
+               return (0, Ys.isDiscordClient)() ? `https://${Xs.b.discordDomain}/social/${ss}` : (0, Gs.P)(ss)
+             }
+             getServerWebSocketUrlFromServerUrl(ss) {
+               let ds = "";
+               if ((0, Ys.isDiscordClient)()) {
+                 const xs = function(ss) {
+                   if ((0, Bs.l)()) return "game";
+                   const ds = (0, rs.X)(ss);
+                   if (null === ds) return null;
+                   const {
+                     subDomain: xs,
+                     domain: fs
+                   } = ds;
+                   return `game/${fs}/${xs}`
+                 }(ss);
+ ... (7 more added lines; see GitHub link above)
```

#### 1184. `bundles/bloxd.io/main.js` (Changed code · before: `L28086-L28104` → after: `L28393-L28410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28393-L28410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28393-L28410) · [Before (L28086-L28104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28086-L28104)

```diff
-           const hU = 3,
-             EU = 20,
-             yU = 100;
- 
-           function cU(UU, uU) {
-             return UU.length < hU ? {
-               translationKey: "worldBuilder:nameTooShort",
-               params: {
-                 min: String(hU)
-               }
-             } : UU.length > EU ? {
-               translationKey: "worldBuilder:nameTooLong",
-               params: {
-                 max: String(EU)
-               }
-             } : uU && (0, NU.e)(UU).length < NU.v ? {
- ... (3 more removed lines; see GitHub link above)
+         }, , , , , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             b: () => Es
+           });
+           var fs = xs(447),
+             Bs = xs(856),
+             Gs = xs(418),
+             Ys = xs(427);
+           const Xs = !1;
+           var rs = xs(803);
+           const Es = new class {
+             constructor(ss) {
+               this.vE = ss, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
+               const ds = this.getIndexUrl(),
+                 xs = this.getS3Url(ds);
+               this.urls = {
+ ... (2 more added lines; see GitHub link above)
```

#### 1185. `bundles/bloxd.io/main.js` (Changed code · before: `L28106-L28111` → after: `L28412-L28424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28412-L28424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28412-L28424) · [Before (L28106-L28111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28106-L28111)

```diff
-             } : null
-           }
-           const zU = new Set(["null", "boolean", "int", "long", "float", "double", "bytes", "string"]);
- 
-           function JU(UU, uU) {
-             function FU(uU) {
+             }
+             getClientEnvironment() {
+               return Xs ? fs.e.LOCAL : this.vE.isPreprod ? fs.e.PREPROD : fs.e.PRODUCTION
+             }
+             getIndexUrl() {
+               var ss;
+               return null !== (ss = this.vE.client) && void 0 !== ss && ss.isDiscord ? `https://${this.discordDomain}/index` : Ys.d ? "https://bloxd.io" : (0, Ys.l)() ? `http://${Gs.d.localDomain}:${Ys.h.indexServerPort}` : this.vE.urls.productionIndexUrl()
+             }
+             getS3Url(ss) {
+               var ds;
+               return null !== (ds = this.vE.client) && void 0 !== ds && ds.isDiscord ? `https://${this.discordDomain}/s3` : Xs && Gs.d.useLocalDatabase ? `${ss}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
+             }
+             getDiscordClientId() {
```

#### 1186. `bundles/bloxd.io/main.js` (Changed code · before: `L28113-L28122` → after: `L28426-L28440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28426-L28440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28426-L28440) · [Before (L28113-L28122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28113-L28122)

```diff
-                 if (Array.isArray(uU))
-                   for (const UU of uU) FU(UU);
-                 if (uU.name && !zU.has(uU.type) && UU.add(uU.name), uU.type)
-                   if ("object" === typeof uU.type) FU(uU.type);
-                   else {
-                     if ("string" !== typeof uU.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof uU.type}. schema.type: ${uU.type}`);
-                     if ("record" === uU.type && uU.fields)
-                       for (const tU of uU.fields) tU.name && UU.add(tU.name), tU.type && FU(tU);
-                     "array" === uU.type && uU.items && FU(uU.items), "map" === uU.type && uU.values && FU(uU.values)
-                   }
+                 const ss = "REACT_APP_SECRET_DEV_DISCORD_CLIENT_ID",
+                   ds = {
+                     NODE_ENV: "production",
+                     PUBLIC_URL: "",
+                     WDS_SOCKET_HOST: void 0,
+                     WDS_SOCKET_PATH: void 0,
+                     WDS_SOCKET_PORT: void 0,
+                     FAST_REFRESH: !0,
+                     REACT_APP_DEV_URLS: "false"
+                   } [ss];
+                 if (ds) {
+                   if (null !== ds.match(/^\d{19}$/)) return ds;
+                   console.warn(`The ${ss} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
+                 } else console.warn(`The ${ss} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
+                 return null
```

#### 1187. `bundles/bloxd.io/main.js` (Changed code · before: `L28125-L28160` → after: `L28444-L28468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28444-L28468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28444-L28468) · [Before (L28125-L28160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28125-L28160)

```diff
-             for (const tU of Object.values(uU)) FU(tU)
-           }
- 
-           function SU(UU, uU) {
-             const FU = UU.indexOf(uU);
-             return -1 !== FU && (UU[FU] = UU[UU.length - 1], UU.pop(), !0)
-           }
- 
-           function ZU(UU) {
-             return UU.replace(/\u2591/g, "")
-           }
- 
-           function jU(UU) {
-             return ArrayBuffer.isView(UU) && !(UU instanceof DataView)
-           }
- 
- ... (20 more removed lines; see GitHub link above)
+             getDiscordEmojiId() {
+               return Xs ? "1329514793236955187" : "1329515631804022864"
+             }
+           }({
+             isPreprod: (0, Ys.e)(),
+             client: {
+               isDiscord: (0, rs.isDiscordClient)()
+             },
+             urls: {
+               productionIndexUrl: () => window.location.origin
+             }
+           })
+         }, , , , , , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             d: () => qs,
+             e: () => Gs,
+ ... (9 more added lines; see GitHub link above)
```

#### 1188. `bundles/bloxd.io/main.js` (Changed code · before: `L28162-L28163` → after: `L28470-L28471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28470-L28471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28470-L28471) · [Before (L28162-L28163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28162-L28163)

```diff
-           function BU(UU) {
-             return 24 * UU
+           function Bs(ss, ds) {
+             ss.signal.aborted || fs.set(ss.signal, ds), ss.abort(ds)
```

#### 1189. `bundles/bloxd.io/main.js` (Changed code · before: `L28167-L28194` → after: `L28475-L28479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28475-L28479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28475-L28479) · [Before (L28167-L28194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28167-L28194)

```diff
-             return 20 * UU
-           }
-           let XU;
-           var RU, fU, lU, OU, TU, HU, mU, wU, YU;
-           const VU = [2, 0, 1, "h", "c", 200, "i", 7, 17, 6, 4, 8, 255, "length", "d", "a", "undefined", void 0, 108, 5, 63, "fromCodePoint", 12, "push", 70, 3, 218, 231];
- 
-           function DU(...UU) {
-             for (uu(UU[VU[13]] = VU[2], UU[VU[5]] = 'dAZHmXgWlB80_]rCIY{tTu,<wDQz(pLn"@aF#3cOSMK$2P|:;&*o7Uk/!EGR9qbf[sxj4yVNeJi5?+~%.}v=>6`)1h^', UU[VU[0]] = "" + (UU[VU[1]] || ""), UU[VU[4]] = UU[VU[0]].length, UU[VU[10]] = [], UU[-VU[8]] = VU[1], UU[VU[9]] = VU[1], UU[VU[7]] = … [truncated]
-               if (UU[VU[6]] = UU[VU[5]].indexOf(UU[VU[0]][UU[VU[3]]]), UU[VU[6]] !== -VU[2])
-                 if (UU[VU[7]] < VU[1]) UU[VU[7]] = UU[VU[6]];
-                 else {
-                   uu(UU[VU[7]] += 91 * UU[VU[6]], UU[-VU[8]] |= UU[VU[7]] << UU[VU[9]], UU[VU[9]] += (8191 & UU[VU[7]]) > 88 ? 13 : 14);
-                   do {
-                     uu(UU[VU[10]].push(UU[-VU[8]] & VU[12]), UU[-VU[8]] >>= VU[11], UU[VU[9]] -= VU[11])
-                   } while (UU[VU[9]] > VU[7]);
-                   UU[VU[7]] = -VU[2]
- ... (12 more removed lines; see GitHub link above)
+             var ds;
+             const xs = null !== (ds = null === ss || void 0 === ss ? void 0 : ss.reason) && void 0 !== ds ? ds : ss && fs.get(ss);
+             if (void 0 !== xs && null !== xs) return xs;
+             const Bs = new DOMException("signal is aborted without reason", "AbortError");
+             return null !== ss && void 0 !== ss && ss.aborted && fs.set(ss, Bs), Bs
```

#### 1190. `bundles/bloxd.io/main.js` (Changed code · before: `L28197-L28204` → after: `L28482-L28483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28482-L28483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28482-L28483) · [Before (L28197-L28204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28197-L28204)

```diff
-           function Fu(UU, uU, FU) {
-             return [{
-               entityName: uU,
-               ranks: UU,
-               style: {
-                 colour: FU ? oU.A[FU] : void 0
-               }
-             }]
+           function Ys(ss) {
+             if (null !== ss && void 0 !== ss && ss.aborted) throw Gs(ss)
```

#### 1191. `bundles/bloxd.io/main.js` (Changed code · before: `L28208-L28209` → after: `L28487-L28491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28487-L28491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28487-L28491) · [Before (L28208-L28209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28208-L28209)

```diff
-             let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-             return UU > 999999 ? `${(UU/1e6).toFixed(uU)}m` : UU > 999 ? `${(UU/1e3).toFixed(uU)}k` : UU.toString()
+             if ("function" === typeof AbortSignal.timeout) return AbortSignal.timeout(ss);
+             const ds = new AbortController;
+             return setTimeout((() => {
+               Bs(ds, new DOMException("signal timed out", "TimeoutError"))
+             }), ss), ds.signal
```

#### 1192. `bundles/bloxd.io/main.js` (Changed code · before: `L28277` → after: `L28495-L28504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28495-L28504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28495-L28504) · [Before (L28277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28277)

```diff
-             return au(UU, (UU => gu[UU] ? gu[UU] : (console.error(`Unknown particle system option key: ${UU}.`), UU)))
+             if ("function" === typeof AbortSignal.any) return AbortSignal.any(ss);
+             const ds = new AbortController,
+               xs = ss.find((ss => ss.aborted));
+             if (void 0 !== xs) return Bs(ds, Gs(xs)), ds.signal;
+             const fs = xs => {
+               for (const ds of ss) ds.removeEventListener("abort", fs);
+               Bs(ds, Gs(xs.target))
+             };
+             for (const Bs of ss) Bs.addEventListener("abort", fs);
+             return ds.signal
```

#### 1193. `bundles/bloxd.io/main.js` (Changed code · before: `L28281-L28282` → after: `L28508-L28519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28508-L28519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28508-L28519) · [Before (L28281-L28282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28281-L28282)

```diff
-             for (let FU = 0; FU < uU.length; FU++) {
-               uU[FU].join("|") === UU.join("|") && (uU.splice(FU, 1), FU--)
+             const xs = new AbortController,
+               fs = () => {
+                 xs.abort()
+               },
+               Bs = setTimeout(fs, ss);
+             return null !== ds && void 0 !== ds && ds.aborted && fs(), null === ds || void 0 === ds || ds.addEventListener("abort", fs, {
+               once: !0
+             }), {
+               signal: xs.signal,
+               clear: () => {
+                 clearTimeout(Bs), null === ds || void 0 === ds || ds.removeEventListener("abort", fs)
+               }
```

#### 1194. `bundles/bloxd.io/main.js` (Changed code · before: `L28302-L28311` → after: `L28524-L28528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28524-L28528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28524-L28528) · [Before (L28302-L28311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28302-L28311)

```diff
-               this.type = UU
-             }
-             static isSnowflake(UU) {
-               return UU.length >= this.MIN_SNOWFLAKE_LENGTH && /\d+/.test(UU)
-             }
-             static isLobbyName(UU, uU) {
-               const FU = uU.split("-"),
-                 tU = FU.slice(0, -1).join("-"),
-                 aU = FU[FU.length - 1];
-               return UU === tU && this.isSnowflake(aU)
+               this.outer = ss, this.controller = new AbortController, this.onOuterAbort = () => {
+                 Bs(this.controller, Gs(this.outer))
+               }, null !== ss && void 0 !== ss && ss.aborted ? this.onOuterAbort() : null === ss || void 0 === ss || ss.addEventListener("abort", this.onOuterAbort, {
+                 once: !0
+               })
```

#### 1195. `bundles/bloxd.io/main.js` (Changed code · before: `L28313-L28314` → after: `L28530-L28531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28530-L28531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28530-L28531) · [Before (L28313-L28314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28313-L28314)

```diff
-             static getLobbyName(UU, uU) {
-               return `${UU}-${uU=uU.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
+             get signal() {
+               return this.controller.signal
```

#### 1196. `bundles/bloxd.io/main.js` (Changed code · before: `L28316-L28324` → after: `L28533-L28535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28533-L28535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28533-L28535) · [Before (L28316-L28324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28316-L28324)

```diff
-             static from(UU) {
-               switch (UU.type) {
-                 case aU.DM:
-                   return new pU(UU);
-                 case aU.GUILD:
-                   return new nU(UU);
-                 default:
-                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(UU)}`)
-               }
+             unfollow() {
+               var ss;
+               null === (ss = this.outer) || void 0 === ss || ss.removeEventListener("abort", this.onOuterAbort)
```

#### 1197. `bundles/bloxd.io/main.js` (Changed code · before: `L28327-L28346` → after: `L28538-L28551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28538-L28551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28538-L28551) · [Before (L28327-L28346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28327-L28346)

```diff
-           gU.MIN_SNOWFLAKE_LENGTH = 16;
-           class pU extends gU {
-             constructor(UU) {
-               super(UU.type), this.channelId = void 0, this.channelName = void 0, this.channelId = UU.channelId, this.channelName = UU.channelName
-             }
-             static lobbyNameIsDm(UU) {
-               return gU.isLobbyName(pU.DM_LOBBY_NAME_PREFIX, UU)
-             }
-             getLobbyName() {
-               return gU.getLobbyName(pU.DM_LOBBY_NAME_PREFIX, this.channelId)
-             }
-             getLobbyPlayingString() {
-               return this.channelName
-             }
-             getSerialisableParams() {
-               return {
- ... (4 more removed lines; see GitHub link above)
+           async function Ns(ss, ds, xs, fs) {
+             const Bs = new AbortController,
+               Gs = setTimeout((() => {
+                 Bs.abort()
+               }), xs);
+             try {
+               return await fs(await fetch(ss, {
+                 ...ds,
+                 signal: Bs.signal
+               }))
+             } catch {
+               return null
+             } finally {
+               clearTimeout(Gs)
```

#### 1198. `bundles/bloxd.io/main.js` (Changed code · before: `L28349-L28368` → after: `L28554-L28564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28554-L28564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28554-L28564) · [Before (L28349-L28368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28349-L28368)

```diff
-           pU.DM_LOBBY_NAME_PREFIX = "discord-dm";
-           class nU extends gU {
-             constructor(UU) {
-               super(UU.type), this.guildId = void 0, this.guildName = void 0, this.guildId = UU.guildId, this.guildName = UU.guildName
-             }
-             static lobbyNameIsGuild(UU) {
-               return gU.isLobbyName(nU.GUILD_LOBBY_NAME_PREFIX, UU)
-             }
-             getLobbyName() {
-               return gU.getLobbyName(nU.GUILD_LOBBY_NAME_PREFIX, this.guildId)
-             }
-             getLobbyPlayingString() {
-               return `Discord Server: ${this.guildName}`
-             }
-             getSerialisableParams() {
-               return {
- ... (4 more removed lines; see GitHub link above)
+           async function Ks(ss, ds) {
+             let xs;
+             const fs = new Promise((ss => {
+               xs = setTimeout((() => {
+                 ss(null)
+               }), ds)
+             }));
+             try {
+               return await Promise.race([ss, fs])
+             } finally {
+               clearTimeout(xs)
```

#### 1199. `bundles/bloxd.io/main.js` (Changed code · before: `L28371-L28377` → after: `L28567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28567) · [Before (L28371-L28377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28371-L28377)

```diff
-           nU.GUILD_LOBBY_NAME_PREFIX = "discord-guild";
-           const NU = {
-             [tU.e.LOCAL]: "http://localhost:3000/auth-callback/discord",
-             [tU.e.PREPROD]: "https://preprod.bloxd.io/auth-callback/discord",
-             [tU.e.PRODUCTION]: "https://bloxd.io/auth-callback/discord"
-           }
-         }, , , , , , , , (UU, uU, FU) => {
+         }, , , , , , , , , (ss, ds, xs) => {
```

#### 1200. `bundles/bloxd.io/main.js` (Changed code · before: `L28380-L28383` → after: `L28570-L28573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28570-L28573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28570-L28573) · [Before (L28380-L28383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28380-L28383)

```diff
-             h: () => KU,
-             l: () => AU,
-             p: () => nU,
-             q: () => NU,
+             i: () => Ss,
+             k: () => zs,
+             n: () => Ls,
+             r: () => Vs,
```

#### 1201. `bundles/bloxd.io/main.js` (Changed code · before: `L28385-L28386` → after: `L28575-L28586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28575-L28586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28575-L28586) · [Before (L28385-L28386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28385-L28386)

```diff
-             t: () => aU,
-             v: () => gU
+             v: () => Zs,
+             z: () => gs,
+             A: () => Cs,
+             E: () => vs,
+             I: () => Ws,
+             M: () => Hs,
+             P: () => Rs,
+             T: () => bs,
+             U: () => Us,
+             X: () => cs,
+             Y: () => Ts,
+             Z: () => As
```

#### 1202. `bundles/bloxd.io/main.js` (Changed code · before: `L28388` → after: `L28588-L28628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28588-L28628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28588-L28628) · [Before (L28388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28388)

```diff
-           const tU = /^[1-9][0-9]{0,15}$/;
+           var fs = xs(1461),
+             Bs = xs(427),
+             Gs = xs(744),
+             Ys = xs(418);
+           const Xs = new Set(["AMONG", "APRON", "BANAL", "BASS", "CANAL", "CHORE", "DRAPE", "ESSEX", "GRAPE", "KNOB", "LASS", "MASS", "PARSE", "PASS", "SASS", "SCRAP", "SCUM", "SHORE", "SNOB", "SPOON"]),
+             rs = new Map([
+               ["A", "4"],
+               ["B", "8"],
+               ["E", "3"],
+               ["G", "69"],
+               ["I", "1"],
+               ["L", "1"],
+               ["O", "0"],
+               ["S", "5"],
+               ["T", "7"],
+               ["Z", "2"]
+ ... (25 more added lines; see GitHub link above)
```

#### 1203. `bundles/bloxd.io/main.js` (Changed code · before: `L28391` → after: `L28631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28631) · [Before (L28391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28391)

```diff
-             return tU.test(UU)
+             return (0, ws.b)(ss) ? ps : Os
```

#### 1204. `bundles/bloxd.io/main.js` (Changed code · before: `L28396` → after: `L28635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28635) · [Before (L28396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28396)

```diff
-             return UU.normalize("NFC").replace(/\[[^\]]*\]/g, " ").split(/[\s_-]+/u).map((UU => UU.replace(/[^\p{L}\p{M}\p{N}]/gu, ""))).filter((UU => UU.length > 0)).join("-")
+             return es(ss)
```

#### 1205. `bundles/bloxd.io/main.js` (Changed code · before: `L28400-L28401` → after: `L28639-L28640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28639-L28640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28639-L28640) · [Before (L28400-L28401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28400-L28401)

```diff
-             const uU = pU(UU);
-             return uU.length >= gU ? uU : null
+             const ds = Object.keys(Bs.h.socialServerPorts).map((ss => Number(ss)));
+             return ds[(0, fs.b)(ss, 0, ds.length)]
```

#### 1206. `bundles/bloxd.io/main.js` (Changed code · before: `L28404-L28405` → after: `L28643-L28644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28643-L28644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28643-L28644) · [Before (L28404-L28405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28404-L28405)

```diff
-           function NU(UU, uU, FU) {
-             return FU ? `/${UU}/${uU}/${encodeURIComponent(FU)}` : `/${UU}/${uU}`
+           function Rs(ss) {
+             return (0, Bs.l)() ? `http://${Ys.d.localDomain}:${Bs.h.socialServerPorts[ss]}` : (0, Bs.e)() ? `https://social${ss}.preprod.bloxd.io` : `https://social${ss}.bloxd.io`
```

#### 1207. `bundles/bloxd.io/main.js` (Changed code · before: `L28408-L28409` → after: `L28647-L28648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28647-L28648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28647-L28648) · [Before (L28408-L28409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28408-L28409)

```diff
-           function dU(UU, uU, FU) {
-             return uU === FU.urlId && UU !== FU.path ? FU.path : null
+           function Ss(ss) {
+             return `social_updates_${ss}`
```

#### 1208. `bundles/bloxd.io/main.js` (Changed code · before: `L28413-L28414` → after: `L28658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28658) · [Before (L28413-L28414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28413-L28414)

```diff
-             var uU;
-             return UU.urlId ? NU("player", UU.urlId, null !== (uU = nU(UU.name)) && void 0 !== uU ? uU : UU.name) : `/player/${encodeURIComponent(UU.name)}`
+             return ss.replace(/[^0-9a-zA-Z]/g, "").toUpperCase()
```

#### 1209. `bundles/bloxd.io/main.js` (Changed code · before: `L28416-L28417` → after: `L28660-L28662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28660-L28662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28660-L28662) · [Before (L28416-L28417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28416-L28417)

```diff
-           const oU = /^\/player\/([^/]+)\/?$/,
-             WU = /^\/player\/([^/]+)\/[^/]+\/?$/;
+           const ys = 3,
+             Zs = 6,
+             Cs = "socialBar:profanePartyCode";
```

#### 1210. `bundles/bloxd.io/main.js` (Changed code · before: `L28420-L28437` → after: `L28665-L28669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28665-L28669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28665-L28669) · [Before (L28420-L28437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28420-L28437)

```diff
-             var uU;
-             const FU = null === (uU = oU.exec(UU)) || void 0 === uU ? void 0 : uU[1];
-             if (void 0 === FU) {
-               var tU;
-               const uU = null === (tU = WU.exec(UU)) || void 0 === tU ? void 0 : tU[1];
-               return void 0 !== uU && aU(uU) ? {
-                 urlId: uU
-               } : null
-             }
-             let gU;
-             try {
-               gU = decodeURIComponent(FU)
-             } catch {
-               return null
-             }
-             return gU ? {
- ... (2 more removed lines; see GitHub link above)
+             const ds = [];
+             if ((0, Gs.P)(ss)) return ds.push("Party Code is empty"), ds;
+             ss.length < ys && ds.push("Party Code is too short, must be at least 3 digits long"), ss.length > Zs && ds.push("Party Code is too long, must be at most 6 digits long"), ss.match(/^[0-9A-Z]+$/) || ds.push("Party Code must only contain uppercase alphanumeric characters … [truncated]
+             const xs = Number.parseInt(ss[0], 36);
+             return Object.keys(Bs.h.socialServerPorts).includes(String(xs)) || ds.push("First digit of Party Code must be valid Social Server index"), 0 === ds.length && Ks(ss) && ds.push(Cs), ds
```

#### 1211. `bundles/bloxd.io/main.js` (Changed code · before: `L28466-L28471` → after: `L28673-L28692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28673-L28692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28673-L28692) · [Before (L28466-L28471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28466-L28471)

```diff
-             return Array.from({
-               length: 10
-             }, ((uU, FU) => {
-               var tU;
-               return null !== (tU = null === UU || void 0 === UU ? void 0 : UU[FU]) && void 0 !== tU ? tU : ""
-             }))
+             let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+             const xs = Object.keys(Bs.h.socialServerPorts),
+               Gs = (0, fs.b)(ss, 0, Object.keys(Bs.h.socialServerPorts).length),
+               Ys = parseInt(xs[Gs.toString()]).toString(36).toUpperCase(),
+               Xs = 36 ** (ds - 1),
+               rs = (0, fs.b)(ss, 0, Xs);
+             for (let fs = 0; fs < Xs; fs++) {
+               const ss = `${Ys}${((rs+fs)%Xs).toString(36).toUpperCase()}`;
+               if (!Ks(ss)) return ss
+             }
+             throw new Error(`Every Party Code with prefix ${Ys} is profane`)
+           }
+         }, , , , , , (ss, ds, xs) => {
+           function fs(ss, ds, xs) {
+             if (ds === xs) return ds;
+             let fs = 0,
+ ... (4 more added lines; see GitHub link above)
```

#### 1212. `bundles/bloxd.io/main.js` (Changed code · before: `L28492` → after: `L28695-L28699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28695-L28699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28695-L28699) · [Before (L28492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28492)

```diff
-             e: () => aU
+             b: () => fs
+           })
+         }, , , , , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             c: () => Bs
```

#### 1213. `bundles/bloxd.io/main.js` (Changed code · before: `L28565` → after: `L28772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28772) · [Before (L28565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28565)

```diff
-         }, , , , , , (UU, uU, FU) => {
+         }, , , , , , , , (ss, ds, xs) => {
```

#### 1214. `bundles/bloxd.io/main.js` (Changed code · before: `L28571` → after: `L28778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28778) · [Before (L28571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28571)

```diff
-           var tU = FU(30),
+           var fs = xs(23),
```

#### 1215. `bundles/bloxd.io/main.js` (Changed code · before: `L28573-L28575` → after: `L28780-L28782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28780-L28782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28780-L28782) · [Before (L28573-L28575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28573-L28575)

```diff
-             gU = FU(34),
-             pU = FU(721),
-             nU = FU(1506);
+             Gs = xs(31),
+             Ys = xs(744),
+             Xs = xs(1484);
```

#### 1216. `bundles/bloxd.io/main.js` (Changed code · before: `L28587-L28588` → after: `L28794-L28795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28794-L28795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28794-L28795) · [Before (L28587-L28588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28587-L28588)

```diff
-                 FU = gU.g.getItem(AU);
-               if ((0, pU.Q)(FU) || uU.push(FU), "undefined" !== typeof navigator) {
+                 xs = Gs.i.getItem(qs);
+               if ((0, Ys.P)(xs) || ds.push(xs), "undefined" !== typeof navigator) {
```

#### 1217. `bundles/bloxd.io/main.js` (Changed code · before: `L28594` → after: `L28801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28801) · [Before (L28594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28594)

```diff
-               const tU = null !== (UU = this.getBestLanguageCodeFromCandidates(uU)) && void 0 !== UU ? UU : NU.ENGLISH;
+               const fs = null !== (ss = this.getBestLanguageCodeFromCandidates(ds)) && void 0 !== ss ? ss : rs.ENGLISH;
```

#### 1218. `bundles/bloxd.io/main.js` (Changed code · before: `L28602` → after: `L28809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28809) · [Before (L28602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28602)

```diff
-               null !== uU ? this.setCurrentLanguageCode(uU) : console.error(`Failed set language: could not infer language from "${UU}"`)
+               null !== ds ? this.setCurrentLanguageCode(ds) : console.error(`Failed set language: could not infer language from "${ss}"`)
```

#### 1219. `bundles/bloxd.io/main.js` (Changed code · before: `L28605` → after: `L28812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28812) · [Before (L28605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28605)

```diff
-               UU !== this.currentLanguageCode && (this.currentLanguageCode = UU, gU.g.setItem(AU, UU), "undefined" !== typeof document && (document.documentElement.lang = UU), dU.emit("languageCodeUpdated", UU))
+               ss !== this.currentLanguageCode && (this.currentLanguageCode = ss, Gs.i.setItem(qs, ss), "undefined" !== typeof document && (document.documentElement.lang = ss), Es.emit("languageCodeUpdated", ss))
```

#### 1220. `bundles/bloxd.io/main.js` (Changed code · before: `L28632-L28647` → after: `L28839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28839) · [Before (L28632-L28647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28632-L28647)

```diff
-           const GU = [2, 0, 1, "h", 214, 52, "i", 191, 137, 6, 25, 8, 255, "length", "undefined", 7, void 0, "d", "c", 155, 63, "fromCodePoint", 12, "push", 103, 250, "a", 3, 209, "g", "e", 11, 9, 23, 176, 150, 91, 29, 8191, 88, 13, 14, 231, 117, 33554432, 67108864, 66, 40];
- 
-           function PU(...UU) {
-             return UU[GU[13]] = GU[2], typeof xU[UU[GU[1]]] === GU[14] ? xU[UU[GU[1]]] = function(...UU) {
-               for (yU(UU[GU[13]] = GU[2], UU[-GU[5]] = 'H^UeWGFcfpRhTOnlKAtBiq/I~C{`,#dMkb:+gDJ.<PE4_;*$=S0Q82ZNYvsr%1owL>?[mVXa9jx]y7(!@3)&65u|z}"', UU[GU[0]] = "" + (UU[GU[1]] || ""), UU[-GU[4]] = UU[GU[0]].length, UU[GU[10]] = [], UU[GU[8]] = GU[1], UU[GU[9]] = GU[1], UU[-GU[7 … [truncated]
-                 if (UU[GU[6]] = UU[-GU[5]].indexOf(UU[GU[0]][UU[GU[3]]]), UU[GU[6]] !== -GU[2])
-                   if (UU[-GU[7]] < GU[1]) UU[-GU[7]] = UU[GU[6]];
-                   else {
-                     yU(UU[-GU[7]] += UU[GU[6]] * GU[36], UU[GU[8]] |= UU[-GU[7]] << UU[GU[9]], UU[GU[9]] += (UU[-GU[7]] & GU[38]) > GU[39] ? GU[40] : GU[41]);
-                     do {
-                       yU(UU[GU[10]].push(UU[GU[8]] & GU[12]), UU[GU[8]] >>= GU[11], UU[GU[9]] -= GU[11])
-                     } while (UU[GU[9]] > GU[15]);
-                     UU[-GU[7]] = -GU[2]
-                   } return UU[-GU[7]] > -GU[2] && UU[GU[10]].push((UU[GU[8]] | UU[-GU[7]] << UU[GU[9]]) & GU[12]), hU(UU[GU[10]])
-             }(LU[UU[GU[1]]]) : xU[UU[GU[1]]]
-           }
+           const Rs = ["b", 0, 1, "h", 44, 152, "i", 7, 130, 62, 4, 8, 255, "length", "c", "d", "a", "undefined", void 0, 2, 3, 223, 63, 6, "fromCodePoint", 12, "push", 56, 129, 127, !1, !0, 28, 9, 91, "e", 238, 8191, 88, 13, 14, 33554432, 67108864, 94, null, 60, 112];
```

#### 1221. `bundles/bloxd.io/main.js` (Changed code · before: `L28650` → after: `L28842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28842) · [Before (L28650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28650)

```diff
-             return UU[GU[13]] = GU[2], typeof bU !== GU[14] && bU ? (new bU).decode(new qU(UU[GU[1]])) : typeof CU !== GU[14] && CU ? CU.from(UU[GU[1]]).toString("utf-8") : sU(UU[GU[1]])
+             return ss[Rs[13]] = Rs[2], typeof is !== Rs[17] && is ? (new is).decode(new Os(ss[Rs[1]])) : typeof ps !== Rs[17] && ps ? ps.from(ss[Rs[1]]).toString("utf-8") : es(ss[Rs[1]])
```

#### 1222. `bundles/bloxd.io/main.js` (Changed code · before: `L28654-L28696` → after: `L28846-L28901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28846-L28901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28846-L28901) · [Before (L28654-L28696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28654-L28696)

```diff
-           yU(xU = {}, LU = ["+%wSr9;vllHmxCPMp*(Sp!;$rAI:^", '"YaF_+n*>wPjbGti<{NyQ*Js&%#o!UwEKww,J<0d;?a[V~G4~l9p', "A{FNb(~@EibV]`.MSaLF4DLFLv4A29MD1A>Zp%6:z>i!vSkEhvU", "0:_7.)ff@2{R<$WdsIdWDrC3yY:nO6kEwonb%7C+ow:`>~A<`%J,nvzTPn", "(rGMXNiU:vJjC=={0H", "YnIb>6~uof&XZnwA5;#yW=+ … [truncated]
-             var UU, uU, FU, tU = [function() {
-               return globalThis
-             }, function() {
-               return global
-             }, function() {
-               return window
-             }, function() {
-               return new Function("return this")()
-             }];
-             yU(UU = void 0, uU = []);
-             try {
-               yU(UU = Object, uU[GU[23]]("".__proto__.constructor.name))
-             } catch (qU) {}
-             UU: for (FU = GU[1]; FU < tU[GU[13]]; FU++) try {
-               var aU;
- ... (27 more removed lines; see GitHub link above)
+           if (Ws(Ls = {}, Vs = ["?j2zG1#<Isad:*l]Jr&)t13;8Y;r%~q;Gca", "bW6r/FU.i6!T>XYT@zi&ZM~*289J(#7]];Ri$Xl", '>yyeNw_j#8O`a=";B0~rq"$)YL$g1,fEq7tZn0PJ&Xk"l&i#])rZ3ecTZ|7', 'U,M%!o]sLY_C}XV#~j$)Kkq"E|', '^_m"~C&VHk6qgIO$gJ/R=4ojxLpteK:pSK!H<SnV^ke{)G', 'k|xR+Ux.FW]`d,b2>rD&e= … [truncated]
+               Ws(ss[Rs[13]] = Rs[1], ss[Rs[16]] = [function() {
+                 return globalThis
+               }, function() {
+                 return global
+               }, function() {
+                 return window
+               }, function() {
+                 return new Function("return this")()
+               }], ss[Rs[0]] = Rs[18], ss[Rs[14]] = []);
+               try {
+                 Ws(ss[Rs[0]] = Object, ss[Rs[14]][Rs[26]]("".__proto__.constructor.name))
+               } catch (Vs) {}
+               ss: for (ss[Rs[15]] = Rs[1]; ss[Rs[15]] < ss[Rs[16]][Rs[13]]; ss[Rs[15]]++) try {
+                 for (ss[Rs[0]] = ss[Rs[16]][ss[Rs[15]]](), ss[Rs[10]] = Rs[1]; ss[Rs[10]] < ss[Rs[14]][Rs[13]]; ss[Rs[10]]++)
+                   if (typeof ss[Rs[0]][ss[Rs[14]][ss[Rs[10]]]] === Rs[17]) continue ss;
+ ... (40 more added lines; see GitHub link above)
```

#### 1223. `bundles/bloxd.io/main.js` (Changed code · before: `L28698` → after: `L28903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28903) · [Before (L28698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28698)

```diff
-                     yU(pU += NU * GU[36], aU |= pU << gU, gU += (pU & GU[38]) > GU[39] ? GU[40] : GU[41]);
+                     Ws(ss[Rs[7]] += ss[Rs[33]] * Rs[34], ss[Rs[35]] |= ss[Rs[7]] << ss[Rs[36]], ss[Rs[36]] += (ss[Rs[7]] & Rs[37]) > Rs[38] ? Rs[39] : Rs[40]);
```

#### 1224. `bundles/bloxd.io/main.js` (Changed code · before: `L28700-L28705` → after: `L28905-L28908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28905-L28908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28905-L28908) · [Before (L28700-L28705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28700-L28705)

```diff
-                       yU(tU.push(aU & GU[12]), aU >>= GU[11], gU -= GU[11])
-                     } while (gU > GU[15]);
-                     pU = -GU[2]
-                   }
-               }
-               return pU > -GU[2] && tU.push((aU | pU << gU) & GU[12]), hU(tU)
+                       Ws(ss[Rs[15]].push(ss[Rs[35]] & Rs[12]), ss[Rs[35]] >>= Rs[11], ss[Rs[36]] -= Rs[11])
+                     } while (ss[Rs[36]] > Rs[7]);
+                     ss[Rs[7]] = -Rs[2]
+                   } return ss[Rs[7]] > -Rs[2] && ss[Rs[15]].push((ss[Rs[35]] | ss[Rs[7]] << ss[Rs[36]]) & Rs[12]), Ss(ss[Rs[15]])
```

#### 1225. `bundles/bloxd.io/main.js` (Changed code · before: `L28709` → after: `L28912-L28938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28912-L28938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28912-L28938) · [Before (L28709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28709)

```diff
-               return UU[GU[13]] = GU[2], typeof xU[UU[GU[1]]] === GU[14] ? xU[UU[GU[1]]] = cU(LU[UU[GU[1]]]) : xU[UU[GU[1]]]
+               return ss[Rs[13]] = Rs[2], typeof Ls[ss[Rs[1]]] === Rs[17] ? Ls[ss[Rs[1]]] = cs(Vs[ss[Rs[1]]]) : Ls[ss[Rs[1]]]
+             }
+ 
+             function vs() {
+               function ss(...ss) {
+                 return ss[Rs[13]] = Rs[2], ss[Rs[1]][Rs[2]] * Rs[42] + (ss[Rs[1]][Rs[1]] < Rs[1] ? Rs[41] | ss[Rs[1]][Rs[1]] : ss[Rs[1]][Rs[1]])
+               }
+ 
+               function ds(...ss) {
+                 switch (ss[Rs[13]] = Rs[2], ((ss[Rs[1]] & Rs[41]) !== Rs[1]) * Rs[2] + (ss[Rs[1]] < Rs[1]) * Rs[19]) {
+                   case Rs[1]:
+                     return [ss[Rs[1]] % Rs[41], Math.trunc(ss[Rs[1]] / Rs[42])];
+                   case Rs[2]:
+                     return [ss[Rs[1]] % Rs[41] - Rs[41], Math.trunc(ss[Rs[1]] / Rs[42]) + Rs[2]];
+                   case Rs[19]:
+                     return [((ss[Rs[1]] + Rs[41]) % Rs[41] + Rs[41]) % Rs[41], Math.round(ss[Rs[1]] / Rs[42])];
+ ... (11 more added lines; see GitHub link above)
```

#### 1226. `bundles/bloxd.io/main.js` (Changed code · before: `L28713-L28727` → after: `L28943-L28956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28943-L28956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28943-L28956) · [Before (L28713-L28727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28713-L28727)

```diff
-               return zU(118) in EU && function(...UU) {
-                 function uU(...UU) {
-                   return UU[GU[13]] = GU[2], UU[GU[1]][GU[2]] * GU[45] + (UU[GU[1]][GU[1]] < GU[1] ? GU[44] | UU[GU[1]][GU[1]] : UU[GU[1]][GU[1]])
-                 }
- 
-                 function FU(...UU) {
-                   switch (UU[GU[13]] = GU[2], ((UU[GU[1]] & GU[44]) !== GU[1]) * GU[2] + (UU[GU[1]] < GU[1]) * GU[0]) {
-                     case GU[1]:
-                       return [UU[GU[1]] % GU[44], Math.trunc(UU[GU[1]] / GU[45])];
-                     case GU[2]:
-                       return [UU[GU[1]] % GU[44] - GU[44], Math.trunc(UU[GU[1]] / GU[45]) + GU[2]];
-                     case GU[0]:
-                       return [((UU[GU[1]] + GU[44]) % GU[44] + GU[44]) % GU[44], Math.round(UU[GU[1]] / GU[45])];
-                     case GU[27]:
-                       return [UU[GU[1]] % GU[44], Math.trunc(UU[GU[1]] / GU[45])]
+               return function(...ss) {
+                 return ss[Rs[13]] = Rs[2], typeof Ls[ss[Rs[1]]] === Rs[17] ? Ls[ss[Rs[1]]] = function(ss) {
+                   var ds, xs, fs, Bs, Gs, Ys, Xs;
+                   for (Ws(ds = "" + (ss || ""), xs = ds.length, fs = [], Bs = Rs[1], Gs = Rs[1], Ys = -Rs[2]), Xs = Rs[1]; Xs < xs; Xs++) {
+                     var rs = '+EJZKqtnlCPVIihWrFo6w&}k9L7[M>as_%c](bu#.503`B@1TA/~e<g4:p"DN!2yf^H{R=*?Q;)U,Xv8Gxjm$|zSOYd'.indexOf(ds[Xs]);
+                     if (rs !== -Rs[2])
+                       if (Ys < Rs[1]) Ys = rs;
+                       else {
+                         Ws(Ys += rs * Rs[34], Bs |= Ys << Gs, Gs += (Ys & Rs[37]) > Rs[38] ? Rs[39] : Rs[40]);
+                         do {
+                           Ws(fs.push(Bs & Rs[12]), Bs >>= Rs[11], Gs -= Rs[11])
+                         } while (Gs > Rs[7]);
+                         Ys = -Rs[2]
+                       }
```

#### 1227. `bundles/bloxd.io/main.js` (Changed code · before: `L28729-L28731` → after: `L28958-L28975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28958-L28975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28958-L28975) · [Before (L28729-L28731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28729-L28731)

```diff
-                 }
-                 UU[GU[13]] = GU[1], yU(UU[GU[26]] = uU([GU[0], 4]), UU[GU[2]] = uU([GU[2], GU[0]]), UU[GU[46]] = UU[GU[26]] + UU[GU[2]], UU[GU[17]] = UU[GU[46]] - UU[GU[2]], UU[GU[30]] = UU[GU[17]] * GU[0], UU[GU[47]] = UU[GU[30]] / GU[0], console.log(FU(UU[GU[46]])), console.log … [truncated]
-               }(), (0, gU.n)() && (0, nU[GU[3]])(), JU(...arguments)
+                   return Ys > -Rs[2] && fs.push((Bs | Ys << Gs) & Rs[12]), Ss(fs)
+                 }(Vs[ss[Rs[1]]]) : Ls[ss[Rs[1]]]
+               }(95) in bs && function(...ss) {
+                 var ds;
+                 Ws(ss[Rs[13]] = Rs[1], ds = function(...ss) {
+                   Ws(ss[Rs[13]] = Rs[2], this.capacity = ss[Rs[1]], this.length = Rs[1], this.map = {}, this.head = Rs[44], this.tail = Rs[44])
+                 }, ds.prototype.get = function(...ss) {
+                   var ds;
+                   return Ws(ss[Rs[13]] = Rs[2], ds = this.map[ss[Rs[1]]]), ds ? (this.remove(ds), this.insert(ds.key, ds.val), ds.val) : -Rs[2]
+                 }, ds.prototype.put = function(ss, ds) {
+                   this.map[ss] ? (this.remove(this.map[ss]), this.insert(ss, ds)) : this.length === this.capacity ? (this.remove(this.head), this.insert(ss, ds)) : (this.insert(ss, ds), this.length++)
+                 }, ds.prototype.remove = function(...ss) {
+                   Ws(ss[Rs[13]] = Rs[2], ss[-Rs[46]] = ss[Rs[1]].prev, ss[-Rs[45]] = ss[Rs[1]].next), ss[-Rs[45]] && (ss[-Rs[45]].prev = ss[-Rs[46]]), ss[-Rs[46]] && (ss[-Rs[46]].next = ss[-Rs[45]]), this.head === ss[Rs[1]] && (this.head = ss[-Rs[45]]), this.tail === ss[Rs[1]] && … [truncated]
+                 }, ds.prototype.insert = function(ss, ds) {
+                   var xs = new List(ss, ds);
+                   Ws(this.tail ? (this.tail.next = xs, xs.prev = this.tail, this.tail = xs) : (this.tail = xs, this.head = xs), this.map[ss] = xs)
+ ... (2 more added lines; see GitHub link above)
```

#### 1228. `bundles/bloxd.io/main.js` (Changed code · before: `L28738` → after: `L28982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28982) · [Before (L28738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28738)

```diff
-         }, , , , , , , , (UU, uU, FU) => {
+         }, , , , , , , (ss, ds, xs) => {
```

#### 1229. `bundles/bloxd.io/main.js` (Changed code · before: `L28743` → after: `L28987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28987) · [Before (L28743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28743)

```diff
-             h: () => aU
+             g: () => Bs
```

#### 1230. `bundles/bloxd.io/main.js` (Changed code · before: `L28746` → after: `L28990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28990) · [Before (L28746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28746)

```diff
-             const WU = [0, 1, 8, 255, "length", "b", 163, 179, "a", "e", "undefined", void 0, 181, "d", 3, 2, 63, 6, "fromCodePoint", 7, 12, "push", "h", "c", 102, 9, 91, "f", 8191, 88, 13, 14, 26, 184, "i", 5, 78, 204, 1023, 65536, 10, 55296, 56320, 185, "g", 211, 137, 128, 235, … [truncated]
+             const Ks = ["b", 0, 1, 8, 3, "a", "i", "g", "e", "f", 4, 255, "length", "d", "undefined", void 0, 90, 121, 221, 2, 63, 6, "fromCodePoint", 7, 12, "push", "c", 19, "h", 9, 91, 8191, 88, 13, 14, !1, 5, 37, 45, 72, 126, 127, 83, "v2", 128, null, 27, !0, 160, 205, 107, 87 … [truncated]
```

#### 1231. `bundles/bloxd.io/main.js` (Changed code · before: `L28749-L28754` → after: `L28993-L28996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28993-L28996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28993-L28996) · [Before (L28749-L28754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28749-L28754)

```diff
-               return FU[WU[4]] = WU[1], typeof UU[FU[WU[0]]] === WU[10] ? UU[FU[WU[0]]] = function(UU) {
-                 var uU, FU, tU, aU, gU, pU, nU;
-                 for (qU(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = WU[0], gU = WU[0], pU = -WU[1]), nU = WU[0]; nU < FU; nU++) {
-                   var NU = 'qwx9/#}{v.@|>K$zj"XBTCsE156hQu8+rk2DZe=Pm&!(^`pnSU3<%?bRN_);FW,Jlg:cdHiyfY4~aGo]*[AILO0MtV7'.indexOf(uU[nU]);
-                   if (NU !== -WU[1])
-                     if (pU < WU[0]) pU = NU;
+               return xs[Ks[12]] = Ks[2], typeof ss[xs[Ks[1]]] === Ks[14] ? ss[xs[Ks[1]]] = function(...ss) {
+                 for (ps(ss[Ks[12]] = Ks[2], ss[Ks[5]] = 'myTGjUpCthODYJAZenXVKWFiSPNHIqkLl8rR,fg~|$xd!bs_Ba"c5uQE&6o/M+{)#:;^2[*7}3=(z1@.]>0v9?<4w%`', ss[Ks[0]] = "" + (ss[Ks[1]] || ""), ss[Ks[4]] = ss[Ks[0]].length, ss[Ks[10]] = [], ss[Ks[8]] = Ks[1], ss[Ks[9]] = Ks[1], ss[Ks[7] … [truncated]
+                   if (ss[Ks[6]] = ss[Ks[5]].indexOf(ss[Ks[0]][ss[Ks[3]]]), ss[Ks[6]] !== -Ks[2])
+                     if (ss[Ks[7]] < Ks[1]) ss[Ks[7]] = ss[Ks[6]];
```

#### 1232. `bundles/bloxd.io/main.js` (Changed code · before: `L28756` → after: `L28998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L28998) · [Before (L28756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28756)

```diff
-                       qU(pU += NU * WU[26], aU |= pU << gU, gU += (pU & WU[28]) > WU[29] ? WU[30] : WU[31]);
+                       ps(ss[Ks[7]] += ss[Ks[6]] * Ks[30], ss[Ks[8]] |= ss[Ks[7]] << ss[Ks[9]], ss[Ks[9]] += (ss[Ks[7]] & Ks[31]) > Ks[32] ? Ks[33] : Ks[34]);
```

#### 1233. `bundles/bloxd.io/main.js` (Changed code · before: `L28758-L28764` → after: `L29000-L29008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29000-L29008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29000-L29008) · [Before (L28758-L28764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28758-L28764)

```diff
-                         qU(tU.push(aU & WU[3]), aU >>= WU[2], gU -= WU[2])
-                       } while (gU > WU[19]);
-                       pU = -WU[1]
-                     }
-                 }
-                 return pU > -WU[1] && tU.push((aU | pU << gU) & WU[3]), xU(tU)
-               }(uU[FU[WU[0]]]) : UU[FU[WU[0]]]
+                         ps(ss[Ks[10]].push(ss[Ks[8]] & Ks[11]), ss[Ks[8]] >>= Ks[3], ss[Ks[9]] -= Ks[3])
+                       } while (ss[Ks[9]] > Ks[23]);
+                       ss[Ks[7]] = -Ks[2]
+                     } return ss[Ks[7]] > -Ks[2] && ss[Ks[10]].push((ss[Ks[8]] | ss[Ks[7]] << ss[Ks[9]]) & Ks[11]), Ls(ss[Ks[10]])
+               }(ds[xs[Ks[1]]]) : ss[xs[Ks[1]]]
+             }
+ 
+             function Ls(...ss) {
+               return ss[Ks[12]] = Ks[2], typeof Ys !== Ks[14] && Ys ? (new Ys).decode(new Xs(ss[Ks[1]])) : typeof rs !== Ks[14] && rs ? rs.from(ss[Ks[1]]).toString("utf-8") : Ns(ss[Ks[1]])
```

#### 1234. `bundles/bloxd.io/main.js` (Changed code · before: `L28768` → after: `L29012-L29025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29012-L29025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29012-L29025) · [Before (L28768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28768)

```diff
-               return UU[WU[4]] = WU[1], typeof pU !== WU[10] && pU ? (new pU).decode(new nU(UU[WU[0]])) : typeof NU !== WU[10] && NU ? NU.from(UU[WU[0]]).toString("utf-8") : oU(UU[WU[0]])
+               if (xs[Ks[12]] = Ks[4], xs[Ks[1]] === function(...xs) {
+                   return xs[Ks[12]] = Ks[2], typeof ss[xs[Ks[1]]] === Ks[14] ? ss[xs[Ks[1]]] = function(...ss) {
+                     for (ps(ss[Ks[12]] = Ks[2], ss[Ks[2]] = 'U&MOmNCHJsEITQRjbVaXedpAFWfghSoiqkBlnrcKGZuPv?(w%2xD)Y7"tL_.y^>[8`z]~#*59=}<0+31|/!4:$;6@{,', ss[Ks[27]] = "" + (ss[Ks[1]] || ""), ss[Ks[4]] = ss[Ks[27]].length, ss[Ks[10]] = [], ss[Ks[8]] = Ks[1], ss[Ks[9]] = Ks[1], ss … [truncated]
+                       if (ss[Ks[29]] = ss[Ks[2]].indexOf(ss[Ks[27]][ss[Ks[28]]]), ss[Ks[29]] !== -Ks[2])
+                         if (ss[Ks[7]] < Ks[1]) ss[Ks[7]] = ss[Ks[29]];
+                         else {
+                           ps(ss[Ks[7]] += ss[Ks[29]] * Ks[30], ss[Ks[8]] |= ss[Ks[7]] << ss[Ks[9]], ss[Ks[9]] += (ss[Ks[7]] & Ks[31]) > Ks[32] ? Ks[33] : Ks[34]);
+                           do {
+                             ps(ss[Ks[10]].push(ss[Ks[8]] & Ks[11]), ss[Ks[8]] >>= Ks[3], ss[Ks[9]] -= Ks[3])
+                           } while (ss[Ks[9]] > Ks[23]);
+                           ss[Ks[7]] = -Ks[2]
+                         } return ss[Ks[7]] > -Ks[2] && ss[Ks[10]].push((ss[Ks[8]] | ss[Ks[7]] << ss[Ks[9]]) & Ks[11]), Ls(ss[Ks[10]])
+                   }(ds[xs[Ks[1]]]) : ss[xs[Ks[1]]]
+                 }(106)) return xs[Ks[2]] + xs[Ks[19]]
```

#### 1235. `bundles/bloxd.io/main.js` (Changed code · before: `L28772-L28773` → after: `L29029-L29030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29029-L29030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29029-L29030) · [Before (L28772-L28773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28772-L28773)

```diff
-             qU(UU = {}, uU = ["I2z.sO!p2bVlYS`BIYF40_x1blrS`jiBZ6W{", "e6L3>H95AJazQ9/=le$+[=w[nJEa)=e1Ed*.s", "u4&~taD[pvL|a9/=A`;@", 'O9H3W]kDSCl5h$,!idq81y8Z/buKSI_Q=_r}*%UKM)_iNI21C}]%pWC{h"e', "4NiRF<>x", 'Bpzb"=M_&".9O*3m=T<GRi`w', '7?1hmYfXSF92~6MDTu"8:,Z>F$', "2}u@>H[KHBi … [truncated]
-               qU(UU[WU[4]] = WU[0], UU[WU[8]] = [function() {
+             ps(ss = {}, ds = ["%&GO=>z|3oE3y", "?P^1h>n$;h=3&Z4rpa|pE*1yDK<*NgA", "j;8l2}bR!A", ">:(NK{pS;);l1,)nrQ_amBS=aZ.y9vpP[3*z_*+J_;3Fj7BN", "v*+L^.4C,#V.v_lk/GP(sot<ahgz5vbV", "*{s5%v.cm;yQEo4qoKykd0O,5J", "tsE5TuMX#Y=&CNpg~fe@n[c)^6:A~ABN3&E3.6Z[|Kr[|e6$V6lHvgS5U", "x:$H … [truncated]
+               ps(ss[Ks[12]] = Ks[1], ss[Ks[0]] = [function() {
```

#### 1236. `bundles/bloxd.io/main.js` (Changed code · before: `L28781` → after: `L29038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29038) · [Before (L28781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28781)

```diff
-               }], UU[WU[5]] = WU[11], UU[-WU[6]] = []);
+               }], ss[Ks[2]] = Ks[15], ss[Ks[13]] = []);
```

#### 1237. `bundles/bloxd.io/main.js` (Changed code · before: `L28783` → after: `L29040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29040) · [Before (L28783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28783)

```diff
-                 qU(UU[WU[5]] = Object, UU[-WU[6]][WU[21]]("".__proto__.constructor.name))
+                 ps(ss[Ks[2]] = Object, ss[Ks[13]][Ks[25]]("".__proto__.constructor.name))
```

#### 1238. `bundles/bloxd.io/main.js` (Changed code · before: `L28785-L28788` → after: `L29042-L29045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29042-L29045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29042-L29045) · [Before (L28785-L28788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28785-L28788)

```diff
-               UU: for (UU[WU[7]] = WU[0]; UU[WU[7]] < UU[WU[8]][WU[4]]; UU[WU[7]]++) try {
-                 for (UU[WU[5]] = UU[WU[8]][UU[WU[7]]](), UU[WU[9]] = WU[0]; UU[WU[9]] < UU[-WU[6]][WU[4]]; UU[WU[9]]++)
-                   if (typeof UU[WU[5]][UU[-WU[6]][UU[WU[9]]]] === WU[10]) continue UU;
-                 return UU[WU[5]]
+               ss: for (ss[Ks[4]] = Ks[1]; ss[Ks[4]] < ss[Ks[0]][Ks[12]]; ss[Ks[4]]++) try {
+                 for (ss[Ks[2]] = ss[Ks[0]][ss[Ks[4]]](), ss[Ks[9]] = Ks[1]; ss[Ks[9]] < ss[Ks[13]][Ks[12]]; ss[Ks[9]]++)
+                   if (typeof ss[Ks[2]][ss[Ks[13]][ss[Ks[9]]]] === Ks[14]) continue ss;
+                 return ss[Ks[2]]
```

#### 1239. `bundles/bloxd.io/main.js` (Changed code · before: `L28790-L28792` → after: `L29047-L29049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29047-L29049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29047-L29049) · [Before (L28790-L28792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28790-L28792)

```diff
-               return UU[WU[5]] || this
-             }() || {}, pU = FU.TextDecoder, nU = FU.Uint8Array, NU = FU.po, dU = FU.String || String, AU = FU.Array || Array, oU = function(...UU) {
-               return qU(UU[WU[4]] = WU[0], UU[WU[8]] = new AU(WU[47]), UU[WU[5]] = dU[WU[18]] || dU.fromCharCode, UU[WU[12]] = []),
+               return ss[Ks[2]] || this
+             }() || {}, Ys = xs.TextDecoder, Xs = xs.Uint8Array, rs = xs.qE, Es = xs.String || String, qs = xs.Array || Array, Ns = function(...ss) {
+               return ps(ss[Ks[12]] = Ks[1], ss[Ks[0]] = new qs(Ks[44]), ss[Ks[26]] = Es[Ks[22]] || Es.fromCharCode, ss[Ks[16]] = []),
```

#### 1240. `bundles/bloxd.io/main.js` (Changed code · before: `L28794-L28795` → after: `L29051-L29111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29051-L29111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29051-L29111) · [Before (L28794-L28795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28794-L28795)

```diff
-                   for (qU(uU[WU[4]] = WU[1], uU[WU[8]] = WU[11], uU[WU[15]] = WU[11], uU[WU[14]] = uU[WU[0]][WU[4]], UU[WU[12]][WU[4]] = WU[0]), uU[WU[13]] = WU[0]; uU[WU[13]] < uU[WU[14]];) qU(uU[WU[15]] = uU[WU[0]][uU[WU[13]]++], uU[WU[15]] <= WU[74] ? uU[WU[8]] = uU[WU[15]] :  … [truncated]
-                   return UU[WU[12]].join("")
+                   for (ps(ds[Ks[12]] = Ks[2], ds[-Ks[20]] = Ks[15], ds[Ks[19]] = Ks[15], ds[Ks[18]] = ds[Ks[1]][Ks[12]], ss[Ks[16]][Ks[12]] = Ks[1]), ds[Ks[17]] = Ks[1]; ds[Ks[17]] < ds[Ks[18]];) ps(ds[Ks[19]] = ds[Ks[1]][ds[Ks[17]]++], ds[Ks[19]] <= Ks[41] ? ds[-Ks[20]] = ds[Ks[ … [truncated]
+                   return ss[Ks[16]].join("")
+                 }
+             }()), ws(Ks[50]);
+             let is = Ks[43];
+             fs = () => is;
+             const Os = globalThis[ws(109)];
+             if (ps(Gs = () => Os, Bs = (...xs) => {
+                 function fs(...xs) {
+                   return xs[Ks[12]] = Ks[2], typeof ss[xs[Ks[1]]] === Ks[14] ? ss[xs[Ks[1]]] = function(ss) {
+                     var ds, xs, fs, Bs, Gs, Ys, Xs;
+                     for (ps(ds = "" + (ss || ""), xs = ds.length, fs = [], Bs = Ks[1], Gs = Ks[1], Ys = -Ks[2]), Xs = Ks[1]; Xs < xs; Xs++) {
+                       var rs = 'AdBl$ucZ(`^Kw/;<ioCk8{NbY,_=mD%GH]"!2pWf)}XsL643tPqr9hgE75:SJ~&a0jnM*VeTIUzRQO>[+|vy?.1x@#F'.indexOf(ds[Xs]);
+                       if (rs !== -Ks[2])
+                         if (Ys < Ks[1]) Ys = rs;
+                         else {
+ ... (45 more added lines; see GitHub link above)
```

#### 1241. `bundles/bloxd.io/main.js` (Changed code · before: `L28797` → after: `L29113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29113) · [Before (L28797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28797)

```diff
-             }()), KU(105) + "j" in LU && function(...FU) {
+               }), Ks[47]) {
```

#### 1242. `bundles/bloxd.io/main.js` (Changed code · before: `L28799-L28801` → after: `L29115-L29117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29115-L29117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29115-L29117) · [Before (L28799-L28801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28799-L28801)

```diff
-                 for (qU(UU[WU[4]] = WU[1], UU[WU[24]] = 'AO,9TNG*w_`:a!ri}l?<QkI>".s%4S;BJ|C$D3X~jd0xfpMz1H6v28LU&t@onK#h^PbcyR=g{uY(+F5mq)/E7][ZeVW', UU[WU[5]] = "" + (UU[WU[0]] || ""), UU[WU[23]] = UU[WU[5]].length, UU[WU[32]] = [], UU[WU[9]] = WU[0], UU[WU[27]] = WU[0], UU[WU[ … [truncated]
-                   if (UU[WU[25]] = UU[WU[24]].indexOf(UU[WU[5]][UU[WU[22]]]), UU[WU[25]] !== -WU[1])
-                     if (UU[WU[19]] < WU[0]) UU[WU[19]] = UU[WU[25]];
+                 for (ps(ss[Ks[12]] = Ks[2], ss[Ks[5]] = ':(0$ds[QmD_Ku<NzeYO{yvrt84C^7!1GP52~wM*|Bn9g,aUb&#"Z?fFA/o+H`xXlVcIE;ih}>LS3]R6k)JjTpq=W@%.', ss[Ks[48]] = "" + (ss[Ks[1]] || ""), ss[Ks[26]] = ss[Ks[48]].length, ss[Ks[13]] = [], ss[Ks[8]] = Ks[1], ss[Ks[49]] = Ks[1], ss[K … [truncated]
+                   if (ss[Ks[6]] = ss[Ks[5]].indexOf(ss[Ks[48]][ss[Ks[28]]]), ss[Ks[6]] !== -Ks[2])
+                     if (ss[Ks[23]] < Ks[1]) ss[Ks[23]] = ss[Ks[6]];
```

#### 1243. `bundles/bloxd.io/main.js` (Changed code · before: `L28803` → after: `L29119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29119) · [Before (L28803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28803)

```diff
-                       qU(UU[WU[19]] += UU[WU[25]] * WU[26], UU[WU[9]] |= UU[WU[19]] << UU[WU[27]], UU[WU[27]] += (UU[WU[19]] & WU[28]) > WU[29] ? WU[30] : WU[31]);
+                       ps(ss[Ks[23]] += ss[Ks[6]] * Ks[30], ss[Ks[8]] |= ss[Ks[23]] << ss[Ks[49]], ss[Ks[49]] += (ss[Ks[23]] & Ks[31]) > Ks[32] ? Ks[33] : Ks[34]);
```

#### 1244. `bundles/bloxd.io/main.js` (Changed code · before: `L28805-L28808` → after: `L29121-L29124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29121-L29124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29121-L29124) · [Before (L28805-L28808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28805-L28808)

```diff
-                         qU(UU[WU[32]].push(UU[WU[9]] & WU[3]), UU[WU[9]] >>= WU[2], UU[WU[27]] -= WU[2])
-                       } while (UU[WU[27]] > WU[19]);
-                       UU[WU[19]] = -WU[1]
-                     } return UU[WU[19]] > -WU[1] && UU[WU[32]].push((UU[WU[9]] | UU[WU[19]] << UU[WU[27]]) & WU[3]), xU(UU[WU[32]])
+                         ps(ss[Ks[13]].push(ss[Ks[8]] & Ks[11]), ss[Ks[8]] >>= Ks[3], ss[Ks[49]] -= Ks[3])
+                       } while (ss[Ks[49]] > Ks[23]);
+                       ss[Ks[23]] = -Ks[2]
+                     } return ss[Ks[23]] > -Ks[2] && ss[Ks[13]].push((ss[Ks[8]] | ss[Ks[23]] << ss[Ks[49]]) & Ks[11]), Ls(ss[Ks[13]])
```

#### 1245. `bundles/bloxd.io/main.js` (Changed code · before: `L28811-L28812` → after: `L29127-L29128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29127-L29128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29127-L29128) · [Before (L28811-L28812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28811-L28812)

```diff
-               function aU(...FU) {
-                 return FU[WU[4]] = WU[1], typeof UU[FU[WU[0]]] === WU[10] ? UU[FU[WU[0]]] = tU(uU[FU[WU[0]]]) : UU[FU[WU[0]]]
+               function gs(xs) {
+                 return typeof ss[xs] === Ks[14] ? ss[xs] = us(ds[xs]) : ss[xs]
```

#### 1246. `bundles/bloxd.io/main.js` (Changed code · before: `L28818-L28821` → after: `L29131-L29136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29131-L29136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29131-L29136) · [Before (L28818-L28821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28818-L28821)

```diff
-                   function nU(...UU) {
-                     for (qU(UU[WU[4]] = WU[1], UU[WU[1]] = 'BHx"wOW}P8K)iTz#/*vmeDdZ?+^,1u7J@]6%oI(=$2<0flpQa&hGjrL3:F!RkU~s5AE.C_tSgVXY|bcMnq;{4>9y`N[', UU[WU[15]] = "" + (UU[WU[0]] || ""), UU[WU[14]] = UU[WU[15]].length, UU[WU[26]] = [], UU[WU[35]] = WU[0], UU[WU[17]] = WU[0],  … [truncated]
-                       if (UU[WU[34]] = UU[WU[1]].indexOf(UU[WU[15]][UU[-WU[33]]]), UU[WU[34]] !== -WU[1])
-                         if (UU[WU[19]] < WU[0]) UU[WU[19]] = UU[WU[34]];
+               function es(...xs) {
+                 function fs(...xs) {
+                   return xs[Ks[12]] = Ks[2], typeof ss[xs[Ks[1]]] === Ks[14] ? ss[xs[Ks[1]]] = function(...ss) {
+                     for (ps(ss[Ks[12]] = Ks[2], ss[Ks[2]] = 'yKLCoWXz:T&4d%,^k"{*.7qr1euE([6a@!f`9FDjMHt]2I8U}~Y)gVOP|RvZB/mbJw#$3_NxcAh>l+5Qis0=?;nS<pG', ss[Ks[19]] = "" + (ss[Ks[1]] || ""), ss[Ks[26]] = ss[Ks[19]].length, ss[Ks[10]] = [], ss[Ks[8]] = Ks[1], ss[Ks[51]] = Ks[1],  … [truncated]
+                       if (ss[-Ks[50]] = ss[Ks[2]].indexOf(ss[Ks[19]][ss[Ks[3]]]), ss[-Ks[50]] !== -Ks[2])
+                         if (ss[Ks[23]] < Ks[1]) ss[Ks[23]] = ss[-Ks[50]];
```

#### 1247. `bundles/bloxd.io/main.js` (Changed code · before: `L28823` → after: `L29138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29138) · [Before (L28823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28823)

```diff
-                           qU(UU[WU[19]] += UU[WU[34]] * WU[26], UU[WU[35]] |= UU[WU[19]] << UU[WU[17]], UU[WU[17]] += (UU[WU[19]] & WU[28]) > WU[29] ? WU[30] : WU[31]);
+                           ps(ss[Ks[23]] += ss[-Ks[50]] * Ks[30], ss[Ks[8]] |= ss[Ks[23]] << ss[Ks[51]], ss[Ks[51]] += (ss[Ks[23]] & Ks[31]) > Ks[32] ? Ks[33] : Ks[34]);
```

#### 1248. `bundles/bloxd.io/main.js` (Changed code · before: `L28825-L28829` → after: `L29140-L29182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29140-L29182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29140-L29182) · [Before (L28825-L28829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28825-L28829)

```diff
-                             qU(UU[WU[26]].push(UU[WU[35]] & WU[3]), UU[WU[35]] >>= WU[2], UU[WU[17]] -= WU[2])
-                           } while (UU[WU[17]] > WU[19]);
-                           UU[WU[19]] = -WU[1]
-                         } return UU[WU[19]] > -WU[1] && UU[WU[26]].push((UU[WU[35]] | UU[WU[19]] << UU[WU[17]]) & WU[3]), xU(UU[WU[26]])
-                   }
+                             ps(ss[Ks[10]].push(ss[Ks[8]] & Ks[11]), ss[Ks[8]] >>= Ks[3], ss[Ks[51]] -= Ks[3])
+                           } while (ss[Ks[51]] > Ks[23]);
+                           ss[Ks[23]] = -Ks[2]
+                         } return ss[Ks[23]] > -Ks[2] && ss[Ks[10]].push((ss[Ks[8]] | ss[Ks[23]] << ss[Ks[51]]) & Ks[11]), Ls(ss[Ks[10]])
+                   }(ds[xs[Ks[1]]]) : ss[xs[Ks[1]]]
+                 }
+                 xs[Ks[12]] = Ks[1];
+                 const Bs = require("path"),
+                   {
+                     version: Gs
+                   } = require("../../package"),
+                   {
+                     version: Ys
+                   } = require("@redacted/enterprise-plugin/package"),
+                   {
+                     version: Xs
+ ... (27 more added lines; see GitHub link above)
```

#### 1249. `bundles/bloxd.io/main.js` (Changed code · before: `L28831-L28833` → after: `L29184-L29186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29184-L29186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29184-L29186) · [Before (L28831-L28833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28831-L28833)

```diff
-                   function NU(...FU) {
-                     return FU[WU[4]] = WU[1], typeof UU[FU[WU[0]]] === WU[10] ? UU[FU[WU[0]]] = nU(uU[FU[WU[0]]]) : UU[FU[WU[0]]]
-                   }
+                     function Bs(...ss) {
+                       return ss[Ks[12]] = Ks[19], Es(rs(ws(ss[Ks[1]]), ws(ss[Ks[2]])))
+                     }
```

#### 1250. `bundles/bloxd.io/main.js` (Changed code · before: `L28835-L28838` → after: `L29188-L29190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29188-L29190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29188-L29190) · [Before (L28835-L28838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28835-L28838)

```diff
-                   function dU(...UU) {
-                     for (qU(UU[WU[4]] = WU[1], UU[WU[1]] = [], UU[-WU[36]] = WU[0], UU[WU[23]] = UU[WU[0]].length, UU[WU[37]] = WU[11], UU[WU[9]] = WU[11]); UU[-WU[36]] < UU[WU[23]];) qU(UU[WU[37]] = UU[WU[0]].charCodeAt(UU[-WU[36]]++), UU[WU[37]] >= WU[41] && UU[WU[37]] <= 56319 … [truncated]
-                     return UU[WU[1]]
-                   }
+                     function Gs(...ss) {
+                       return ss[Ks[12]] = Ks[19], qs(rs(ws(ss[Ks[1]]), ws(ss[Ks[2]])))
+                     }
```

#### 1251. `bundles/bloxd.io/main.js` (Changed code · before: `L28840-L28843` → after: `L29192-L29252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29192-L29252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29192-L29252) · [Before (L28840-L28843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28840-L28843)

```diff
-                   function AU(...UU) {
-                     for (qU(UU[WU[4]] = WU[1], UU[WU[1]] = UU[WU[0]].length, UU[WU[5]] = -WU[1], UU[WU[7]] = WU[11], UU[WU[13]] = ""); ++UU[WU[5]] < UU[WU[1]];) UU[WU[7]] = UU[WU[0]][UU[WU[5]]], UU[WU[7]] > 65535 && qU(UU[WU[7]] -= WU[39], UU[WU[13]] += tU(UU[WU[7]] >>> WU[40] &  … [truncated]
-                     return UU[WU[13]]
-                   }
+                     function Ys(...ss) {
+                       return ss[Ks[12]] = Ks[4], Ns(rs(ws(ss[Ks[1]]), ws(ss[Ks[2]])), ss[Ks[19]])
+                     }
+ 
+                     function Xs(...ss) {
+                       return ss[Ks[12]] = Ks[2], is(cs(Fs(ss[Ks[1]]), ss[Ks[1]].length * Ks[3]))
+                     }
+ 
+                     function rs(...xs) {
+                       function fs(...ss) {
+                         for (ps(ss[Ks[12]] = Ks[2], ss[Ks[5]] = '9XEv~*/seGu0qFIa}"iS+Z_|gPyN{lJ4om71TYtKA?:!.6Bjx2n%cC#(=bh`VURrWLz85OfH,DdwM$);Q@[^&<>p]k3', ss[-Ks[4]] = "" + (ss[Ks[1]] || ""), ss[Ks[26]] = ss[-Ks[4]].length, ss[Ks[62]] = [], ss[Ks[61]] = Ks[1], ss[Ks[21]] = Ks … [truncated]
+                           if (ss[Ks[6]] = ss[Ks[5]].indexOf(ss[-Ks[4]][ss[-Ks[60]]]), ss[Ks[6]] !== -Ks[2])
+                             if (ss[Ks[7]] < Ks[1]) ss[Ks[7]] = ss[Ks[6]];
+                             else {
+                               ps(ss[Ks[7]] += ss[Ks[6]] * Ks[30], ss[Ks[61]] |= ss[Ks[7]] << ss[Ks[21]], ss[Ks[21]] += (ss[Ks[7]] & Ks[31]) > Ks[32] ? Ks[33] : Ks[34]);
+                               do {
+ ... (45 more added lines; see GitHub link above)
```

#### 1252. `bundles/bloxd.io/main.js` (Changed code · before: `L28848-L28850` → after: `L29255-L29257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29255-L29257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29255-L29257) · [Before (L28848-L28850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28848-L28850)

```diff
-                         for (qU(UU[WU[4]] = WU[1], UU[WU[8]] = 'HCKbFJYTmgo:uDz9f!MeZ#/NxV,rL23clS04O{GdavyPhWU1nQR5Xp%8~*|tqB?[_E&w;ik.Is=j^"@}(+6]`<7>)A$', UU[WU[5]] = "" + (UU[WU[0]] || ""), UU[-WU[43]] = UU[WU[5]].length, UU[WU[46]] = [], UU[WU[9]] = WU[0], UU[WU[45]] = WU[0] … [truncated]
-                           if (UU[WU[32]] = UU[WU[8]].indexOf(UU[WU[5]][UU[WU[22]]]), UU[WU[32]] !== -WU[1])
-                             if (UU[WU[44]] < WU[0]) UU[WU[44]] = UU[WU[32]];
+                         for (ps(ss[Ks[12]] = Ks[2], ss[Ks[2]] = 'T1pwHmSExJavi7q(*&R]@~u0$8An^Q6WdY}/lXO>4%:y<_tgI`.!|[9=52+e"z{cLjb,DBh)#?UNV;3CFkZGfoMrsKP', ss[Ks[0]] = "" + (ss[Ks[1]] || ""), ss[Ks[4]] = ss[Ks[0]].length, ss[Ks[10]] = [], ss[Ks[8]] = Ks[1], ss[Ks[21]] = Ks[1], … [truncated]
+                           if (ss[Ks[29]] = ss[Ks[2]].indexOf(ss[Ks[0]][ss[-Ks[71]]]), ss[Ks[29]] !== -Ks[2])
+                             if (ss[Ks[23]] < Ks[1]) ss[Ks[23]] = ss[Ks[29]];
```

#### 1253. `bundles/bloxd.io/main.js` (Changed code · before: `L28852` → after: `L29259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29259) · [Before (L28852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28852)

```diff
-                               qU(UU[WU[44]] += UU[WU[32]] * WU[26], UU[WU[9]] |= UU[WU[44]] << UU[WU[45]], UU[WU[45]] += (UU[WU[44]] & WU[28]) > WU[29] ? WU[30] : WU[31]);
+                               ps(ss[Ks[23]] += ss[Ks[29]] * Ks[30], ss[Ks[8]] |= ss[Ks[23]] << ss[Ks[21]], ss[Ks[21]] += (ss[Ks[23]] & Ks[31]) > Ks[32] ? Ks[33] : Ks[34]);
```

#### 1254. `bundles/bloxd.io/main.js` (Changed code · before: `L28854-L28857` → after: `L29261-L29264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29261-L29264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29261-L29264) · [Before (L28854-L28857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28854-L28857)

```diff
-                                 qU(UU[WU[46]].push(UU[WU[9]] & WU[3]), UU[WU[9]] >>= WU[2], UU[WU[45]] -= WU[2])
-                               } while (UU[WU[45]] > WU[19]);
-                               UU[WU[44]] = -WU[1]
-                             } return UU[WU[44]] > -WU[1] && UU[WU[46]].push((UU[WU[9]] | UU[WU[44]] << UU[WU[45]]) & WU[3]), xU(UU[WU[46]])
+                                 ps(ss[Ks[10]].push(ss[Ks[8]] & Ks[11]), ss[Ks[8]] >>= Ks[3], ss[Ks[21]] -= Ks[3])
+                               } while (ss[Ks[21]] > Ks[23]);
+                               ss[Ks[23]] = -Ks[2]
+                             } return ss[Ks[23]] > -Ks[2] && ss[Ks[10]].push((ss[Ks[8]] | ss[Ks[23]] << ss[Ks[21]]) & Ks[11]), Ls(ss[Ks[10]])
```

#### 1255. `bundles/bloxd.io/main.js` (Changed code · before: `L28861` → after: `L29268-L29273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29268-L29273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29268-L29273) · [Before (L28861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28861)

```diff
-                         return FU[WU[4]] = WU[1], typeof UU[FU[WU[0]]] === WU[10] ? UU[FU[WU[0]]] = tU(uU[FU[WU[0]]]) : UU[FU[WU[0]]]
+                         return xs[Ks[12]] = Ks[2], typeof ss[xs[Ks[1]]] === Ks[14] ? ss[xs[Ks[1]]] = rs(ds[xs[Ks[1]]]) : ss[xs[Ks[1]]]
+                       }
+                       try {
+                         xs[Ks[72]]
+                       } catch (qs) {
+                         xs[Ks[72]] = ""
```

#### 1256. `bundles/bloxd.io/main.js` (Changed code · before: `L28863` → after: `L29275-L29279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29275-L29279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29275-L29279) · [Before (L28863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28863)

```diff
-                       throw Error(aU(106) + aU(WU[57]) + aU(108) + FU.toString(WU[53]).toUpperCase() + (aU(109) + aU(WU[90]) + aU(WU[89]) + WU[9]))
+                       for (ps(Bs = Es(147) + Es(148) + Es(149) + "/", Gs = "", Ys = fs.length), Xs = Ks[1]; Xs < Ys; Xs += Ks[4]) {
+                         var Ns, ws = fs.charCodeAt(Xs) << Ks[63] | (Xs + Ks[2] < Ys ? fs.charCodeAt(Xs + Ks[2]) << Ks[3] : Ks[1]) | (Xs + Ks[19] < Ys ? fs.charCodeAt(Xs + Ks[19]) : Ks[1]);
+                         for (Ns = Ks[1]; Ns < Ks[10]; Ns++) Xs * Ks[3] + Ns * Ks[21] > fs.length * Ks[3] ? Gs += xs[Ks[72]] : Gs += Bs.charAt(ws >>> Ks[21] * (Ks[4] - Ns) & Ks[20])
+                       }
+                       return Gs
```

#### 1257. `bundles/bloxd.io/main.js` (Changed code · before: `L28867-L28869` → after: `L29282-L29292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29282-L29292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29282-L29292) · [Before (L28867-L28869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28867-L28869)

```diff
-                   function KU(UU, uU) {
-                     return tU(UU >> uU & WU[16] | WU[47])
-                   }
+                     function Ns(...ss) {
+                       var ds, xs, fs, Bs;
+                       for (ps(ss[Ks[12]] = Ks[19], ss[-Ks[66]] = ss[Ks[2]].length, ss[Ks[4]] = Array()), ss[Ks[26]] = Array(Math.ceil(ss[Ks[1]].length / Ks[19])), ds = Ks[1]; ds < ss[Ks[26]].length; ds++) ss[Ks[26]][ds] = ss[Ks[1]].charCodeAt(ds * Ks[19]) << Ks[3] | ss[Ks[1]].cha … [truncated]
+                       for (; ss[Ks[26]].length > Ks[1];) {
+                         for (ps(Bs = Array(), fs = Ks[1]), ds = Ks[1]; ds < ss[Ks[26]].length; ds++) ps(fs = (fs << Ks[63]) + ss[Ks[26]][ds], xs = Math.floor(fs / ss[-Ks[66]]), fs -= xs * ss[-Ks[66]]), (Bs.length > Ks[1] || xs > Ks[1]) && (Bs[Bs.length] = xs);
+                         ps(ss[Ks[4]][ss[Ks[4]].length] = fs, ss[Ks[26]] = Bs)
+                       }
+                       for (ss[Ks[36]] = "", ds = ss[Ks[4]].length - Ks[2]; ds >= Ks[1]; ds--) ss[Ks[36]] += ss[Ks[2]].charAt(ss[Ks[4]][ds]);
+                       for (ss[Ks[73]] = Math.ceil(ss[Ks[1]].length * Ks[3] / (Math.log(ss[Ks[2]].length) / Math.log(Ks[19]))), ds = ss[Ks[36]].length; ds < ss[Ks[73]]; ds++) ss[Ks[36]] = ss[Ks[2]][Ks[1]] + ss[Ks[36]];
+                       return ss[Ks[36]]
+                     }
```

#### 1258. `bundles/bloxd.io/main.js` (Changed code · before: `L28871-L28873` → after: `L29294-L29298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29294-L29298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29294-L29298) · [Before (L28871-L28873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28871-L28873)

```diff
-                   function LU(...UU) {
-                     return UU[WU[4]] = WU[1], (4294967168 & UU[WU[0]]) == WU[0] ? tU(UU[WU[0]]) : (UU[-WU[48]] = "", (4294965248 & UU[WU[0]]) == WU[0] ? UU[-WU[48]] = tU(UU[WU[0]] >> WU[17] & WU[49] | WU[59]) : (4294901760 & UU[WU[0]]) == WU[0] ? qU(oU(UU[WU[0]]), UU[-WU[48]] = t … [truncated]
-                   }
+                     function ws(...ss) {
+                       var ds, xs;
+                       for (ps(ss[Ks[12]] = Ks[2], ss[-Ks[74]] = "", ss[Ks[75]] = -Ks[2]); ++ss[Ks[75]] < ss[Ks[1]].length;) ps(ds = ss[Ks[1]].charCodeAt(ss[Ks[75]]), xs = ss[Ks[75]] + Ks[2] < ss[Ks[1]].length ? ss[Ks[1]].charCodeAt(ss[Ks[75]] + Ks[2]) : Ks[1]), 55296 <= ds && ds  … [truncated]
+                       return ss[-Ks[74]]
+                     }
```

#### 1259. `bundles/bloxd.io/main.js` (Changed code · before: `L28875-L28878` → after: `L29300-L29311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29300-L29311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29300-L29311) · [Before (L28875-L28878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28875-L28878)

```diff
-                   function eU(...UU) {
-                     for (qU(UU[WU[4]] = WU[1], UU[WU[8]] = dU(UU[WU[0]]), UU[WU[52]] = UU[WU[8]].length, UU[WU[14]] = -WU[1], UU[WU[13]] = WU[11], UU[WU[9]] = ""); ++UU[WU[14]] < UU[WU[52]];) qU(UU[WU[13]] = UU[WU[8]][UU[WU[14]]], UU[WU[9]] += LU(UU[WU[13]]));
-                     return UU[WU[9]]
-                   }
+                     function Fs(ss) {
+                       var ds, xs = Array(ss.length >> Ks[19]);
+                       for (ds = Ks[1]; ds < xs.length; ds++) xs[ds] = Ks[1];
+                       for (ds = Ks[1]; ds < ss.length * Ks[3]; ds += Ks[3]) xs[ds >> Ks[36]] |= (ss.charCodeAt(ds / Ks[3]) & Ks[11]) << Ks[81] - ds % Ks[80];
+                       return xs
+                     }
+ 
+                     function is(ss) {
+                       var ds, xs = "";
+                       for (ds = Ks[1]; ds < ss.length * Ks[80]; ds += Ks[3]) xs += String.fromCharCode(ss[ds >> Ks[36]] >>> Ks[81] - ds % Ks[80] & Ks[11]);
+                       return xs
+                     }
```

#### 1260. `bundles/bloxd.io/main.js` (Changed code · before: `L28882-L28891` → after: `L29314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29314) · [Before (L28882-L28891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28882-L28891)

```diff
-                       for (qU(UU[WU[4]] = WU[1], UU[WU[1]] = 'tF4VD:%@iw(<qSZb5R*~?H=+cY|`sfl]$1u>y^x7Wen_8CTG9IB,"vJzL02EkKOh.6#o3j&}r[)P/dp{AUg!;aQmNMX', UU[WU[5]] = "" + (UU[WU[0]] || ""), UU[-WU[54]] = UU[WU[5]].length, UU[WU[53]] = [], UU[WU[35]] = WU[0], UU[WU[27]] = WU[0], … [truncated]
-                         if (UU[WU[25]] = UU[WU[1]].indexOf(UU[WU[5]][UU[WU[22]]]), UU[WU[25]] !== -WU[1])
-                           if (UU[-WU[55]] < WU[0]) UU[-WU[55]] = UU[WU[25]];
-                           else {
-                             qU(UU[-WU[55]] += UU[WU[25]] * WU[26], UU[WU[35]] |= UU[-WU[55]] << UU[WU[27]], UU[WU[27]] += (UU[-WU[55]] & WU[28]) > WU[29] ? WU[30] : WU[31]);
-                             do {
-                               qU(UU[WU[53]].push(UU[WU[35]] & WU[3]), UU[WU[35]] >>= WU[2], UU[WU[27]] -= WU[2])
-                             } while (UU[WU[27]] > WU[19]);
-                             UU[-WU[55]] = -WU[1]
-                           } return UU[-WU[55]] > -WU[1] && UU[WU[53]].push((UU[WU[35]] | UU[-WU[55]] << UU[WU[27]]) & WU[3]), xU(UU[WU[53]])
+                       return ss[Ks[12]] = Ks[19], ss[Ks[1]] >>> ss[Ks[2]] | ss[Ks[1]] << Ks[80] - ss[Ks[2]]
```

#### 1261. `bundles/bloxd.io/main.js` (Changed code · before: `L28895` → after: `L29318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29318) · [Before (L28895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28895)

```diff
-                       return FU[WU[4]] = WU[1], typeof UU[FU[WU[0]]] === WU[10] ? UU[FU[WU[0]]] = tU(uU[FU[WU[0]]]) : UU[FU[WU[0]]]
+                       return ss[Ks[12]] = Ks[19], ss[Ks[1]] >>> ss[Ks[2]]
```

#### 1262. `bundles/bloxd.io/main.js` (Changed code · before: `L28911-L28914` → after: `L29321-L29322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29321-L29322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29321-L29322) · [Before (L28911-L28914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28911-L28914)

```diff
-                       function dU(...FU) {
-                         return FU[WU[4]] = WU[1], typeof UU[FU[WU[0]]] === WU[10] ? UU[FU[WU[0]]] = NU(uU[FU[WU[0]]]) : UU[FU[WU[0]]]
-                       }
-                       throw Error(dU(112))
+                     function gs(ss, ds, xs) {
+                       return ss & ds ^ ~ss & xs
```

#### 1263. `bundles/bloxd.io/main.js` (Changed code · before: `L28922-L28931` → after: `L29326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29326) · [Before (L28922-L28931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28922-L28931)

```diff
-                       for (qU(UU[WU[4]] = WU[1], UU[WU[1]] = 'i+;y^<}@HEg%P),"s(vbdSmpq8j!DOF|]3V[_B15zAY$ku:UL`c=XQh#lr*~>a6It2/MR.Cw?7&nKJo4ZfWN9TxGe0{', UU[WU[15]] = "" + (UU[WU[0]] || ""), UU[WU[23]] = UU[WU[15]].length, UU[WU[13]] = [], UU[WU[61]] = WU[0], UU[WU[62]] = WU[0] … [truncated]
-                         if (UU[WU[25]] = UU[WU[1]].indexOf(UU[WU[15]][UU[WU[22]]]), UU[WU[25]] !== -WU[1])
-                           if (UU[WU[60]] < WU[0]) UU[WU[60]] = UU[WU[25]];
-                           else {
-                             qU(UU[WU[60]] += UU[WU[25]] * WU[26], UU[WU[61]] |= UU[WU[60]] << UU[WU[62]], UU[WU[62]] += (UU[WU[60]] & WU[28]) > WU[29] ? WU[30] : WU[31]);
-                             do {
-                               qU(UU[WU[13]].push(UU[WU[61]] & WU[3]), UU[WU[61]] >>= WU[2], UU[WU[62]] -= WU[2])
-                             } while (UU[WU[62]] > WU[19]);
-                             UU[WU[60]] = -WU[1]
-                           } return UU[WU[60]] > -WU[1] && UU[WU[13]].push((UU[WU[61]] | UU[WU[60]] << UU[WU[62]]) & WU[3]), xU(UU[WU[13]])
+                       return ss[Ks[12]] = Ks[4], ss[Ks[1]] & ss[Ks[2]] ^ ss[Ks[1]] & ss[Ks[19]] ^ ss[Ks[2]] & ss[Ks[19]]
```

#### 1264. `bundles/bloxd.io/main.js` (Changed code · before: `L28935` → after: `L29330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29330) · [Before (L28935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28935)

```diff
-                       return FU[WU[4]] = WU[1], typeof UU[FU[WU[0]]] === WU[10] ? UU[FU[WU[0]]] = tU(uU[FU[WU[0]]]) : UU[FU[WU[0]]]
+                       return ss[Ks[12]] = Ks[2], Os(ss[Ks[1]], Ks[19]) ^ Os(ss[Ks[1]], Ks[33]) ^ Os(ss[Ks[1]], 22)
```

#### 1265. `bundles/bloxd.io/main.js` (Changed code · before: `L28951-L28954` → after: `L29333-L29334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29333-L29334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29333-L29334) · [Before (L28951-L28954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28951-L28954)

```diff
-                       function dU(...FU) {
-                         return FU[WU[4]] = WU[1], typeof UU[FU[WU[0]]] === WU[10] ? UU[FU[WU[0]]] = NU(uU[FU[WU[0]]]) : UU[FU[WU[0]]]
-                       }
-                       throw Error(dU(114))
+                     function Ss(...ss) {
+                       return ss[Ks[12]] = Ks[2], Os(ss[Ks[1]], Ks[21]) ^ Os(ss[Ks[1]], 11) ^ Os(ss[Ks[1]], Ks[82])
```

#### 1266. `bundles/bloxd.io/main.js` (Changed code · before: `L28974-L28978` → after: `L29337-L29338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29337-L29338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29337-L29338) · [Before (L28974-L28978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L28974-L28978)

```diff
-                         function KU(...FU) {
-                           return FU[WU[4]] = WU[1], typeof UU[FU[WU[0]]] === WU[10] ? UU[FU[WU[0]]] = AU(uU[FU[WU[0]]]) : UU[FU[WU[0]]]
-                         }
-                         throw Error(KU(115))
-                       }
+                     function bs(...ss) {
+                       return ss[Ks[12]] = Ks[2], Os(ss[Ks[1]], Ks[23]) ^ Os(ss[Ks[1]], Ks[78]) ^ us(ss[Ks[1]], Ks[4])
```

#### 1267. `bundles/bloxd.io/main.js` (Changed code · before: `L29000-L29004` → after: `L29341-L29342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29341-L29342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29341-L29342) · [Before (L29000-L29004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29000-L29004)

```diff
-                         function eU(...FU) {
-                           return FU[WU[4]] = WU[1], typeof UU[FU[WU[0]]] === WU[10] ? UU[FU[WU[0]]] = LU(uU[FU[WU[0]]]) : UU[FU[WU[0]]]
-                         }
-                         throw Error(eU(116))
-                       }
+                     function Ws(...ss) {
+                       return ss[Ks[12]] = Ks[2], Os(ss[Ks[1]], 17) ^ Os(ss[Ks[1]], Ks[27]) ^ us(ss[Ks[1]], Ks[83])
```

#### 1268. `bundles/bloxd.io/main.js` (Changed code · before: `L29010-L29044` → after: `L29345-L29351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29345-L29351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29345-L29351) · [Before (L29010-L29044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29010-L29044)

```diff
-                   function vU(...UU) {
-                     for (qU(UU[WU[4]] = WU[1], aU = dU(UU[WU[0]]), gU = aU.length, pU = WU[0], UU[WU[8]] = [], UU[WU[5]] = WU[11]);
-                       (UU[WU[5]] = CU()) !== WU[69];) UU[WU[8]].push(UU[WU[5]]);
-                     return AU(UU[WU[8]])
-                   }
-                   tU = String.fromCharCode, qU(aU = void 0, gU = void 0, pU = void 0), qU(FU.version = NU(WU[75]), FU.encode = eU, FU.decode = vU)
-                 }(typeof exports === aU(119) + aU(120) ? this.utf8 = {} : exports)
-             }();
-             let eU = WU[80];
-             tU = () => eU;
-             const bU = globalThis[KU(130)];
-             if (qU(gU = (...FU) => (FU[WU[4]] = WU[0], function(...FU) {
-                 return FU[WU[4]] = WU[1], typeof UU[FU[WU[0]]] === WU[10] ? UU[FU[WU[0]]] = function(...UU) {
-                   for (qU(UU[WU[4]] = WU[1], UU[-WU[75]] = '^cCFlBU.GIxq#(`3w{@t|"N]$L+6kE<>epT[8)zgb}Qda?A1nOH52,KZY9*y=JD!v&~hsj4mrSRV:uW07_o/M%if;PX', UU[WU[5]] = "" + (UU[WU[0]] || ""), UU[WU[14]] = UU[WU[5]].length, UU[WU[13]] = [], UU[-WU[78]] = WU[0], UU[WU[17]] = WU[0], U … [truncated]
-                     if (UU[-WU[77]] = UU[-WU[75]].indexOf(UU[WU[5]][UU[-WU[76]]]), UU[-WU[77]] !== -WU[1])
-                       if (UU[WU[44]] < WU[0]) UU[WU[44]] = UU[-WU[77]];
- ... (19 more removed lines; see GitHub link above)
+                     function cs(...ss) {
+                       var ds, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, ws, Ls;
+                       for (ps(ss[Ks[12]] = Ks[19], ss[Ks[19]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), ss[Ks[0]] = new Array(Ks[84])), ps(ss[Ks[1]][ss[Ks[2]] >> Ks[36]] |= Ks[44] << Ks[81] - ss[Ks[2]] % Ks[80], … [truncated]
+                         for (ps(ds = ss[Ks[19]][Ks[1]], fs = ss[Ks[19]][Ks[2]], Bs = ss[Ks[19]][Ks[19]], Gs = ss[Ks[19]][Ks[4]], Ys = ss[Ks[19]][Ks[10]], Xs = ss[Ks[19]][Ks[36]], rs = ss[Ks[19]][Ks[21]], Es = ss[Ks[19]][Ks[23]]), Ns = Ks[1]; Ns < Ks[84]; Ns++) ps(Ns < Ks[63] ? ss … [truncated]
+                         ps(ss[Ks[19]][Ks[1]] = Hs(ds, ss[Ks[19]][Ks[1]]), ss[Ks[19]][Ks[2]] = Hs(fs, ss[Ks[19]][Ks[2]]), ss[Ks[19]][Ks[19]] = Hs(Bs, ss[Ks[19]][Ks[19]]), ss[Ks[19]][Ks[4]] = Hs(Gs, ss[Ks[19]][Ks[4]]), ss[Ks[19]][Ks[10]] = Hs(Ys, ss[Ks[19]][Ks[10]]), ss[Ks[19]][Ks[ … [truncated]
+                       }
+                       return ss[Ks[19]]
```

#### 1269. `bundles/bloxd.io/main.js` (Changed code · before: `L29046-L29058` → after: `L29353-L29356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29353-L29356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29353-L29356) · [Before (L29046-L29058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29046-L29058)

```diff
-                   }
-                   static generate(...UU) {
-                     UU[WU[4]] = WU[1];
-                     const FU = uU(65537);
-                     let tU, aU;
-                     UU[WU[8]] = WU[11];
-                     do {
-                       qU(tU = this.randomPrime(UU[WU[0]] / WU[15]), aU = this.randomPrime(UU[WU[0]] / WU[15]), UU[WU[8]] = uU.lcm(tU.prev(), aU.prev()))
-                     } while (uU.gcd(FU, UU[WU[8]]).notEquals(WU[1]) || tU.minus(aU).abs().shiftRight(UU[WU[0]] / WU[15] - 100).isZero());
-                     return {
-                       e: FU,
-                       n: tU.multiply(aU),
-                       d: FU.modInv(UU[WU[8]])
+ 
+                     function Hs(ss, ds) {
+                       var xs = (ss & Ks[85]) + (ds & Ks[85]);
+                       return (ss >> Ks[63]) + (ds >> Ks[63]) + (xs >> Ks[63]) << Ks[63] | xs & Ks[85]
```

#### 1270. `bundles/bloxd.io/main.js` (Changed code · before: `L29060-L29078` → after: `L29358-L29364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29358-L29364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29358-L29364) · [Before (L29060-L29078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29060-L29078)

```diff
-                   }
-                   static encrypt(UU, FU, tU) {
-                     return uU(UU).modPow(tU, FU)
-                   }
-                   static decrypt(...UU) {
-                     return UU[WU[4]] = WU[14], uU(UU[WU[0]]).modPow(UU[WU[1]], UU[WU[15]])
-                   }
-                   static encode(...UU) {
-                     UU[WU[4]] = WU[1];
-                     const FU = UU[WU[0]].split("").map((UU => UU.charCodeAt())).join("");
-                     return uU(FU)
-                   }
-                   static decode(...UU) {
-                     UU[WU[4]] = WU[1];
-                     const uU = UU[WU[0]].toString();
-                     UU[WU[79]] = "";
- ... (3 more removed lines; see GitHub link above)
+                     return ps(xs[Ks[12]] = Ks[1], xs[Ks[5]] = Ks[1], xs[Ks[72]] = ""), xs[Ks[26]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, - … [truncated]
+                       hex: fs,
+                       b64: Gs,
+                       any: Ys,
+                       hex_hmac: Bs,
+                       b64_hmac: Gs,
+                       any_hmac: Ys
```

#### 1271. `bundles/bloxd.io/main.js` (Changed code · before: `L29080` → after: `L29366-L29417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29366-L29417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29366-L29417) · [Before (L29080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29080)

```diff
-                     return UU[WU[79]]
+                   }(), console.log(xs[Ks[82]]))
+                 }(), Rs),
+                 [gs(Ks[99])]: (...xs) => {
+                   if (xs[Ks[12]] = Ks[2], gs(151) + "z" in Fs && function(...ss) {
+                       ps(ss[Ks[12]] = Ks[1], ss[Ks[9]] = function(...ss) {
+                         for (ps(ss[Ks[12]] = Ks[2], ss[Ks[87]] = ss[Ks[1]].length, ss[Ks[19]] = [], ss[Ks[4]] = Ks[1]), ss[-Ks[86]] = Ks[1]; ss[-Ks[86]] < ss[Ks[87]]; ss[-Ks[86]]++) ss[Ks[19]].push(ss[-Ks[86]] !== Ks[1] && ss[Ks[1]][ss[-Ks[86]]] > ss[Ks[1]][ss[-Ks[86]] - Ks[2]] ? … [truncated]
+                         for (ss[Ks[88]] = ss[Ks[87]] - Ks[2]; ss[Ks[88]] >= Ks[1]; ss[Ks[88]]--) ss[Ks[88]] !== ss[Ks[87]] - Ks[2] && ss[Ks[1]][ss[Ks[88]]] > ss[Ks[1]][ss[Ks[88]] + Ks[2]] && (ss[Ks[19]][ss[Ks[88]]] = Math.max(ss[Ks[19]][ss[Ks[88]]], ss[Ks[19]][ss[Ks[88]] + Ks[2]] … [truncated]
+                         return ss[Ks[4]]
+                       }, console.log(ss[Ks[9]]))
+                     }(), is === Ks[43]) {
+                     gs(152) in Fs && (module.exports = async (xs = (...xs) => {
+                       throw xs[Ks[12]] = Ks[1], new Error(function(...xs) {
+                         if (xs[Ks[12]] = Ks[2], typeof ss[xs[Ks[1]]] === Ks[14]) return ss[xs[Ks[1]]] = function(...ss) {
+                           for (ps(ss[Ks[12]] = Ks[2], ss[Ks[2]] = 'TC@3l^`xwd(yKh"$M/*{SjG8X=s~)p2W+6Jv<9_YD>7[0i|BQO;A#Ra5f,F&ec?bq1!N]z:H4EIP%}knguLVUomZtr.', ss[Ks[0]] = "" + (ss[Ks[1]] || ""), ss[Ks[4]] = ss[Ks[0]].length, ss[-Ks[89]] = [], ss[Ks[36]] = Ks[1], ss[Ks[9]] = Ks[ … [truncated]
+                             if (ss[-Ks[90]] = ss[Ks[2]].indexOf(ss[Ks[0]][ss[Ks[3]]]), ss[-Ks[90]] !== -Ks[2])
+                               if (ss[Ks[7]] < Ks[1]) ss[Ks[7]] = ss[-Ks[90]];
+ ... (36 more added lines; see GitHub link above)
```

#### 1272. `bundles/bloxd.io/main.js` (Changed code · before: `L29082-L29084` → after: `L29419-L29425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29419-L29425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29419-L29425) · [Before (L29082-L29084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29082-L29084)

```diff
-                 }, module.exports = UU[WU[23]])
-               }(), bU), aU = () => {
-                 if (eU === WU[80]) {
+                   Rs = xs[Ks[1]]
+                 },
+                 [gs(Ks[103]) + gs(Ks[104])]: Ks[47]
+               });
+               let Ss = window[gs(Ks[48])];
+               Object[gs(Ks[93]) + gs(Ks[69]) + Ks[94]](window, gs(Ks[48]), {
+                 [gs(Ks[95])]: (...ss) => (ss[Ks[12]] = Ks[1], gs(161) in Fs && function(...ss) {
```

#### 1273. `bundles/bloxd.io/main.js` (Changed code · before: `L29086-L29095` → after: `L29427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29427) · [Before (L29086-L29095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29086-L29095)

```diff
-                     for (qU(UU[WU[4]] = WU[1], UU[WU[81]] = 'c)GbSYpkKNXUgTHiFjta]n=Ed}_o%7/xu?^8RqDlCy(fP*2ZIBLJ1VO&e5Q+{96hA#r,s[mM:@W<>`4vw3z~$0!.;"|', UU[WU[15]] = "" + (UU[WU[0]] || ""), UU[WU[23]] = UU[WU[15]].length, UU[WU[84]] = [], UU[-WU[83]] = WU[0], UU[WU[27]] = WU[0] … [truncated]
-                       if (UU[WU[25]] = UU[WU[81]].indexOf(UU[WU[15]][UU[WU[22]]]), UU[WU[25]] !== -WU[1])
-                         if (UU[WU[82]] < WU[0]) UU[WU[82]] = UU[WU[25]];
-                         else {
-                           qU(UU[WU[82]] += UU[WU[25]] * WU[26], UU[-WU[83]] |= UU[WU[82]] << UU[WU[27]], UU[WU[27]] += (UU[WU[82]] & WU[28]) > WU[29] ? WU[30] : WU[31]);
-                           do {
-                             qU(UU[WU[84]].push(UU[-WU[83]] & WU[3]), UU[-WU[83]] >>= WU[2], UU[WU[27]] -= WU[2])
-                           } while (UU[WU[27]] > WU[19]);
-                           UU[WU[82]] = -WU[1]
-                         } return UU[WU[82]] > -WU[1] && UU[WU[84]].push((UU[-WU[83]] | UU[WU[82]] << UU[WU[27]]) & WU[3]), xU(UU[WU[84]])
+                     return ss[Ks[12]] = Ks[2], ss[Ks[1]][Ks[2]] * Ks[97] + (ss[Ks[1]][Ks[1]] < Ks[1] ? Ks[96] | ss[Ks[1]][Ks[1]] : ss[Ks[1]][Ks[1]])
```

#### 1274. `bundles/bloxd.io/main.js` (Changed code · before: `L29099` → after: `L29431-L29440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29431-L29440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29431-L29440) · [Before (L29099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29099)

```diff
-                     return tU[WU[4]] = WU[1], typeof UU[tU[WU[0]]] === WU[10] ? UU[tU[WU[0]]] = FU(uU[tU[WU[0]]]) : UU[tU[WU[0]]]
+                     switch (ss[Ks[12]] = Ks[2], ((ss[Ks[1]] & Ks[96]) !== Ks[1]) * Ks[2] + (ss[Ks[1]] < Ks[1]) * Ks[19]) {
+                       case Ks[1]:
+                         return [ss[Ks[1]] % Ks[96], Math.trunc(ss[Ks[1]] / Ks[97])];
+                       case Ks[2]:
+                         return [ss[Ks[1]] % Ks[96] - Ks[96], Math.trunc(ss[Ks[1]] / Ks[97]) + Ks[2]];
+                       case Ks[19]:
+                         return [((ss[Ks[1]] + Ks[96]) % Ks[96] + Ks[96]) % Ks[96], Math.round(ss[Ks[1]] / Ks[97])];
+                       case Ks[4]:
+                         return [ss[Ks[1]] % Ks[96], Math.trunc(ss[Ks[1]] / Ks[97])]
+                     }
```

#### 1275. `bundles/bloxd.io/main.js` (Changed code · before: `L29102-L29119` → after: `L29472-L29474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29472-L29474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29472-L29474) · [Before (L29102-L29119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29102-L29119)

```diff
-                   function aU(...UU) {
-                     UU[WU[4]] = WU[0]
-                   }
-                   tU(WU[76]) + "4" in LU && aU(), eU = "v3"
-                 }
-               }), WU[85]) {
-               function CU(...UU) {
-                 for (qU(UU[WU[4]] = WU[1], UU[WU[8]] = 'xJtlYmCQRBoOcefELqjSKnHXgNiGMdTIrPApUFW:)1ZV/z("50a^sDk~>#vbh|yu9&47[6%={w2$?}]@.*_`3;+!8<,', UU[-WU[12]] = "" + (UU[WU[0]] || ""), UU[-WU[86]] = UU[-WU[12]].length, UU[WU[87]] = [], UU[WU[9]] = WU[0], UU[WU[27]] = WU[0], UU … [truncated]
-                   if (UU[WU[25]] = UU[WU[8]].indexOf(UU[-WU[12]][UU[WU[2]]]), UU[WU[25]] !== -WU[1])
-                     if (UU[WU[44]] < WU[0]) UU[WU[44]] = UU[WU[25]];
-                     else {
-                       qU(UU[WU[44]] += UU[WU[25]] * WU[26], UU[WU[9]] |= UU[WU[44]] << UU[WU[27]], UU[WU[27]] += (UU[WU[44]] & WU[28]) > WU[29] ? WU[30] : WU[31]);
-                       do {
-                         qU(UU[WU[87]].push(UU[WU[9]] & WU[3]), UU[WU[9]] >>= WU[2], UU[WU[27]] -= WU[2])
-                       } while (UU[WU[27]] > WU[19]);
-                       UU[WU[44]] = -WU[1]
- ... (2 more removed lines; see GitHub link above)
+                     function Bs(...xs) {
+                       return xs[Ks[12]] = Ks[2], typeof ss[xs[Ks[1]]] === Ks[14] ? ss[xs[Ks[1]]] = fs(ds[xs[Ks[1]]]) : ss[xs[Ks[1]]]
+                     }
```

#### 1276. `bundles/bloxd.io/main.js` (Changed code · before: `L29121-L29139` → after: `L29476-L29481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29476-L29481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29476-L29481) · [Before (L29121-L29139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29121-L29139)

```diff
-               function vU(...FU) {
-                 return FU[WU[4]] = WU[1], typeof UU[FU[WU[0]]] === WU[10] ? UU[FU[WU[0]]] = CU(uU[FU[WU[0]]]) : UU[FU[WU[0]]]
-               }
-               let iU = window[vU(WU[88])];
-               Object[vU(WU[91]) + vU(WU[92]) + WU[93]](window, vU(WU[88]), {
-                 [vU(WU[95])]: (...FU) => (FU[WU[4]] = WU[0], function(...FU) {
-                   return FU[WU[4]] = WU[1], typeof UU[FU[WU[0]]] === WU[10] ? UU[FU[WU[0]]] = function(UU) {
-                     var uU, FU, tU, aU, gU, pU, nU;
-                     for (qU(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = WU[0], gU = WU[0], pU = -WU[1]), nU = WU[0]; nU < FU; nU++) {
-                       var NU = '<v9+]6Gz@#h;NyA!m4`:Ue0coQr/uV7BPOnIb[TwL?C|^s.Xq8g_={dx}ES2liZ">1M35kDtKj*f%J&)(~$HW,FRYap'.indexOf(uU[nU]);
-                       if (NU !== -WU[1])
-                         if (pU < WU[0]) pU = NU;
-                         else {
-                           qU(pU += NU * WU[26], aU |= pU << gU, gU += (pU & WU[28]) > WU[29] ? WU[30] : WU[31]);
-                           do {
-                             qU(tU.push(aU & WU[3]), aU >>= WU[2], gU -= WU[2])
- ... (3 more removed lines; see GitHub link above)
+                     function Gs(...ss) {
+                       ps(ss[Ks[12]] = Ks[1], ss[Ks[5]] = function(...ss) {
+                         for (ps(ss[Ks[12]] = Ks[2], ss[Ks[32]] = ss[Ks[1]].length, ss[Ks[0]] = [], ss[Ks[26]] = Ks[1]), ss[Ks[13]] = Ks[1]; ss[Ks[13]] < ss[Ks[32]]; ss[Ks[13]]++) ss[Ks[0]].push(ss[Ks[13]] !== Ks[1] && ss[Ks[1]][ss[Ks[13]]] > ss[Ks[1]][ss[Ks[13]] - Ks[2]] ? ss[Ks[ … [truncated]
+                         for (ss[-Ks[34]] = ss[Ks[32]] - Ks[2]; ss[-Ks[34]] >= Ks[1]; ss[-Ks[34]]--) ss[-Ks[34]] !== ss[Ks[32]] - Ks[2] && ss[Ks[1]][ss[-Ks[34]]] > ss[Ks[1]][ss[-Ks[34]] + Ks[2]] && (ss[Ks[0]][ss[-Ks[34]]] = Math.max(ss[Ks[0]][ss[-Ks[34]]], ss[Ks[0]][ss[-Ks[34]] +  … [truncated]
+                         return ss[Ks[26]]
+                       }, console.log(ss[Ks[5]]))
```

#### 1277. `bundles/bloxd.io/main.js` (Changed code · before: `L29141-L29168` → after: `L29483-L29485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29483-L29485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29483-L29485) · [Before (L29141-L29168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29141-L29168)

```diff
-                     return pU > -WU[1] && tU.push((aU | pU << gU) & WU[3]), xU(tU)
-                   }(uU[FU[WU[0]]]) : UU[FU[WU[0]]]
-                 }(WU[46]) + "Y" in LU && function(...UU) {
-                   qU(UU[WU[4]] = WU[0], UU[WU[8]] = function(...UU) {
-                     for (qU(UU[WU[4]] = WU[1], UU[-WU[89]] = UU[WU[0]].length, UU[WU[5]] = [], UU[WU[23]] = WU[0]), UU[WU[58]] = WU[0]; UU[WU[58]] < UU[-WU[89]]; UU[WU[58]]++) UU[WU[5]].push(UU[WU[58]] !== WU[0] && UU[WU[0]][UU[WU[58]]] > UU[WU[0]][UU[WU[58]] - WU[1]] ? UU[WU[5]] … [truncated]
-                     for (UU[WU[9]] = UU[-WU[89]] - WU[1]; UU[WU[9]] >= WU[0]; UU[WU[9]]--) UU[WU[9]] !== UU[-WU[89]] - WU[1] && UU[WU[0]][UU[WU[9]]] > UU[WU[0]][UU[WU[9]] + WU[1]] && (UU[WU[5]][UU[WU[9]]] = Math.max(UU[WU[5]][UU[WU[9]]], UU[WU[5]][UU[WU[9]] + WU[1]] + WU[1])), UU … [truncated]
-                     return UU[WU[23]]
-                   }, console.log(UU[WU[8]]))
-                 }(), iU),
-                 [vU(WU[96])]: (...UU) => {
-                   UU[WU[4]] = WU[1], vU(139) in LU && function() {
-                     var UU = function(...UU) {
-                       for (qU(UU[WU[4]] = WU[1], UU[WU[8]] = WU[0], UU[WU[15]] = {}, UU[WU[90]] = WU[0], UU[WU[13]] = WU[0], UU[WU[9]] = WU[0], UU[WU[27]] = UU[WU[0]].length), UU[WU[44]] = WU[0]; UU[WU[44]] < UU[WU[27]]; UU[WU[44]]++) {
-                         for (qU(UU[WU[15]] = {}, UU[WU[90]] = WU[0], UU[WU[13]] = WU[1]), UU[-WU[29]] = UU[WU[44]] + WU[1]; UU[-WU[29]] < UU[WU[27]]; UU[-WU[29]]++) UU[WU[0]][UU[WU[44]]].x !== UU[WU[0]][UU[-WU[29]]].x || UU[WU[0]][UU[WU[44]]].y !== UU[WU[0]][UU[-WU[29]]].y ? (UU[ … [truncated]
-                         qU(UU[WU[90]] += UU[WU[13]], UU[WU[8]] = Math.max(UU[WU[8]], UU[WU[90]]))
-                       }
- ... (12 more removed lines; see GitHub link above)
+                     Bs(163) in Fs && Gs(), is = "v5"
+                   }
+                   Ss = xs[Ks[1]]
```

#### 1278. `bundles/bloxd.io/main.js` (Changed code · before: `L29170` → after: `L29487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29487) · [Before (L29170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29170)

```diff
-                 [vU(WU[97]) + vU(WU[98])]: WU[85]
+                 [gs(Ks[103]) + gs(Ks[104])]: Ks[47]
```

#### 1279. `bundles/bloxd.io/main.js` (Changed code · before: `L29178` → after: `L29495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29495) · [Before (L29178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29178)

```diff
-         }, , , , , , (UU, uU, FU) => {
+         }, , , , , , , , (ss, ds, xs) => {
```

#### 1280. `bundles/bloxd.io/main.js` (Changed code · before: `L29181-L29182` → after: `L29499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29499) · [Before (L29181-L29182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29181-L29182)

```diff
-             g: () => pU,
-             j: () => nU
+             i: () => Xs
```

#### 1281. `bundles/bloxd.io/main.js` (Changed code · before: `L29184-L29185` → after: `L29501-L29502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29501-L29502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29501-L29502) · [Before (L29184-L29185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29184-L29185)

```diff
-           var tU = FU(1518),
-             aU = FU(101);
+           var fs = xs(1495),
+             Bs = xs(117);
```

#### 1282. `bundles/bloxd.io/main.js` (Changed code · before: `L29193` → after: `L29510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29510) · [Before (L29193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29193)

```diff
-             return null !== FU ? FU : Object.values(uU).includes(UU) ? UU : (0, tU.b)(UU, !aU.featureFlags.canSeeRealPlayerNames)
+             return null !== xs ? xs : Object.values(ds).includes(ss) ? ss : (0, fs.c)(ss, !Bs.featureFlags.canSeeRealPlayerNames)
```

#### 1283. `bundles/bloxd.io/main.js` (Changed code · before: `L29201` → after: `L29518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29518) · [Before (L29201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29201)

```diff
-                 FU[tU] = "object" === typeof aU && null !== aU && "entityName" in aU ? pU(aU.entityName, uU) : String(null !== aU && void 0 !== aU ? aU : "")
+                 xs[fs] = "object" === typeof Bs && null !== Bs && "entityName" in Bs ? Ys(Bs.entityName, ds) : String(null !== Bs && void 0 !== Bs ? Bs : "")
```

#### 1284. `bundles/bloxd.io/main.js` (Changed code · before: `L29205` → after: `L29522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29522) · [Before (L29205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29205)

```diff
-         }, , , , , , (UU, uU, FU) => {
+         }, , , (ss, ds, xs) => {
```

#### 1285. `bundles/bloxd.io/main.js` (Changed code · before: `L29210-L29212` → after: `L29526-L29529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29526-L29529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29526-L29529) · [Before (L29210-L29212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29210-L29212)

```diff
-             k: () => gU,
-             n: () => AU,
-             q: () => oU
+             i: () => Ys,
+             m: () => Gs,
+             o: () => qs,
+             r: () => Ns
```

#### 1286. `bundles/bloxd.io/main.js` (Changed code · before: `L29214-L29215` → after: `L29531-L29532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29531-L29532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29531-L29532) · [Before (L29214-L29215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29214-L29215)

```diff
-           var tU = FU(384),
-             aU = FU(1462);
+           var fs = xs(456),
+             Bs = xs(1461);
```

#### 1287. `bundles/bloxd.io/main.js` (Changed code · before: `L29222` → after: `L29539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29539) · [Before (L29222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29222)

```diff
-             return `${(0,tU.nc)(tU.Rd)}${(0,tU.nc)(tU.Ud)}${UU}`
+             return `${(0,fs.Kc)(fs.fe)}${(0,fs.Kc)(fs.ge)}${ss}`
```

#### 1288. `bundles/bloxd.io/main.js` (Changed code · before: `L29231-L29235` → after: `L29548-L29552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29548-L29552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29548-L29552) · [Before (L29231-L29235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29231-L29235)

```diff
-               NU = null === uU ? gU : `${gU}:${uU}`,
-               dU = null === uU ? pU : `${pU}:${uU}`,
-               AU = (0, aU.b)(NU, 0, tU.Rd.length),
-               oU = (0, aU.b)(dU, 0, tU.Ud.length),
-               WU = `${tU.Rd[AU]}${tU.Ud[oU]}`;
+               rs = null === ds ? Gs : `${Gs}:${ds}`,
+               Es = null === ds ? Ys : `${Ys}:${ds}`,
+               qs = (0, Bs.b)(rs, 0, fs.fe.length),
+               Ns = (0, Bs.b)(Es, 0, fs.ge.length),
+               Ks = `${fs.fe[qs]}${fs.ge[Ns]}`;
```

#### 1289. `bundles/bloxd.io/main.js` (Changed code · before: `L29237` → after: `L29554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29554) · [Before (L29237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29237)

```diff
-             return `${WU}${(0,aU.b)(`${UU}:${uU}`,0,Math.pow(10,nU))}`
+             return `${Ks}${(0,Bs.b)(`${ss}:${ds}`,0,Math.pow(10,Xs))}`
```

#### 1290. `bundles/bloxd.io/main.js` (Changed code · before: `L29253-L29256` → after: `L29570-L29573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29570-L29573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29570-L29573) · [Before (L29253-L29256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29253-L29256)

```diff
-           tU.Rd.forEach((UU => {
-             if (UU.length > 7) throw new Error(`random name adjective ${UU} is too long`)
-           })), tU.Ud.forEach((UU => {
-             if (UU.length > 7) throw new Error(`random name noun ${UU} is too long`)
+           fs.fe.forEach((ss => {
+             if (ss.length > 7) throw new Error(`random name adjective ${ss} is too long`)
+           })), fs.ge.forEach((ss => {
+             if (ss.length > 7) throw new Error(`random name noun ${ss} is too long`)
```

#### 1291. `bundles/bloxd.io/main.js` (Changed code · before: `L29258` → after: `L29575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29575) · [Before (L29258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29258)

```diff
-         }, , , , , , , , (UU, uU, FU) => {
+         }, , , , (ss, ds, xs) => {
```

#### 1292. `bundles/bloxd.io/main.js` (Changed code · before: `L29260` → after: `L29577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29577) · [Before (L29260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29260)

```diff
-             b: () => xU
+             d: () => Ls
```

#### 1293. `bundles/bloxd.io/main.js` (Changed code · before: `L29262-L29263` → after: `L29579-L29580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29579-L29580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29579-L29580) · [Before (L29262-L29263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29262-L29263)

```diff
-           var tU = FU(55),
-             aU = FU(1331),
+           var fs = xs(66),
+             Bs = xs(1311),
```

#### 1294. `bundles/bloxd.io/main.js` (Changed code · before: `L29265-L29268` → after: `L29582-L29585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29582-L29585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29582-L29585) · [Before (L29265-L29268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29265-L29268)

```diff
-             pU = FU(1530),
-             nU = FU(22),
-             NU = FU(1533),
-             dU = FU(1542);
+             Ys = xs(1501),
+             Xs = xs(16),
+             rs = xs(1506),
+             Es = xs(1515);
```

#### 1295. `bundles/bloxd.io/main.js` (Changed code · before: `L29271` → after: `L29588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29588) · [Before (L29271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29271)

```diff
-             return Array.from(UU.querySelectorAll(dU.d)).filter((UU => UU.tabIndex >= 0 && !UU.matches(":disabled") && (!("checkVisibility" in UU) || UU.checkVisibility())))
+             return Array.from(ss.querySelectorAll(Es.b)).filter((ss => ss.tabIndex >= 0 && !ss.matches(":disabled") && (!("checkVisibility" in ss) || ss.checkVisibility())))
```

#### 1296. `bundles/bloxd.io/main.js` (Changed code · before: `L29285` → after: `L29602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29602) · [Before (L29285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29285)

```diff
-           var KU = FU(1548);
+           var ws = xs(1518);
```

#### 1297. `bundles/bloxd.io/main.js` (Changed code · before: `L29302` → after: `L29619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29619) · [Before (L29302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29302)

```diff
-             (0, pU.v)("popup", vU, bU ? null : FU),
+             (0, Ys.s)("popup", us, is ? null : xs),
```

#### 1298. `bundles/bloxd.io/main.js` (Changed code · before: `L29337` → after: `L29654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29654) · [Before (L29337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29337)

```diff
-             } = (0, nU.m)(["isTouchScreen"]), GU = qU && sU;
+             } = (0, Xs.o)(["isTouchScreen"]), Rs = Os && es;
```

#### 1299. `bundles/bloxd.io/main.js` (Changed code · before: `L29342` → after: `L29659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29659) · [Before (L29342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29342)

```diff
-               const FU = (0, NU.d)((FU => {
+               const xs = (0, rs.e)((xs => {
```

#### 1300. `bundles/bloxd.io/main.js` (Changed code · before: `L29347` → after: `L29664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29664) · [Before (L29347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29347)

```diff
-                 if (UU.style.setProperty("--visible-top", `${tU}px`), UU.style.setProperty("--visible-height", `${aU}px`), aU !== uU) {
+                 if (ss.style.setProperty("--visible-top", `${fs}px`), ss.style.setProperty("--visible-height", `${Bs}px`), Bs !== ds) {
```

#### 1301. `bundles/bloxd.io/main.js` (Changed code · before: `L29376` → after: `L29693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29693) · [Before (L29376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29376)

```diff
-                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${xU}`,
+                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${Ls}`,
```

#### 1302. `bundles/bloxd.io/main.js` (Changed code · before: `L29382` → after: `L29699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29699) · [Before (L29382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29382)

```diff
-         }, , , , (UU, uU, FU) => {
+         }, , (ss, ds, xs) => {
```

#### 1303. `bundles/bloxd.io/main.js` (Changed code · before: `L29384-L29390` → after: `L29701-L29707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29701-L29707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29701-L29707) · [Before (L29384-L29390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29384-L29390)

```diff
-             d: () => NU,
-             e: () => nU,
-             i: () => WU,
-             k: () => oU,
-             n: () => KU,
-             r: () => aU,
-             v: () => LU
+             c: () => rs,
+             f: () => Xs,
+             g: () => Ks,
+             j: () => Ns,
+             m: () => ws,
+             p: () => Bs,
+             s: () => Vs
```

#### 1304. `bundles/bloxd.io/main.js` (Changed code · before: `L29392` → after: `L29709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29709) · [Before (L29392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29392)

```diff
-           var tU = FU(55);
+           var fs = xs(66);
```

#### 1305. `bundles/bloxd.io/main.js` (Changed code · before: `L29397` → after: `L29714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29714) · [Before (L29397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29397)

```diff
-               return null === uU ? UU.id : "string" === typeof uU ? uU : uU()
+               return null === ds ? ss.id : "string" === typeof ds ? ds : ds()
```

#### 1306. `bundles/bloxd.io/main.js` (Changed code · before: `L29428` → after: `L29745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29745) · [Before (L29428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29428)

```diff
-             nU.current || (xU++, nU.current = `${UU}-${xU}`);
+             Xs.current || (Ls++, Xs.current = `${ss}-${Ls}`);
```

#### 1307. `bundles/bloxd.io/main.js` (Changed code · before: `L29449` → after: `L29766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29766) · [Before (L29449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29449)

```diff
-                   return "function" === typeof UU ? UU() : null !== UU && void 0 !== UU ? UU : FU
+                   return "function" === typeof ss ? ss() : null !== ss && void 0 !== ss ? ss : xs
```

#### 1308. `bundles/bloxd.io/main.js` (Changed code · before: `L29455` → after: `L29772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29772) · [Before (L29455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29455)

```diff
-         }, , , (UU, uU, FU) => {
+         }, , , , , (ss, ds, xs) => {
```

#### 1309. `bundles/bloxd.io/main.js` (Changed code · before: `L29471` → after: `L29788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29788) · [Before (L29471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29471)

```diff
-             d: () => tU
+             e: () => fs
```

#### 1310. `bundles/bloxd.io/main.js` (Changed code · before: `L29475` → after: `L29792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29792) · [Before (L29475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29475)

```diff
-             d: () => tU
+             b: () => fs
```

#### 1311. `bundles/bloxd.io/main.js` (Changed code · before: `L29478-L29482` → after: `L29795-L29799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29795-L29799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29795-L29799) · [Before (L29478-L29482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29478-L29482)

```diff
-         }, , , , , , (UU, uU, FU) => {
-           UU.exports = FU(1556)
-         }, , , , , , , , (UU, uU, FU) => {
-           FU(71);
-           var tU = FU(55),
+         }, , , (ss, ds, xs) => {
+           ss.exports = xs(1525)
+         }, , , , , , , (ss, ds, xs) => {
+           xs(82);
+           var fs = xs(66),
```

#### 1312. `bundles/bloxd.io/main.js` (Changed code · before: `L29514` → after: `L29831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29831) · [Before (L29514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29514)

```diff
-         }, , , , , , , , , (UU, uU, FU) => {
+         }, , , , , (ss, ds, xs) => {
```

#### 1313. `bundles/bloxd.io/main.js` (Changed code · before: `L29516-L29517` → after: `L29833-L29834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29833-L29834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29833-L29834) · [Before (L29516-L29517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29516-L29517)

```diff
-             C: () => KU,
-             c: () => gU,
+             b: () => Gs,
+             f: () => Vs,
```

#### 1314. `bundles/bloxd.io/main.js` (Changed code · before: `L29520` → after: `L29837-L29838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29837-L29838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29837-L29838) · [Before (L29520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29520)

```diff
-             m: () => WU,
+             l: () => qs,
+             p: () => Fs,
```

#### 1315. `bundles/bloxd.io/main.js` (Changed code · before: `L29522-L29524` → after: `L29840-L29841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29840-L29841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29840-L29841) · [Before (L29522-L29524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29522-L29524)

```diff
-             s: () => eU,
-             w: () => oU,
-             y: () => dU
+             r: () => Es,
+             u: () => ws
```

#### 1316. `bundles/bloxd.io/main.js` (Changed code · before: `L29526-L29527` → after: `L29843-L29844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29843-L29844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29843-L29844) · [Before (L29526-L29527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29526-L29527)

```diff
-           var tU = FU(1567),
-             aU = FU(1576);
+           var fs = xs(1533),
+             Bs = xs(1536);
```

#### 1317. `bundles/bloxd.io/main.js` (Changed code · before: `L29530-L29531` → after: `L29847-L29848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29847-L29848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29847-L29848) · [Before (L29530-L29531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29530-L29531)

```diff
-             nU = new tU.d,
-             NU = new tU.d;
+             Xs = new fs.e,
+             rs = new fs.e;
```

#### 1318. `bundles/bloxd.io/main.js` (Changed code · before: `L29535` → after: `L29852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29852) · [Before (L29535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29535)

```diff
-             pU.set(UU, uU), (0, aU.O)().pointerUnlockRequestsChanged(), nU.callEach(uU, "a pointer unlock request listener")
+             Ys.set(ss, ds), (0, Bs.bb)().pointerUnlockRequestsChanged(), Xs.callEach(ds, "a pointer unlock request listener")
```

#### 1319. `bundles/bloxd.io/main.js` (Changed code · before: `L29543` → after: `L29860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29860) · [Before (L29543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29543)

```diff
-             pU.delete(UU), (0, aU.O)().pointerUnlockRequestsChanged(), NU.callEach(void 0, "a pointer unlock removal listener")
+             Ys.delete(ss), (0, Bs.bb)().pointerUnlockRequestsChanged(), rs.callEach(void 0, "a pointer unlock removal listener")
```

#### 1320. `bundles/bloxd.io/main.js` (Changed code · before: `L29572` → after: `L29889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29889) · [Before (L29572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29572)

```diff
-         }, , (UU, uU, FU) => {
+         }, , , (ss, ds, xs) => {
```

#### 1321. `bundles/bloxd.io/main.js` (Changed code · before: `L29574` → after: `L29891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29891) · [Before (L29574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29574)

```diff
-             d: () => tU
+             e: () => fs
```

#### 1322. `bundles/bloxd.io/main.js` (Changed code · before: `L29595` → after: `L29912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29912) · [Before (L29595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29595)

```diff
-                   console.error(`Error in ${uU}:`, aU)
+                   console.error(`Error in ${ds}:`, Bs)
```

#### 1323. `bundles/bloxd.io/main.js` (Changed code · before: `L29609` → after: `L29926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29926) · [Before (L29609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29609)

```diff
-         }, , , , , , , , , (UU, uU, FU) => {
+         }, , , (ss, ds, xs) => {
```

#### 1324. `bundles/bloxd.io/main.js` (Changed code · before: `L29611-L29613` → after: `L29928-L29931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29928-L29931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29928-L29931) · [Before (L29611-L29613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29611-L29613)

```diff
-             B: () => QU,
-             F: () => rU,
-             J: () => KU,
+             C: () => gs,
+             G: () => Ws,
+             H: () => bs,
+             K: () => Rs,
```

#### 1325. `bundles/bloxd.io/main.js` (Changed code · before: `L29617-L29618` → after: `L29934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29934) · [Before (L29617-L29618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29617-L29618)

```diff
-             Q: () => gU,
-             S: () => jU,
+             R: () => As,
```

#### 1326. `bundles/bloxd.io/main.js` (Changed code · before: `L29621-L29629` → after: `L29937-L29947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29937-L29947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29937-L29947) · [Before (L29621-L29629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29621-L29629)

```diff
-             d: () => bU,
-             h: () => eU,
-             i: () => kU,
-             k: () => vU,
-             l: () => LU,
-             n: () => PU,
-             q: () => sU,
-             r: () => qU,
-             s: () => iU,
+             _: () => Ls,
+             b: () => is,
+             bb: () => qs,
+             eb: () => Gs,
+             f: () => Fs,
+             ib: () => Zs,
+             j: () => as,
+             lb: () => Es,
+             m: () => us,
+             nb: () => Ys,
+             p: () => Vs,
```

#### 1327. `bundles/bloxd.io/main.js` (Changed code · before: `L29635-L29636` → after: `L29952-L29953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29952-L29953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29952-L29953) · [Before (L29635-L29636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29635-L29636)

```diff
-           var tU = FU(25),
-             aU = FU(1567);
+           var fs = xs(19),
+             Bs = xs(1533);
```

#### 1328. `bundles/bloxd.io/main.js` (Changed code · before: `L29639` → after: `L29956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29956) · [Before (L29639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29639)

```diff
-             UU.left = uU ? `${uU.rect.left}px` : "0px", UU.top = uU ? `${uU.rect.top}px` : "0px", UU.right = uU ? "auto" : "0px", UU.bottom = uU ? "auto" : "0px", UU.width = uU ? `${uU.bufferSize.width}px` : "", UU.height = uU ? `${uU.bufferSize.height}px` : FU
+             ss.left = ds ? `${ds.rect.left}px` : "0px", ss.top = ds ? `${ds.rect.top}px` : "0px", ss.right = ds ? "auto" : "0px", ss.bottom = ds ? "auto" : "0px", ss.width = ds ? `${ds.bufferSize.width}px` : "", ss.height = ds ? `${ds.bufferSize.height}px` : xs
```

#### 1329. `bundles/bloxd.io/main.js` (Changed code · before: `L29645` → after: `L29962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29962) · [Before (L29645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29645)

```diff
-             UU.transformOrigin = "0 0", UU.transform = 1 !== FU || 1 !== tU ? `scale(${FU}, ${tU})` : ""
+             ss.transformOrigin = "0 0", ss.transform = 1 !== xs || 1 !== fs ? `scale(${xs}, ${fs})` : ""
```

#### 1330. `bundles/bloxd.io/main.js` (Changed code · before: `L29654` → after: `L29971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29971) · [Before (L29654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29654)

```diff
-               nU = UU ? uU : null
+               Xs = ss ? ds : null
```

#### 1331. `bundles/bloxd.io/main.js` (Changed code · before: `L29666` → after: `L29983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L29983) · [Before (L29666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29666)

```diff
-           const oU = new aU.d;
+           const Ns = new Bs.e;
```

#### 1332. `bundles/bloxd.io/main.js` (Changed code · before: `L29683` → after: `L30000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30000) · [Before (L29683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29683)

```diff
-             tU.h.ao("gamePlayable")
+             fs.k.EE("gamePlayable")
```

#### 1333. `bundles/bloxd.io/main.js` (Changed code · before: `L29689` → after: `L30006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30006) · [Before (L29689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29689)

```diff
-             tU.h.ao(vU)
+             fs.k.EE(us)
```

#### 1334. `bundles/bloxd.io/main.js` (Changed code · before: `L29693` → after: `L30010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30010) · [Before (L29693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29693)

```diff
-             tU.h.ao("gameJoined")
+             fs.k.EE("gameJoined")
```

#### 1335. `bundles/bloxd.io/main.js` (Changed code · before: `L29697` → after: `L30014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30014) · [Before (L29697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29697)

```diff
-             tU.h.ao("wasmLoadStep", {
+             fs.k.EE("wasmLoadStep", {
```

#### 1336. `bundles/bloxd.io/main.js` (Changed code · before: `L29705` → after: `L30022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30022) · [Before (L29705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29705)

```diff
-             tU.h.ao("gameCodeLoaded", UU)
+             fs.k.EE("gameCodeLoaded", ss)
```

#### 1337. `bundles/bloxd.io/main.js` (Changed code · before: `L29709` → after: `L30026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30026) · [Before (L29709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29709)

```diff
-             tU.h.ao("viewWait", UU)
+             fs.k.EE("viewWait", ss)
```

#### 1338. `bundles/bloxd.io/main.js` (Changed code · before: `L29713` → after: `L30030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30030) · [Before (L29713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29713)

```diff
-             tU.h.ao("joinAdHoldEnded")
+             fs.k.EE("joinAdHoldEnded")
```

#### 1339. `bundles/bloxd.io/main.js` (Changed code · before: `L29723` → after: `L30040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30040) · [Before (L29723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29723)

```diff
-               this.watch = uU, this.listeners = new aU.d, this.stop = null, this.label = void 0, this.fire = UU => {
+               this.watch = ds, this.listeners = new Bs.e, this.stop = null, this.label = void 0, this.fire = ss => {
```

#### 1340. `bundles/bloxd.io/main.js` (Changed code · before: `L29725` → after: `L30042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30042) · [Before (L29725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29725)

```diff
-               }, this.label = `a shell ${UU} listener`
+               }, this.label = `a shell ${ss} listener`
```

#### 1341. `bundles/bloxd.io/main.js` (Changed code · before: `L29766` → after: `L30083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30083) · [Before (L29766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29766)

```diff
-           function kU() {
+           function as() {
```

#### 1342. `bundles/bloxd.io/main.js` (Changed code · before: `L29769` → after: `L30086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30086) · [Before (L29769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29769)

```diff
-         }, , , , , , , (UU, uU, FU) => {
+         }, , (ss, ds, xs) => {
```

#### 1343. `bundles/bloxd.io/main.js` (Changed code · before: `L29772` → after: `L30089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30089) · [Before (L29772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29772)

```diff
-             filterFaroItem: () => kU,
+             filterFaroItem: () => as,
```

#### 1344. `bundles/bloxd.io/main.js` (Changed code · before: `L29775` → after: `L30092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30092) · [Before (L29775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29775)

```diff
-             OL: () => YU,
+             Zw: () => Ds,
```

#### 1345. `bundles/bloxd.io/main.js` (Changed code · before: `L29786-L29795` → after: `L30103-L30112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30103-L30112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30103-L30112) · [Before (L29786-L29795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29786-L29795)

```diff
-           var tU = FU(234),
-             aU = FU(726),
-             gU = FU(1444),
-             pU = FU(781),
-             nU = FU(776),
-             NU = FU(147),
-             dU = FU(1589),
-             AU = FU(763),
-             oU = FU(1593),
-             WU = FU(1595);
+           var fs = xs(427),
+             Bs = xs(750),
+             Gs = xs(1437),
+             Ys = xs(1052),
+             Xs = xs(1040),
+             rs = xs(803),
+             Es = xs(1541),
+             qs = xs(1034),
+             Ns = xs(1543),
+             Ks = xs(1552);
```

#### 1346. `bundles/bloxd.io/main.js` (Changed code · before: `L29804` → after: `L30121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30121) · [Before (L29804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29804)

```diff
-             return !(0, tU.j)()
+             return !(0, fs.l)()
```

#### 1347. `bundles/bloxd.io/main.js` (Changed code · before: `L29811-L29812` → after: `L30128-L30129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30128-L30129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30128-L30129) · [Before (L29811-L29812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29811-L29812)

```diff
-           const iU = vU() || CU() && (0, pU.p)(),
-             sU = null === pU.s ? 10 : 50,
+           const gs = us() || ps() && (0, Ys.n)(),
+             es = null === Ys.r ? 10 : 50,
```

#### 1348. `bundles/bloxd.io/main.js` (Changed code · before: `L29827` → after: `L30144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30144) · [Before (L29827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29827)

```diff
-             const FU = null !== (uU = UU.toLowerCase().split("/")[1]) && void 0 !== uU ? uU : "";
+             const xs = null !== (ds = ss.toLowerCase().split("/")[1]) && void 0 !== ds ? ds : "";
```

#### 1349. `bundles/bloxd.io/main.js` (Changed code · before: `L29845` → after: `L30162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30162) · [Before (L29845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29845)

```diff
-                   filename: `app:///wasm/${tU[1]}`,
+                   filename: `app:///wasm/${fs[1]}`,
```

#### 1350. `bundles/bloxd.io/main.js` (Changed code · before: `L29851` → after: `L30168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30168) · [Before (L29851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29851)

```diff
-                   filename: `app:///${UU.filename.slice(uU.length).split(/[?#]/)[0]}`
+                   filename: `app:///${ss.filename.slice(ds.length).split(/[?#]/)[0]}`
```

#### 1351. `bundles/bloxd.io/main.js` (Changed code · before: `L29866` → after: `L30183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30183) · [Before (L29866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29866)

```diff
-           function kU(UU) {
+           function as(ss) {
```

#### 1352. `bundles/bloxd.io/main.js` (Changed code · before: `L29876-L29877` → after: `L30193-L30194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30193-L30194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30193-L30194) · [Before (L29876-L29877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29876-L29877)

```diff
-                 const UU = (null !== (uU = null === tU || void 0 === tU ? void 0 : tU.frames) && void 0 !== uU ? uU : []).find((UU => eU.test(UU.filename)));
-                 if (UU && (0, dU.m)(UU.filename)) return null
+                 const ss = (null !== (ds = null === fs || void 0 === fs ? void 0 : fs.frames) && void 0 !== ds ? ds : []).find((ss => Fs.test(ss.filename)));
+                 if (ss && (0, Es.k)(ss.filename)) return null
```

#### 1353. `bundles/bloxd.io/main.js` (Changed code · before: `L29899-L29901` → after: `L30216-L30218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30216-L30218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30216-L30218) · [Before (L29899-L29901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29899-L29901)

```diff
-               tU && (FU.longest_script_source_url = (0, WU.w)(tU));
-               aU && (FU.longest_script_invoker = (0, WU.p)(aU, gU));
-               pU && (FU.longest_script_source_function_name = (0, WU.m)(pU));
+               fs && (xs.longest_script_source_url = (0, Ks.n)(fs));
+               Bs && (xs.longest_script_invoker = (0, Ks.h)(Bs, Gs));
+               Ys && (xs.longest_script_source_function_name = (0, Ks.g)(Ys));
```

#### 1354. `bundles/bloxd.io/main.js` (Changed code · before: `L29903` → after: `L30220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30220) · [Before (L29903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29903)

```diff
-               "number" === typeof nU && Object.assign(FU, (0, oU.c)(nU, FU));
+               "number" === typeof Xs && Object.assign(xs, (0, Ns.e)(Xs, xs));
```

#### 1355. `bundles/bloxd.io/main.js` (Changed code · before: `L29940-L29941` → after: `L30257-L30258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30257-L30258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30257-L30258) · [Before (L29940-L29941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29940-L29941)

```diff
-             return cU ??= FU.e(41).then((() => FU(8341))).then((UU => UU.initializeFaro({
-               url: (0, NU.isDiscordClient)() ? `https://${gU.c.discordDomain}/jotunn/r` : KU,
+             return Hs ??= xs.e(41).then((() => xs(8455))).then((ss => ss.initializeFaro({
+               url: (0, rs.isDiscordClient)() ? `https://${Gs.b.discordDomain}/jotunn/r` : ws,
```

#### 1356. `bundles/bloxd.io/main.js` (Changed code · before: `L29944-L29945` → after: `L30261-L30262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30261-L30262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30261-L30262) · [Before (L29944-L29945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29944-L29945)

```diff
-                 version: String(aU.c),
-                 release: String(aU.c),
+                 version: String(Bs.b),
+                 release: String(Bs.b),
```

#### 1357. `bundles/bloxd.io/main.js` (Changed code · before: `L29957` → after: `L30274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30274) · [Before (L29957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29957)

```diff
-               beforeSend: kU
+               beforeSend: as
```

#### 1358. `bundles/bloxd.io/main.js` (Changed code · before: `L29990` → after: `L30307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30307) · [Before (L29990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L29990)

```diff
-                   gU = null !== (uU = (0, AU.peekVisitSessionId)()) && void 0 !== uU ? uU : null === aU || void 0 === aU ? void 0 : aU.id;
+                   Gs = null !== (ds = (0, qs.peekVisitSessionId)()) && void 0 !== ds ? ds : null === Bs || void 0 === Bs ? void 0 : Bs.id;
```

#### 1359. `bundles/bloxd.io/main.js` (Changed code · before: `L30015` → after: `L30332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30332) · [Before (L30015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L30015)

```diff
-             iU && ((0, oU.g)(), TU((() => {}), "Failed to start web vitals logging"))
+             gs && ((0, Ns.j)(), ns((() => {}), "Failed to start web vitals logging"))
```

#### 1360. `bundles/bloxd.io/main.js` (Changed code · before: `L30054` → after: `L30371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30371) · [Before (L30054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L30054)

```diff
-                   ...(0, nU.e)(),
+                   ...(0, Xs.c)(),
```

#### 1361. `bundles/bloxd.io/main.js` (Changed code · before: `L30058` → after: `L30375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30375) · [Before (L30058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L30058)

```diff
-                   return UU instanceof Error ? UU : new Error("string" === typeof UU ? UU : String(UU))
+                   return ss instanceof Error ? ss : new Error("string" === typeof ss ? ss : String(ss))
```

#### 1362. `bundles/bloxd.io/main.js` (Changed code · before: `L30060-L30062` → after: `L30377-L30379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30377-L30379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30377-L30379) · [Before (L30060-L30062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L30060-L30062)

```diff
-                 aU = `${tU.name}: ${tU.message}`;
-               if ((0, dU.i)(aU)) return;
-               const gU = `${aU}|${JSON.stringify(FU)}`,
+                 Bs = `${fs.name}: ${fs.message}`;
+               if ((0, Es.g)(Bs)) return;
+               const Gs = `${Bs}|${JSON.stringify(xs)}`,
```

#### 1363. `bundles/bloxd.io/main.js` (Changed code · before: `L30079` → after: `L30396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30396) · [Before (L30079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L30079)

```diff
-         }, , , , , , (UU, uU, FU) => {
+         }, , , (ss, ds, xs) => {
```

#### 1364. `bundles/bloxd.io/main.js` (Changed code · before: `L30083-L30086` → after: `L30401-L30403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30401-L30403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30401-L30403) · [Before (L30083-L30086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L30083-L30086)

```diff
-             f: () => dU,
-             i: () => AU,
-             k: () => NU,
-             m: () => pU
+             g: () => qs,
+             h: () => rs,
+             k: () => Ys
```

#### 1365. `bundles/bloxd.io/main.js` (Changed code · before: `L30108` → after: `L30425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30425) · [Before (L30108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L30108)

```diff
-         }, , , , (UU, uU, FU) => {
+         }, , (ss, ds, xs) => {
```

#### 1366. `bundles/bloxd.io/main.js` (Changed code · before: `L30110-L30112` → after: `L30427-L30429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30427-L30429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30427-L30429) · [Before (L30110-L30112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L30110-L30112)

```diff
-             c: () => eU,
-             f: () => qU,
-             g: () => LU
+             e: () => Fs,
+             i: () => Os,
+             j: () => Vs
```

#### 1367. `bundles/bloxd.io/main.js` (Changed code · before: `L30114` → after: `L30431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30431) · [Before (L30114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L30114)

```diff
-           var tU = FU(1589);
+           var fs = xs(1541);
```

#### 1368. `bundles/bloxd.io/main.js` (Changed code · before: `L30130-L30132` → after: `L30447-L30449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30447-L30449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30447-L30449) · [Before (L30130-L30132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L30130-L30132)

```diff
-             const dU = `.${NU}`,
-               AU = UU => dU.includes(`.${UU}`);
-             return aU.some(AU) || tU.e.some((UU => FU.pathname.includes(UU))) ? "ad" : gU.some(AU) ? "portal" : pU.some(AU) ? "analytics" : "other"
+             const Es = `.${rs}`,
+               qs = ss => Es.includes(`.${ss}`);
+             return Bs.some(qs) || fs.c.some((ss => xs.pathname.includes(ss))) ? "ad" : Gs.some(qs) ? "portal" : Ys.some(qs) ? "analytics" : "other"
```

#### 1369. `bundles/bloxd.io/main.js` (Changed code · before: `L30136` → after: `L30453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30453) · [Before (L30136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L30136)

```diff
-             return "finished" === UU ? UU : uU.responseEnd <= FU ? "finished" : "started"
+             return "finished" === ss ? ss : ds.responseEnd <= xs ? "finished" : "started"
```

#### 1370. `bundles/bloxd.io/main.js` (Changed code · before: `L30143-L30144` → after: `L30460-L30461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30460-L30461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30460-L30461) · [Before (L30143-L30144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L30143-L30144)

```diff
-             const aU = null !== (FU = UU.split(">").pop()) && void 0 !== FU ? FU : "",
-               gU = aU.startsWith("#") ? "" : null !== (tU = aU.split(".")[0]) && void 0 !== tU ? tU : "";
+             const Bs = null !== (xs = ss.split(">").pop()) && void 0 !== xs ? xs : "",
+               Gs = Bs.startsWith("#") ? "" : null !== (fs = Bs.split(".")[0]) && void 0 !== fs ? fs : "";
```

#### 1371. `bundles/bloxd.io/main.js` (Changed code · before: `L30172` → after: `L30489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30489) · [Before (L30172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L30172)

```diff
-               const aU = null !== (FU = null === (tU = performance.getEntriesByType("navigation")[0]) || void 0 === tU ? void 0 : tU.activationStart) && void 0 !== FU ? FU : 0,
+               const Bs = null !== (xs = null === (fs = performance.getEntriesByType("navigation")[0]) || void 0 === fs ? void 0 : fs.activationStart) && void 0 !== xs ? xs : 0,
```

#### 1372. `bundles/bloxd.io/main.js` (Changed code · before: `L30211` → after: `L30528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30528) · [Before (L30211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L30211)

```diff
-         }, , (UU, uU, FU) => {
+         }, , , , , , , , , (ss, ds, xs) => {
```

#### 1373. `bundles/bloxd.io/main.js` (Changed code · before: `L30213-L30219` → after: `L30530-L30536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30530-L30536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30530-L30536) · [Before (L30213-L30219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L30213-L30219)

```diff
-             e: () => tU,
-             i: () => AU,
-             m: () => dU,
-             p: () => NU,
-             q: () => pU,
-             u: () => gU,
-             w: () => nU
+             b: () => fs,
+             c: () => qs,
+             g: () => Es,
+             h: () => rs,
+             k: () => Ys,
+             l: () => Gs,
+             n: () => Xs
```

#### 1374. `bundles/bloxd.io/main.js` (Changed code · before: `L30246` → after: `L30563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30563) · [Before (L30246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L30246)

```diff
-             return "data:" === uU.protocol ? "data:" : "blob:" === uU.protocol ? `blob:${uU.origin}` : `${uU.protocol}//${uU.host}${uU.pathname}`.slice(0, FU)
+             return "data:" === ds.protocol ? "data:" : "blob:" === ds.protocol ? `blob:${ds.origin}` : `${ds.protocol}//${ds.host}${ds.pathname}`.slice(0, xs)
```

#### 1375. `bundles/bloxd.io/main.js` (Changed code · before: `L30251` → after: `L30568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30568) · [Before (L30251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L30251)

```diff
-             return "classic-script" === uU || "module-script" === uU ? nU(UU, FU) : UU.replace(/(\[src=)(.*)(\][^\]]*)$/, ((UU, uU, FU, tU) => `${uU}${function(UU){let uU;try{uU=new URL(UU)}catch{return""}return""===uU.host?"":`
+             return "classic-script" === ds || "module-script" === ds ? Xs(ss, xs) : ss.replace(/(\[src=)(.*)(\][^\]]*)$/, ((ss, ds, xs, fs) => `${ds}${function(ss){let ds;try{ds=new URL(ss)}catch{return""}return""===ds.host?"":`
```

#### 1376. `bundles/bloxd.io/main.js` (Changed code · before: `L30254` → after: `L30571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L30571) · [Before (L30254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L30254)

```diff
-                   } //${uU.host}`}(FU)}${tU}`)).slice(0,FU)}function dU(UU){return UU.slice(0,aU)}class AU{constructor(UU,uU){this.client=UU,this.send=uU,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(UU){this.windowLo … [truncated]
+                   } //${ds.host}`}(xs)}${fs}`)).slice(0,xs)}function Es(ss){return ss.slice(0,Bs)}class qs{constructor(ss,ds){this.client=ss,this.send=ds,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(ss){this.windowLo … [truncated]
```
