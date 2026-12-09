# Changed — Bundle Modifications Report (Part 072 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `72 / 133` (**288** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 071](part-071.md) · [Part 073 →](part-073.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 7. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L77-L97` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L82-L86) · [Before (L77-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L77-L97)

```diff
-     function xP(PP) {
-       if (PP instanceof IDBRequest) return function(PP) {
-         const JP = new Promise(((JP, RP) => {
-           const AP = () => {
-               PP.removeEventListener("success", fP), PP.removeEventListener("error", sP)
-             },
-             fP = () => {
-               JP(xP(PP.result)), AP()
-             },
-             sP = () => {
-               RP(PP.error), AP()
-             };
-           PP.addEventListener("success", fP), PP.addEventListener("error", sP)
-         }));
-         return JP.then((JP => {
-           JP instanceof IDBCursor && wP.set(JP, PP)
- ... (5 more removed lines; see GitHub link above)
+     function it(tt, pt, ht) {
+       const Lt = `${tt}.${String(ht)}`;
+       if (Kt[Lt]) return Kt[Lt].bind(pt);
+       const Rt = Ot(tt)[ht];
+       return "function" !== typeof Rt ? pt[ht] : (Kt[Lt] = Rt, Rt.bind(pt))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L99-L136` → after: `L88-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L88-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L88-L134) · [Before (L99-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L99-L136)

```diff
-     const LP = PP => vP.get(PP);
-     const HP = ["get", "getKey", "getAll", "getAllKeys", "count"],
-       ZP = ["put", "add", "delete", "clear"],
-       nP = new Map;
- 
-     function DP(PP, JP) {
-       if (!(PP instanceof IDBDatabase) || JP in PP || "string" !== typeof JP) return;
-       if (nP.get(JP)) return nP.get(JP);
-       const RP = JP.replace(/FromIndex$/, ""),
-         AP = JP !== RP,
-         fP = ZP.includes(RP);
-       if (!(RP in (AP ? IDBIndex : IDBObjectStore).prototype) || !fP && !HP.includes(RP)) return;
-       const sP = async function(PP) {
-         const JP = this.transaction(PP, fP ? "readwrite" : "readonly");
-         let sP = JP.store;
-         for (var SP = arguments.length, GP = new Array(SP > 1 ? SP - 1 : 0), lP = 1; lP < SP; lP++) GP[lP - 1] = arguments[lP];
- ... (22 more removed lines; see GitHub link above)
+     let qt = Date.now;
+     /[1-9][0-9]{12}/.test(Date.now().toString()) || (qt = () => (new Date).getTime());
+     const ot = {
+       ownerDocument: function(tt) {
+         return ft("Node", tt, "ownerDocument")
+       },
+       childNodes: function(tt) {
+         return ft("Node", tt, "childNodes")
+       },
+       parentNode: function(tt) {
+         return ft("Node", tt, "parentNode")
+       },
+       parentElement: function(tt) {
+         return ft("Node", tt, "parentElement")
+       },
+       textContent: function(tt) {
+ ... (31 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L138` → after: `L136-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L136-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L136-L160) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L138)

```diff
-       OP = new sP.f("installations", "Installations", mP);
+       querySelectorAll: function(tt, pt) {
+         return ft("Element", tt, "querySelectorAll")(pt)
+       },
+       nowTimestamp: qt,
+       mutationObserverCtor: function() {
+         return [Ot("MutationObserver").constructor, Tt.MutationObserver ?? (() => {})]
+       },
+       patch: function(tt, pt, ht) {
+         try {
+           if (!(pt in tt)) return () => {};
+           const Lt = tt[pt],
+             Rt = ht(Lt);
+           return "function" === typeof Rt && (Rt.prototype = Rt.prototype || {}, Object.defineProperties(Rt, {
+             __rrweb_original__: {
+               enumerable: !1,
+               value: Lt
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L141` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L163) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L141)

```diff
-       return PP instanceof sP.j && PP.code.includes("request-failed")
+       return tt.nodeType === tt.ELEMENT_NODE
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L145-L148` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L167-L168) · [Before (L145-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L145-L148)

```diff
-       let {
-         projectId: JP
-       } = PP;
-       return `https://firebaseinstallations.googleapis.com/v1/projects/${JP}/installations`
+       const pt = tt && "host" in tt && "mode" in tt && ot.host(tt) || null;
+       return Boolean(pt && "shadowRoot" in pt && ot.shadowRoot(pt) === tt)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L152-L167` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L172) · [Before (L152-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L152-L167)

```diff
-       return {
-         token: PP.token,
-         requestStatus: 2,
-         expiresIn: (JP = PP.expiresIn, Number(JP.replace("s", "000"))),
-         creationTime: Date.now()
-       };
-       var JP
-     }
-     async function NP(PP, JP) {
-       const RP = (await JP.json()).error;
-       return OP.create("request-failed", {
-         requestName: PP,
-         serverCode: RP.code,
-         serverMessage: RP.message,
-         serverStatus: RP.status
-       })
+       return "[object ShadowRoot]" === Object.prototype.toString.call(tt)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L171-L178` → after: `L176-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L176-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L176-L186) · [Before (L171-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L171-L178)

```diff
-       let {
-         apiKey: JP
-       } = PP;
-       return new Headers({
-         "Content-Type": "application/json",
-         Accept: "application/json",
-         "x-goog-api-key": JP
-       })
+       try {
+         const ht = tt.rules || tt.cssRules;
+         if (!ht) return null;
+         let Lt = tt.href;
+         !Lt && tt.ownerNode && (Lt = tt.ownerNode.baseURI);
+         const Rt = Array.from(ht, (tt => Dt(tt, Lt))).join("");
+         return (pt = Rt).includes(" background-clip: text;") && !pt.includes(" -webkit-background-clip: text;") && (pt = pt.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), pt
+       } catch (ht) {
+         return null
+       }
+       var pt
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L183-L188` → after: `L268-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L268-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L268-L276) · [Before (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L183-L188)

```diff
-         refreshToken: RP
-       } = JP;
-       const AP = cP(PP);
-       return AP.append("Authorization", function(PP) {
-         return `${iP} ${PP}`
-       }(RP)), AP
+         element: pt,
+         maskInputOptions: ht,
+         tagName: Lt,
+         type: Rt,
+         value: At,
+         maskInputFn: bt
+       } = tt, Ut = At || "";
+       const Gt = Rt && lt(Rt);
+       return (ht[Lt.toLowerCase()] || Gt && ht[Gt]) && (Ut = bt ? bt(Ut, pt) : "*".repeat(Ut.length)), Ut
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L190-L192` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L278-L280) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L190-L192)

```diff
-     async function kP(PP) {
-       const JP = await PP();
-       return JP.status >= 500 && JP.status < 600 ? PP() : JP
+ 
+     function lt(tt) {
+       return tt.toLowerCase()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L196-L198` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L285-L286) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L196-L198)

```diff
-       return new Promise((JP => {
-         setTimeout(JP, PP)
-       }))
+       const pt = tt.type;
+       return tt.hasAttribute("data-rr-is-password") ? "password" : pt ? lt(pt) : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L202` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L289-L290) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L202)

```diff
-     function dP() {
+     function dt(tt, pt) {
+       let ht;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L204-L211` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L292) · [Before (L204-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L204-L211)

```diff
-         const PP = new Uint8Array(17);
-         (self.crypto || self.msCrypto).getRandomValues(PP), PP[0] = 112 + PP[0] % 16;
-         const JP = function(PP) {
-           const JP = (RP = PP, btoa(String.fromCharCode(...RP)).replace(/\+/g, "-").replace(/\//g, "_"));
-           var RP;
-           return JP.substr(0, 22)
-         }(PP);
-         return eP.test(JP) ? JP : ""
+         ht = new URL(tt, pt ?? window.location.href)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L213` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L294) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L213)

```diff
-         return ""
+         return null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L218` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L326) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L218)

```diff
-       return `${PP.appName}!${PP.appId}`
+       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? tt.replace(Zt, "") : tt.replace(vt, "$1")
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L223-L232` → after: `L330-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L330-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L330-L384) · [Before (L223-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L223-L232)

```diff
-       const RP = KP(PP);
-       CP(RP, JP),
-         function(PP, JP) {
-           const RP = UP();
-           RP && RP.postMessage({
-             key: PP,
-             fid: JP
-           });
-           tP()
-         }(RP, JP)
+       return function(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const Lt = Array.from(pt.childNodes),
+           Rt = [];
+         let At = 0;
+         if (Lt.length > 1 && tt && "string" === typeof tt) {
+           let pt = yt(tt, ht);
+           const bt = pt.length / tt.length;
+           for (let Ut = 1; Ut < Lt.length; Ut++)
+             if (Lt[Ut].textContent && "string" === typeof Lt[Ut].textContent) {
+               const Gt = yt(Lt[Ut].textContent, ht),
+                 et = 100;
+               let kt = 3;
+               for (; kt < Gt.length && (Gt[kt].match(/[a-zA-Z0-9]/) || -1 !== Gt.indexOf(Gt.substring(0, kt), 1)); kt++);
+               for (; kt < Gt.length; kt++) {
+                 let mt = Gt.substring(0, kt),
+ ... (39 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L236-L238` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L392) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L236-L238)

```diff
-       const RP = BP.get(PP);
-       if (RP)
-         for (const AP of RP) AP(JP)
+       return pt && "" !== pt.trim() ? pp(tt, pt) : pt
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L242-L245` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L395-L396) · [Before (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L242-L245)

```diff
-     function UP() {
-       return !MP && "BroadcastChannel" in self && (MP = new BroadcastChannel("[Firebase] FID Change"), MP.onmessage = PP => {
-         CP(PP.data.key, PP.data.fid)
-       }), MP
+     function tp(tt) {
+       return Boolean("svg" === tt.tagName || tt.ownerSVGElement)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L248-L249` → after: `L399-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L399-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L399-L404) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L248-L249)

```diff
-     function tP() {
-       0 === BP.size && MP && (MP.close(), MP = null)
+     function pp(tt, pt) {
+       let ht = St.get(tt);
+       if (ht || (ht = tt.createElement("a"), St.set(tt, ht)), pt) {
+         if (pt.startsWith("blob:") || pt.startsWith("data:")) return pt
+       } else pt = "";
+       return ht.setAttribute("href", pt), ht.href
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L254-L271` → after: `L407-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L407-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L407-L415) · [Before (L254-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L254-L271)

```diff
-     function EP() {
-       return VP || (VP = function(PP, JP) {
-         let {
-           blocked: RP,
-           upgrade: AP,
-           blocking: fP,
-           terminated: sP
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const SP = indexedDB.open(PP, JP),
-           GP = xP(SP);
-         return AP && SP.addEventListener("upgradeneeded", (PP => {
-           AP(xP(SP.result), PP.oldVersion, PP.newVersion, xP(SP.transaction))
-         })), RP && SP.addEventListener("blocked", (() => RP())), GP.then((PP => {
-           sP && PP.addEventListener("close", (() => sP())), fP && PP.addEventListener("versionchange", (() => fP()))
-         })).catch((() => {})), GP
-       }("firebase-installations-database", 1, {
- ... (2 more removed lines; see GitHub link above)
+     function hp(tt, pt, ht, Lt) {
+       return Lt ? "src" === ht || "href" === ht && ("use" !== pt || "#" !== Lt[0]) || "xlink:href" === ht && "#" !== Lt[0] || "background" === ht && ["table", "td", "th"].includes(pt) ? Jt(tt, Lt) : "srcset" === ht ? function(tt, pt) {
+         if ("" === pt.trim()) return pt;
+         let ht = 0;
+ 
+         function Lt(tt) {
+           let Lt;
+           const Rt = tt.exec(pt.substring(ht));
+           return Rt ? (Lt = Rt[0], ht += Lt.length, Lt) : ""
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L273-L280` → after: `L417-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L417-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L417-L444) · [Before (L273-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L273-L280)

```diff
-       })), VP
-     }
-     async function uP(PP, JP) {
-       const RP = KP(PP),
-         AP = (await EP()).transaction(bP, "readwrite"),
-         fP = AP.objectStore(bP),
-         sP = await fP.get(RP);
-       return await fP.put(JP, RP), await AP.done, sP && sP.fid === JP.fid || QP(PP, JP.fid), JP
+         const Rt = [];
+         for (; Lt(Et), !(ht >= pt.length);) {
+           let At = Lt(zt);
+           if ("," === At.slice(-1)) At = Jt(tt, At.substring(0, At.length - 1)), Rt.push(At);
+           else {
+             let Lt = "";
+             At = Jt(tt, At);
+             let bt = !1;
+             for (;;) {
+               const tt = pt.charAt(ht);
+               if ("" === tt) {
+                 Rt.push((At + Lt).trim());
+                 break
+               }
+               if (bt) ")" === tt && (bt = !1);
+               else {
+ ... (12 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L282-L285` → after: `L446-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L446-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L446-L448) · [Before (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L282-L285)

```diff
-     async function PJ(PP) {
-       const JP = KP(PP),
-         RP = (await EP()).transaction(bP, "readwrite");
-       await RP.objectStore(bP).delete(JP), await RP.done
+ 
+     function Lp(tt, pt, ht) {
+       return ["video", "audio"].includes(tt) && "autoplay" === lt(pt)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L287-L293` → after: `L450-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L450-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L450-L458) · [Before (L287-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L287-L293)

```diff
-     async function JJ(PP, JP) {
-       const RP = KP(PP),
-         AP = (await EP()).transaction(bP, "readwrite"),
-         fP = AP.objectStore(bP),
-         sP = await fP.get(RP),
-         SP = JP(sP);
-       return void 0 === SP ? await fP.delete(RP) : await fP.put(SP, RP), await AP.done, !SP || sP && sP.fid === SP.fid || QP(PP, SP.fid), SP
+ 
+     function Rp(tt, pt, ht) {
+       if (!tt) return !1;
+       if (tt.nodeType !== tt.ELEMENT_NODE) return !!ht && Rp(ot.parentNode(tt), pt, ht);
+       for (let Lt = tt.classList.length; Lt--;) {
+         const ht = tt.classList[Lt];
+         if (pt.test(ht)) return !0
+       }
+       return !!ht && Rp(ot.parentNode(tt), pt, ht)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L295` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L460-L461) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L295)

```diff
-     async function RJ(PP) {
+ 
+     function Ap(tt, pt, ht, Lt) {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L297-L318` → after: `L463-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L463-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L463-L604) · [Before (L297-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L297-L318)

```diff
-       const RP = await JJ(PP.appConfig, (RP => {
-         const AP = function(PP) {
-             const JP = PP || {
-               fid: dP(),
-               registrationStatus: 0
-             };
-             return sJ(JP)
-           }(RP),
-           fP = function(PP, JP) {
-             if (0 === JP.registrationStatus) {
-               if (!navigator.onLine) {
-                 return {
-                   installationEntry: JP,
-                   registrationPromise: Promise.reject(OP.create("app-offline"))
-                 }
-               }
- ... (6 more removed lines; see GitHub link above)
+       if (It(tt)) {
+         if (Rt = tt, !ot.childNodes(Rt).length) return !1
+       } else {
+         if (null === ot.parentElement(tt)) return !1;
+         Rt = ot.parentElement(tt)
+       }
+       try {
+         if ("string" === typeof pt) {
+           if (Lt) {
+             if (Rt.closest(`.${pt}`)) return !0
+           } else if (Rt.classList.contains(pt)) return !0
+         } else if (Rp(Rt, pt, Lt)) return !0;
+         if (ht)
+           if (Lt) {
+             if (Rt.closest(ht)) return !0
+           } else if (Rt.matches(ht)) return !0
+ ... (126 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L320-L359` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L606) · [Before (L320-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L320-L359)

```diff
-                     const RP = await async function(PP, JP) {
-                       let {
-                         appConfig: RP,
-                         heartbeatServiceProvider: AP
-                       } = PP, {
-                         fid: fP
-                       } = JP;
-                       const sP = XP(RP),
-                         SP = cP(RP),
-                         GP = AP.getImmediate({
-                           optional: !0
-                         });
-                       if (GP) {
-                         const PP = await GP.getHeartbeatsHeader();
-                         PP && SP.append("x-firebase-client", PP)
-                       }
- ... (24 more removed lines; see GitHub link above)
+                     Vt.width = pt.naturalWidth, Vt.height = pt.naturalHeight, ct.drawImage(pt, 0, 0), it.rr_dataURL = Vt.toDataURL(et.type, et.quality)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L361-L364` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L608-L609) · [Before (L361-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L361-L364)

```diff
-                     throw rP(RP) && 409 === RP.customData.serverCode ? await PJ(PP.appConfig) : await uP(PP.appConfig, {
-                       fid: JP.fid,
-                       registrationStatus: 0
-                     }), RP
+                     if ("anonymous" !== pt.crossOrigin) return pt.crossOrigin = "anonymous", void(pt.complete && 0 !== pt.naturalWidth ? At() : pt.addEventListener("load", At));
+                     console.warn(`Cannot inline img src=${Lt}! Error: ${tt}`)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L366-L369` → after: `L611-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L611-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L611-L628) · [Before (L366-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L366-L369)

```diff
-                 }(PP, RP);
-               return {
-                 installationEntry: RP,
-                 registrationPromise: AP
+                   "anonymous" === pt.crossOrigin && (Rt ? it.crossOrigin = Rt : pt.removeAttribute("crossorigin"))
+                 };
+               pt.complete && 0 !== pt.naturalWidth ? At() : pt.addEventListener("load", At)
+             }
+             if (["audio", "video"].includes(Kt)) {
+               const pt = it;
+               pt.rr_mediaState = tt.paused ? "paused" : "played", pt.rr_mediaCurrentTime = tt.currentTime, pt.rr_mediaPlaybackRate = tt.playbackRate, pt.rr_mediaMuted = tt.muted, pt.rr_mediaLoop = tt.loop, pt.rr_mediaVolume = tt.volume
+             }
+             Ot || (tt.scrollLeft && (it.rr_scrollLeft = tt.scrollLeft), tt.scrollTop && (it.rr_scrollTop = tt.scrollTop));
+             if (ft) {
+               const {
+                 width: pt,
+                 height: ht
+               } = tt.getBoundingClientRect();
+               it = {
+                 class: it.class,
+ ... (2 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L372-L376` → after: `L631-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L631-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L631-L644) · [Before (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L372-L376)

```diff
-             return 1 === JP.registrationStatus ? {
-               installationEntry: JP,
-               registrationPromise: AJ(PP)
-             } : {
-               installationEntry: JP
+             "iframe" !== Kt || Tt(it.src) || (tt.contentDocument || (it.rr_src = it.src), delete it.src);
+             let ot;
+             try {
+               customElements.get(Kt) && (ot = !0)
+             } catch (It) {}
+             return {
+               type: Gt.Element,
+               tagName: Kt,
+               attributes: it,
+               childNodes: [],
+               isSVG: tp(tt) || void 0,
+               needBlock: ft,
+               rootId: rt,
+               isCustom: ot
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L378-L396` → after: `L646-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L646-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L646-L694) · [Before (L378-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L378-L396)

```diff
-           }(PP, AP);
-         return JP = fP.registrationPromise, fP.installationEntry
-       }));
-       return "" === RP.fid ? {
-         installationEntry: await JP
-       } : {
-         installationEntry: RP,
-         registrationPromise: JP
-       }
-     }
-     async function AJ(PP) {
-       let JP = await fJ(PP.appConfig);
-       for (; 1 === JP.registrationStatus;) await qP(100), JP = await fJ(PP.appConfig);
-       if (0 === JP.registrationStatus) {
-         const {
-           installationEntry: JP,
- ... (3 more removed lines; see GitHub link above)
+           }(tt, {
+             doc: ht,
+             blockClass: Rt,
+             blockSelector: At,
+             inlineStylesheet: Ut,
+             maskInputOptions: et,
+             maskInputFn: mt,
+             dataURLOptions: Tt,
+             inlineImages: Ot,
+             recordCanvas: rt,
+             keepIframeSrcFn: ft,
+             newlyAddedElement: Kt,
+             rootId: qt
+           });
+         case tt.TEXT_NODE:
+           return function(tt, pt) {
+ ... (33 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L402-L405` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L699) · [Before (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L402-L405)

```diff
-       return JJ(PP, (PP => {
-         if (!PP) throw OP.create("installation-not-found");
-         return sJ(PP)
-       }))
+       return void 0 === tt || null === tt ? "" : tt.toLowerCase()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L409-L413` → after: `L703-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L703-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L703-L715) · [Before (L409-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L409-L413)

```diff
-       return 1 === (JP = PP).registrationStatus && JP.registrationTime + aP < Date.now() ? {
-         fid: PP.fid,
-         registrationStatus: 0
-       } : PP;
-       var JP
+       return !0 === tt || "all" === tt ? {
+         script: !0,
+         comment: !0,
+         headFavicon: !0,
+         headWhitespace: !0,
+         headMetaSocial: !0,
+         headMetaRobots: !0,
+         headMetaHttpEquiv: !0,
+         headMetaVerification: !0,
+         headMetaAuthorship: "all" === tt,
+         headMetaDescKeywords: "all" === tt,
+         headTitleMutations: "all" === tt
+       } : tt || {}
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L415` → after: `L717-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L717-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L717-L743) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L415)

```diff
-     async function SJ(PP, JP) {
+ 
+     function ep(tt, pt) {
+       const {
+         doc: ht,
+         mirror: Lt,
+         blockClass: Rt,
+         blockSelector: At,
+         maskTextClass: bt,
+         maskTextSelector: Ut,
+         skipChild: et = !1,
+         inlineStylesheet: kt = !0,
+         maskInputOptions: mt = {},
+         maskTextFn: Tt,
+         maskInputFn: Ot,
+         slimDOMOptions: rt,
+         dataURLOptions: ft = {},
+ ... (11 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L417-L418` → after: `L745-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L745-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L745-L747) · [Before (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L417-L418)

```diff
-         appConfig: RP,
-         heartbeatServiceProvider: AP
+         needsMask: st
+       } = pt, {
+         preserveWhiteSpace: Wt = !0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L420-L432` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L749-L750) · [Before (L420-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L420-L432)

```diff
-       const fP = function(PP, JP) {
-           let {
-             fid: RP
-           } = JP;
-           return `${XP(PP)}/${RP}/authTokens:generate`
-         }(RP, JP),
-         sP = FP(RP, JP),
-         SP = AP.getImmediate({
-           optional: !0
-         });
-       if (SP) {
-         const PP = await SP.getHeartbeatsHeader();
-         PP && sP.append("x-firebase-client", PP)
+       if (!st) {
+         st = Ap(tt, bt, Ut, void 0 === st)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L434-L437` → after: `L752-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L752-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L752-L782) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L434-L437)

```diff
-       const GP = {
-           installation: {
-             sdkVersion: YP,
-             appId: RP.appId
+       const ut = bp(tt, {
+         doc: ht,
+         mirror: Lt,
+         blockClass: Rt,
+         blockSelector: At,
+         needsMask: st,
+         inlineStylesheet: kt,
+         maskInputOptions: mt,
+         maskTextFn: Tt,
+         maskInputFn: Ot,
+         dataURLOptions: ft,
+         inlineImages: Kt,
+         recordCanvas: it,
+         keepIframeSrcFn: jt,
+         newlyAddedElement: lt,
+         cssCaptured: Xt
+ ... (15 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L439-L447` → after: `L784-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L784-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L784-L796) · [Before (L439-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L439-L447)

```diff
-         },
-         lP = {
-           method: "POST",
-           headers: sP,
-           body: JSON.stringify(GP)
-         },
-         wP = await kP((() => fetch(fP, lP)));
-       if (wP.ok) {
-         return oP(await wP.json())
+         }
+         return !1
+       }(ut, rt) || !Wt && ut.type === Gt.Text && !ut.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Ht();
+       const gt = Object.assign(ut, {
+         id: Pt
+       });
+       if (Lt.add(tt, gt), -2 === Pt) return null;
+       qt && qt(tt);
+       let Ft = !et;
+       if (gt.type === Gt.Element) {
+         Ft = Ft && !gt.needBlock, delete gt.needBlock;
+         const pt = ot.shadowRoot(tt);
+         pt && Yt(pt) && (gt.isShadowHost = !0)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L449-L497` → after: `L798-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L798-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L798-L832) · [Before (L449-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L449-L497)

```diff
-       throw await NP("Generate Auth Token", wP)
-     }
-     async function GJ(PP) {
-       let JP, RP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const AP = await JJ(PP.appConfig, (AP => {
-         if (!wJ(AP)) throw OP.create("not-registered");
-         const fP = AP.authToken;
-         if (!RP && function(PP) {
-             return 2 === PP.requestStatus && ! function(PP) {
-               const JP = Date.now();
-               return JP < PP.creationTime || PP.creationTime + PP.expiresIn < JP + WP
-             }(PP)
-           }(fP)) return AP;
-         if (1 === fP.requestStatus) return JP = async function(PP, JP) {
-           let RP = await lJ(PP.appConfig);
-           for (; 1 === RP.authToken.requestStatus;) await qP(100), RP = await lJ(PP.appConfig);
- ... (33 more removed lines; see GitHub link above)
+       if ((gt.type === Gt.Document || gt.type === Gt.Element) && Ft) {
+         rt.headWhitespace && gt.type === Gt.Element && "head" === gt.tagName && (Wt = !1);
+         const pt = {
+           doc: ht,
+           mirror: Lt,
+           blockClass: Rt,
+           blockSelector: At,
+           needsMask: st,
+           maskTextClass: bt,
+           maskTextSelector: Ut,
+           skipChild: et,
+           inlineStylesheet: kt,
+           maskInputOptions: mt,
+           maskTextFn: Tt,
+           maskInputFn: Ot,
+           slimDOMOptions: rt,
+ ... (19 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L499-L556` → after: `L834-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L834-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L834-L849) · [Before (L499-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L499-L556)

```diff
-       }));
-       return JP ? await JP : AP.authToken
-     }
- 
-     function lJ(PP) {
-       return JJ(PP, (PP => {
-         if (!wJ(PP)) throw OP.create("not-registered");
-         const JP = PP.authToken;
-         return 1 === (RP = JP).requestStatus && RP.requestTime + aP < Date.now() ? Object.assign(Object.assign({}, PP), {
-           authToken: {
-             requestStatus: 0
-           }
-         }) : PP;
-         var RP
-       }))
-     }
- ... (42 more removed lines; see GitHub link above)
+         let Qt = null;
+         if (It(tt) && (Qt = ot.shadowRoot(tt)))
+           for (const tt of Array.from(ot.childNodes(Qt))) {
+             const ht = ep(tt, pt);
+             ht && (Yt(Qt) && (ht.isShadow = !0), gt.childNodes.push(ht))
+           }
+       }
+       const nt = ot.parentNode(tt);
+       return nt && Qt(nt) && Yt(nt) && (gt.isShadow = !0), gt.type === Gt.Element && "iframe" === gt.tagName && function(tt, pt, ht) {
+         const Lt = tt.contentWindow;
+         if (!Lt) return;
+         let Rt, At = !1;
+         try {
+           Rt = Lt.document.readyState
+         } catch (Ut) {
+           return
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L558-L571` → after: `L851-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L851-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L851-L857) · [Before (L558-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L558-L571)

```diff
-       },
-       yJ = PP => {
-         const JP = PP.getProvider("app").getImmediate(),
-           RP = (0, AP.u)(JP, jJ).getImmediate();
-         return {
-           getId: () => async function(PP) {
-             const JP = PP,
-               {
-                 installationEntry: RP,
-                 registrationPromise: AP
-               } = await RJ(JP);
-             return AP ? AP.catch(console.error) : GJ(JP).catch(console.error), RP.fid
-           }(RP),
-           getToken: PP => IJ(RP, PP)
+         if ("complete" !== Rt) {
+           const Lt = setTimeout((() => {
+             At || (pt(), At = !0)
+           }), ht);
+           return void tt.addEventListener("load", (() => {
+             clearTimeout(Lt), At = !0, pt()
+           }))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L573-L577` → after: `L859-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L859-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L859-L937) · [Before (L573-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L573-L577)

```diff
-       };
-     (0, AP.w)(new SP.h(jJ, vJ, "PUBLIC")), (0, AP.w)(new SP.h("installations-internal", yJ, "PRIVATE")), (0, AP.Q)(TP, hP), (0, AP.Q)(TP, hP, "esm2017");
-     const zJ = "analytics",
-       pJ = "https://www.googletagmanager.com/gtag/js",
-       xJ = new fP.e("@firebase/analytics"),
+         const bt = "about:blank";
+         if (Lt.location.href !== bt || tt.src === bt || "" === tt.src) return setTimeout(pt, 0), tt.addEventListener("load", pt);
+         tt.addEventListener("load", pt)
+       }(tt, (() => {
+         const pt = tt.contentDocument;
+         if (pt && Bt) {
+           const ht = ep(pt, {
+             doc: pt,
+             mirror: Lt,
+             blockClass: Rt,
+             blockSelector: At,
+             needsMask: st,
+             maskTextClass: bt,
+             maskTextSelector: Ut,
+             skipChild: !1,
+             inlineStylesheet: kt,
+ ... (63 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L579-L590` → after: `L939-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L939-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L939-L945) · [Before (L579-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L579-L590)

```diff
-         "already-exists": "A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.",
-         "already-initialized": "initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the alrea … [truncated]
-         "already-initialized-settings": "Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.",
-         "interop-component-reg-failed": "Firebase Analytics Interop Component failed to instantiate: {$reason}",
-         "invalid-analytics-context": "Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
-         "indexeddb-unavailable": "IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
-         "fetch-throttle": "The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.",
-         "config-fetch-failed": "Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}",
-         "no-api-key": 'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',
-         "no-app-id": 'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',
-         "no-client-id": 'The "client_id" field is empty.',
-         "invalid-gtag-resource": "Trusted Types detected an invalid gtag resource: {$gtagURL}."
+         postcssPlugin: "postcss-custom-selectors",
+         prepare: () => ({
+           postcssPlugin: "postcss-custom-selectors",
+           AtRule: function(tt) {
+             tt.params.match(kp) && (tt.params = tt.params.replace(kp, "$1-$2"))
+           }
+         })
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L592` → after: `L947-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L947-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L947-L959) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L592)

```diff
-       HJ = new sP.f("analytics", "Analytics", LJ);
+       Tp = {
+         postcssPlugin: "postcss-hover-classes",
+         prepare: function() {
+           const tt = [];
+           return {
+             Rule: function(pt) {
+               -1 === tt.indexOf(pt) && (tt.push(pt), pt.selectors.forEach((function(tt) {
+                 tt.includes(":hover") && (pt.selector += ",\n" + tt.replace(/:hover/g, ".\\:hover"))
+               })))
+             }
+           }
+         }
+       };
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L595-L601` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L962) · [Before (L595-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L595-L601)

```diff
-       if (!PP.startsWith(pJ)) {
-         const JP = HJ.create("invalid-gtag-resource", {
-           gtagURL: PP
-         });
-         return xJ.warn(JP.message), ""
-       }
-       return PP
+       return tt && tt.__esModule && Object.prototype.hasOwnProperty.call(tt, "default") ? tt.default : tt
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L605` → after: `L966-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L966-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L966-L984) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L605)

```diff
-       return Promise.all(PP.map((PP => PP.catch((PP => PP)))))
+       if (tt.__esModule) return tt;
+       var pt = tt.default;
+       if ("function" == typeof pt) {
+         var ht = function tt() {
+           return this instanceof tt ? Reflect.construct(pt, arguments, this.constructor) : pt.apply(this, arguments)
+         };
+         ht.prototype = pt.prototype
+       } else ht = {};
+       return Object.defineProperty(ht, "__esModule", {
+         value: !0
+       }), Object.keys(tt).forEach((function(pt) {
+         var Lt = Object.getOwnPropertyDescriptor(tt, pt);
+         Object.defineProperty(ht, pt, Lt.get ? Lt : {
+           enumerable: !0,
+           get: function() {
+             return tt[pt]
+ ... (3 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L608-L617` → after: `L990-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L990-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L990-L1024) · [Before (L608-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L608-L617)

```diff
-     function DJ(PP, JP) {
-       const RP = function(PP, JP) {
-           let RP;
-           return window.trustedTypes && (RP = window.trustedTypes.createPolicy(PP, JP)), RP
-         }("firebase-js-sdk-policy", {
-           createScriptURL: ZJ
-         }),
-         AP = document.createElement("script"),
-         fP = `${pJ}?l=${PP}&id=${JP}`;
-       AP.src = RP ? null === RP || void 0 === RP ? void 0 : RP.createScriptURL(fP) : fP, AP.async = !0, document.head.appendChild(AP)
+     function ip() {
+       if (fp) return Kp.exports;
+       fp = 1;
+       var tt = String,
+         pt = function() {
+           return {
+             isColorSupported: !1,
+             reset: tt,
+             bold: tt,
+             dim: tt,
+             italic: tt,
+             underline: tt,
+             inverse: tt,
+             hidden: tt,
+             strikethrough: tt,
+             black: tt,
+ ... (19 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L620-L674` → after: `L1034-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1034-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L1034-L1074) · [Before (L620-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L620-L674)

```diff
-     function TJ(PP, JP, RP, AP) {
-       return async function(fP) {
-         try {
-           for (var sP = arguments.length, SP = new Array(sP > 1 ? sP - 1 : 0), GP = 1; GP < sP; GP++) SP[GP - 1] = arguments[GP];
-           if ("event" === fP) {
-             const [AP, fP] = SP;
-             await async function(PP, JP, RP, AP, fP) {
-               try {
-                 let sP = [];
-                 if (fP && fP.send_to) {
-                   let PP = fP.send_to;
-                   Array.isArray(PP) || (PP = [PP]);
-                   const AP = await nJ(RP);
-                   for (const RP of PP) {
-                     const PP = AP.find((PP => PP.measurementId === RP)),
-                       fP = PP && JP[PP.appId];
- ... (39 more removed lines; see GitHub link above)
+     function Qp() {
+       if (Ip) return op;
+       Ip = 1;
+       let tt = ip(),
+         pt = qp;
+       class ht extends Error {
+         constructor(tt, pt, Lt, Rt, At, bt) {
+           super(tt), this.name = "CssSyntaxError", this.reason = tt, At && (this.file = At), Rt && (this.source = Rt), bt && (this.plugin = bt), "undefined" !== typeof pt && "undefined" !== typeof Lt && ("number" === typeof pt ? (this.line = pt, this.column = Lt) : (this.line = p … [truncated]
+         }
+         setMessage() {
+           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
+         }
+         showSourceCode(ht) {
+           if (!this.source) return "";
+           let Lt = this.source;
+           null == ht && (ht = tt.isColorSupported), pt && ht && (Lt = pt(Lt));
+ ... (25 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L678-L693` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L1079) · [Before (L678-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L678-L693)

```diff
-     const hJ = new class {
-       constructor() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = PP, this.intervalMillis = JP
-       }
-       getThrottleMetadata(PP) {
-         return this.throttleMetadata[PP]
-       }
-       setThrottleMetadata(PP, JP) {
-         this.throttleMetadata[PP] = JP
-       }
-       deleteThrottleMetadata(PP) {
-         delete this.throttleMetadata[PP]
-       }
-     };
+     var Yp, Bp, Dp, Mp, Cp, jp, lp, Xp, sp, dp, Wp, Pp, gp, Fp, np, vp, Zp, yp, Np, wp, xp, Hp, Vp, cp, zp, ap, Ep, Sp, Jp, th, ph, hh, Lh, Rh, Ah, bh, Uh, Gh, eh, kh, mh, Th, Oh, rh, fh, Kh, ih, qh, oh, Ih, Qh, Yh, Bh, Dh = {};
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L695-L699` → after: `L1081-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L1081-L1082) · [Before (L695-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L695-L699)

```diff
-     function aJ(PP) {
-       return new Headers({
-         Accept: "application/json",
-         "x-goog-api-key": PP
-       })
+     function Mh() {
+       return Yp || (Yp = 1, Dh.isClean = Symbol("isClean"), Dh.my = Symbol("my")), Dh
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L701-L749` → after: `L1084-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1084-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L1084-L1170) · [Before (L701-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L701-L749)

```diff
-     async function YJ(PP) {
-       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hJ,
-         RP = arguments.length > 2 ? arguments[2] : void 0;
-       const {
-         appId: AP,
-         apiKey: fP,
-         measurementId: sP
-       } = PP.options;
-       if (!AP) throw HJ.create("no-app-id");
-       if (!fP) {
-         if (sP) return {
-           measurementId: sP,
-           appId: AP
-         };
-         throw HJ.create("no-api-key")
-       }
- ... (33 more removed lines; see GitHub link above)
+ 
+     function Ch() {
+       if (Dp) return Bp;
+       Dp = 1;
+       const tt = {
+         after: "\n",
+         beforeClose: "\n",
+         beforeComment: "\n",
+         beforeDecl: "\n",
+         beforeOpen: " ",
+         beforeRule: "\n",
+         colon: ": ",
+         commentLeft: " ",
+         commentRight: " ",
+         emptyBody: "",
+         indent: "    ",
+ ... (71 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L781-L795` → after: `L1173-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1173-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L1173-L1248) · [Before (L781-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L781-L795)

```diff
-           return SP.json()
-         }(PP);
-         return SP.deleteThrottleMetadata(lP), JP
-       } catch (IP) {
-         const JP = IP;
-         if (! function(PP) {
-             if (!(PP instanceof sP.j) || !PP.customData) return !1;
-             const JP = Number(PP.customData.httpStatus);
-             return 429 === JP || 500 === JP || 503 === JP || 504 === JP
-           }(JP)) {
-           if (SP.deleteThrottleMetadata(lP), wP) return xJ.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${wP} provided in the "measurementId" field in the local Firebase config. [${null===JP||void 0===JP?void 0:JP.me … [truncated]
-             appId: lP,
-             measurementId: wP
-           };
-           throw IP
+           var Ut;
+           return "undefined" === typeof Rt && (Rt = tt[Lt]), bt.rawCache[Lt] = Rt, Rt
+         }
+         rawBeforeClose(tt) {
+           let pt;
+           return tt.walk((tt => {
+             if (tt.nodes && tt.nodes.length > 0 && "undefined" !== typeof tt.raws.after) return pt = tt.raws.after, pt.includes("\n") && (pt = pt.replace(/[^\n]+$/, "")), !1
+           })), pt && (pt = pt.replace(/\S/g, "")), pt
+         }
+         rawBeforeComment(tt, pt) {
+           let ht;
+           return tt.walkComments((tt => {
+             if ("undefined" !== typeof tt.raws.before) return ht = tt.raws.before, ht.includes("\n") && (ht = ht.replace(/[^\n]+$/, "")), !1
+           })), "undefined" === typeof ht ? ht = this.raw(pt, null, "beforeDecl") : ht && (ht = ht.replace(/\S/g, "")), ht
+         }
+         rawBeforeDecl(tt, pt) {
+ ... (60 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L818-L820` → after: `L1254-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1254-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L1254-L1257) · [Before (L818-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L818-L820)

```diff
-     function rJ(PP) {
-       OJ = PP
-     }
+     function jh() {
+       if (Cp) return Mp;
+       Cp = 1;
+       let tt = Ch();
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L822-L858` → after: `L1259-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1259-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L1259-L1260) · [Before (L822-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L822-L858)

```diff
-     function XJ(PP) {
-       mJ = PP
-     }
-     async function oJ(PP, JP, RP, AP, fP, SP, GP) {
-       var lP;
-       const wP = YJ(PP);
-       wP.then((JP => {
-         RP[JP.measurementId] = JP.appId, PP.options.measurementId && JP.measurementId !== PP.options.measurementId && xJ.warn(`The measurement ID in the local Firebase config (${PP.options.measurementId}) does not match the measurement ID fetched from the server (${JP.measurement … [truncated]
-       })).catch((PP => xJ.error(PP))), JP.push(wP);
-       const IP = async function() {
-         if (!(0, sP.X)()) return xJ.warn(HJ.create("indexeddb-unavailable", {
-           errorInfo: "IndexedDB is not available in this environment."
-         }).message), !1;
-         try {
-           await (0, sP.eb)()
-         } catch (PP) {
- ... (21 more removed lines; see GitHub link above)
+       function pt(pt, ht) {
+         new tt(ht).stringify(pt)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L868-L871` → after: `L1265-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1265-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L1265-L1271) · [Before (L868-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L868-L871)

```diff
-     function QJ(PP) {
-       if (BJ) throw HJ.create("already-initialized");
-       PP.dataLayerName && (dJ = PP.dataLayerName), PP.gtagName && (KJ = PP.gtagName)
-     }
+     function lh() {
+       if (lp) return jp;
+       lp = 1;
+       let {
+         isClean: tt,
+         my: pt
+       } = Mh(), ht = Qp(), Lt = Ch(), Rt = jh();
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L873-L881` → after: `L1273-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1273-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L1273-L1280) · [Before (L873-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L873-L881)

```diff
-     function CJ(PP, JP, RP) {
-       ! function() {
-         const PP = [];
-         if ((0, sP.O)() && PP.push("This is a browser extension environment."), (0, sP.n)() || PP.push("Cookies are not available."), PP.length > 0) {
-           const JP = PP.map(((PP, JP) => `(${JP+1}) ${PP}`)).join(" "),
-             RP = HJ.create("invalid-analytics-context", {
-               errorInfo: JP
-             });
-           xJ.warn(RP.message)
+       function At(tt, pt) {
+         let ht = new tt.constructor;
+         for (let Lt in tt) {
+           if (!Object.prototype.hasOwnProperty.call(tt, Lt)) continue;
+           if ("proxyCache" === Lt) continue;
+           let Rt = tt[Lt],
+             bt = typeof Rt;
+           "parent" === Lt && "object" === bt ? pt && (ht[Lt] = pt) : "source" === Lt ? ht[Lt] = Rt : Array.isArray(Rt) ? ht[Lt] = Rt.map((tt => At(tt, ht))) : ("object" === bt && null !== Rt && (Rt = At(Rt)), ht[Lt] = Rt)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L883-L888` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L1282) · [Before (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L883-L888)

```diff
-       }();
-       const AP = PP.options.appId;
-       if (!AP) throw HJ.create("no-app-id");
-       if (!PP.options.apiKey) {
-         if (!PP.options.measurementId) throw HJ.create("no-api-key");
-         xJ.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${PP.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
+         return ht
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L890-L902` → after: `L1284-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1284-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L1284-L1428) · [Before (L890-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L890-L902)

```diff
-       if (null != cJ[AP]) throw HJ.create("already-exists", {
-         id: AP
-       });
-       if (!BJ) {
-         ! function(PP) {
-           let JP = [];
-           Array.isArray(window[PP]) ? JP = window[PP] : window[PP] = JP
-         }(dJ);
-         const {
-           wrappedGtag: PP,
-           gtagCore: JP
-         } = function(PP, JP, RP, AP, fP) {
-           let sP = function() {
+       class bt {
+         constructor() {
+           let ht = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           this.raws = {}, this[tt] = !1, this[pt] = !0;
+           for (let tt in ht)
+             if ("nodes" === tt) {
+               this.nodes = [];
+               for (let pt of ht[tt]) "function" === typeof pt.clone ? this.append(pt.clone()) : this.append(pt)
+             } else this[tt] = ht[tt]
+         }
+         addToError(tt) {
+           if (tt.postcssNode = this, tt.stack && this.source && /\n\s{4}at /.test(tt.stack)) {
+             let pt = this.source;
+             tt.stack = tt.stack.replace(/\n\s{4}at /, `$&${pt.input.from}:${pt.start.line}:${pt.start.column}$&`)
+           }
+           return tt
+ ... (129 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L904-L908` → after: `L1430-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1430-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L1430-L1458) · [Before (L904-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L904-L908)

```diff
-             window[AP].push(arguments)
-           };
-           return window[fP] && "function" === typeof window[fP] && (sP = window[fP]), window[fP] = TJ(sP, PP, JP, RP), {
-             gtagCore: sP,
-             wrappedGtag: window[fP]
+             for (let tt of pt) tt === this ? Rt = !0 : Rt ? (this.parent.insertAfter(Lt, tt), Lt = tt) : this.parent.insertBefore(Lt, tt);
+             Rt || this.remove()
+           }
+           return this
+         }
+         root() {
+           let tt = this;
+           for (; tt.parent && "document" !== tt.parent.type;) tt = tt.parent;
+           return tt
+         }
+         toJSON(tt, pt) {
+           let ht = {},
+             Lt = null == pt;
+           pt = pt || new Map;
+           let Rt = 0;
+           for (let At in this) {
+ ... (13 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L910-L911` → after: `L1460-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1460-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L1460-L1482) · [Before (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L910-L911)

```diff
-         }(cJ, FJ, kJ, dJ, KJ);
-         eJ = PP, qJ = JP, BJ = !0
+           return Lt && (ht.inputs = [...pt.keys()].map((tt => tt.toJSON()))), ht
+         }
+         toProxy() {
+           return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
+         }
+         toString() {
+           let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rt;
+           tt.stringify && (tt = tt.stringify);
+           let pt = "";
+           return tt(this, (tt => {
+             pt += tt
+           })), pt
+         }
+         warn(tt, pt, ht) {
+           let Lt = {
+             node: this
+ ... (7 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L913-L914` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L1484) · [Before (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L913-L914)

```diff
-       cJ[AP] = oJ(PP, FJ, kJ, JP, qJ, dJ, RP);
-       return new NJ(PP)
+       return jp = bt, bt.default = bt, jp
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L918-L943` → after: `L1488-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1488-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L1488-L1500) · [Before (L918-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L918-L943)

```diff
-       let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AP.I)();
-       PP = (0, sP.L)(PP);
-       const JP = (0, AP.u)(PP, zJ);
-       return JP.isInitialized() ? JP.getImmediate() : UJ(PP)
-     }
- 
-     function UJ(PP) {
-       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const RP = (0, AP.u)(PP, zJ);
-       if (RP.isInitialized()) {
-         const PP = RP.getImmediate();
-         if ((0, sP.y)(JP, RP.getOptions())) return PP;
-         throw HJ.create("already-initialized")
-       }
-       return RP.initialize({
-         options: JP
- ... (10 more removed lines; see GitHub link above)
+       if (sp) return Xp;
+       sp = 1;
+       let tt = lh();
+       class pt extends tt {
+         constructor(tt) {
+           tt && "undefined" !== typeof tt.value && "string" !== typeof tt.value && (tt = {
+             ...tt,
+             value: String(tt.value)
+           }), super(tt), this.type = "decl"
+         }
+         get variable() {
+           return this.prop.startsWith("--") || "$" === this.prop[0]
+         }
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L947-L956` → after: `L1505-L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1505-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L1505-L1524) · [Before (L947-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L947-L956)

```diff
-     function bJ(PP, JP, RP) {
-       PP = (0, sP.L)(PP), async function(PP, JP, RP, AP) {
-         if (AP && AP.global) return PP("set", {
-           screen_name: RP
-         }), Promise.resolve();
-         PP("config", await JP, {
-           update: !0,
-           screen_name: RP
-         })
-       }(eJ, cJ[PP.app.options.appId], JP, RP).catch((PP => xJ.error(PP)))
+     function sh() {
+       if (Wp) return dp;
+       Wp = 1;
+       return dp = {
+         nanoid: function() {
+           let tt = "",
+             pt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
+           for (; pt--;) tt += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
+           return tt
+         },
+         customAlphabet: function(tt) {
+           let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
+           return function() {
+             let ht = "",
+               Lt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pt;
+             for (; Lt--;) ht += tt[Math.random() * tt.length | 0];
+ ... (4 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L958-L964` → after: `L1526-L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1526-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L1526-L2132) · [Before (L958-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L958-L964)

```diff
-     async function VJ(PP) {
-       return PP = (0, sP.L)(PP), async function(PP, JP) {
-         const RP = await JP;
-         return new Promise(((JP, AP) => {
-           PP("get", RP, "client_id", (PP => {
-             PP || AP(HJ.create("no-client-id")), JP(PP)
-           }))
+ 
+     function dh() {
+       if (gp) return Pp;
+       gp = 1;
+       let {
+         SourceMapConsumer: tt,
+         SourceMapGenerator: pt
+       } = qp, {
+         existsSync: ht,
+         readFileSync: Lt
+       } = qp, {
+         dirname: Rt,
+         join: At
+       } = qp;
+       class bt {
+         constructor(tt, pt) {
+ ... (591 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L966` → after: `L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L2134) · [Before (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L966)

```diff
-       }(eJ, cJ[PP.app.options.appId])
+       }, wp
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L969-L978` → after: `L2137-L2157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2137-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L2137-L2157) · [Before (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L969-L978)

```diff
-     function EJ(PP, JP, RP) {
-       PP = (0, sP.L)(PP), async function(PP, JP, RP, AP) {
-         if (AP && AP.global) return PP("set", {
-           user_id: RP
-         }), Promise.resolve();
-         PP("config", await JP, {
-           update: !0,
-           user_id: RP
-         })
-       }(eJ, cJ[PP.app.options.appId], JP, RP).catch((PP => xJ.error(PP)))
+     function Fh() {
+       if (Vp) return Hp;
+       Vp = 1;
+       let tt, pt, ht = gh();
+       class Lt extends ht {
+         constructor(tt) {
+           super({
+             type: "document",
+             ...tt
+           }), this.nodes || (this.nodes = [])
+         }
+         toResult() {
+           let ht = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           return new tt(new pt, this, ht).stringify()
+         }
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L981-L986` → after: `L2160-L2179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2160-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L2160-L2179) · [Before (L981-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L981-L986)

```diff
-     function uJ(PP, JP, RP) {
-       PP = (0, sP.L)(PP), async function(PP, JP, RP, AP) {
-         if (AP && AP.global) {
-           const JP = {};
-           for (const PP of Object.keys(RP)) JP[`user_properties.${PP}`] = RP[PP];
-           return PP("set", JP), Promise.resolve()
+     function nh() {
+       if (zp) return cp;
+       zp = 1;
+       let tt = {};
+       return cp = function(pt) {
+         tt[pt] || (tt[pt] = !0, "undefined" !== typeof console && console.warn && console.warn(pt))
+       }
+     }
+ 
+     function vh() {
+       if (Ep) return ap;
+       Ep = 1;
+       class tt {
+         constructor(tt) {
+           let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           if (this.type = "warning", this.text = tt, pt.node && pt.node.source) {
+ ... (4 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L988-L992` → after: `L2181-L2189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2181-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L2181-L2189) · [Before (L988-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L988-L992)

```diff
-         PP("config", await JP, {
-           update: !0,
-           user_properties: RP
-         })
-       }(eJ, cJ[PP.app.options.appId], JP, RP).catch((PP => xJ.error(PP)))
+         toString() {
+           return this.node ? this.node.error(this.text, {
+             index: this.index,
+             plugin: this.plugin,
+             word: this.word
+           }).message : this.plugin ? this.plugin + ": " + this.text : this.text
+         }
+       }
+       return ap = tt, tt.default = tt, ap
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L995-L999` → after: `L2192-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2192-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L2192-L2216) · [Before (L995-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L995-L999)

```diff
-     function PR(PP, JP) {
-       PP = (0, sP.L)(PP), async function(PP, JP) {
-         const RP = await PP;
-         window[`ga-disable-${RP}`] = !JP
-       }(cJ[PP.app.options.appId], JP).catch((PP => xJ.error(PP)))
+     function Zh() {
+       if (Jp) return Sp;
+       Jp = 1;
+       let tt = vh();
+       class pt {
+         constructor(tt, pt, ht) {
+           this.processor = tt, this.messages = [], this.root = pt, this.opts = ht, this.css = void 0, this.map = void 0
+         }
+         toString() {
+           return this.css
+         }
+         warn(pt) {
+           let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           ht.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (ht.plugin = this.lastPlugin.postcssPlugin);
+           let Lt = new tt(pt, ht);
+           return this.messages.push(Lt), Lt
+ ... (9 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1002-L1003` → after: `L2219-L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2219-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L2219-L2234) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L1002-L1003)

```diff
-     function JR(PP) {
-       eJ ? eJ("set", PP) : XJ(PP)
+     function yh() {
+       if (Lh) return hh;
+       Lh = 1;
+       let tt = gh();
+       class pt extends tt {
+         constructor(tt) {
+           super(tt), this.type = "atrule"
+         }
+         append() {
+           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         }
+         prepend() {
+           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         }
+       }
+       return hh = pt, pt.default = pt, tt.registerAtRule(pt), hh
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1006-L1013` → after: `L2237-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2237-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L2237-L2259) · [Before (L1006-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L1006-L1013)

```diff
-     function RR(PP, JP, RP, AP) {
-       PP = (0, sP.L)(PP), async function(PP, JP, RP, AP, fP) {
-         if (fP && fP.global) PP("event", RP, AP);
-         else {
-           const fP = await JP;
-           PP("event", RP, Object.assign(Object.assign({}, AP), {
-             send_to: fP
-           }))
+     function Nh() {
+       if (Ah) return Rh;
+       Ah = 1;
+       let tt, pt, ht = gh();
+       class Lt extends ht {
+         constructor(tt) {
+           super(tt), this.type = "root", this.nodes || (this.nodes = [])
+         }
+         normalize(tt, pt, ht) {
+           let Lt = super.normalize(tt);
+           if (pt)
+             if ("prepend" === ht) this.nodes.length > 1 ? pt.raws.before = this.nodes[1].raws.before : delete pt.raws.before;
+             else if (this.first !== pt)
+             for (let Rt of Lt) Rt.raws.before = pt.raws.before;
+           return Lt
+         }
+ ... (7 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1015` → after: `L2261-L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2261-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L2261-L2266) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L1015)

```diff
-       }(eJ, cJ[PP.app.options.appId], JP, RP, AP).catch((PP => xJ.error(PP)))
+       }
+       return Lt.registerLazyResult = pt => {
+         tt = pt
+       }, Lt.registerProcessor = tt => {
+         pt = tt
+       }, Rh = Lt, Lt.default = Lt, ht.registerRoot(Lt), Rh
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1018-L1019` → after: `L2269-L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2269-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L2269-L2287) · [Before (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L1018-L1019)

```diff
-     function AR(PP) {
-       eJ ? eJ("consent", "update", PP) : rJ(PP)
+     function wh() {
+       if (Uh) return bh;
+       Uh = 1;
+       let tt = {
+         comma: pt => tt.split(pt, [","], !0),
+         space: pt => tt.split(pt, [" ", "\n", "\t"]),
+         split(tt, pt, ht) {
+           let Lt = [],
+             Rt = "",
+             At = !1,
+             bt = 0,
+             Ut = !1,
+             Gt = "",
+             et = !1;
+           for (let kt of tt) et ? et = !1 : "\\" === kt ? et = !0 : Ut ? kt === Gt && (Ut = !1) : '"' === kt || "'" === kt ? (Ut = !0, Gt = kt) : "(" === kt ? bt += 1 : ")" === kt ? bt > 0 && (bt -= 1) : 0 === bt && pt.includes(kt) && (At = !0), At ? ("" !== Rt && Lt.push(Rt.trim … [truncated]
+           return (ht || "" !== Rt) && Lt.push(Rt.trim()), Lt
+ ... (3 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1021-L1032` → after: `L2289-L2741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2289-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L2289-L2741) · [Before (L1021-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L1021-L1032)

```diff
-     const fR = "@firebase/analytics",
-       sR = "0.10.0";
-     (0, AP.w)(new SP.h(zJ, ((PP, JP) => {
-       let {
-         options: RP
-       } = JP;
-       return CJ(PP.getProvider("app").getImmediate(), PP.getProvider("installations-internal").getImmediate(), RP)
-     }), "PUBLIC")), (0, AP.w)(new SP.h("analytics-internal", (function(PP) {
-       try {
-         const JP = PP.getProvider(zJ).getImmediate();
-         return {
-           logEvent: (PP, RP, AP) => RR(JP, PP, RP, AP)
+ 
+     function xh() {
+       if (eh) return Gh;
+       eh = 1;
+       let tt = gh(),
+         pt = wh();
+       class ht extends tt {
+         constructor(tt) {
+           super(tt), this.type = "rule", this.nodes || (this.nodes = [])
+         }
+         get selectors() {
+           return pt.comma(this.selector)
+         }
+         set selectors(tt) {
+           let pt = this.selector ? this.selector.match(/,\s*/) : null,
+             ht = pt ? pt[0] : "," + this.raw("between", "beforeOpen");
+ ... (437 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1039` → after: `L2744-L11249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2744-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L2744-L11249) · [Before (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L1039)

```diff
-     }), "PRIVATE")), (0, AP.Q)(fR, sR), (0, AP.Q)(fR, sR, "esm2017")
+     }
+ 
+     function Vh() {
+       if (Oh) return Th;
+       Oh = 1;
+       let tt = gh(),
+         pt = Hh(),
+         ht = Wh();
+ 
+       function Lt(tt, Lt) {
+         let Rt = new ht(tt, Lt),
+           At = new pt(Rt);
+         try {
+           At.parse()
+         } catch (bt) {
+           throw bt
+ ... (8490 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L5-L2621` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/341.js#L4-L38) · [Before (L5-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/341.js#L5-L2621)

```diff
-     45080: (PP, JP, RP) => {
-         RP.r(JP), RP.d(JP, {
-           ActionCodeOperation: () => jP,
-           ActionCodeURL: () => VJ,
-           AuthCredential: () => kJ,
-           AuthErrorCodes: () => xP,
-           EmailAuthCredential: () => CJ,
-           EmailAuthProvider: () => uJ,
-           FacebookAuthProvider: () => AR,
-           FactorId: () => lP,
-           GithubAuthProvider: () => sR,
-           GoogleAuthProvider: () => fR,
-           OAuthCredential: () => UJ,
-           OAuthProvider: () => RR,
-           OperationType: () => gP,
-           PhoneAuthCredential: () => bJ,
- ... (2601 more removed lines; see GitHub link above)
+   45343: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Tt,
+       installListedShaderPack: () => mt
+     });
+     var Lt = ht(8950),
+       Rt = ht(5210),
+       At = ht(1429),
+       bt = ht(8993),
+       Ut = ht(5203),
+       Gt = ht(5200),
+       et = ht(9026),
+       kt = ht(9016);
+     async function mt(tt) {
+       const pt = await (0, bt.loadPageShaderPackCompiler)();
+       if (null === pt) return {
+ ... (19 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L3076-L4026` → after: `L41-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L41-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/341.js#L41-L88) · [Before (L3076-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/341.js#L3076-L4026)

```diff
-           return new OA(AP).toPromise()
-         }
- 
-         function NA(PP, JP) {
-           const RP = rA(PP, !0).delete(JP);
-           return new OA(RP).toPromise()
-         }
-         class cA {
-           constructor() {
-             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
-           }
-           async _openDb() {
-             return this.db || (this.db = await XA()), this.db
-           }
-           async _withRetries(PP) {
-             let JP = 0;
- ... (935 more removed lines; see GitHub link above)
+           if (!tt.ok) return console.error(`Failed to download shader pack ${pt} (${tt.status})`), null;
+           const Rt = await tt.json();
+           return "object" !== typeof Rt || null === Rt ? (console.error(`Shader pack ${pt}'s source isn't an object`), null) : Rt
+         } catch (Rt) {
+           return console.error(`Failed to download shader pack ${pt}`, Rt), null
+         }
+       }(tt);
+       if (null === ht) return {
+         kind: "failed",
+         reason: "download"
+       };
+       const {
+         apiVersion: bt,
+         keepCircleShadows: Gt
+       } = ht;
+       if (!(0, Ut.h)(bt)) return {
+ ... (32 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4-L143` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/342.js#L5-L24) · [Before (L4-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/342.js#L4-L143)

```diff
-   45122: (PP, JP, RP) => {
-     RP.d(JP, {
-       $f: () => zR,
-       Ac: () => UJ,
-       Ad: () => NP,
-       Ae: () => vR,
-       Af: () => JA,
-       B: () => MJ,
-       Be: () => UR,
-       C: () => jP,
-       Db: () => fP,
-       De: () => CR,
-       Ec: () => AJ,
-       Ed: () => yJ,
-       Ef: () => AA,
-       F: () => fJ,
- ... (124 more removed lines; see GitHub link above)
+   45352: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       FirebaseError: () => Lt.b,
+       SDK_VERSION: () => Lt.d,
+       _DEFAULT_ENTRY_NAME: () => Lt.h,
+       sbt: () => Lt.j,
+       _addOrOverwriteComponent: () => Lt.n,
+       _apps: () => Lt.q,
+       _clearComponents: () => Lt.u,
+       _components: () => Lt.y,
+       _getProvider: () => Lt.B,
+       _registerComponent: () => Lt.C,
+       _removeServiceInstance: () => Lt.D,
+       deleteApp: () => Lt.H,
+       getApp: () => Lt.K,
+       getApps: () => Lt.J,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L145-L1410` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/342.js#L26-L27) · [Before (L145-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/342.js#L145-L1410)

```diff
-     const AP = -2147483648,
-       fP = 12,
-       sP = 12,
-       SP = 4095,
-       GP = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       lP = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (1250 more removed lines; see GitHub link above)
+     var Lt = ht(45357);
+     (0, Lt.R)("firebase", "9.23.0", "app")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/343.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/343.js` (70 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392)

#### 1. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L4-L26` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L5) · [Before (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L4-L26)

```diff
-   45156: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => lP,
-       d: () => GP,
-       f: () => SP
-     });
-     var AP = RP(45159),
-       fP = RP(6846),
-       sP = RP(45163);
- 
-     function SP(PP) {
-       return PP.payloadKind === fP.gc.Msgpack ? (0, AP.e)(PP.payload) : void 0
-     }
- 
-     function GP(PP, JP) {
-       if (JP.payloadKind === fP.gc.Bytes || JP.payloadKind === fP.gc.MsgpackBin) return (0, sP.e)(PP, JP.payload)
- ... (7 more removed lines; see GitHub link above)
+   45371: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L29-L32` → after: `L22-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L22-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L22-L30) · [Before (L29-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L29-L32)

```diff
-       f: () => jP,
-       j: () => vP,
-       k: () => IP,
-       n: () => pP
+       g: () => Bt,
+       h: () => Yt,
+       i: () => Qt,
+       l: () => Ut,
+       n: () => bt,
+       p: () => vt,
+       s: () => dt,
+       w: () => Ct,
+       y: () => st
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L34-L79` → after: `L32-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L32-L37) · [Before (L34-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L34-L79)

```diff
-     var AP = RP(6846),
-       fP = RP(39748);
-     const sP = new Map,
-       SP = new Set,
-       GP = new Set;
-     let lP = 0,
-       wP = 0;
- 
-     function IP(PP, JP) {
-       let RP = sP.get(PP);
-       return RP || (RP = new Set, sP.set(PP, RP)), RP.add(JP), () => {
-         RP.delete(JP)
-       }
-     }
- 
-     function gP() {
- ... (30 more removed lines; see GitHub link above)
+     const Lt = function(tt) {
+         const pt = [];
+         let ht = 0;
+         for (let Lt = 0; Lt < tt.length; Lt++) {
+           let Rt = tt.charCodeAt(Lt);
+           Rt < 128 ? pt[ht++] = Rt : Rt < 2048 ? (pt[ht++] = Rt >> 6 | 192, pt[ht++] = 63 & Rt | 128) : 55296 === (64512 & Rt) && Lt + 1 < tt.length && 56320 === (64512 & tt.charCodeAt(Lt + 1)) ? (Rt = 65536 + ((1023 & Rt) << 10) + (1023 & tt.charCodeAt(++Lt)), pt[ht++] = Rt >> 1 … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L81-L87` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L39) · [Before (L81-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L81-L87)

```diff
-         const JP = sP.get(PP.GI);
-         if (JP && PP.conn === lP && 0 !== lP)
-           for (const AP of JP) try {
-             AP(PP)
-           } catch (RP) {
-             (0, fP.l)(RP, yP)
-           }
+         return pt
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L89-L211` → after: `L41-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L41-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L41-L69) · [Before (L89-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L89-L211)

```diff
-       close: function(PP) {
-         wP = Math.max(wP, PP, lP), 0 !== lP && (lP = 0, zP(!1))
-       }
-     }
-   },
-   45159: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => fP,
-       i: () => IP
-     });
-     const AP = new TextDecoder;
- 
-     function fP(PP) {
-       const JP = new sP(PP),
-         RP = JP.value();
-       if (JP.at !== PP.length) throw new Error(`msgpack: ${PP.length-JP.at} bytes after the value`);
- ... (107 more removed lines; see GitHub link above)
+       Rt = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+           return this.ENCODED_VALS_BASE + "+/="
+         },
+         get ENCODED_VALS_WEBSAFE() {
+           return this.ENCODED_VALS_BASE + "-_."
+         },
+         HAS_NATIVE_SUPPORT: "function" === typeof atob,
+         encodeByteArray(tt, pt) {
+           if (!Array.isArray(tt)) throw Error("encodeByteArray takes an array as a parameter");
+           this.init_();
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L213-L251` → after: `L71-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L71-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L71-L94) · [Before (L213-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L213-L251)

```diff
-           return fP
-         }
-         return AP.decode(RP.subarray(JP, JP + PP))
-       }
-       bin(PP) {
-         const JP = this.take(PP);
-         return this.bytes.subarray(JP, JP + PP)
-       }
-       enter() {
-         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
-       }
-       array(PP) {
-         this.enter();
-         const JP = [];
-         for (let RP = 0; RP < PP; RP++) JP.push(this.value());
-         return this.depth--, JP
- ... (23 more removed lines; see GitHub link above)
+           return Lt.join("")
+         },
+         encodeString(tt, pt) {
+           return this.HAS_NATIVE_SUPPORT && !pt ? btoa(tt) : this.encodeByteArray(Lt(tt), pt)
+         },
+         decodeString(tt, pt) {
+           return this.HAS_NATIVE_SUPPORT && !pt ? atob(tt) : function(tt) {
+             const pt = [];
+             let ht = 0,
+               Lt = 0;
+             for (; ht < tt.length;) {
+               const Rt = tt[ht++];
+               if (Rt < 128) pt[Lt++] = String.fromCharCode(Rt);
+               else if (Rt > 191 && Rt < 224) {
+                 const At = tt[ht++];
+                 pt[Lt++] = String.fromCharCode((31 & Rt) << 6 | 63 & At)
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L253-L256` → after: `L96-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L96-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L96-L117) · [Before (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L253-L256)

```diff
-             if (12 === PP) {
-               const PP = this.view.getUint32(RP, !1),
-                 JP = 4294967296 * this.view.getInt32(RP + 4, !1) + this.view.getUint32(RP + 8, !1);
-               return new Date(1e3 * JP + PP / 1e6)
+             return pt.join("")
+           }(this.decodeStringToByteArray(tt, pt))
+         },
+         decodeStringToByteArray(tt, pt) {
+           this.init_();
+           const ht = pt ? this.charToByteMapWebSafe_ : this.charToByteMap_,
+             Lt = [];
+           for (let Rt = 0; Rt < tt.length;) {
+             const pt = ht[tt.charAt(Rt++)],
+               bt = Rt < tt.length ? ht[tt.charAt(Rt)] : 0;
+             ++Rt;
+             const Ut = Rt < tt.length ? ht[tt.charAt(Rt)] : 64;
+             ++Rt;
+             const Gt = Rt < tt.length ? ht[tt.charAt(Rt)] : 64;
+             if (++Rt, null == pt || null == bt || null == Ut || null == Gt) throw new At;
+             const et = pt << 2 | bt >> 4;
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L259` → after: `L120-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L120-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L120-L126) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L259)

```diff
-           throw new Error(`msgpack: ext type ${JP} of ${PP} bytes`)
+           return Lt
+         },
+         init_() {
+           if (!this.byteToCharMap_) {
+             this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
+             for (let tt = 0; tt < this.ENCODED_VALS.length; tt++) this.byteToCharMap_[tt] = this.ENCODED_VALS.charAt(tt), this.charToByteMap_[this.byteToCharMap_[tt]] = tt, this.byteToCharMapWebSafe_[tt] = this.ENCODED_VALS_WEBSAFE.charAt(tt), this.charToByteMapWebSafe_[this.byte … [truncated]
+           }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L261-L272` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L128-L129) · [Before (L261-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L261-L272)

```diff
-       }
-     }
-     const SP = new TextEncoder,
-       GP = -(2n ** 63n),
-       lP = 2n ** 63n - 1n,
-       wP = 2n ** 64n - 1n;
- 
-     function IP(PP) {
-       const JP = new gP;
-       return JP.value(PP, 0), JP.bytes()
-     }
-     class gP {
+       };
+     class At extends Error {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L274-L341` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L131) · [Before (L274-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L274-L341)

```diff
-         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
-       }
-       bytes() {
-         return this.buf.subarray(0, this.at)
-       }
-       value(PP, JP) {
-         if (JP > 512) throw new Error("msgpack: nested too deep");
-         switch (typeof PP) {
-           case "undefined":
-             return this.u8(212), this.u8(0), void this.u8(0);
-           case "boolean":
-             return void this.u8(PP ? 195 : 194);
-           case "number":
-             return void this.number(PP);
-           case "bigint":
-             return void this.bigint(PP);
- ... (52 more removed lines; see GitHub link above)
+         super(...arguments), this.name = "DecodeBase64StringError"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L344-L389` → after: `L134-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L134-L144) · [Before (L344-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L344-L389)

```diff
-   },
-   45163: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => SP
-     });
-     var AP = RP(45149);
-     const fP = new TextDecoder("utf-8", {
-       ignoreBOM: !0
-     });
-     class sP {
-       constructor(PP) {
-         this.buf = PP, this.at = 0, this.view = null
-       }
-       bool() {
-         return 0 !== this.u8()
-       }
- ... (30 more removed lines; see GitHub link above)
+     const bt = function(tt) {
+         return function(tt) {
+           const pt = Lt(tt);
+           return Rt.encodeByteArray(pt, !0)
+         }(tt).replace(/\./g, "")
+       },
+       Ut = function(tt) {
+         try {
+           return Rt.decodeString(tt, !0)
+         } catch (pt) {
+           console.error("base64Decode failed: ", pt)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L391-L409` → after: `L146-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L146-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L146-L170) · [Before (L391-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L391-L409)

```diff
-         return fP.decode(this.buf.subarray(JP, RP))
-       }
-       bytes() {
-         return this.fixed(this.size())
-       }
-       fixed(PP) {
-         const JP = this.take(PP);
-         return this.buf.slice(JP, JP + PP)
-       }
-       index(PP) {
-         const JP = this.long();
-         if (!(JP >= 0 && JP < PP)) throw new RangeError(`avro: index ${JP} of ${PP}`);
-         return JP
-       }
-       zg(PP) {
-         const JP = [];
- ... (3 more removed lines; see GitHub link above)
+         return null
+       };
+     const Gt = () => function() {
+         if ("undefined" !== typeof self) return self;
+         if ("undefined" !== typeof window) return window;
+         if ("undefined" !== typeof ht.g) return ht.g;
+         throw new Error("Unable to locate global object.")
+       }().__FIREBASE_DEFAULTS__,
+       et = () => {
+         try {
+           return Gt() || (() => {
+             if ("undefined" === typeof process) return
+           })() || (() => {
+             if ("undefined" === typeof document) return;
+             let tt;
+             try {
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L411` → after: `L172-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L172-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L172-L189) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L411)

```diff
-         return JP
+       },
+       kt = tt => {
+         var pt, ht;
+         return null === (ht = null === (pt = et()) || void 0 === pt ? void 0 : pt.emulatorHosts) || void 0 === ht ? void 0 : ht[tt]
+       },
+       mt = () => {
+         var tt;
+         return null === (tt = et()) || void 0 === tt ? void 0 : tt.config
+       },
+       Tt = tt => {
+         var pt;
+         return null === (pt = et()) || void 0 === pt ? void 0 : pt[`_${tt}`]
+       };
+     class Ot {
+       constructor() {
+         this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((tt, pt) => {
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L413-L419` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L191-L193) · [Before (L413-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L413-L419)

```diff
-       map(PP) {
-         const JP = {};
-         for (let RP = this.long(); 0 !== RP; RP = this.long()) {
-           RP = this.block(RP);
-           for (let AP = 0; AP < RP; AP++) {
-             JP[this.str()] = PP(this)
-           }
+       wrapCallback(tt) {
+         return (pt, ht) => {
+           pt ? this.reject(pt) : this.resolve(ht), "function" === typeof tt && (this.promise.catch((() => {})), 1 === tt.length ? tt(pt) : tt(pt, ht))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L451-L454` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L198-L199) · [Before (L451-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L451-L454)

```diff
-     function SP(PP, JP) {
-       const RP = new sP(JP),
-         fP = (0, AP.eb)(PP, RP);
-       return RP.end(), fP
+     function rt() {
+       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L512-L681` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L202-L203) · [Before (L512-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L512-L681)

```diff
-     function WP(PP, JP) {
-       switch (PP) {
-         case AP:
-           return function(PP) {
-             return {
-               RP: tP(PP),
-               sP: PP.float(),
-               SP: PP.long()
-             }
-           }(JP);
-         case fP:
-           return function(PP) {
-             return {
-               WJ: oP(PP),
-               mJ: oP(PP)
-             }
- ... (154 more removed lines; see GitHub link above)
+     function ft() {
+       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(rt())
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L684-L687` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L206-L208) · [Before (L684-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L684-L687)

```diff
-     function mP(PP) {
-       return {
-         entityName: PP.str()
-       }
+     function Kt() {
+       const tt = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
+       return "object" === typeof tt && void 0 !== tt.id
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L690-L692` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L211-L212) · [Before (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L690-L692)

```diff
-     function OP(PP) {
-       const JP = PP.index(4);
-       return 0 === JP ? PP.str() : 1 === JP ? PP.long() : 2 === JP ? PP.bool() : mP(PP)
+     function it() {
+       return "object" === typeof navigator && "ReactNative" === navigator.product
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L695-L698` → after: `L215-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L215-L217) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L695-L698)

```diff
-     function rP(PP) {
-       return 0 === PP.index(2) ? null : function(PP) {
-         return PP.map(OP)
-       }(PP)
+     function qt() {
+       const tt = rt();
+       return tt.indexOf("MSIE ") >= 0 || tt.indexOf("Trident/") >= 0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L701-L704` → after: `L220-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L220-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L220-L224) · [Before (L701-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L701-L704)

```diff
-     function XP(PP) {
-       return {
-         translationKey: PP.str(),
-         params: rP(PP)
+     function ot() {
+       try {
+         return "object" === typeof indexedDB
+       } catch (tt) {
+         return !1
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L708-L717` → after: `L228-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L228-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L228-L243) · [Before (L708-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L708-L717)

```diff
-     function oP(PP) {
-       return 0 === PP.index(2) ? null : PP.str()
-     }
- 
-     function NP(PP) {
-       return 0 === PP.index(2) ? null : function(PP) {
-         return {
-           color: oP(PP),
-           colour: oP(PP),
-           fontSize: oP(PP)
+     function It() {
+       return new Promise(((tt, pt) => {
+         try {
+           let ht = !0;
+           const Lt = "validate-browser-context-for-indexeddb-analytics-module",
+             Rt = self.indexedDB.open(Lt);
+           Rt.onsuccess = () => {
+             Rt.result.close(), ht || self.indexedDB.deleteDatabase(Lt), tt(!0)
+           }, Rt.onupgradeneeded = () => {
+             ht = !1
+           }, Rt.onerror = () => {
+             var tt;
+             pt((null === (tt = Rt.error) || void 0 === tt ? void 0 : tt.message) || "")
+           }
+         } catch (ht) {
+           pt(ht)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L719` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L245) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L719)

```diff
-       }(PP)
+       }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L722-L726` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L248-L249) · [Before (L722-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L722-L726)

```diff
-     function cP(PP) {
-       return {
-         icon: PP.str(),
-         style: NP(PP)
-       }
+     function Qt() {
+       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L728-L736` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L251-L253) · [Before (L728-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L728-L736)

```diff
- 
-     function FP(PP) {
-       const JP = PP.index(3);
-       return 0 === JP ? {
-         string: PP.str()
-       } : 1 === JP ? {
-         styledEntityName: mP(PP)
-       } : {
-         styledTranslatedText: XP(PP)
+     class Yt extends Error {
+       constructor(tt, pt, ht) {
+         super(pt), this.code = tt, this.customData = ht, this.name = "FirebaseError", Object.setPrototypeOf(this, Yt.prototype), Error.captureStackTrace && Error.captureStackTrace(this, Bt.prototype.create)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L739-L746` → after: `L256-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L256-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L256-L272) · [Before (L739-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L739-L746)

```diff
- 
-     function kP(PP) {
-       const JP = PP.index(3);
-       return 0 === JP ? null : 1 === JP ? PP.str() : PP.long()
-     }
- 
-     function qP(PP) {
-       return 0 === PP.index(2) ? null : PP.float()
+     class Bt {
+       constructor(tt, pt, ht) {
+         this.service = tt, this.serviceName = pt, this.errors = ht
+       }
+       create(tt) {
+         const pt = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
+           ht = `${this.service}/${tt}`,
+           Lt = this.errors[tt],
+           Rt = Lt ? function(tt, pt) {
+             return tt.replace(Dt, ((tt, ht) => {
+               const Lt = pt[ht];
+               return null != Lt ? String(Lt) : `<${ht}?>`
+             }))
+           }(Lt, pt) : "Error",
+           At = `${this.serviceName}: ${Rt} (${ht}).`;
+         return new Yt(ht, At, pt)
+ ... (1 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L750-L759` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L277-L279) · [Before (L750-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L750-L759)

```diff
-       return 0 === PP.index(2) ? null : function(PP) {
-         return {
-           color: oP(PP),
-           colour: oP(PP),
-           fontWeight: kP(PP),
-           fontStyle: oP(PP),
-           fontSize: oP(PP),
-           opacity: qP(PP)
-         }
-       }(PP)
+       for (const pt in tt)
+         if (Object.prototype.hasOwnProperty.call(tt, pt)) return !1;
+       return !0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L762-L766` → after: `L282-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L282-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L282-L292) · [Before (L762-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L762-L766)

```diff
-     function dP(PP) {
-       return {
-         str: FP(PP),
-         style: eP(PP),
-         clickableUrl: oP(PP)
+     function Ct(tt, pt) {
+       if (tt === pt) return !0;
+       const ht = Object.keys(tt),
+         Lt = Object.keys(pt);
+       for (const Rt of ht) {
+         if (!Lt.includes(Rt)) return !1;
+         const ht = tt[Rt],
+           At = pt[Rt];
+         if (jt(ht) && jt(At)) {
+           if (!Ct(ht, At)) return !1
+         } else if (ht !== At) return !1
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L771` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L300) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L771)

```diff
-       return PP.str()
+       return null !== tt && "object" === typeof tt
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L775` → after: `L304-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L304-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L304-L308) · [Before (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L775)

```diff
-       return PP.zg(KP)
+       const pt = [];
+       for (const [ht, Lt] of Object.entries(tt)) Array.isArray(Lt) ? Lt.forEach((tt => {
+         pt.push(encodeURIComponent(ht) + "=" + encodeURIComponent(tt))
+       })) : pt.push(encodeURIComponent(ht) + "=" + encodeURIComponent(Lt));
+       return pt.length ? "&" + pt.join("&") : ""
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L779` → after: `L312-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L312-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L312-L318) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L779)

```diff
-       return 0 === PP.index(2) ? null : BP(PP)
+       const pt = {};
+       return tt.replace(/^\?/, "").split("&").forEach((tt => {
+         if (tt) {
+           const [ht, Lt] = tt.split("=");
+           pt[decodeURIComponent(ht)] = decodeURIComponent(Lt)
+         }
+       })), pt
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L783-L790` → after: `L322-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L322-L325) · [Before (L783-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L783-L790)

```diff
-       return {
-         type: PP.str(),
-         progress: PP.float(),
-         width: oP(PP),
-         height: oP(PP),
-         colours: QP(PP),
-         backgroundColour: oP(PP)
-       }
+       const pt = tt.indexOf("?");
+       if (!pt) return "";
+       const ht = tt.indexOf("#", pt);
+       return tt.substring(pt, ht > 0 ? ht : void 0)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L793-L798` → after: `L328-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L328-L330) · [Before (L793-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L793-L798)

```diff
-     function MP(PP) {
-       return {
-         type: PP.str(),
-         action: PP.str(),
-         style: eP(PP)
-       }
+     function dt(tt, pt) {
+       const ht = new Wt(tt, pt);
+       return ht.subscribe.bind(ht)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L800-L816` → after: `L332-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L332-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L332-L394) · [Before (L800-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L800-L816)

```diff
- 
-     function UP(PP) {
-       const JP = PP.index(7);
-       return 0 === JP ? {
-         string: PP.str()
-       } : 1 === JP ? {
-         entityName: mP(PP)
-       } : 2 === JP ? {
-         translatedText: XP(PP)
-       } : 3 === JP ? {
-         styledIcon: cP(PP)
-       } : 4 === JP ? {
-         AP: dP(PP)
-       } : 5 === JP ? {
-         styledProgressBar: CP(PP)
-       } : {
- ... (1 more removed lines; see GitHub link above)
+     class Wt {
+       constructor(tt, pt) {
+         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = pt, this.task.then((() => {
+           tt(this)
+         })).catch((tt => {
+           this.error(tt)
+         }))
+       }
+       next(tt) {
+         this.forEachObserver((pt => {
+           pt.next(tt)
+         }))
+       }
+       error(tt) {
+         this.forEachObserver((pt => {
+           pt.error(tt)
+ ... (47 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L820-L823` → after: `L398-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L398-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L398-L402) · [Before (L820-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L820-L823)

```diff
-     function tP(PP) {
-       return PP.zg(UP)
-     }
-     const bP = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];
+     function ut() {}
+     const Pt = 1e3,
+       gt = 2,
+       Ft = 144e5,
+       nt = .5;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L826` → after: `L405-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L405-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L405-L408) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L826)

```diff
-       return bP[PP.index(5)]
+       let pt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gt;
+       const ht = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pt) * Math.pow(pt, tt),
+         Lt = Math.round(nt * ht * (Math.random() - .5) * 2);
+       return Math.min(Ft, ht + Lt)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L830` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L412) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L830)

```diff
-       return 0 === PP.index(2) ? null : PP.double()
+       return tt && tt._delegate ? tt._delegate : tt
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L832-L843` → after: `L414-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L414-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L414-L450) · [Before (L832-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L832-L843)

```diff
- 
-     function uP(PP) {
-       return 0 === PP.index(2) ? null : function(PP) {
-         return {
-           hf: EP(PP),
-           af: PP.double(),
-           Yf: PP.double(),
-           Wf: PP.bool(),
-           description: tP(PP),
-           mf: PP.str(),
-           scale: EP(PP),
-           rotation: EP(PP)
+   },
+   45357: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => At.h,
+       d: () => Tp,
+       h: () => Jt,
+       j: () => Lp,
+       n: () => Rp,
+       q: () => pp,
+       u: () => Gp,
+       y: () => hp,
+       B: () => bp,
+       C: () => Ap,
+       D: () => Up,
+       H: () => Kp,
+       K: () => rp,
+ ... (21 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L845-L846` → after: `L452-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L452-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L452-L517) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L845-L846)

```diff
-       }(PP)
-     }
+         return Kt(tt[pt])
+       },
+       set: (tt, pt, ht) => (tt[pt] = ht, !0),
+       has: (tt, pt) => tt instanceof IDBTransaction && ("done" === pt || "store" === pt) || pt in tt
+     };
+ 
+     function rt(tt) {
+       return tt !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Ut || (Ut = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(tt) ? function() {
+         for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
+         return tt.apply(it(this), ht), Kt(Gt.get(this))
+       } : function() {
+         for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
+         return Kt(tt.apply(it(this), ht))
+       } : function(pt) {
+         for (var ht = arguments.length, Lt = new Array(ht > 1 ? ht - 1 : 0), Rt = 1; Rt < ht; Rt++) Lt[Rt - 1] = arguments[Rt];
+         const At = tt.call(it(this), pt, ...Lt);
+ ... (50 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L848-L850` → after: `L519-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L519-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L519-L613) · [Before (L848-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L848-L850)

```diff
-     function PJ(PP) {
-       return 0 === PP.index(2) ? null : PP.bool()
-     }
+     function Qt(tt, pt) {
+       if (!(tt instanceof IDBDatabase) || pt in tt || "string" !== typeof pt) return;
+       if (It.get(pt)) return It.get(pt);
+       const ht = pt.replace(/FromIndex$/, ""),
+         Lt = pt !== ht,
+         Rt = ot.includes(ht);
+       if (!(ht in (Lt ? IDBIndex : IDBObjectStore).prototype) || !Rt && !qt.includes(ht)) return;
+       const At = async function(tt) {
+         const pt = this.transaction(tt, Rt ? "readwrite" : "readonly");
+         let At = pt.store;
+         for (var bt = arguments.length, Ut = new Array(bt > 1 ? bt - 1 : 0), Gt = 1; Gt < bt; Gt++) Ut[Gt - 1] = arguments[Gt];
+         return Lt && (At = At.index(Ut.shift())), (await Promise.all([At[ht](...Ut), Rt && pt.done]))[0]
+       };
+       return It.set(pt, At), At
+     }
+     Ot = (tt => ({
+ ... (79 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L852-L863` → after: `L615-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L615-L620) · [Before (L852-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L852-L863)

```diff
-     function JJ(PP) {
-       return 0 === PP.index(2) ? null : function(PP) {
-         return {
-           rf: PP.double(),
-           icon: PP.str(),
-           label: tP(PP),
-           Xf: PP.bool(),
-           scale: EP(PP),
-           rotation: EP(PP),
-           Nf: PJ(PP)
-         }
-       }(PP)
+     function Lp(tt, pt) {
+       try {
+         tt.container.Y5(pt)
+       } catch (ht) {
+         Mt.debug(`Component ${pt.name} failed to register with FirebaseApp ${tt.name}`, ht)
+       }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L866-L881` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L623-L624) · [Before (L866-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L866-L881)

```diff
-     function RJ(PP) {
-       return 0 === PP.index(2) ? null : function(PP) {
-         return {
-           hf: EP(PP),
-           kf: PP.double(),
-           qf: PP.double(),
-           ef: PP.double(),
-           gravity: PP.double(),
-           df: PP.double(),
-           Kf: PP.double(),
-           Bf: PP.double(),
-           Wf: PP.bool(),
-           description: tP(PP),
-           icon: oP(PP)
-         }
-       }(PP)
+     function Rp(tt, pt) {
+       tt.container.addOrOverwriteComponent(pt)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L885-L894` → after: `L628-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L628-L632) · [Before (L885-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L885-L894)

```diff
-       return 0 === PP.index(2) ? null : function(PP) {
-         return {
-           speed: PP.double(),
-           Cf: PP.double(),
-           label: tP(PP),
-           icon: oP(PP),
-           scale: EP(PP),
-           rotation: EP(PP)
-         }
-       }(PP)
+       const pt = tt.name;
+       if (hp.has(pt)) return Mt.debug(`There were multiple attempts to register component ${pt}.`), !1;
+       hp.set(pt, tt);
+       for (const ht of pp.values()) Lp(ht, tt);
+       return !0
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L897-L898` → after: `L635-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L635-L639) · [Before (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L897-L898)

```diff
-     function fJ(PP) {
-       return 0 === PP.index(2) ? null : PP.long()
+     function bp(tt, pt) {
+       const ht = tt.container.getProvider("heartbeat").getImmediate({
+         optional: !0
+       });
+       return ht && ht.triggerHeartbeat(), tt.container.getProvider(pt)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L901-L911` → after: `L642-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L642-L644) · [Before (L901-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L901-L911)

```diff
-     function sJ(PP) {
-       return 0 === PP.index(2) ? null : function(PP) {
-         return {
-           Uf: PP.long(),
-           tf: PP.double(),
-           bf: PP.double(),
-           Vf: fJ(PP),
-           label: tP(PP),
-           icon: oP(PP)
-         }
-       }(PP)
+     function Up(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Jt;
+       bp(tt, pt).clearInstance(ht)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L914-L921` → after: `L647-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L647-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L647-L695) · [Before (L914-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L914-L921)

```diff
-     function SJ(PP) {
-       return {
-         type: VP(PP),
-         progressBar: uP(PP),
-         timedClick: JJ(PP),
-         gravityBar: RJ(PP),
-         precisionBar: AJ(PP),
-         rhythmClick: sJ(PP)
+     function Gp() {
+       hp.clear()
+     }
+     const ep = {
+         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
+         "bad-app-name": "Illegal App name: '{$appName}",
+         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
+         "app-deleted": "Firebase App named '{$appName}' already deleted",
+         "no-options": "Need to provide options, when not being deployed to hosting via source.",
+         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
+         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
+         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
+         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
+         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
+         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
+       },
+ ... (33 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L924` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L698) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L924)

```diff
-     const GJ = ["playerGone", "rateLimited"];
+     const Tp = "9.23.0";
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L927-L929` → after: `L701-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L701-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L701-L727) · [Before (L927-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L927-L929)

```diff
-       return 0 === PP.index(2) ? null : function(PP) {
-         return GJ[PP.index(2)]
-       }(PP)
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         ht = tt;
+       if ("object" !== typeof pt) {
+         pt = {
+           name: pt
+         }
+       }
+       const Rt = Object.assign({
+           name: Jt,
+           automaticDataCollectionEnabled: !1
+         }, pt),
+         bt = Rt.name;
+       if ("string" !== typeof bt || !bt) throw kp.create("bad-app-name", {
+         appName: String(bt)
+       });
+       if (ht || (ht = (0, At.B)()), !ht) throw kp.create("no-options");
+ ... (11 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L932-L933` → after: `L730-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L730-L737) · [Before (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L932-L933)

```diff
-     function wJ(PP) {
-       return PP.float()
+     function rp() {
+       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Jt;
+       const pt = pp.get(tt);
+       if (!pt && tt === Jt && (0, At.B)()) return Op();
+       if (!pt) throw kp.create("no-app", {
+         appName: tt
+       });
+       return pt
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L936-L937` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L740-L741) · [Before (L936-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L936-L937)

```diff
-     function IJ(PP) {
-       return PP.zg(wJ)
+     function fp() {
+       return Array.from(pp.values())
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L939-L941` → after: `L743-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L743-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L743-L745) · [Before (L939-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L939-L941)

```diff
- 
-     function gJ(PP) {
-       return 0 === PP.index(2) ? null : IJ(PP)
+     async function Kp(tt) {
+       const pt = tt.name;
+       pp.has(pt) && (pp.delete(pt), await Promise.all(tt.container.getProviders().map((tt => tt.delete()))), tt.isDeleted = !0)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L944-L945` → after: `L748-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L748-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L748-L761) · [Before (L944-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L944-L945)

```diff
-     function jJ(PP) {
-       return 0 === PP.index(2) ? null : tP(PP)
+     function ip(tt, pt, ht) {
+       var Rt;
+       let At = null !== (Rt = tp[tt]) && void 0 !== Rt ? Rt : tt;
+       ht && (At += `-${ht}`);
+       const bt = At.match(/\s|\//),
+         Ut = pt.match(/\s|\//);
+       if (bt || Ut) {
+         const tt = [`Unable to register library "${At}" with version "${pt}":`];
+         return bt && tt.push(`library name "${At}" contains illegal characters (whitespace or "/")`), bt && Ut && tt.push("and"), Ut && tt.push(`version name "${pt}" contains illegal characters (whitespace or "/")`), void Mt.warn(tt.join(" "))
+       }
+       Ap(new Lt.f(`${At}-version`, (() => ({
+         library: At,
+         version: pt
+       })), "VERSION"))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L948-L949` → after: `L764-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L764-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L764-L766) · [Before (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L948-L949)

```diff
-     function vJ(PP) {
-       return PP.long()
+     function qp(tt, pt) {
+       if (null !== tt && "function" !== typeof tt) throw kp.create("invalid-log-argument");
+       (0, Rt.k)(tt, pt)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L953-L955` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L770) · [Before (L953-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L953-L955)

```diff
-       return 0 === PP.index(2) ? null : function(PP) {
-         return PP.zg(vJ)
-       }(PP)
+       (0, Rt.i)(tt)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L958-L962` → after: `L775-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L775-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L775-L811) · [Before (L958-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L958-L962)

```diff
-     function zJ(PP) {
-       return 0 === PP.index(2) ? null : function(PP) {
-         return {
-           ss: PP.str(),
-           gs: PP.long()
+     function Yp() {
+       return Qp || (Qp = function(tt, pt) {
+         let {
+           blocked: ht,
+           upgrade: Lt,
+           blocking: Rt,
+           terminated: At
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const bt = indexedDB.open(tt, pt),
+           Ut = Kt(bt);
+         return Lt && bt.addEventListener("upgradeneeded", (tt => {
+           Lt(Kt(bt.result), tt.oldVersion, tt.newVersion, Kt(bt.transaction), tt)
+         })), ht && bt.addEventListener("blocked", (tt => ht(tt.oldVersion, tt.newVersion, tt))), Ut.then((tt => {
+           At && tt.addEventListener("close", (() => At())), Rt && tt.addEventListener("versionchange", (tt => Rt(tt.oldVersion, tt.newVersion, tt)))
+         })).catch((() => {})), Ut
+       }("firebase-heartbeat-database", 1, {
+ ... (21 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L990` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L817) · [Before (L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L990)

```diff
-       return PP.zg(LJ)
+       return `${tt.name}!${tt.options.appId}`
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L992-L998` → after: `L819-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L819-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L819-L871) · [Before (L992-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L992-L998)

```diff
- 
-     function ZJ(PP) {
-       return {
-         rA: PP.str(),
-         x: PP.long(),
-         y: PP.long(),
-         z: PP.long()
+     class Mp {
+       constructor(tt) {
+         this.container = tt, this._heartbeatsCache = null;
+         const pt = this.container.getProvider("app").getImmediate();
+         this.gf = new jp(pt), this._heartbeatsCachePromise = this.gf.read().then((tt => (this._heartbeatsCache = tt, tt)))
+       }
+       async triggerHeartbeat() {
+         const tt = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
+           pt = Cp();
+         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== pt && !this._heartbeatsCache.heartbeats.some((tt => tt.date === pt))) return this._heartbeatsCache.heartbeats.push({
+           date: pt,
+           agent: tt
+         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((tt => {
+           const pt = new Date(tt.date).valueOf();
+           return Date.now() - pt <= 2592e6
+         })), this.gf.overwrite(this._heartbeatsCache)
+ ... (37 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1002-L1003` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L875-L876) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L1002-L1003)

```diff
-     function nJ(PP) {
-       return PP.zg(ZJ)
+     function Cp() {
+       return (new Date).toISOString().substring(0, 10)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1005-L1007` → after: `L878-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L878-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L878-L903) · [Before (L1005-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L1005-L1007)

```diff
- 
-     function DJ(PP) {
-       return 0 === PP.index(2) ? null : function(PP) {
+     class jp {
+       constructor(tt) {
+         this.app = tt, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+       }
+       async runIndexedDBEnvironmentCheck() {
+         return !!(0, At.P)() && (0, At.cb)().then((() => !0)).catch((() => !1))
+       }
+       async read() {
+         if (await this._canUseIndexedDBPromise) {
+           return await async function(tt) {
+             try {
+               const pt = await Yp();
+               return await pt.transaction(Ip).objectStore(Ip).get(Dp(tt))
+             } catch (pt) {
+               if (pt instanceof At.h) Mt.warn(pt.message);
+               else {
+ ... (10 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1009-L1011` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L905) · [Before (L1009-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L1009-L1011)

```diff
-           Pf: PP.float(),
-           Jf: PP.long(),
-           Rf: PP.long()
+           heartbeats: []
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1027-L1038` → after: `L908-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L908-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L908-L916) · [Before (L1027-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L1027-L1038)

```diff
-     }
- 
-     function hJ(PP) {
-       return 0 === PP.index(2) ? null : function(PP) {
-         return PP.zg(TJ)
-       }(PP)
-     }
- 
-     function aJ(PP) {
-       return {
-         KA: PP.str(),
-         BA: hJ(PP)
+       async overwrite(tt) {
+         var pt;
+         if (await this._canUseIndexedDBPromise) {
+           const ht = await this.read();
+           return Bp(this.app, {
+             lastSentHeartbeatDate: null !== (pt = tt.lastSentHeartbeatDate) && void 0 !== pt ? pt : ht.lastSentHeartbeatDate,
+             heartbeats: tt.heartbeats
+           })
+         }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1040-L1045` → after: `L918-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L918-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L918-L926) · [Before (L1040-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L1040-L1045)

```diff
-     }
- 
-     function YJ(PP) {
-       return {
-         blockName: PP.str(),
-         frequency: PP.float()
+       async add(tt) {
+         var pt;
+         if (await this._canUseIndexedDBPromise) {
+           const ht = await this.read();
+           return Bp(this.app, {
+             lastSentHeartbeatDate: null !== (pt = tt.lastSentHeartbeatDate) && void 0 !== pt ? pt : ht.lastSentHeartbeatDate,
+             heartbeats: [...ht.heartbeats, ...tt.heartbeats]
+           })
+         }
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1050` → after: `L931-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L931-L934) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L1050)

```diff
-       return PP.zg(YJ)
+       return (0, At.n)(JSON.stringify({
+         version: 2,
+         heartbeats: tt
+       })).length
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1052-L1058` → after: `L936-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L936-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L936-L947) · [Before (L1052-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L1052-L1058)

```diff
- 
-     function WJ(PP) {
-       return {
-         sf: PP.str(),
-         Sf: PP.str(),
-         frequency: PP.float(),
-         Gf: iJ(PP)
+     var Xp;
+     Xp = "", Ap(new Lt.f("platform-logger", (tt => new Yt(tt)), "PRIVATE")), Ap(new Lt.f("heartbeat", (tt => new Mp(tt)), "PRIVATE")), ip(Bt, Dt, Xp), ip(Bt, Dt, "esm2017"), ip("fire-js", "")
+   },
+   45363: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => Ut,
+       f: () => Rt
+     });
+     var Lt = ht(45371);
+     class Rt {
+       constructor(tt, pt, ht) {
+         this.name = tt, this.instanceFactory = pt, this.type = ht, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1060-L1073` → after: `L949-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L949-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L949-L959) · [Before (L1060-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L1060-L1073)

```diff
-     }
- 
-     function mJ(PP) {
-       return PP.zg(WJ)
-     }
- 
-     function OJ(PP) {
-       return {
-         blockName: PP.str(),
-         radius: PP.long(),
-         jf: PP.long(),
-         cA: PP.long(),
-         FA: PP.long(),
-         vf: PP.float()
+       setInstantiationMode(tt) {
+         return this.instantiationMode = tt, this
+       }
+       setMultipleInstances(tt) {
+         return this.multipleInstances = tt, this
+       }
+       setServiceProps(tt) {
+         return this.serviceProps = tt, this
+       }
+       setInstanceCreatedCallback(tt) {
+         return this.onInstanceCreated = tt, this
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1076-L1089` → after: `L962-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L962-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L962-L1093) · [Before (L1076-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L1076-L1089)

```diff
- 
-     function rJ(PP) {
-       return PP.zg(OJ)
-     }
- 
-     function XJ(PP) {
-       return {
-         cA: PP.long(),
-         FA: PP.long(),
-         kA: PP.long(),
-         qA: PP.bool(),
-         eA: aJ(PP),
-         Af: mJ(PP),
-         wf: rJ(PP)
+     const At = "[DEFAULT]";
+     class bt {
+       constructor(tt, pt) {
+         this.name = tt, this.container = pt, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
+       }
+       get(tt) {
+         const pt = this.normalizeInstanceIdentifier(tt);
+         if (!this.instancesDeferred.has(pt)) {
+           const tt = new Lt.d;
+           if (this.instancesDeferred.set(pt, tt), this.isInitialized(pt) || this.shouldAutoInitialize()) try {
+             const ht = this.getOrInitializeService({
+               instanceIdentifier: pt
+             });
+             ht && tt.resolve(ht)
+           } catch (ht) {}
+         }
+ ... (116 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1092-L1094` → after: `L1096-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1096-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L1096-L1115) · [Before (L1092-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L1092-L1094)

```diff
- 
-     function oJ(PP) {
-       return PP.zg(XJ)
+     class Ut {
+       constructor(tt) {
+         this.name = tt, this.providers = new Map
+       }
+       Y5(tt) {
+         const pt = this.getProvider(tt.name);
+         if (pt.isComponentSet()) throw new Error(`Component ${tt.name} has already been registered with ${this.name}`);
+         pt.setComponent(tt)
+       }
+       addOrOverwriteComponent(tt) {
+         this.getProvider(tt.name).isComponentSet() && this.providers.delete(tt.name), this.Y5(tt)
+       }
+       getProvider(tt) {
+         if (this.providers.has(tt)) return this.providers.get(tt);
+         const pt = new bt(tt, this);
+         return this.providers.set(tt, pt), pt
+ ... (4 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1096-L1103` → after: `L1117-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1117-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L1117-L1200) · [Before (L1096-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L1096-L1103)

```diff
- 
-     function NJ(PP) {
-       return 0 === PP.index(2) ? null : function(PP) {
-         return {
-           name: PP.str(),
-           Lf: oP(PP)
-         }
-       }(PP)
+   },
+   45380: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Rt,
+       f: () => et,
+       i: () => kt,
+       k: () => mt
+     });
+     const Lt = [];
+     var Rt;
+     ! function(tt) {
+       tt[tt.DEBUG = 0] = "DEBUG", tt[tt.VERBOSE = 1] = "VERBOSE", tt[tt.INFO = 2] = "INFO", tt[tt.WARN = 3] = "WARN", tt[tt.ERROR = 4] = "ERROR", tt[tt.SILENT = 5] = "SILENT"
+     }(Rt || (Rt = {}));
+     const At = {
+         debug: Rt.DEBUG,
+         verbose: Rt.VERBOSE,
+ ... (68 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1107-L1112` → after: `L1204-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L1204-L1206) · [Before (L1107-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L1107-L1112)

```diff
-       return 0 === PP.index(2) ? null : function(PP) {
-         return {
-           terrain: NJ(PP),
-           Hf: rJ(PP)
-         }
-       }(PP)
+       Lt.forEach((pt => {
+         pt.setLogLevel(tt)
+       }))
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1115-L1119` → after: `L1209-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1209-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L1209-L1230) · [Before (L1115-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L1115-L1119)

```diff
-     function FJ(PP) {
-       return 0 === PP.index(2) ? null : function(PP) {
-         return {
-           layers: oJ(PP),
-           yf: cJ(PP)
+     function mt(tt, pt) {
+       for (const ht of Lt) {
+         let Lt = null;
+         pt && pt.level && (Lt = At[pt.level]), ht.userLogHandler = null === tt ? null : function(pt, ht) {
+           for (var At = arguments.length, bt = new Array(At > 2 ? At - 2 : 0), Ut = 2; Ut < At; Ut++) bt[Ut - 2] = arguments[Ut];
+           const Gt = bt.map((tt => {
+             if (null == tt) return null;
+             if ("string" === typeof tt) return tt;
+             if ("number" === typeof tt || "boolean" === typeof tt) return tt.toString();
+             if (tt instanceof Error) return tt.message;
+             try {
+               return JSON.stringify(tt)
+             } catch (pt) {
+               return null
+             }
+           })).filter((tt => tt)).join(" ");
+ ... (6 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1121` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/343.js#L1232) · [Before (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/343.js#L1121)

```diff
-       }(PP)
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/344.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/344.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14)

#### 1. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L4-L7` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/344.js#L5-L18) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/344.js#L4-L7)

```diff
-   45283: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => fP,
-       h: () => sP
+   45383: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       getAnalytics: () => zp,
+       getGoogleAnalyticsClientId: () => Jp,
+       initializeAnalytics: () => ap,
+       isSupported: () => Ep,
+       logEvent: () => Rh,
+       setAnalyticsCollectionEnabled: () => hh,
+       setConsent: () => Ah,
+       setCurrentScreen: () => Sp,
+       setDefaultEventParameters: () => Lh,
+       setUserId: () => th,
+       setUserProperties: () => ph,
+       settings: () => Vp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L9` → after: `L20-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L20-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/344.js#L20-L200) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/344.js#L9)

```diff
-     let AP = Number.NEGATIVE_INFINITY;
+     var Lt = ht(45357),
+       Rt = ht(45380),
+       At = ht(45371),
+       bt = ht(45363);
+     let Ut, Gt;
+     const et = new WeakMap,
+       kt = new WeakMap,
+       mt = new WeakMap,
+       Tt = new WeakMap,
+       Ot = new WeakMap;
+     let rt = {
+       get(tt, pt, ht) {
+         if (tt instanceof IDBTransaction) {
+           if ("done" === pt) return kt.get(tt);
+           if ("objectStoreNames" === pt) return tt.objectStoreNames || mt.get(tt);
+           if ("store" === pt) return ht.objectStoreNames[1] ? void 0 : ht.objectStore(ht.objectStoreNames[0])
+ ... (165 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L12-L13` → after: `L203-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L203-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/344.js#L203-L220) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/344.js#L12-L13)

```diff
-       AP = performance.now()
-     }
+       try {
+         const tt = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(tt), tt[0] = 112 + tt[0] % 16;
+         const pt = function(tt) {
+           const pt = (ht = tt, btoa(String.fromCharCode(...ht)).replace(/\+/g, "-").replace(/\//g, "_"));
+           var ht;
+           return pt.substr(0, 22)
+         }(tt);
+         return Zt.test(pt) ? pt : ""
+       } catch (tt) {
+         return ""
+       }
+     }
+ 
+     function Nt(tt) {
+       return `${tt.appName}!${tt.appId}`
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L16-L44` → after: `L223-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L223-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/344.js#L223-L865) · [Before (L16-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/344.js#L16-L44)

```diff
-       return JP - AP <= PP
-     }
-   },
-   45260: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => AP
-     });
-     const AP = {
-       stop: () => AP,
-       fade: () => AP,
-       rate: () => AP,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => AP,
-       setPannerAttr: () => AP,
-       setPosition: () => AP,
- ... (13 more removed lines; see GitHub link above)
+       const ht = Nt(tt);
+       Ht(ht, pt),
+         function(tt, pt) {
+           const ht = ct();
+           ht && ht.postMessage({
+             key: tt,
+             fid: pt
+           });
+           zt()
+         }(ht, pt)
+     }
+ 
+     function Ht(tt, pt) {
+       const ht = wt.get(tt);
+       if (ht)
+         for (const Lt of ht) Lt(pt)
+ ... (627 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L48` → after: `L869-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L869-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/344.js#L869-L939) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/344.js#L48)

```diff
-       SP = !0;
+       if (Hp) throw Ip.create("already-initialized");
+       tt.dataLayerName && (wp = tt.dataLayerName), tt.gtagName && (xp = tt.gtagName)
+     }
+ 
+     function cp(tt, pt, ht) {
+       ! function() {
+         const tt = [];
+         if ((0, At.I)() && tt.push("This is a browser extension environment."), (0, At.i)() || tt.push("Cookies are not available."), tt.length > 0) {
+           const pt = tt.map(((tt, pt) => `(${pt+1}) ${tt}`)).join(" "),
+             ht = Ip.create("invalid-analytics-context", {
+               errorInfo: pt
+             });
+           qp.warn(ht.message)
+         }
+       }();
+       const Lt = tt.options.appId;
+ ... (55 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L50-L53` → after: `L941-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L941-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/344.js#L941-L992) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/344.js#L50-L53)

```diff
-         PP()
-       } finally {
-         SP = !1
-       }
+         return await (0, At.cb)()
+       } catch (tt) {
+         return !1
+       }
+     }
+ 
+     function Sp(tt, pt, ht) {
+       tt = (0, At.F)(tt), async function(tt, pt, ht, Lt) {
+         if (Lt && Lt.global) return tt("set", {
+           screen_name: ht
+         }), Promise.resolve();
+         tt("config", await pt, {
+           update: !0,
+           screen_name: ht
+         })
+       }(Np, np[tt.app.options.appId], pt, ht).catch((tt => qp.error(tt)))
+ ... (36 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L57-L124` → after: `L996-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L996-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/344.js#L996-L1039) · [Before (L57-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/344.js#L57-L124)

```diff
-       if (SP) return !1;
-       switch (PP) {
-         case AP.N.MouseDown:
-         case AP.N.MouseUp:
-         case AP.N.TouchStart:
-         case AP.N.TouchEnd:
-         case AP.N.TouchCancel:
-         case AP.N.TouchButton:
-           return !0;
-         case AP.N.KeyDown:
-         case AP.N.KeyUp:
-           return 0 === (JP & fP.e.Repeat) && !(0, sP.c)(document.activeElement);
-         default:
-           return !1
-       }
-     }
- ... (52 more removed lines; see GitHub link above)
+       tt = (0, At.F)(tt), async function(tt, pt) {
+         const ht = await tt;
+         window[`ga-disable-${ht}`] = !pt
+       }(np[tt.app.options.appId], pt).catch((tt => qp.error(tt)))
+     }
+ 
+     function Lh(tt) {
+       Np ? Np("set", tt) : Pp(tt)
+     }
+ 
+     function Rh(tt, pt, ht, Lt) {
+       tt = (0, At.F)(tt), async function(tt, pt, ht, Lt, Rt) {
+         if (Rt && Rt.global) tt("event", ht, Lt);
+         else {
+           const Rt = await pt;
+           tt("event", ht, Object.assign(Object.assign({}, Lt), {
+ ... (28 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/345.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/345.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L4-L44` → after: `L5-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L5-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/345.js#L5-L258) · [Before (L4-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/345.js#L4-L44)

```diff
-   45430: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       AchievementsMenuBody: () => aP,
-       AchievementsTabLabel: () => HP,
-       AchievementsTabShown: () => TP,
-       default: () => nP
-     });
-     RP(39906);
-     var AP = RP(71),
-       fP = RP(445),
-       sP = RP(16),
-       SP = RP(1442),
-       GP = RP(1826),
-       lP = RP(45433),
-       wP = RP(45476),
-       IP = RP(45480),
- ... (25 more removed lines; see GitHub link above)
+     45386: (tt, pt, ht) => {
+         ht.r(pt), ht.d(pt, {
+           ActionCodeOperation: () => Tt,
+           ActionCodeURL: () => Jp,
+           AuthCredential: () => Zp,
+           AuthErrorCodes: () => it,
+           EmailAuthCredential: () => cp,
+           EmailAuthProvider: () => ph,
+           FacebookAuthProvider: () => Ah,
+           FactorId: () => Gt,
+           GithubAuthProvider: () => Uh,
+           GoogleAuthProvider: () => bh,
+           OAuthCredential: () => ap,
+           OAuthProvider: () => Rh,
+           OperationType: () => mt,
+           PhoneAuthCredential: () => Sp,
+ ... (238 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L46-L100` → after: `L260-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L260-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/345.js#L260-L562) · [Before (L46-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/345.js#L46-L100)

```diff
-           children: jP > LP ? `${LP.toLocaleString(vP)}+` : jP.toLocaleString(vP)
-         })]
-       })
-     }
-     const ZP = {
-       claim: async PP => {
-         if (!lP.achievementClientState.claim(PP)) throw new Error("The claim request wasn't sent");
-         (0, zP.d)()
-       },
-       claimAll: async () => {
-         if (!lP.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
-         (0, zP.d)()
-       }
-     };
- 
-     function nP() {
- ... (39 more removed lines; see GitHub link above)
+           it = {
+             ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
+             ARGUMENT_ERROR: "auth/argument-error",
+             APP_NOT_AUTHORIZED: "auth/app-not-authorized",
+             APP_NOT_INSTALLED: "auth/app-not-installed",
+             CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
+             CODE_EXPIRED: "auth/code-expired",
+             CORDOVA_NOT_READY: "auth/cordova-not-ready",
+             CORS_UNSUPPORTED: "auth/cors-unsupported",
+             CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
+             CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
+             CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login",
+             DEPENDENT_SDK_INIT_BEFORE_AUTH: "auth/dependent-sdk-initialized-before-auth",
+             DYNAMIC_LINK_NOT_ACTIVATED: "auth/dynamic-link-not-activated",
+             EMAIL_CHANGE_NEEDS_VERIFICATION: "auth/email-change-needs-verification",
+             EMAIL_EXISTS: "auth/email-already-in-use",
+ ... (287 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L103-L201` → after: `L850-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L850-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/345.js#L850-L4026) · [Before (L103-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/345.js#L103-L201)

```diff
-         })
-       })
-     }
- 
-     function TP(PP) {
-       let {
-         children: JP
-       } = PP;
-       const {
-         hidden: RP
-       } = (0, wP.d)(), {
-         openEverythingMenuName: SP
-       } = (0, sP.q)(["openEverythingMenuName"]), GP = !0 === RP && SP === fP.B;
-       return (0, AP.useEffect)((() => {
-         GP && sP.e.set({
-           openEverythingMenuName: fP.r.SETTINGS
- ... (83 more removed lines; see GitHub link above)
+         }
+         class Rp {
+           constructor(tt) {
+             var {
+               uid: pt,
+               auth: ht,
+               stsTokenManager: Lt
+             } = tt, Rt = At(tt, ["uid", "auth", "stsTokenManager"]);
+             this.providerId = "firebase", this.proactiveRefresh = new St(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = pt, this.auth = ht, this.stsTokenManager = Lt, this.accessToken = Lt.accessToken, this.displayName = Rt.displayName || null, this.ema … [truncated]
+           }
+           async getIdToken(tt) {
+             const pt = await Et(this, this.stsTokenManager.getToken(this.auth, tt));
+             return Mt(pt, this.auth, "internal-error"), this.accessToken !== pt && (this.accessToken = pt, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), pt
+           }
+           getIdTokenResult(tt) {
+             return Vt(this, tt)
+ ... (3161 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/346.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/346.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L4)

```diff
-   45440: (PP, JP, RP) => {
+   45426: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L6-L8` → after: `L6-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L6-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L6-L143) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L6-L8)

```diff
-       b: () => sP,
-       c: () => SP,
-       g: () => fP
+       $: () => xp,
+       Ae: () => oh,
+       Af: () => hL,
+       Bb: () => nt,
+       C: () => Hp,
+       Cc: () => mp,
+       Dd: () => Yt,
+       Eb: () => Ah,
+       Ee: () => Bh,
+       Ef: () => RL,
+       Fb: () => bh,
+       Fc: () => et,
+       G: () => xt,
+       H: () => zp,
+       Hd: () => ut,
+       He: () => Hh,
+ ... (122 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L10` → after: `L145-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L145-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L145-L801) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L10)

```diff
-     var AP = RP(39953);
+     const Lt = -2147483648,
+       Rt = 12,
+       At = 12,
+       bt = 4095,
+       Ut = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       Gt = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (641 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L12-L16` → after: `L803-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L803-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L803-L857) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L12-L16)

```diff
-     function fP(PP) {
-       const JP = new Map;
-       for (const AP of PP) {
-         var RP;
-         if (AP) JP.set(AP.currency, (null !== (RP = JP.get(AP.currency)) && void 0 !== RP ? RP : 0) + AP.amount)
+     function kh(tt, pt, ht, Lt, Rt) {
+       var At, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt, it, qt, ot, It, Qt, Yt, Bt, Dt, Mt, Ct, jt, lt, Xt;
+       switch (tt) {
+         case 32:
+           return 4 === Lt && (null === (At = Rt.tickEnd) || void 0 === At || At.call(Rt, qp.Pm(pt, ht)), !0);
+         case 33:
+           return 12 === Lt && (null === (bt = Rt.entitySpawned) || void 0 === bt || bt.call(Rt, op.serverId(pt, ht), op.index(pt, ht), op.kind(pt, ht)), !0);
+         case 34:
+           return 12 === Lt && (null === (Ut = Rt.entityDespawned) || void 0 === Ut || Ut.call(Rt, op.serverId(pt, ht), op.index(pt, ht), op.kind(pt, ht)), !0);
+         case 39:
+           return !(Lt < 20) && (null === (Gt = Rt.changeBlockFail) || void 0 === Gt || Gt.call(Rt, Ip.pos(pt, ht, 0), Ip.pos(pt, ht, 1), Ip.pos(pt, ht, 2), Ip.actual(pt, ht), Ip.dataLen(pt, ht), ht + 20, Lt - 20), !0);
+         case 46:
+           return 0 === Lt && (null === (et = Rt.changeBlockFailEnd) || void 0 === et || et.call(Rt), !0);
+         case 48:
+           return 20 === Lt && (null === (kt = Rt.inventoryEvent) || void 0 === kt || kt.call(Rt, Qp.what(pt, ht), Qp.value(pt, ht), Qp.pos(pt, ht, 0), Qp.pos(pt, ht, 1), Qp.pos(pt, ht, 2), Qp.block(pt, ht)), !0);
+         case 49:
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L28-L48` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L917) · [Before (L28-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L28-L48)

```diff
-       let JP = 0;
-       for (const RP of PP.achClaims) JP += RP.achXp;
-       return {
-         keys: PP.achClaims.map((PP => {
-           let {
-             achKey: JP
-           } = PP;
-           return JP
-         })),
-         xp: JP,
-         rewards: fP(PP.achClaims.map((PP => {
-           let {
-             achReward: JP
-           } = PP;
-           return JP && {
-             currency: JP.achCurrency,
- ... (5 more removed lines; see GitHub link above)
+       return Th.buffer !== tt.buffer && (Th = new Uint8Array(tt.buffer)), Th
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L51-L58` → after: `L920-L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L920-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L920-L923) · [Before (L51-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L51-L58)

```diff
-     function SP(PP, JP) {
-       const RP = [PP.newLevel, JP.newLevel].filter((PP => null !== PP));
-       return {
-         keys: [...PP.keys, ...JP.keys],
-         xp: PP.xp + JP.xp,
-         rewards: fP([...PP.rewards, ...JP.rewards]),
-         newLevel: 0 === RP.length ? null : Math.max(...RP)
-       }
+     function rh(tt, pt, ht) {
+       const Lt = tt.Mm(66, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setUint8(Lt + 0, ht), !0
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L268-L351` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L926-L929) · [Before (L268-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L268-L351)

```diff
-     function yP(PP) {
-       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sP.g;
-       const RP = {
-           ...(0, SP.g)(),
-           unlocks: {
-             ...PP.unlocks
-           },
-           claims: {
-             ...PP.claims
-           },
-           counters: {
-             ...PP.counters
-           }
-         },
-         AP = (0, GP.c)(JP, PP.releasedScopes),
-         fP = new jP(RP, JP, void 0, AP),
- ... (68 more removed lines; see GitHub link above)
+     function fh(tt, pt, ht) {
+       const Lt = tt.Mm(67, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setUint32(Lt + 0, ht, !0), !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L353-L593` → after: `L931-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L931-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L931-L935) · [Before (L353-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L353-L593)

```diff
-     class xP {
-       constructor(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sP.g;
-         this.sender = PP, this.Hg = JP, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new pP, this.backfills = new pP, this.claimed = new pP, this.announced = new Set, this.snapshot = this.buildSnapshot(LP())
-       }
-       getSnapshot() {
-         return this.snapshot
-       }
-       subscribe(PP) {
-         return this.listeners.add(PP), () => {
-           this.listeners.delete(PP)
-         }
-       }
-       onUnlock(PP) {
-         return this.unlocks.subscribe(PP)
-       }
- ... (225 more removed lines; see GitHub link above)
+ 
+     function Kh(tt, pt, ht) {
+       const Lt = tt.Mm(68, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setUint8(Lt + 0, ht), !0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L596-L647` → after: `L938-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L938-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L938-L943) · [Before (L596-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L596-L647)

```diff
-     function HP(PP) {
-       const JP = (0, AP.h)();
-       for (const RP in PP) JP[RP] = PP[RP];
-       return JP
-     }
-     const ZP = new xP(new class {
-       constructor() {
-         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, zP.e.subscribe("connectedGameChanged", (() => {
-           (0, yP.c)().websocketUrl !== this.queuedFor && this.dropQueued()
-         }))
-       }
-       send(PP) {
-         if (null === (0, yP.c)().websocketUrl) return !1;
-         0 === this.queued.length && (this.queuedFor = (0, yP.c)().websocketUrl), this.queued.push(PP);
-         try {
-           this.flush()
- ... (36 more removed lines; see GitHub link above)
+     function ih(tt, pt, ht, Lt) {
+       const Rt = tt.Mm(69, pt, 4 + Lt.length);
+       if (Rt < 0) return !1;
+       const At = tt.view;
+       return At.setUint8(Rt + 0, ht), Oh(At).set(Lt, At.byteOffset + Rt + 4), !0
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L649-L650` → after: `L945-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L945-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L945-L949) · [Before (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L649-L650)

```diff
-     function GP(PP) {
-       return (0, fP.e)() || AP.h.includes(PP)
+     function qh(tt, pt, ht, Lt, Rt) {
+       const At = tt.Mm(128, pt, 4 + Rt.length);
+       if (At < 0) return !1;
+       const bt = tt.view;
+       return bt.setUint8(At + 0, ht), bt.setUint16(At + 2, Lt, !0), Oh(bt).set(Rt, bt.byteOffset + At + 4), !0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L653-L655` → after: `L952-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L952-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L952-L955) · [Before (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L653-L655)

```diff
-     function lP(PP, JP) {
-       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       return (0, fP.e)() || (0, AP.g)(PP, JP, RP)
+     function oh(tt, pt, ht) {
+       const Lt = tt.Mm(131, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setInt32(Lt + 0, ht, !0), !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L658-L659` → after: `L958-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L958-L961) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L658-L659)

```diff
-     function wP(PP, JP) {
-       return JP === SP.nb || (0, sP.g)(JP) || ("all" === PP || PP.includes(JP)) && GP(JP)
+     function Ih(tt, pt, ht) {
+       const Lt = tt.Mm(132, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setUint32(Lt + 0, ht, !0), !0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L682-L683` → after: `L964-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L964-L967) · [Before (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L682-L683)

```diff
-     function lP(PP) {
-       return (0, GP.kb)(PP, Number.POSITIVE_INFINITY)
+     function Qh(tt, pt, ht) {
+       const Lt = tt.Mm(133, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setUint32(Lt + 0, ht, !0), !0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L686-L687` → after: `L970-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L970-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L970-L987) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L686-L687)

```diff
-     function wP(PP) {
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lP(PP)).reduce(((JP, RP) => JP + (0, GP.hb)(PP.achievements[RP])), 0)
+     function Yh(tt, pt, ht) {
+       const Lt = tt.Mm(144, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setUint8(Lt + 0, ht), !0
+     }
+ 
+     function Bh(tt, pt, ht, Lt, Rt) {
+       const At = tt.Mm(145, pt, 12);
+       if (At < 0) return !1;
+       const bt = tt.view;
+       return bt.setInt32(At + 0, ht, !0), bt.setInt32(At + 4, Lt, !0), bt.setInt32(At + 8, Rt, !0), !0
+     }
+ 
+     function Dh(tt, pt, ht, Lt) {
+       const Rt = tt.Mm(256, pt, 4 + Lt.length);
+       if (Rt < 0) return !1;
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L691-L694` → after: `L991-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L991-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L991-L993) · [Before (L691-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L691-L694)

```diff
-       return lP(PP).filter((AP => {
-         const fP = PP.achievements[AP].progress;
-         return (null === fP || void 0 === fP ? void 0 : fP.counter) === JP && fP.target > RP
-       }))
+       const Lt = tt.Mm(258, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setUint8(Lt + 0, ht), !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L697-L704` → after: `L996-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L996-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L996-L1003) · [Before (L697-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L697-L704)

```diff
-     function gP(PP) {
-       const JP = JP => (0, fP.f)(PP.scope, JP),
-         RP = JP => (0, fP.f)(PP.scope, JP, "counter");
-       return Object.keys(PP.achievements).every(JP) && Object.keys(PP.counters).every(RP) ? PP : {
-         ...PP,
-         achievements: (0, AP.k)(PP.achievements, JP),
-         counters: (0, AP.k)(PP.counters, RP)
-       }
+     function Ch(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
+       const et = tt.Mm(320, pt, 48 + Gt.length);
+       if (et < 0) return !1;
+       const kt = tt.view;
+       kt.setUint32(et + 0, ht, !0), kt.setUint16(et + 4, Lt, !0), kt.setUint16(et + 6, Rt, !0), kt.setUint32(et + 8, At, !0);
+       for (let mt = 0; mt < 3; mt++) kt.setFloat64(et + 12 + 8 * mt, bt[mt], !0);
+       for (let mt = 0; mt < 3; mt++) kt.setFloat32(et + 36 + 4 * mt, Ut[mt], !0);
+       return Oh(kt).set(Gt, kt.byteOffset + et + 48), !0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L758-L771` → after: `L1006-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1006-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L1006-L1039) · [Before (L758-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L758-L771)

```diff
-     function zP(PP, JP) {
-       const RP = "all" === JP ? "*" : [...JP].sort().join(",");
-       let AP = vP.get(PP);
-       AP || (AP = new Map, vP.set(PP, AP));
-       let fP = AP.get(RP);
-       return fP || (AP.size >= yP && AP.clear(), fP = new jP(PP, JP), AP.set(RP, fP)), fP
-     }
-   },
-   45467: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => GP
-     });
-     var AP = RP(4063),
-       fP = RP(4067);
+     function jh(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
+       const et = tt.Mm(321, pt, 48 + Gt.length);
+       if (et < 0) return !1;
+       const kt = tt.view;
+       kt.setUint32(et + 0, ht, !0), kt.setInt32(et + 4, Lt, !0), kt.setUint16(et + 8, Rt, !0), kt.setUint16(et + 10, At, !0);
+       for (let mt = 0; mt < 3; mt++) kt.setFloat64(et + 12 + 8 * mt, bt[mt], !0);
+       for (let mt = 0; mt < 3; mt++) kt.setFloat32(et + 36 + 4 * mt, Ut[mt], !0);
+       return Oh(kt).set(Gt, kt.byteOffset + et + 48), !0
+     }
+ 
+     function lh(tt, pt, ht, Lt, Rt, At, bt) {
+       const Ut = tt.Mm(322, pt, 44 + bt.length);
+       if (Ut < 0) return !1;
+       const Gt = tt.view;
+       Gt.setUint32(Ut + 0, ht, !0), Gt.setUint32(Ut + 4, Lt, !0);
+       for (let et = 0; et < 3; et++) Gt.setFloat64(Ut + 8 + 8 * et, Rt[et], !0);
+ ... (18 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L774-L778` → after: `L1042-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1042-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L1042-L1080) · [Before (L774-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L774-L778)

```diff
-       var RP, sP;
-       const SP = (0, AP.i)(JP),
-         GP = SP && PP.getAchievementSet(SP.scope),
-         lP = null === (RP = PP.getDefinition(JP)) || void 0 === RP || null === (sP = RP.progress) || void 0 === sP ? void 0 : sP.counter;
-       return GP && void 0 !== lP ? (0, fP.cb)(GP, lP).map((PP => (0, AP.d)(GP.scope, PP))) : []
+       return !(tt.Mm(325, pt, 0) < 0)
+     }
+ 
+     function Wh(tt, pt, ht, Lt, Rt, At) {
+       const bt = tt.Mm(384, pt, 16);
+       if (bt < 0) return !1;
+       const Ut = tt.view;
+       return Ut.setUint32(bt + 0, ht, !0), Ut.setUint32(bt + 4, Lt, !0), Ut.setFloat32(bt + 8, Rt, !0), Ut.setFloat32(bt + 12, At, !0), !0
+     }
+ 
+     function uh(tt, pt, ht, Lt, Rt, At, bt) {
+       const Ut = tt.Mm(385, pt, 36 + bt.length);
+       if (Ut < 0) return !1;
+       const Gt = tt.view;
+       Gt.setUint32(Ut + 0, ht, !0), Gt.setUint32(Ut + 4, Lt, !0);
+       for (let et = 0; et < 3; et++) Gt.setFloat64(Ut + 8 + 8 * et, Rt[et], !0);
+ ... (23 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L782-L783` → after: `L1084-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1084-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L1084-L1107) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L782-L783)

```diff
-       const AP = PP.indexOf(JP);
-       return AP >= 0 && AP < PP.indexOf(RP) ? RP : JP
+       const Lt = tt.Mm(388, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setUint32(Lt + 0, ht, !0), !0
+     }
+ 
+     function nh(tt, pt, ht, Lt) {
+       const Rt = tt.Mm(389, pt, 8);
+       if (Rt < 0) return !1;
+       const At = tt.view;
+       return At.setInt32(Rt + 0, ht, !0), At.setFloat32(Rt + 4, Lt, !0), !0
+     }
+ 
+     function vh(tt, pt, ht, Lt) {
+       const Rt = tt.Mm(390, pt, 8);
+       if (Rt < 0) return !1;
+       const At = tt.view;
+ ... (8 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L787-L789` → after: `L1111-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1111-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/346.js#L1111-L1409) · [Before (L787-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/346.js#L787-L789)

```diff
-       const AP = sP(PP, JP),
-         fP = RP.map((PP => SP(AP, PP, JP)));
-       return [...new Set(fP)]
+       const Lt = tt.Mm(392, pt, 4);
+       if (Lt < 0) return !1;
+       return tt.view.setUint32(Lt + 0, ht, !0), !0
+     }
+ 
+     function Nh(tt, pt, ht, Lt, Rt) {
+       const At = tt.Mm(393, pt, 12);
+       if (At < 0) return !1;
+       const bt = tt.view;
+       return bt.setUint32(At + 0, ht, !0), bt.setUint16(At + 4, Lt, !0), bt.setFloat32(At + 8, Rt, !0), !0
+     }
+ 
+     function wh(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt) {
+       const Tt = tt.Mm(394, pt, 56 + mt.length);
+       if (Tt < 0) return !1;
+       const Ot = tt.view;
+ ... (283 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/347.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/347.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84)

#### 1. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L4)

```diff
-   45480: (PP, JP, RP) => {
+   45451: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L6)

```diff
-       b: () => DJ
+       e: () => Gt,
+       h: () => Ut,
+       j: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L8-L84` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L10-L16) · [Before (L8-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L8-L84)

```diff
-     var AP = RP(71),
-       fP = RP(1337),
-       sP = RP.n(fP),
-       SP = RP(39937),
-       GP = RP(1442),
-       lP = RP(1706),
-       wP = RP(6228),
-       IP = RP(45487),
-       gP = RP(39917),
-       jP = RP(39930),
-       vP = RP(1536);
- 
-     function yP(PP) {
-       let {
-         badge: JP,
-         rarities: RP,
- ... (61 more removed lines; see GitHub link above)
+     var Lt = ht(45455),
+       Rt = ht(7139),
+       At = ht(45460);
+ 
+     function bt(tt) {
+       return tt.payloadKind === Rt.nc.Msgpack ? (0, Lt.c)(tt.payload) : void 0
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L87-L203` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L19) · [Before (L87-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L87-L203)

```diff
-       return null !== JP && PP.achName.toLowerCase() === JP.toLowerCase()
-     }
-     var TP = RP(4866),
-       hP = RP(4421),
-       aP = RP(1357),
-       YP = RP(2e3),
-       iP = RP(45510);
- 
-     function WP(PP) {
-       let {
-         friends: JP,
-         achievementKey: RP,
-         companion: fP
-       } = PP;
-       const {
-         t: SP,
- ... (101 more removed lines; see GitHub link above)
+       if (pt.payloadKind === Rt.nc.Bytes || pt.payloadKind === Rt.nc.MsgpackBin) return (0, At.e)(tt, pt.payload)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L207-L217` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L23) · [Before (L207-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L207-L217)

```diff
-       return {
-         isError: !1,
-         name: PP.achName,
-         urlId: PP.achUrlId,
-         ranks: [],
-         cosmetics: {},
-         nameColour: HP.b,
-         location: {
-           status: "offline"
-         }
-       }
+       return null !== tt && "object" === typeof tt
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L219-L683` → after: `L25-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L25-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L25-L40) · [Before (L219-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L219-L683)

```diff
-     var XP = RP(45518),
-       oP = RP(45521),
-       NP = RP(45524),
-       cP = RP(45527);
- 
-     function FP(PP) {
-       let {
-         badge: JP,
-         snapshot: RP,
-         context: fP,
-         shownKey: SP,
-         onShowTier: yP,
-         onClose: pP,
-         nowMs: HP
-       } = PP;
-       const {
- ... (449 more removed lines; see GitHub link above)
+   },
+   45463: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => mt,
+       f: () => Tt,
+       i: () => Ot,
+       m: () => kt,
+       q: () => Kt
+     });
+     var Lt = ht(7139),
+       Rt = ht(40049);
+     const At = new Map,
+       bt = new Set,
+       Ut = new Set;
+     let Gt = 0,
+       et = 0;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L686-L688` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L43-L45) · [Before (L686-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L686-L688)

```diff
-       return {
-         state: PP,
-         effect: JP
+       let ht = At.get(tt);
+       return ht || (ht = new Set, At.set(tt, ht)), ht.add(pt), () => {
+         ht.delete(pt)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L693-L697` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L54-L56) · [Before (L693-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L693-L697)

```diff
-       return GJ(sJ, "dragging" === PP.phase ? {
-         type: "cancel"
-       } : "pending" === PP.phase ? {
-         type: "release"
-       } : SJ)
+       return bt.add(tt), () => {
+         bt.delete(tt)
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L700-L701` → after: `L59-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L59-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L59-L62) · [Before (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L700-L701)

```diff
-     function wJ(PP, JP, RP) {
-       return Math.hypot(JP - PP.startX, RP - PP.startY) > uP
+     function Ot(tt) {
+       return Ut.add(tt), () => {
+         Ut.delete(tt)
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L705` → after: `L67-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L67-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L67-L72) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L705)

```diff
-       return String(PP)
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bt;
+       for (const Lt of pt) try {
+         Lt()
+       } catch (ht) {
+         tt ? (0, Rt.m)(ht, rt) : console.error(rt, ht)
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L707-L709` → after: `L74-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L74-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L74-L99) · [Before (L707-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L707-L709)

```diff
-     var gJ = RP(11235);
-     const jJ = 600,
-       vJ = 150;
+     const Kt = {
+       fire: function(tt) {
+         if ("connection" === tt.type) {
+           const pt = tt.phase === Lt.D.Activated && tt.conn !== Gt && tt.conn > et,
+             ht = (tt.phase === Lt.D.Left || tt.phase === Lt.D.Closed) && tt.conn === Gt;
+           return void(pt || ht ? (Gt = pt ? tt.conn : 0, ft(!0)) : tt.phase === Lt.D.Resumed && 0 !== Gt && tt.conn > et && (Gt = tt.conn, ft(!0, Ut)))
+         }
+         const pt = At.get(tt.Jk);
+         if (pt && tt.conn === Gt && 0 !== Gt)
+           for (const Lt of pt) try {
+             Lt(tt)
+           } catch (ht) {
+             (0, Rt.m)(ht, rt)
+           }
+       },
+       close: function(tt) {
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L711-L824` → after: `L101-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L101-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L101-L211) · [Before (L711-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L711-L824)

```diff
-     function yJ(PP, JP) {
-       var RP, AP, fP;
-       return "off" === (fP = null === (RP = document.elementFromPoint(PP, JP)) || void 0 === RP || null === (AP = RP.closest(`[${fJ}]`)) || void 0 === AP ? void 0 : AP.getAttribute(fJ)) || "row" === fP ? fP : null !== fP && void 0 !== fP && /^\d+$/.test(fP) ? Number(fP) : null
-     }
- 
-     function zJ(PP) {
-       const JP = new AbortController;
-       window.addEventListener("click", (RP => {
-         RP.target instanceof Node && PP.contains(RP.target) && (RP.preventDefault(), RP.stopPropagation()), JP.abort()
-       }), {
-         capture: !0,
-         signal: JP.signal
-       }), setTimeout((() => {
-         JP.abort()
-       }), jJ)
-     }
- ... (98 more removed lines; see GitHub link above)
+     function Rt(tt) {
+       const pt = new At(tt),
+         ht = pt.value();
+       if (pt.at !== tt.length) throw new Error(`msgpack: ${tt.length-pt.at} bytes after the value`);
+       return ht
+     }
+     class At {
+       constructor(tt) {
+         this.bytes = tt, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(tt.buffer, tt.byteOffset, tt.byteLength)
+       }
+       value() {
+         const tt = this.u8();
+         if (tt <= 127) return tt;
+         if (tt >= 224) return tt - 256;
+         if (tt >= 128 && tt <= 143) return this.map(15 & tt);
+         if (tt >= 144 && tt <= 159) return this.array(15 & tt);
+ ... (95 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L826-L895` → after: `L213-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L213-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L213-L256) · [Before (L826-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L826-L895)

```diff
-         },
-         DP = PP => {
-           const JP = function(PP, JP) {
-             switch (JP.type) {
-               case "press": {
-                 if ("idle" !== PP.phase) return GJ(PP, SJ);
-                 const {
-                   pointerId: RP,
-                   x: AP,
-                   y: fP
-                 } = JP;
-                 return GJ({
-                   phase: "pending",
-                   pointerId: RP,
-                   startX: AP,
-                   startY: fP,
- ... (54 more removed lines; see GitHub link above)
+           return Rt
+         }
+         return Lt.decode(ht.subarray(pt, pt + tt))
+       }
+       bin(tt) {
+         const pt = this.take(tt);
+         return this.bytes.subarray(pt, pt + tt)
+       }
+       enter() {
+         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
+       }
+       array(tt) {
+         this.enter();
+         const pt = [];
+         for (let ht = 0; ht < tt; ht++) pt.push(this.value());
+         return this.depth--, pt
+ ... (28 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1005-L1025` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L259) · [Before (L1005-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1005-L1025)

```diff
-         }), [PP]);
-         const GP = (0, AP.useCallback)((PP => {
-             var JP;
-             null !== (JP = fP.current) && void 0 !== JP && JP.dragging() && PP.cancelable && PP.preventDefault()
-           }), []),
-           lP = (0, AP.useCallback)((PP => {
-             null === PP || void 0 === PP || PP.addEventListener("touchmove", GP, {
-               passive: !1
-             })
-           }), [GP]);
-         return {
-           press: (JP, AP, sP) => {
-             if (!JP.isPrimary || null !== fP.current) return;
-             if (SP.current.swiped && performance.now() - SP.current.lastScrollAt < vJ) return;
-             const lP = pJ(JP, AP, sP, PP.current, GP, (() => RP.current), (() => {
-               fP.current === lP && (fP.current = null)
- ... (5 more removed lines; see GitHub link above)
+           throw new Error(`msgpack: ext type ${pt} of ${tt} bytes`)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1112-L1114` → after: `L263-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L263-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L263-L266) · [Before (L1112-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1112-L1114)

```diff
-     const LJ = "(max-width: 600px)",
-       HJ = .6,
-       ZJ = 120;
+     const bt = new TextEncoder,
+       Ut = -(2n ** 63n),
+       Gt = 2n ** 63n - 1n,
+       et = 2n ** 64n - 1n;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1116-L1163` → after: `L268-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L268-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L268-L387) · [Before (L1116-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1116-L1163)

```diff
-     function nJ(PP, JP) {
-       return JP.offsetHeight + (parseFloat(getComputedStyle(PP).rowGap) || 0)
-     }
- 
-     function DJ(PP) {
-       let {
-         snapshot: JP,
-         context: RP,
-         openOnKey: fP = null
-       } = PP;
-       const {
-         t: zP,
-         selectedLanguage: pP
-       } = (0, GP.A)(), [xP, LP] = (0, AP.useState)(null), HP = (0, AP.useRef)(new Map), ZP = (0, AP.useRef)(null), nP = (0, AP.useRef)(null), DP = (0, AP.useRef)(null), TP = (0, AP.useRef)(null), hP = (0, AP.useRef)(null), aP = (0, XP.l)(JP.shown.sets), YP = (0, AP.useMemo)((() = … [truncated]
-         const [RP, fP] = (0, AP.useState)(null), sP = JP && !1 !== RP, {
-           cabinet: SP,
- ... (32 more removed lines; see GitHub link above)
+     function kt(tt) {
+       const pt = new mt;
+       return pt.value(tt, 0), pt.bytes()
+     }
+     class mt {
+       constructor() {
+         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
+       }
+       bytes() {
+         return this.buf.subarray(0, this.at)
+       }
+       value(tt, pt) {
+         if (pt > 512) throw new Error("msgpack: nested too deep");
+         switch (typeof tt) {
+           case "undefined":
+             return this.u8(212), this.u8(0), void this.u8(0);
+ ... (104 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1165-L1188` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L389) · [Before (L1165-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1165-L1188)

```diff
-         }), [GP, lP, wP, sP, RP]), sP
-       }({
-         cabinet: hP,
-         column: DP,
-         showcase: TP,
-         shelves: nP
-       }, WP && JP.showcase.length > 0), OP = (0, AP.useMemo)((() => (0, XP.f)(JP, aP)), [JP, aP]), {
-         after: rP
-       } = (0, wP.g)(nP, "y", `${iP}|${mP}|${OP.length>0}`), {
-         saveShowcase: NP
-       } = RP, cP = (0, oP.f)(), kP = xJ(JP.showcase, NP && !cP ? PP => {
-         NP(PP).catch((PP => {
-           console.warn("Couldn't save the achievement showcase", PP)
-         }))
-       } : null, nP), qP = (0, AP.useMemo)((() => YP.map((PP => ({
-         set: PP,
- ... (8 more removed lines; see GitHub link above)
+           return tt
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1190-L1207` → after: `L391-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L391-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L391-L409) · [Before (L1190-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1190-L1207)

```diff
-       })), [tP, bP] = (0, AP.useState)(null !== dP), [VP, EP] = (0, AP.useState)((() => ({
-         withRecord: JP.hasRecord,
-         key: null !== dP && void 0 !== dP ? dP : (0, IP.m)(JP, qP[0].badges)
-       })));
-       !VP.withRecord && JP.hasRecord && EP({
-         withRecord: !0,
-         key: null !== dP && void 0 !== dP ? dP : (0, IP.m)(JP, qP[0].badges)
-       }), (0, AP.useEffect)((() => {
-         if (null === dP) return;
-         const PP = requestAnimationFrame((() => {
-           var PP;
-           const JP = null === (PP = nP.current) || void 0 === PP ? void 0 : PP.querySelector(".AchievementCabinetBadge.Picked");
-           null === JP || void 0 === JP || JP.scrollIntoView({
-             block: window.matchMedia(LJ).matches ? "start" : "nearest"
-           })
-         }));
- ... (2 more removed lines; see GitHub link above)
+         return Rt.decode(this.buf.subarray(pt, ht))
+       }
+       bytes() {
+         return this.fixed(this.size())
+       }
+       fixed(tt) {
+         const pt = this.take(tt);
+         return this.buf.slice(pt, pt + tt)
+       }
+       index(tt) {
+         const pt = this.long();
+         if (!(pt >= 0 && pt < tt)) throw new RangeError(`avro: index ${pt} of ${tt}`);
+         return pt
+       }
+       rm(tt) {
+         const pt = [];
+ ... (3 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1209-L1278` → after: `L411-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L411-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L411-L418) · [Before (L1209-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1209-L1278)

```diff
-       }), []);
-       const uP = null !== xP && void 0 !== xP ? xP : VP.key,
-         PJ = null === uP ? null : (0, IP.i)(eP, uP),
-         JJ = (PP, JP) => {
-           LP(PP), UP(null), bP(!0), null !== JP && window.matchMedia(LJ).matches && requestAnimationFrame((() => {
-             JP.scrollIntoView({
-               block: "start",
-               behavior: "smooth"
-             })
-           }))
-         },
-         RJ = WP && (0, vP.jsxs)("div", {
-           ...kP.row(),
-           ref: TP,
-           className: "AchievementCabinetShowcase",
-           children: [Array.from({
- ... (54 more removed lines; see GitHub link above)
+         return pt
+       }
+       map(tt) {
+         const pt = {};
+         for (let ht = this.long(); 0 !== ht; ht = this.long()) {
+           ht = this.block(ht);
+           for (let Lt = 0; Lt < ht; Lt++) {
+             pt[this.str()] = tt(this)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1280-L1369` → after: `L420-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L420-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L420-L454) · [Before (L1280-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1280-L1369)

```diff
-         }), (0, vP.jsxs)("div", {
-           className: "AchievementCabinetPanes",
-           children: [(0, vP.jsxs)("div", {
-             ...kP.off(),
-             ref: DP,
-             className: "AchievementCabinetShelvesColumn",
-             children: [mP && RJ, (0, vP.jsxs)("div", {
-               ref: nP,
-               className: sP()("AchievementCabinetShelves", {
-                 MoreBelow: rP
-               }),
-               children: [!mP && RJ, qP.map((PP => {
-                 let {
-                   set: AP,
-                   badges: fP,
-                   mastered: sP,
- ... (74 more removed lines; see GitHub link above)
+         }
+         return pt
+       }
+       end() {
+         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
+       }
+       block(tt) {
+         let pt = tt;
+         if (pt < 0 && (pt = -pt, this.long()), pt > this.buf.length - this.at) throw new RangeError(`avro: block of ${pt} items in ${this.buf.length-this.at} bytes`);
+         return pt
+       }
+       floats() {
+         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
+       }
+       size() {
+         const tt = this.long();
+ ... (19 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1372` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L457) · [Before (L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1372)

```diff
-   45495: (PP, JP, RP) => {
+   45445: (tt, pt, ht) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1376` → after: `L476-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L476-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L476-L484) · [Before (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1376)

```diff
-       m: () => wP
+       jb: () => lt,
+       k: () => qt,
+       m: () => Bt,
+       o: () => Lt,
+       p: () => At,
+       t: () => It,
+       v: () => Tt,
+       y: () => et,
+       z: () => bt
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1378-L1383` → after: `L486-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L486-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L486-L682) · [Before (L1378-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1378-L1383)

```diff
-     var AP = RP(71),
-       fP = RP(1442),
-       sP = RP(1784),
-       SP = RP(45487),
-       GP = RP(39930),
-       lP = RP(1536);
+     const Lt = 2,
+       Rt = 12,
+       At = 27,
+       bt = 40,
+       Ut = 52,
+       Gt = 59,
+       et = 63,
+       kt = 83,
+       mt = 84,
+       Tt = 89,
+       Ot = 91,
+       rt = 93,
+       ft = 94,
+       Kt = 95,
+       it = 97,
+       qt = 101,
+ ... (181 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1388-L1396` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L686) · [Before (L1388-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1388-L1396)

```diff
-         claiming: JP === PP,
-         failed: fP === PP,
-         send: JP => {
-           RP(PP), sP(null), JP().catch((JP => {
-             console.warn("Couldn't claim achievements", JP), sP(PP)
-           })).finally((() => {
-             RP((JP => JP === PP ? null : JP))
-           }))
-         }
+         entityName: tt.str()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1401-L1461` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L691-L692) · [Before (L1401-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1401-L1461)

```diff
-       let {
-         badge: JP,
-         claims: RP,
-         className: AP,
-         failedClassName: IP
-       } = PP;
-       const {
-         t: gP,
-         selectedLanguage: jP
-       } = (0, fP.A)(), vP = wP(JP.key), yP = (0, SP.j)(JP);
-       return yP ? yP.here ? (0, lP.jsxs)(lP.Fragment, {
-         children: [(0, lP.jsx)(sP.j, {
-           className: AP,
-           disabled: vP.claiming,
-           onClick: () => {
-             vP.send((() => RP.claim(yP.keys)))
- ... (45 more removed lines; see GitHub link above)
+       const pt = tt.index(4);
+       return 0 === pt ? tt.str() : 1 === pt ? tt.long() : 2 === pt ? tt.bool() : Xt(tt)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1479-L1583` → after: `L695-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L695-L698) · [Before (L1479-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1479-L1583)

```diff
-     function gP() {
-       const {
-         t: PP
-       } = (0, sP.A)();
-       return (0, IP.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: PP("achievements:unverifiedHint"),
-         children: PP("achievements:unverified")
-       })
-     }
- 
-     function jP(PP) {
-       let {
-         snapshot: JP
-       } = PP;
-       const {
- ... (89 more removed lines; see GitHub link above)
+     function dt(tt) {
+       return 0 === tt.index(2) ? null : function(tt) {
+         return tt.map(st)
+       }(tt)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1585-L1644` → after: `L700-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L700-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L700-L705) · [Before (L1585-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1585-L1644)

```diff
-   },
-   45547: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => IP
-     });
-     var AP = RP(1337),
-       fP = RP.n(AP),
-       sP = RP(39953),
-       SP = RP(1442),
-       GP = RP(1706),
-       lP = RP(39930),
-       wP = RP(1536);
- 
-     function IP(PP) {
-       let {
-         level: JP,
- ... (44 more removed lines; see GitHub link above)
+ 
+     function Wt(tt) {
+       return {
+         translationKey: tt.str(),
+         params: dt(tt)
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1646-L1674` → after: `L707-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L707-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L707-L717) · [Before (L1646-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1646-L1674)

```diff
-   },
-   45555: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => lP
-     });
-     const AP = 64;
-     var fP = RP(1843),
-       sP = RP(1364),
-       SP = RP(4731),
-       GP = RP(39941);
-     async function lP(PP) {
-       const JP = await sP.userContextManager.getCurrentUserContext(),
-         RP = [];
-       try {
-         for (let sP = 0; sP < PP.length; sP += AP) {
-           const GP = {
- ... (13 more removed lines; see GitHub link above)
+ 
+     function ut(tt) {
+       return 0 === tt.index(2) ? null : tt.str()
+     }
+ 
+     function Pt(tt) {
+       return 0 === tt.index(2) ? null : function(tt) {
+         return {
+           color: ut(tt),
+           colour: ut(tt),
+           fontSize: ut(tt)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1676-L1677` → after: `L719-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L719-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L719-L725) · [Before (L1676-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1676-L1677)

```diff
-       } finally {
-         (0, GP.d)()
+       }(tt)
+     }
+ 
+     function gt(tt) {
+       return {
+         icon: tt.str(),
+         style: Pt(tt)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1695-L1696` → after: `L730-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L730-L737) · [Before (L1695-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1695-L1696)

```diff
-       GP = PP;
-       for (const JP of lP) JP()
+       const pt = tt.index(3);
+       return 0 === pt ? {
+         string: tt.str()
+       } : 1 === pt ? {
+         styledEntityName: Xt(tt)
+       } : {
+         styledTranslatedText: Wt(tt)
+       }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1699-L1706` → after: `L740-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L740-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L740-L757) · [Before (L1699-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1699-L1706)

```diff
-     function IP() {
-       const [PP, JP] = (0, AP.useState)(GP > 0);
-       return (0, AP.useEffect)((() => {
-         const PP = () => {
-           JP(GP > 0)
-         };
-         return PP(), lP.add(PP), () => {
-           lP.delete(PP)
+     function nt(tt) {
+       const pt = tt.index(3);
+       return 0 === pt ? null : 1 === pt ? tt.str() : tt.long()
+     }
+ 
+     function vt(tt) {
+       return 0 === tt.index(2) ? null : tt.float()
+     }
+ 
+     function Zt(tt) {
+       return 0 === tt.index(2) ? null : function(tt) {
+         return {
+           color: ut(tt),
+           colour: ut(tt),
+           fontWeight: nt(tt),
+           fontStyle: ut(tt),
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1708-L1721` → after: `L759-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L759-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L759-L766) · [Before (L1708-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1708-L1721)

```diff
-       }), []), PP
-     }
-     async function gP(PP) {
-       wP(GP + 1);
-       try {
-         const JP = {
-             achKeys: [...PP]
-           },
-           RP = await fP.e.makeSocialApiRequest("/social/set-achievement-showcase", await sP.userContextManager.getCurrentUserContext(), JP, {
-             retries: 0
-           });
-         return (0, SP.d)(), RP.achShowcase
-       } finally {
-         wP(GP - 1)
+       }(tt)
+     }
+ 
+     function yt(tt) {
+       return {
+         str: Ft(tt),
+         style: Zt(tt),
+         clickableUrl: ut(tt)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1732-L1736` → after: `L770-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L770-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L770-L789) · [Before (L1732-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1732-L1736)

```diff
-     function fP(PP, JP) {
-       let RP = 0;
-       for (const sP in PP.unlocks) {
-         var fP;
-         (null === (fP = (0, AP.i)(sP)) || void 0 === fP ? void 0 : fP.scope) === JP && RP++
+     function Nt(tt) {
+       return tt.str()
+     }
+ 
+     function wt(tt) {
+       return tt.rm(Nt)
+     }
+ 
+     function xt(tt) {
+       return 0 === tt.index(2) ? null : wt(tt)
+     }
+ 
+     function Ht(tt) {
+       return {
+         type: tt.str(),
+         progress: tt.float(),
+ ... (4 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1742-L1783` → after: `L794-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L794-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L794-L798) · [Before (L1742-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1742-L1783)

```diff
-       const {
-         creatorSet: JP
-       } = PP, RP = [];
-       if (JP) {
-         const {
-           scope: sP,
-           name: SP
-         } = JP.game, GP = JP.achievements.map((JP => {
-           const RP = (0, AP.d)(sP, JP.id),
-             fP = Object.hasOwn(PP.unlocks, RP) ? PP.unlocks[RP] : null,
-             SP = Object.hasOwn(PP.counters, RP) ? PP.counters[RP] : 0;
-           return {
-             key: RP,
-             scope: sP,
-             id: JP.id,
-             title: JP.title,
- ... (26 more removed lines; see GitHub link above)
+       return {
+         type: tt.str(),
+         action: tt.str(),
+         style: Zt(tt)
+       }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1786-L1793` → after: `L801-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L801-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L801-L817) · [Before (L1786-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1786-L1793)

```diff
-     function SP(PP, JP) {
-       const RP = (0, AP.i)(JP);
-       if (!RP || !(0, AP.g)(RP.scope)) return null;
-       const [fP] = sP(PP), SP = null !== fP && void 0 !== fP && fP.current && fP.scope === RP.scope ? fP.achievements.find((PP => PP.key === JP)) : void 0;
-       return SP ? {
-         ...SP,
-         gameName: fP.name
-       } : null
+     function ct(tt) {
+       const pt = tt.index(7);
+       return 0 === pt ? {
+         string: tt.str()
+       } : 1 === pt ? {
+         entityName: Xt(tt)
+       } : 2 === pt ? {
+         translatedText: Wt(tt)
+       } : 3 === pt ? {
+         styledIcon: gt(tt)
+       } : 4 === pt ? {
+         St: yt(tt)
+       } : 5 === pt ? {
+         styledProgressBar: Ht(tt)
+       } : {
+         styledKeyBinding: Vt(tt)
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1807-L1835` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L820-L821) · [Before (L1807-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1807-L1835)

```diff
-     function lP() {
-       const {
-         userContext: PP,
-         isUserContextUpdating: JP
-       } = (0, sP.e)(), [RP, lP] = (0, AP.useState)(null);
-       return (0, AP.useEffect)((() => {
-         if (JP) return;
-         let RP = !0;
-         return lP(null),
-           function(PP, JP) {
-             var RP;
-             if ((null === (RP = GP) || void 0 === RP ? void 0 : RP.userContext) === PP && JP - GP.requestedAtMs < SP) return GP.response;
-             const AP = fP.e.makeSocialApiRequest("/social/get-friends-achievements", PP, {}),
-               sP = {
-                 userContext: PP,
-                 response: AP,
- ... (13 more removed lines; see GitHub link above)
+     function zt(tt) {
+       return tt.rm(ct)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1837` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L823) · [Before (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1837)

```diff
-     let wP = null;
+     const Et = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1839-L1844` → after: `L825-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L825-L826) · [Before (L1839-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1839-L1844)

```diff
-     function IP(PP, JP) {
-       if (wP) return wP(JP);
-       const RP = {
-         achKey: JP
-       };
-       return fP.e.makeSocialApiRequest("/social/get-achievement-friends", PP, RP).then((PP => PP.achFriends))
+     function St(tt) {
+       return Et[tt.index(5)]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1867-L1913` → after: `L829-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L829-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L829-L843) · [Before (L1867-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1867-L1913)

```diff
-     function gP(PP, JP) {
-       const [RP, SP] = (0, AP.useState)(null), GP = (0, AP.useRef)(PP);
-       (0, AP.useEffect)((() => {
-         GP.current = PP
-       }), [PP]);
-       const wP = (0, AP.useMemo)((() => {
-         var JP;
-         if (null === PP || void 0 === PP || !PP.achView || !PP.achAll) return null;
-         const AP = (null === RP || void 0 === RP ? void 0 : RP.over) === PP ? RP : null,
-           SP = null === (JP = PP.achOwnClaimable) || void 0 === JP ? void 0 : JP.filter((PP => !(null !== AP && void 0 !== AP && AP.claimed.includes(PP))));
-         let GP;
-         if (SP && PP.achOwnAll) GP = function(PP, JP, RP) {
-           var AP;
-           const fP = {
-             ...JP.achClaims
-           };
- ... (31 more removed lines; see GitHub link above)
+     function Jt(tt) {
+       return 0 === tt.index(2) ? null : tt.double()
+     }
+ 
+     function tp(tt) {
+       return 0 === tt.index(2) ? null : function(tt) {
+         return {
+           lR: Jt(tt),
+           XR: tt.double(),
+           sR: tt.double(),
+           dR: tt.bool(),
+           description: zt(tt),
+           WR: tt.str(),
+           scale: Jt(tt),
+           rotation: Jt(tt)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1915-L1941` → after: `L845-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L845-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L845-L914) · [Before (L1915-L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1915-L1941)

```diff
-         return null !== AP && void 0 !== AP && AP.showcase ? {
-           ...GP,
-           showcase: AP.showcase
-         } : GP
-       }), [PP, RP]);
-       if (!JP) return {
-         snapshot: wP,
-         saveShowcase: null,
-         claims: null
-       };
-       const IP = PP => {
-           const JP = GP.current;
-           JP && SP((RP => PP((null === RP || void 0 === RP ? void 0 : RP.over) === JP ? RP : {
-             over: JP,
-             showcase: null,
-             claimed: []
- ... (11 more removed lines; see GitHub link above)
+       }(tt)
+     }
+ 
+     function pp(tt) {
+       return 0 === tt.index(2) ? null : tt.bool()
+     }
+ 
+     function hp(tt) {
+       return 0 === tt.index(2) ? null : function(tt) {
+         return {
+           PR: tt.double(),
+           icon: tt.str(),
+           label: zt(tt),
+           gR: tt.bool(),
+           scale: Jt(tt),
+           rotation: Jt(tt),
+ ... (54 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1943-L1956` → after: `L916-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L916-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/347.js#L916-L962) · [Before (L1943-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/347.js#L1943-L1956)

```diff
-         snapshot: wP,
-         saveShowcase: async PP => {
-           const RP = await JP.saveShowcase(PP);
-           IP((PP => ({
-             ...PP,
-             showcase: RP
-           })))
-         },
-         claims: {
-           claim: gP,
-           claimAll: () => {
-             var PP;
-             return gP(null !== (PP = null === wP || void 0 === wP ? void 0 : wP.claimable) && void 0 !== PP ? PP : [])
-           }
+         type: St(tt),
+         progressBar: tp(tt),
+         timedClick: hp(tt),
+         gravityBar: Lp(tt),
+         precisionBar: Rp(tt),
+         rhythmClick: bp(tt)
+       }
+     }
+     const Gp = ["playerGone", "rateLimited"];
+ 
+     function ep(tt) {
+       return 0 === tt.index(2) ? null : function(tt) {
+         return Gp[tt.index(2)]
+       }(tt)
+     }
+ 
+ ... (31 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/348.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/348.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934)

#### 1. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/348.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/348.js#L4-L6)

```diff
-   45567: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       BloxdInformation: () => vP
+   45595: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Rt,
+       c: () => At
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L8-L16` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/348.js#L9) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/348.js#L8-L16)

```diff
-     var AP = RP(1442),
-       fP = RP(71),
-       sP = RP(115),
-       SP = RP(1784),
-       GP = RP(832),
-       lP = RP(1706),
-       wP = RP(1536);
-     const IP = (0, fP.lazy)((() => Promise.all([RP.e(151), RP.e(756)]).then((() => RP(8609))))),
-       gP = (0, fP.lazy)((() => RP.e(154).then((() => RP(8625)))));
+     let Lt = Number.NEGATIVE_INFINITY;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L19-L80` → after: `L12-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L12-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/348.js#L12-L99) · [Before (L19-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/348.js#L19-L80)

```diff
-       return (0, wP.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, wP.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, wP.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, wP.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, wP.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, wP.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
-           }), " ", "to report the exploit."]
- ... (46 more removed lines; see GitHub link above)
+       Lt = performance.now()
+     }
+ 
+     function At(tt, pt) {
+       return pt - Lt <= tt
+     }
+   },
+   45560: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Lt
+     });
+     const Lt = {
+       stop: () => Lt,
+       fade: () => Lt,
+       rate: () => Lt,
+       getVolume: () => 0,
+ ... (72 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L84-L151` → after: `L103-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L103-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/348.js#L103-L123) · [Before (L84-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/348.js#L84-L151)

```diff
-       const {
-         t: PP
-       } = (0, AP.A)(), [JP, RP] = (0, fP.useState)("partnersAndCredits"), vP = {
-         partnersAndCredits: {
-           title: sP.featureFlags.usePartnerLinks ? PP("homePage:partnersAndCredits") : PP("homePage:credits"),
-           content: (0, wP.jsxs)(wP.Fragment, {
-             children: [(0, wP.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: sP.featureFlags.usePartnerLinks ? PP("homePage:partnersAndCredits") : PP("homePage:credits")
-             }), sP.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: PP("homePage:bloxdIngameRules"),
-           content: (0, wP.jsxs)(wP.Fragment, {
-             children: [(0, wP.jsx)("div", {
- ... (52 more removed lines; see GitHub link above)
+       var tt;
+       null === (tt = Lt) || void 0 === tt || tt()
+     }
+   },
+   45568: (tt, pt, ht) => {
+     function Lt(tt, pt) {
+       if (!Object.prototype.hasOwnProperty.call(tt, pt)) throw new TypeError("attempted to use private field on non-instance");
+       return tt
+     }
+     ht.d(pt, {
+       d: () => Lt
+     })
+   },
+   45576: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Rt
+ ... (5 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/349.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/349.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/349.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/349.js#L4)

```diff
-   45577: (PP, JP, RP) => {
+   45718: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/349.js#L6-L9) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/349.js#L6-L7)

```diff
-       blankPhotoCode: () => lP,
-       reportBlankPhoto: () => wP
+       AchievementsMenuBody: () => Mt,
+       AchievementsTabLabel: () => ot,
+       AchievementsTabShown: () => Bt,
+       default: () => Qt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L9-L19` → after: `L11-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L11-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/349.js#L11-L29) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/349.js#L9-L19)

```diff
-     var AP = RP(2216),
-       fP = RP(1554),
-       sP = RP(115),
-       SP = RP(970),
-       GP = RP(6006);
- 
-     function lP(PP, JP, RP, AP, fP) {
-       return `${PP}-${JP}-${null===RP?"noloss":RP>=AP?"loss_photo":`loss_${(0,GP.g)(AP-RP)}`}-${fP}`
-     }
- 
-     function wP(PP, JP, RP, GP) {
+     ht(40208);
+     var Lt = ht(64),
+       Rt = ht(424),
+       At = ht(22),
+       bt = ht(1418),
+       Ut = ht(1797),
+       Gt = ht(45720),
+       et = ht(45745),
+       kt = ht(45747),
+       mt = ht(45765),
+       Tt = ht(45820),
+       Ot = ht(45772),
+       rt = ht(45824),
+       ft = ht(40250),
+       Kt = ht(45833),
+       it = ht(1504);
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L21-L24` → after: `L31-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L31-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/349.js#L31-L196) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/349.js#L21-L24)

```diff
-       const gP = (0, sP.getOperatingSystem)(),
-         jP = "ios" === gP ? `ios_${(0,SP.c)()}` : gP,
-         vP = lP(null !== (wP = null === (IP = (0, fP.U)().gameRender()) || void 0 === IP ? void 0 : IP.renderer) && void 0 !== wP ? wP : "unknown", jP, GP, RP, JP);
-       (0, AP.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${PP} times on ${(0,sP.getBrowserName)()}, then ${JP}`), vP)
+       const {
+         t: ht,
+         selectedLanguage: Lt
+       } = (0, bt.A)(), {
+         claimable: Rt
+       } = (0, et.h)(), Ut = (0, et.i)(), {
+         openEverythingMenuName: Gt
+       } = (0, At.l)(["openEverythingMenuName"]), kt = (0, ft.d)(Ut || null === Gt ? null : rt.f), mt = (0, rt.h)("loaded" === kt.status ? kt.response : null, null), Tt = Ut ? Rt.length : null !== (tt = null === (pt = mt.snapshot) || void 0 === pt ? void 0 : pt.claimable.length) & … [truncated]
+       return (0, it.jsxs)(it.Fragment, {
+         children: [ht("achievements:tab"), Tt > 0 && (0, it.jsx)("span", {
+           className: "AchievementsTabCount",
+           role: "img",
+           "aria-label": ht("achievements:toClaim", {
+             count: Tt.toLocaleString(Ot)
+           }),
+           children: Tt > qt ? `${qt.toLocaleString(Ot)}+` : Tt.toLocaleString(Ot)
+ ... (150 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/350.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/350.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L4)

```diff
-   45608: (PP, JP, RP) => {
+   45726: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L6)

```diff
-       c: () => HP,
+       e: () => At,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L8-L13` → after: `L8-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L8-L63) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L8-L13)

```diff
-       h: () => pP,
-       k: () => xP,
-       l: () => jP,
-       o: () => zP,
-       r: () => yP,
-       v: () => vP
+       i: () => Rt
+     });
+     var Lt = ht(40255);
+ 
+     function Rt(tt) {
+       const pt = new Map;
+       for (const Lt of tt) {
+         var ht;
+         if (Lt) pt.set(Lt.currency, (null !== (ht = pt.get(Lt.currency)) && void 0 !== ht ? ht : 0) + Lt.amount)
+       }
+       return [...pt].map((tt => {
+         let [pt, ht] = tt;
+         return {
+           currency: pt,
+           amount: ht
+         }
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L15-L34` → after: `L65-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L65-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L65-L73) · [Before (L15-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L15-L34)

```diff
-     var AP = RP(40968),
-       fP = RP(41088),
-       sP = RP(41003),
-       SP = RP(45614),
-       GP = RP(44769),
-       lP = RP(44570),
-       wP = RP(44597),
-       IP = RP(44574),
-       gP = RP(41014);
-     const jP = Object.freeze(new AP.g(0, 0, 0, 0)),
-       vP = Object.freeze(AP.s.Zero()),
-       yP = Object.freeze(AP.o.Zero()),
-       zP = Object.freeze(lP.c.Zero()),
-       pP = Object.freeze(fP.c.Black()),
-       xP = Object.freeze(new fP.g(0, 0, 0, 0)),
-       LP = {
- ... (4 more removed lines; see GitHub link above)
+     var Lt = ht(4129),
+       Rt = ht(4137),
+       At = ht(40227),
+       bt = ht(40247),
+       Ut = ht(45734),
+       Gt = ht(37529),
+       et = ht(40255),
+       kt = ht(45743),
+       mt = ht(4120);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L36-L66` → after: `L75-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L75-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L75-L122) · [Before (L36-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L36-L66)

```diff
-       static _PrepareAnimation(PP, JP, RP, sP, SP, GP, wP, IP) {
-         let gP;
-         if (!isNaN(parseFloat(SP)) && isFinite(SP) ? gP = HP.ANIMATIONTYPE_FLOAT : SP instanceof AP.g ? gP = HP.ANIMATIONTYPE_QUATERNION : SP instanceof AP.s ? gP = HP.ANIMATIONTYPE_VECTOR3 : SP instanceof AP.o ? gP = HP.ANIMATIONTYPE_VECTOR2 : SP instanceof fP.c ? gP = HP.ANIMAT … [truncated]
-         const jP = new HP(PP, JP, RP, gP, wP),
-           vP = [{
-             frame: 0,
-             value: SP
-           }, {
-             frame: sP,
-             value: GP
-           }];
-         return jP.setKeys(vP), void 0 !== IP && jP.setEasingFunction(IP), jP
-       }
-       get runtimeAnimations() {
-         return this._runtimeAnimations
-       }
- ... (15 more removed lines; see GitHub link above)
+       constructor(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
+           Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ut.c)(pt, "all");
+         this.record = tt, this.qm = pt, this.isScopeUnlockable = ht, this.releaseNow = Lt
+       }
+       get release() {
+         return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
+       }
+       isUnlocked(tt) {
+         return Object.hasOwn(this.record.unlocks, tt)
+       }
+       isClaimed(tt) {
+         return Object.hasOwn(this.record.claims, tt)
+       }
+       isClaimable(tt) {
+         return this.isUnlocked(tt) && !this.isClaimed(tt) && null !== this.qm.getDefinition(tt) && this.release.isKeyShown(tt)
+ ... (32 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L70-L71` → after: `L126-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L126-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L126-L132) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L70-L71)

```diff
-       addEvent(PP) {
-         this._events.push(PP), this._events.sort(((PP, JP) => PP.frame - JP.frame))
+       getAchievementXp() {
+         let tt = 0;
+         for (const pt in this.record.claims) {
+           const ht = this.qm.getDefinition(pt);
+           ht && this.isUnlocked(pt) && (tt += (0, Rt.ab)(ht))
+         }
+         return tt
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L73-L74` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L134-L136) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L73-L74)

```diff
-       removeEvents(PP) {
-         for (let JP = 0; JP < this._events.length; JP++) this._events[JP].frame === PP && (this._events.splice(JP, 1), JP--)
+       getPlayXp() {
+         var tt;
+         return Math.floor(null !== (tt = this.record.counters[Lt.e]) && void 0 !== tt ? tt : 0) * Gt.d
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L76-L77` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L138-L139) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L76-L77)

```diff
-       getEvents() {
-         return this._events
+       getXp() {
+         return this.getPlayXp() + this.getAchievementXp()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L79-L80` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L141-L142) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L79-L80)

```diff
-       createRange(PP, JP, RP) {
-         this._ranges[PP] || (this._ranges[PP] = new SP.e(PP, JP, RP))
+       getLevel() {
+         return (0, et.g)(this.getXp())
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L82-L92` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L144-L146) · [Before (L82-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L82-L92)

```diff
-       deleteRange(PP) {
-         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const RP = this._ranges[PP];
-         if (RP) {
-           if (JP) {
-             const PP = RP.from,
-               JP = RP.to;
-             for (let RP = this._keys.length - 1; RP >= 0; RP--) this._keys[RP].frame >= PP && this._keys[RP].frame <= JP && this._keys.splice(RP, 1)
-           }
-           this._ranges[PP] = null
-         }
+       isSetMastered(tt) {
+         const pt = (0, Rt.cb)(tt);
+         return (0, Rt.cb)(tt, Number.POSITIVE_INFINITY).length > 0 && pt.length > 0 && pt.every((pt => this.isUnlocked((0, Lt.i)(tt.scope, pt))))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L94-L95` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L148-L150) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L94-L95)

```diff
-       getRange(PP) {
-         return this._ranges[PP]
+       applyIncrement(tt, pt, ht, Lt) {
+         const Rt = this.addToSum(tt, pt, ht);
+         return Rt ? this.unlockReachedTargets(Rt, pt, Lt) : []
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L97-L98` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L152-L154) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L97-L98)

```diff
-       getKeys() {
-         return this._keys
+       unlockCounterTargets(tt, pt, ht) {
+         const Lt = this.getStoredCounterSet(tt, pt, "sum");
+         return Lt ? this.unlockReachedTargets(Lt, pt, ht) : []
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L100-L106` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L156-L157) · [Before (L100-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L100-L106)

```diff
-       getHighestFrame() {
-         let PP = 0;
-         for (let JP = 0, RP = this._keys.length; JP < RP; JP++) PP < this._keys[JP].frame && (PP = this._keys[JP].frame);
-         return PP
-       }
-       getEasingFunction() {
-         return this._easingFunction
+       applyMax(tt, pt, ht, Lt) {
+         return this.raiseCounter(this.getStoredCounterSet(tt, pt, "max"), tt, pt, ht, Lt)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L108-L109` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L159-L161) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L108-L109)

```diff
-       setEasingFunction(PP) {
-         this._easingFunction = PP
+       seedCounter(tt, pt, ht, Lt) {
+         var Rt;
+         return this.raiseCounter(null !== (Rt = this.getStoredCounterSet(tt, pt, "sum")) && void 0 !== Rt ? Rt : this.getStoredCounterSet(tt, pt, "max"), tt, pt, ht, Lt)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L111-L112` → after: `L163-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L163-L167) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L111-L112)

```diff
-       floatInterpolateFunction(PP, JP, RP) {
-         return (0, sP.Lerp)(PP, JP, RP)
+       raiseCounter(tt, pt, ht, Rt, At) {
+         var bt;
+         if (!tt || !(Number.isSafeInteger(Rt) && Rt >= 0)) return console.warn(`Ignored achievement counter ${pt}/${ht} raised to ${Rt}`), [];
+         const Ut = (0, Lt.i)(pt, ht);
+         return Rt <= (null !== (bt = this.record.counters[Ut]) && void 0 !== bt ? bt : 0) ? [] : (this.record.counters[Ut] = Rt, this.unlockReachedTargets(tt, ht, At))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L114-L115` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L169-L170) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L114-L115)

```diff
-       floatInterpolateFunctionWithTangents(PP, JP, RP, AP, fP) {
-         return (0, sP.Hermite)(PP, JP, RP, AP, fP)
+       unlock(tt, pt, ht) {
+         return this.unlockWithoutMeta(tt, pt, ht) ? [(0, Lt.i)(tt, pt), ...this.evaluateDerivedUnlocks(ht)] : []
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L117-L118` → after: `L172-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L172-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L172-L175) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L117-L118)

```diff
-       quaternionInterpolateFunction(PP, JP, RP) {
-         return AP.g.Slerp(PP, JP, RP)
+       unlockWithoutMeta(tt, pt, ht) {
+         const At = (0, Lt.i)(tt, pt),
+           bt = this.qm.getDefinition(At);
+         return !bt || bt.progress || (0, Rt.gb)(bt, 1e3 * ht) ? (console.warn(`Ignored direct unlock of achievement ${At}`), !1) : !(this.isUnlocked(At) || !this.isScopeUnlockable(tt)) && (this.record.unlocks[At] = ht, !0)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L120-L121` → after: `L177-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L177-L181) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L120-L121)

```diff
-       quaternionInterpolateFunctionWithTangents(PP, JP, RP, fP, sP) {
-         return AP.g.Hermite(PP, JP, RP, fP, sP).normalize()
+       takeUnannouncedOutOfGame() {
+         const {
+           announcedOutOfGame: tt
+         } = this.record, pt = mt.h.filter((pt => this.isUnlocked(pt) && !tt.includes(pt)));
+         return this.record.announcedOutOfGame = (0, bt.j)([...tt, ...pt]), pt
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L123-L124` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L183-L185) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L123-L124)

```diff
-       vector3InterpolateFunction(PP, JP, RP) {
-         return AP.s.Lerp(PP, JP, RP)
+       markModePlayed(tt, pt) {
+         const ht = this.qm.getModeKey(tt);
+         return !this.record.modesPlayed.includes(ht) && this.record.modesPlayed.length < bt.b && this.record.modesPlayed.push(ht), this.evaluateDerivedUnlocks(pt)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L126-L127` → after: `L187-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L187-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L187-L196) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L126-L127)

```diff
-       vector3InterpolateFunctionWithTangents(PP, JP, RP, fP, sP) {
-         return AP.s.Hermite(PP, JP, RP, fP, sP)
+       evaluateDerivedUnlocks(tt) {
+         const pt = this.release.shown.globalSet,
+           ht = [];
+         let Lt;
+         do {
+           Lt = ht.length;
+           const At = this.getDerivedCounters();
+           for (const Lt of Rt.z) Object.hasOwn(pt.counters, Lt) && ht.push(...this.unlockTargetsAt(pt, Lt, At[Lt], tt))
+         } while (ht.length > Lt);
+         return ht
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L129-L130` → after: `L198-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L198-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L198-L263) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L129-L130)

```diff
-       vector2InterpolateFunction(PP, JP, RP) {
-         return AP.o.Lerp(PP, JP, RP)
+       getUnlockSteps(tt) {
+         return tt.map((tt => {
+           const pt = this.qm.getDefinition(tt);
+           return {
+             key: tt,
+             unlockedAt: this.record.unlocks[tt],
+             xp: pt ? (0, Rt.ab)(pt) : 0
+           }
+         }))
+       }
+       claimWithoutMeta(tt, pt) {
+         const ht = (0, Lt.k)(tt);
+         return !!(ht && this.isClaimable(tt) && this.isScopeUnlockable(ht.scope)) && (this.record.claims[tt] = pt, !0)
+       }
+       getClaimSteps(tt) {
+         const pt = tt.map((tt => {
+ ... (50 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L132-L133` → after: `L265-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L265-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L265-L308) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L132-L133)

```diff
-       vector2InterpolateFunctionWithTangents(PP, JP, RP, fP, sP) {
-         return AP.o.Hermite(PP, JP, RP, fP, sP)
+     }
+     const Ot = (0, Lt.i)(Rt.db, "modes_played");
+ 
+     function rt(tt) {
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : At.g;
+       const ht = {
+           ...(0, bt.f)(),
+           unlocks: {
+             ...tt.unlocks
+           },
+           claims: {
+             ...tt.claims
+           },
+           counters: {
+             ...tt.counters
+           }
+ ... (28 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L135-L136` → after: `L310-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L310-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L310-L341) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L135-L136)

```diff
-       sizeInterpolateFunction(PP, JP, RP) {
-         return lP.c.Lerp(PP, JP, RP)
+     }
+   },
+   45720: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       AchievementClientState: () => it,
+       achievementClientState: () => It
+     });
+     var Lt = ht(131),
+       Rt = ht(26),
+       At = ht(40227),
+       bt = ht(40956),
+       Ut = ht(40247),
+       Gt = ht(4129),
+       et = ht(45743),
+       kt = ht(45738),
+       mt = ht(45726),
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L138-L139` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L343-L344) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L138-L139)

```diff
-       color3InterpolateFunction(PP, JP, RP) {
-         return fP.c.Lerp(PP, JP, RP)
+       emit(tt) {
+         0 === this.listeners.size ? this.held.push(tt) : this.tell(tt)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L141-L142` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L346-L347) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L141-L142)

```diff
-       color3InterpolateFunctionWithTangents(PP, JP, RP, AP, sP) {
-         return fP.c.Hermite(PP, JP, RP, AP, sP)
+       dropHeld() {
+         this.held = []
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L144-L145` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L349-L350) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L144-L145)

```diff
-       color4InterpolateFunction(PP, JP, RP) {
-         return fP.g.Lerp(PP, JP, RP)
+       tell(tt) {
+         for (const pt of this.listeners) pt(tt)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L147-L148` → after: `L352-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L352-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L352-L356) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L147-L148)

```diff
-       color4InterpolateFunctionWithTangents(PP, JP, RP, AP, sP) {
-         return fP.g.Hermite(PP, JP, RP, AP, sP)
+     }
+     class it {
+       constructor(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : At.g;
+         this.sender = tt, this.qm = pt, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Kt, this.backfills = new Kt, this.claimed = new Kt, this.announced = new Set, this.snapshot = this.buildSnapshot(qt())
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L150-L151` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L358-L359) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L150-L151)

```diff
-       _getKeyValue(PP) {
-         return "function" === typeof PP ? PP() : PP
+       getSnapshot() {
+         return this.snapshot
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L153-L154` → after: `L361-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L361-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L361-L364) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L153-L154)

```diff
-       evaluate(PP) {
-         return LP.key = 0, this._interpolate(PP, LP)
+       subscribe(tt) {
+         return this.listeners.add(tt), () => {
+           this.listeners.delete(tt)
+         }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L156-L168` → after: `L366-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L366-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L366-L401) · [Before (L156-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L156-L168)

```diff
-       _interpolate(PP, JP) {
-         let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (JP.nP === HP.ANIMATIONLOOPMODE_CONSTANT && JP.repeatCount > 0) return JP.highLimitValue.clone ? JP.highLimitValue.clone() : JP.highLimitValue;
-         const AP = this._keys;
-         let fP;
-         if (this._coreAnimation) fP = this._coreAnimation._key;
-         else {
-           const sP = AP.length;
-           for (fP = JP.key; fP >= 0 && PP < AP[fP].frame;) --fP;
-           for (; fP + 1 <= sP - 1 && PP >= AP[fP + 1].frame;) ++fP;
-           if (JP.key = fP, fP < 0) return RP ? void 0 : this._getKeyValue(AP[0].value);
-           if (fP + 1 > sP - 1) return RP ? void 0 : this._getKeyValue(AP[sP - 1].value);
-           this._key = fP
+       onUnlock(tt) {
+         return this.unlocks.subscribe(tt)
+       }
+       onBackfill(tt) {
+         return this.backfills.subscribe(tt)
+       }
+       onClaimed(tt) {
+         return this.claimed.subscribe(tt)
+       }
+       setRequestSender(tt) {
+         const pt = this.sender;
+         return this.sender = tt, pt
+       }
+       applyServerMessage(tt) {
+         const pt = (0, bt.f)(tt);
+         pt && this.apply(pt)
+ ... (20 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L170-L268` → after: `L403-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L403-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L403-L427) · [Before (L170-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L170-L268)

```diff
-         const sP = AP[fP],
-           SP = AP[fP + 1];
-         if (RP && (PP === sP.frame || PP === SP.frame)) return;
-         const GP = this._getKeyValue(sP.value),
-           lP = this._getKeyValue(SP.value);
-         if (1 === sP.interpolation) return SP.frame > PP ? GP : lP;
-         const wP = void 0 !== sP.outTangent && void 0 !== SP.inTangent,
-           IP = SP.frame - sP.frame;
-         let gP = (PP - sP.frame) / IP;
-         const LP = sP.easingFunction || this.getEasingFunction();
-         switch (LP && (gP = LP.ease(gP)), this.dataType) {
-           case HP.ANIMATIONTYPE_FLOAT: {
-             const PP = wP ? this.floatInterpolateFunctionWithTangents(GP, sP.outTangent * IP, lP, SP.inTangent * IP, gP) : this.floatInterpolateFunction(GP, lP, gP);
-             switch (JP.nP) {
-               case HP.ANIMATIONLOOPMODE_CYCLE:
-               case HP.ANIMATIONLOOPMODE_CONSTANT:
- ... (83 more removed lines; see GitHub link above)
+         return ht
+       }
+       claimAll(tt) {
+         const pt = this.snapshot.claimable.filter((pt => {
+           var ht;
+           return null === tt || (null === (ht = (0, Gt.k)(pt)) || void 0 === ht ? void 0 : ht.scope) === tt
+         }));
+         return pt.length > 0 && this.sendShown({
+           achKind: "claimAll",
+           achScope: tt
+         }, this.withClaimed(pt))
+       }
+       sendShown(tt, pt) {
+         const ht = this.snapshot;
+         return this.snapshot = pt, this.notify(), !!this.sender.send(tt) || (this.snapshot === pt && (this.snapshot = ht, this.notify()), !1)
+       }
+ ... (9 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L270-L279` → after: `L429-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L429-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L429-L447) · [Before (L270-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L270-L279)

```diff
-           case HP.ANIMATIONTYPE_MATRIX:
-             switch (JP.nP) {
-               case HP.ANIMATIONLOOPMODE_CYCLE:
-               case HP.ANIMATIONLOOPMODE_CONSTANT:
-               case HP.ANIMATIONLOOPMODE_YOYO:
-                 return HP.AllowMatricesInterpolation ? this.matrixInterpolateFunction(GP, lP, gP, JP.workValue) : GP;
-               case HP.ANIMATIONLOOPMODE_RELATIVE:
-               case HP.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
-                 return GP
-             }
+           case "progress":
+             return this.snapshot = this.buildSnapshot({
+               ...this.snapshot,
+               hasRecord: !0,
+               counters: {
+                 ...this.snapshot.counters,
+                 ...tt.achCounters
+               }
+             }), void this.notify();
+           case "seeded":
+             for (const pt of tt.achKeys) this.announced.add(pt);
+             return void this.backfills.emit({
+               scope: tt.achScope,
+               keys: tt.achKeys
+             });
+           case "levelUp":
+ ... (3 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L281-L294` → after: `L449-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L449-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L449-L460) · [Before (L281-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L281-L294)

```diff
-         return 0
-       }
-       matrixInterpolateFunction(PP, JP, RP, fP) {
-         return HP.AllowMatrixDecomposeForInterpolation ? fP ? (AP.d.DecomposeLerpToRef(PP, JP, RP, fP), fP) : AP.d.DecomposeLerp(PP, JP, RP) : fP ? (AP.d.LerpToRef(PP, JP, RP, fP), fP) : AP.d.Lerp(PP, JP, RP)
-       }
-       clone() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const JP = new HP(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.nP);
-         if (JP.enableBlending = this.enableBlending, JP.blendingSpeed = this.blendingSpeed, this._keys && JP.setKeys(this._keys, !1, PP), this._ranges) {
-           JP._ranges = {};
-           for (const PP in this._ranges) {
-             const RP = this._ranges[PP];
-             RP && (JP._ranges[PP] = RP.clone())
-           }
+       }
+       applyShown(tt) {
+         const pt = !tt;
+         if (pt !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
+           if (this.announced.clear(), pt)
+             for (const tt of [this.unlocks, this.backfills, this.claimed]) tt.dropHeld();
+           this.snapshot = this.buildSnapshot({
+             ...qt(),
+             ...pt ? {
+               hidden: !0
+             } : {}
+           }), this.notify()
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L298-L311` → after: `L463-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L463-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L463-L486) · [Before (L298-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L298-L311)

```diff
-       setKeys(PP) {
-         let JP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = PP;
-         else if (this._keys = PP.slice(0), JP)
-           for (let RP = 0; RP < this._keys.length; RP++) {
-             const PP = this._keys[RP];
-             this._keys[RP] = {
-               frame: PP.frame,
-               value: PP.value.clone ? PP.value.clone() : PP.value,
-               inTangent: PP.inTangent && PP.inTangent.clone ? PP.inTangent.clone() : PP.inTangent,
-               outTangent: PP.outTangent && PP.outTangent.clone ? PP.outTangent.clone() : PP.outTangent,
-               interpolation: PP.interpolation,
-               lockedTangent: PP.lockedTangent,
-               easingFunction: PP.easingFunction
+       applySnapshot(tt) {
+         var pt;
+         const ht = tt.achCreatorSet;
+         for (const Lt of this.announced) Object.hasOwn(tt.achUnlocks, Lt) || this.announced.delete(Lt);
+         this.snapshot = this.buildSnapshot({
+           hasRecord: !0,
+           releasedScopes: null !== (pt = tt.achReleasedScopes) && void 0 !== pt ? pt : [],
+           scopes: tt.achScopes,
+           rewardScopes: tt.achRewardScopes,
+           unlocks: ot(tt.achUnlocks),
+           claims: ot(tt.achClaims),
+           counters: ot(tt.achCounters),
+           companions: ot(tt.achCompanions),
+           showcase: tt.achShowcase,
+           creatorGames: tt.achCreatorGames.map((tt => {
+             let {
+ ... (8 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L314-L318` → after: `L511-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L511-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L511-L518) · [Before (L314-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L314-L318)

```diff
-       }
-       createKeyForFrame(PP) {
-         LP.key = 0;
-         const JP = this._interpolate(PP, LP, !0);
-         if (!JP) return this._keys[LP.key].frame === PP ? LP.key : LP.key + 1;
+         }), this.notify()
+       }
+       applyUnlock(tt) {
+         const {
+           achKey: pt
+         } = tt;
+         if (this.announced.has(pt)) return;
+         this.announced.add(pt);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L320-L354` → after: `L520-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L520-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L520-L576) · [Before (L320-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L320-L354)

```diff
-           frame: PP,
-           value: JP.clone ? JP.clone() : JP
-         };
-         return this._keys.splice(LP.key + 1, 0, RP), LP.key + 1
-       }
-       serialize() {
-         const PP = {};
-         PP.name = this.name, PP.property = this.targetProperty, PP.framePerSecond = this.framePerSecond, PP.dataType = this.dataType, PP.loopBehavior = this.nP, PP.enableBlending = this.enableBlending, PP.blendingSpeed = this.blendingSpeed;
-         const JP = this.dataType;
-         PP.keys = [];
-         const RP = this.getKeys();
-         for (let AP = 0; AP < RP.length; AP++) {
-           const fP = RP[AP],
-             sP = {};
-           switch (sP.frame = fP.frame, JP) {
-             case HP.ANIMATIONTYPE_FLOAT:
- ... (19 more removed lines; see GitHub link above)
+             ...this.snapshot.unlocks,
+             [pt]: tt.achUnlockedAt
+           },
+           Lt = (0, et.e)(this.qm, pt, this.snapshot.showcase),
+           Rt = this.withCreatorGameFirst(pt, tt.achUnlockedAt),
+           At = tt.achWith,
+           bt = null === At ? this.snapshot.companions : {
+             ...this.snapshot.companions,
+             [pt]: At
+           };
+         this.snapshot = this.buildSnapshot({
+           ...this.snapshot,
+           hasRecord: !0,
+           unlocks: ht,
+           showcase: Lt,
+           creatorGames: Rt,
+ ... (41 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L356-L358` → after: `L578-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L578-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L578-L592) · [Before (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L356-L358)

```diff
-       static _UniversalLerp(PP, JP, RP) {
-         const AP = PP.constructor;
-         return AP.Lerp ? AP.Lerp(PP, JP, RP) : AP.Slerp ? AP.Slerp(PP, JP, RP) : PP.toFixed ? PP * (1 - RP) + RP * JP : JP
+     }
+ 
+     function qt() {
+       return {
+         hasRecord: !1,
+         releasedScopes: kt.e.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, Lt.g)(),
+         claims: (0, Lt.g)(),
+         counters: (0, Lt.g)(),
+         showcase: [],
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, Lt.g)()
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L362-L440` → after: `L596-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L596-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L596-L613) · [Before (L362-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L362-L440)

```diff
-     function ZP(PP, JP, RP) {
-       let fP;
-       fP = "object" === typeof JP ? JP : {
-         referenceFrame: JP ?? 0,
-         range: RP,
-         cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
-       };
-       let sP = PP;
-       fP.cloneOriginalAnimation && (sP = PP.clone(), sP.name = fP.clonedAnimationName || sP.name);
-       const SP = sP.getKeys();
-       if (!SP.length) return sP;
-       const GP = fP.referenceFrame && fP.referenceFrame >= 0 ? fP.referenceFrame : 0;
-       let lP = 0;
-       const wP = SP[0];
-       let IP = SP.length - 1;
- ... (63 more removed lines; see GitHub link above)
+     function ot(tt) {
+       const pt = (0, Lt.g)();
+       for (const ht in tt) pt[ht] = tt[ht];
+       return pt
+     }
+     const It = new it(new class {
+       constructor() {
+         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, ft.b.subscribe("connectedGameChanged", (() => {
+           (0, rt.d)().websocketUrl !== this.queuedFor && this.dropQueued()
+         }))
+       }
+       send(tt) {
+         if (null === (0, rt.d)().websocketUrl) return !1;
+         0 === this.queued.length && (this.queuedFor = (0, rt.d)().websocketUrl), this.queued.push(tt);
+         try {
+           this.flush()
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L443-L444` → after: `L617-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L617-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L617-L647) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L443-L444)

```diff
-       return xP && sP.setKeys(xP, !0), sP
-     }
+       dropQueued() {
+         this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
+       }
+       flush() {
+         const tt = Date.now();
+         for (; this.sentAtMs.length > 0 && tt - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
+         for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
+           const pt = this.queued.shift();
+           Ot.gameBridge.send("achievementRequest", pt), this.sentAtMs.push(tt)
+         }
+         this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
+           this.timer = null;
+           try {
+             this.flush()
+           } catch (tt) {
+             this.dropQueued(), console.warn("Dropped achievement requests", tt)
+ ... (15 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L446-L448` → after: `L649-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L649-L650) · [Before (L446-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L446-L448)

```diff
-     function nP(PP, JP, RP, AP) {
-       const fP = new HP(PP + "Animation", PP, RP, JP, HP.ANIMATIONLOOPMODE_CONSTANT);
-       return fP.setEasingFunction(AP), fP
+     function Ut(tt) {
+       return (0, Rt.g)() || Lt.i.includes(tt)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L451-L453` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L653-L655) · [Before (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L451-L453)

```diff
-     function DP(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP) {
-       const gP = HP._PrepareAnimation(PP, RP, AP, fP, sP, SP, GP, lP);
-       return gP ? (JP.YM && (IP = JP.YM()), IP ? IP.beginDirectAnimation(JP, [gP], 0, fP, gP.nP !== HP.ANIMATIONLOOPMODE_CONSTANT, 1, wP) : null) : null
+     function Gt(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, Rt.g)() || (0, Lt.f)(tt, pt, ht)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L456-L459` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L658-L659) · [Before (L456-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L456-L459)

```diff
-     function TP(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP) {
-       const gP = HP._PrepareAnimation(PP, AP, fP, sP, SP, GP, lP, wP);
-       if (!gP) return null;
-       return JP.YM().beginDirectHierarchyAnimation(JP, RP, [gP], 0, sP, 1 === gP.nP, 1, IP)
+     function et(tt, pt) {
+       return pt === bt.db || (0, At.j)(pt) || ("all" === tt || tt.includes(pt)) && Ut(pt)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L462-L464` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L682-L683) · [Before (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L462-L464)

```diff
-     function hP(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
-       const IP = HP._PrepareAnimation(PP, RP, AP, fP, sP, SP, GP, lP);
-       return IP ? (JP.animations.push(IP), JP.YM().beginAnimation(JP, 0, fP, 1 === IP.nP, 1, wP)) : null
+     function Gt(tt) {
+       return (0, Ut.cb)(tt, Number.POSITIVE_INFINITY)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L467-L480` → after: `L686-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L686-L687) · [Before (L467-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L467-L480)

```diff
-     function aP(PP, JP, RP, AP, fP, sP, SP) {
-       let GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-         lP = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
-         wP = arguments.length > 9 ? arguments[9] : void 0;
-       if (SP <= 0) return RP[PP] = JP, GP && GP(), null;
-       const IP = fP * (SP / 1e3);
-       sP.setKeys(wP ?? [{
-         frame: 0,
-         value: RP[PP].clone ? RP[PP].clone() : RP[PP]
-       }, {
-         frame: IP,
-         value: JP
-       }]), RP.animations || (RP.animations = []), RP.animations.push(sP);
-       return AP.beginAnimation(RP, 0, IP, !1, 1, GP ?? void 0, void 0, lP)
+     function et(tt) {
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gt(tt)).reduce(((pt, ht) => pt + (0, Ut.ab)(tt.achievements[ht])), 0)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L483-L484` → after: `L690-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L690-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L690-L694) · [Before (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L483-L484)

```diff
-     function YP(PP, JP) {
-       IP.d.AppendSerializedAnimations(PP, JP)
+     function kt(tt, pt, ht) {
+       return Gt(tt).filter((Lt => {
+         const Rt = tt.achievements[Lt].progress;
+         return (null === Rt || void 0 === Rt ? void 0 : Rt.counter) === pt && Rt.target > ht
+       }))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L488-L524` → after: `L698-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L698-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L698-L703) · [Before (L488-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L488-L524)

```diff
-       const JP = new HP(PP.name, PP.property, PP.framePerSecond, PP.dataType, PP.loopBehavior),
-         RP = PP.dataType,
-         sP = [];
-       let SP, GP;
-       for (PP.enableBlending && (JP.enableBlending = PP.enableBlending), PP.blendingSpeed && (JP.blendingSpeed = PP.blendingSpeed), GP = 0; GP < PP.keys.length; GP++) {
-         const JP = PP.keys[GP];
-         let lP, wP, IP;
-         switch (RP) {
-           case HP.ANIMATIONTYPE_FLOAT:
-             SP = JP.values[0], JP.values.length >= 2 && (lP = JP.values[1]), JP.values.length >= 3 && (wP = JP.values[2]), JP.values.length >= 4 && (IP = JP.values[3]);
-             break;
-           case HP.ANIMATIONTYPE_QUATERNION:
-             if (SP = AP.g.FromArray(JP.values), JP.values.length >= 8) {
-               const PP = AP.g.FromArray(JP.values.slice(4, 8));
-               PP.equals(AP.g.Zero()) || (lP = PP)
-             }
- ... (21 more removed lines; see GitHub link above)
+       const pt = pt => (0, Rt.h)(tt.scope, pt),
+         ht = pt => (0, Rt.h)(tt.scope, pt, "counter");
+       return Object.keys(tt.achievements).every(pt) && Object.keys(tt.counters).every(ht) ? tt : {
+         ...tt,
+         achievements: (0, Lt.j)(tt.achievements, pt),
+         counters: (0, Lt.j)(tt.counters, ht)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L530-L571` → after: `L706-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L706-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L706-L753) · [Before (L530-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L530-L571)

```diff
-     async function WP(PP, JP) {
-       return await new Promise(((RP, AP) => {
-         const fP = new wP.e;
-         fP.addEventListener("readystatechange", (() => {
-           if (4 == fP.readyState)
-             if (200 == fP.status) {
-               let JP = JSON.parse(fP.responseText);
-               if (JP.animations && (JP = JP.animations), JP.length) {
-                 const PP = [];
-                 for (const RP of JP) PP.push(iP(RP));
-                 RP(PP)
-               } else {
-                 const AP = iP(JP);
-                 PP && (AP.name = PP), RP(AP)
-               }
-             } else AP("Unable to load the animation")
- ... (26 more removed lines; see GitHub link above)
+     class Tt {
+       constructor(tt, pt) {
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = tt => (0, At.j)(tt) || null !== this.shown.getAchievementSet(tt), this.isKeyShown = tt => {
+           var pt;
+           const ht = null === (pt = (0, At.k)(tt)) || void 0 === pt ? void 0 : pt.scope;
+           return void 0 !== ht && ((0, At.j)(ht) || null !== this.shown.getDefinition(tt))
+         }, this.isCounterShown = tt => {
+           const pt = (0, At.k)(tt);
+           if (!pt) return !1;
+           if ((0, At.j)(pt.scope)) return !0;
+           const ht = this.shown.getAchievementSet(pt.scope);
+           return null !== ht && Object.hasOwn(ht.counters, pt.name)
+         };
+         const ht = tt.sets.filter((ht => ht !== tt.globalSet && (0, Rt.i)(pt, ht.scope))).map(mt),
+           Lt = function(tt, pt) {
+             const ht = pt.reduce(((tt, pt) => tt + Gt(pt).length), 0),
+ ... (32 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L573-L575` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L755-L756) · [Before (L573-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L573-L575)

```diff
-     HP._UniqueIdGenerator = 0, HP.AllowMatricesInterpolation = !1, HP.AllowMatrixDecomposeForInterpolation = !0, HP.InheritOriginalValueFromActiveAnimations = !1, HP.SnippetUrl = "https://snippet.babylonjs.com", HP.ANIMATIONTYPE_FLOAT = 0, HP.ANIMATIONTYPE_VECTOR3 = 1, HP.ANIMATI … [truncated]
-     const OP = mP;
-     let rP = !1;
+     const Ot = new WeakMap,
+       rt = 16;
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L577-L578` → after: `L758-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L758-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L758-L763) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L577-L578)

```diff
-     function XP() {
-       rP || (rP = !0, HP.Parse = iP, HP.ParseFromFileAsync = WP, HP.ParseFromSnippetAsync = mP, HP.CreateFromSnippetAsync = OP, HP.CreateAnimation = nP, HP.CreateAndStartAnimation = DP, HP.CreateAndStartHierarchyAnimation = TP, HP.CreateMergeAndStartAnimation = hP, HP.MakeAnimati … [truncated]
+     function ft(tt, pt) {
+       const ht = "all" === pt ? "*" : [...pt].sort().join(",");
+       let Lt = Ot.get(tt);
+       Lt || (Lt = new Map, Ot.set(tt, Lt));
+       let Rt = Lt.get(ht);
+       return Rt || (Lt.size >= rt && Lt.clear(), Rt = new Tt(tt, pt), Lt.set(ht, Rt)), Rt
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L581` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L766) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L581)

```diff
-   45614: (PP, JP, RP) => {
+   45743: (tt, pt, ht) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L585-L591` → after: `L770-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L770-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/350.js#L770-L789) · [Before (L585-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/350.js#L585-L591)

```diff
-     class AP {
-       constructor(PP, JP, RP) {
-         this.name = PP, this.from = JP, this.to = RP
-       }
-       clone() {
-         return new AP(this.name, this.from, this.to)
-       }
+     var Lt = ht(4129),
+       Rt = ht(4137);
+ 
+     function At(tt, pt) {
+       var ht, At;
+       const bt = (0, Lt.k)(pt),
+         Ut = bt && tt.getAchievementSet(bt.scope),
+         Gt = null === (ht = tt.getDefinition(pt)) || void 0 === ht || null === (At = ht.progress) || void 0 === At ? void 0 : At.counter;
+       return Ut && void 0 !== Gt ? (0, Rt.X)(Ut, Gt).map((tt => (0, Lt.i)(Ut.scope, tt))) : []
+     }
+ 
+     function bt(tt, pt, ht) {
+       const Lt = tt.indexOf(pt);
+       return Lt >= 0 && Lt < tt.indexOf(ht) ? ht : pt
+     }
+ 
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/351.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/351.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/351.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/351.js#L4-L6)

```diff
-   55260: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       default: () => AP
+   45747: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Bp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L9-L63` → after: `L1860-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1860-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/351.js#L1860-L1958) · [Before (L9-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/351.js#L9-L63)

```diff
-       welcome: RP.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: RP.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: RP.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: RP.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: RP.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: RP.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: RP.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: RP.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: RP.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: RP.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: RP.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: RP.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: RP.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: RP.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: RP.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
-       blocks_placed_10000: RP.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
- ... (39 more removed lines; see GitHub link above)
+         saveShowcase: Ut.b,
+         claim: bt.e
+       },
+       kt = {
+         achAll: !0
+       };
+ 
+     function mt(tt, pt) {
+       const [ht, bt] = (0, Lt.useState)(null), Ut = (0, Lt.useRef)(tt);
+       (0, Lt.useEffect)((() => {
+         Ut.current = tt
+       }), [tt]);
+       const et = (0, Lt.useMemo)((() => {
+         var pt;
+         if (null === tt || void 0 === tt || !tt.achView || !tt.achAll) return null;
+         const Lt = (null === ht || void 0 === ht ? void 0 : ht.over) === tt ? ht : null,
+ ... (83 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/352.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/352.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L4-L5` → after: `L4-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L4-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/352.js#L4-L152) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/352.js#L4-L5)

```diff
-   55576: PP => {
-     PP.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
+   45842: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       BloxdInformation: () => Ot
+     });
+     var Lt = ht(1418),
+       Rt = ht(64),
+       At = ht(97),
+       bt = ht(1762),
+       Ut = ht(781),
+       Gt = ht(1679),
+       et = ht(1504);
+     const kt = (0, Rt.lazy)((() => Promise.all([ht.e(151), ht.e(760)]).then((() => ht(8911))))),
+       mt = (0, Rt.lazy)((() => ht.e(154).then((() => ht(8925)))));
+ 
+     function Tt() {
+       return (0, et.jsxs)("div", {
+ ... (133 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/353.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/353.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575)

#### 1. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L4-L5` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/353.js#L4-L25) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/353.js#L4-L5)

```diff
-   55581: PP => {
-     PP.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
+   45856: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       blankPhotoCode: () => Gt,
+       reportBlankPhoto: () => et
+     });
+     var Lt = ht(2215),
+       Rt = ht(1526),
+       At = ht(97),
+       bt = ht(932),
+       Ut = ht(6247);
+ 
+     function Gt(tt, pt, ht, Lt, Rt) {
+       return `${tt}-${pt}-${null===ht?"noloss":ht>=Lt?"loss_photo":`loss_${(0,Ut.g)(Lt-ht)}`}-${Rt}`
+     }
+ 
+     function et(tt, pt, ht, Ut) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/354.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/354.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L4-L5` → after: `L4-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L4-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/354.js#L4-L628) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/354.js#L4-L5)

```diff
-   55587: PP => {
-     PP.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
+   45890: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => ot,
+       e: () => Wt,
+       i: () => Kt,
+       k: () => it,
+       m: () => Tt,
+       o: () => ft,
+       r: () => rt,
+       t: () => Ot
+     });
+     var Lt = ht(41225),
+       Rt = ht(41329),
+       At = ht(41267),
+       bt = ht(45897),
+       Ut = ht(45047),
+ ... (609 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/355.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/355.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L4-L5` → after: `L4-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L4-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/355.js#L4-L64) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/355.js#L4-L5)

```diff
-   55593: PP => {
-     PP.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
+   55356: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       default: () => Lt
+     });
+     const Lt = {
+       welcome: ht.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: ht.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: ht.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: ht.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: ht.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: ht.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: ht.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: ht.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: ht.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: ht.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: ht.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+ ... (45 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/356.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/356.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/356.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/356.js#L4-L5)

```diff
-   55601: PP => {
-     PP.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
+   55672: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/357.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/357.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/357.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/357.js#L4-L5)

```diff
-   55606: PP => {
-     PP.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
+   55675: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/358.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/358.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872)

#### 1. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/358.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/358.js#L4-L5)

```diff
-   55612: PP => {
-     PP.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   55683: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/359.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/359.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122)

#### 1. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/359.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/359.js#L4-L5)

```diff
-   55616: PP => {
-     PP.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
+   55686: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/360.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/360.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/360.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/360.js#L4-L5)

```diff
-   55622: PP => {
-     PP.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
+   55692: tt => {
+     tt.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
```
