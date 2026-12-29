# Changed — Bundle Modifications Report (Part 011 / 093)

- **Updated at**: `2026-12-30T00:03 JST`
- **Part**: `11 / 93` (**335** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 010](part-010.md) · [Part 012 →](part-012.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/129.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/129.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c)

#### 56. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2225-L2231` → after: `L18766-L18780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18766-L18780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18766-L18780) · [Before (L2225-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2225-L2231)

```diff
-     async function oZ(ZZ, fZ, QZ, aZ, sZ) {
-       !0 === await IZ.NotificationProvider.showPromptPopup({
-         icon: fZ,
-         title: QZ,
-         confirmText: aZ,
-         cancelText: ZZ("general:cancel")
-       }).getResult() && (0, vZ.navigatePreserveSearch)((0, uZ.v)((0, pZ.c)(sZ), "manage"))
+     update(kk) {
+       var ek;
+       this.state = {
+         ...this.state,
+         ...kk
+       };
+       const Ck = JSON.stringify(this.state);
+       var Xk;
+       if (null === (ek = this.session) || void 0 === ek || ek.setItem(Pk, Ck), this.state.remember && this.state.keys.length > 0) null === (Xk = this.local) || void 0 === Xk || Xk.setItem(Pk, Ck), this.ownsRemembered = !0;
+       else if (this.ownsRemembered) {
+         var Sk, Tk;
+         if (0 === this.state.keys.length) null === (Tk = this.local) || void 0 === Tk || Tk.setItem(Pk, JSON.stringify(xk));
+         null === (Sk = this.local) || void 0 === Sk || Sk.removeItem(Pk), this.ownsRemembered = !1
+       }
+       this.notify()
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2233` → after: `L18782-L18786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18782-L18786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18782-L18786) · [Before (L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2233)

```diff
-     async function nZ(ZZ) {
+     read(kk) {
+       const ek = null === kk || void 0 === kk ? void 0 : kk.getItem(Pk);
+       return ek ? this.parse(ek) : null
+     }
+     parse(kk) {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2235` → after: `L18788-L18792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18788-L18792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18788-L18792) · [Before (L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2235)

```diff
-         return await gZ.c.getGame(await CZ.userContextManager.getCurrentUserContext(), ZZ, !0)
+         const ek = {
+           ...xk,
+           ...JSON.parse(kk)
+         };
+         return Array.isArray(ek.keys) && ek.keys.every(Ak) ? ek : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2237` → after: `L18794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18794) · [Before (L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2237)

```diff
-         return (0, gZ.e)(fZ) || console.error(`Failed to get game ${ZZ}`, fZ), null
+         return console.warn("AI Helper: saved keys couldn't be read", ek instanceof Error ? ek.name : "error"), null
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2241-L2248` → after: `L18799-L18823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18799-L18823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18799-L18823) · [Before (L2241-L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2241-L2248)

```diff
-     function JZ(ZZ, fZ, QZ) {
-       IZ.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: fZ,
-         subtitle: QZ,
-         confirmText: ZZ("general:ok"),
-         cancelText: ""
-       })
+   function Rk() {
+     const kk = function() {
+         const [kk, ek] = (0, Xk.useState)(Uk.getState);
+         return (0, Xk.useEffect)((() => (ek(Uk.getState()), Uk.subscribe((() => {
+           ek(Uk.getState())
+         })))), []), kk
+       }(),
+       ek = Uk.activeKey();
+     return {
+       ...kk,
+       active: ek,
+       isSelected: Ck => {
+         return (Xk = ek ? kk.selected : null) === (Sk = Ck) || null !== Xk && null !== Sk && Xk.keyId === Sk.keyId && Xk.modelId === Sk.modelId;
+         var Xk, Sk
+       },
+       select: kk => {
+ ... (9 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2250-L2253` → after: `L18825-L18839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18825-L18839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18825-L18839) · [Before (L2250-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2250-L2253)

```diff
-   },
-   8405: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return `#${[0,1,2].map((fZ=>Math.round(Math.min(255,Math.max(0,ZZ[fZ]))).toString(16).padStart(2,"0"))).join("")}`
+   }
+   async function lk(kk, ek) {
+     var Ck;
+     let {
+       provider: Xk,
+       key: Sk,
+       baseUrl: wk,
+       modelName: ik
+     } = kk;
+     const Gk = null !== (Ck = null === ik || void 0 === ik ? void 0 : ik.trim()) && void 0 !== Ck ? Ck : "";
+     let Vk = [];
+     try {
+       Vk = (await uk(Xk, Sk, wk).check(ek)).models
+     } catch (Yk) {
+       if (!("custom" === Xk && Yk instanceof Tk.b && ("failed" === Yk.problem || "noModel" === Yk.problem))) throw Yk
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2255-L2257` → after: `L18841-L18888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18841-L18888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18841-L18888) · [Before (L2255-L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2255-L2257)

```diff
- 
-     function sZ(ZZ) {
-       return [parseInt(ZZ.slice(1, 3), 16), parseInt(ZZ.slice(3, 5), 16), parseInt(ZZ.slice(5, 7), 16)]
+     if (null !== ek && void 0 !== ek && ek.aborted) throw new DOMException("The AI key test was stopped", "AbortError");
+     return "" !== Gk ? [{
+       ...(0, Kk.g)(Xk, Gk, Vk),
+       typed: !0
+     }] : (0, Kk.i)(Xk, Vk)
+   }
+   "undefined" !== typeof window && window.addEventListener("storage", (kk => {
+     kk.storageArea === yk("localStorage") && kk.key === Pk && Uk.otherTabChanged(kk.newValue)
+   }));
+   const pk = 2e4;
+   async function nk(kk, ek) {
+     let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+     const Xk = uk(kk.provider, kk.key, kk.baseUrl);
+     let Sk = {
+       ...Ck,
+       callFormat: kk.model.callFormat,
+ ... (32 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2259-L2275` → after: `L18890-L18902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18890-L18902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18890-L18902) · [Before (L2259-L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2259-L2275)

```diff
-     QZ.d(fZ, {
-       b: () => sZ,
-       d: () => aZ
-     })
-   },
-   13572: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => GZ,
-       d: () => rZ,
-       g: () => pZ,
-       i: () => gZ,
-       m: () => IZ,
-       p: () => KZ,
-       s: () => CZ
-     });
-     var aZ = QZ(913),
- ... (1 more removed lines; see GitHub link above)
+     var Vk, Yk, dk
+   }
+ }, 10370: (kk, ek, Ck) => {
+   Ck.d(ek, {
+     b: () => dk,
+     d: () => wk,
+     g: () => ik
+   });
+   Ck(10361);
+   var Xk = Ck(62),
+     Sk = Ck(8567),
+     Tk = Ck(1402);
+   const wk = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2277-L2279` → after: `L18904-L18906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18904-L18906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18904-L18906) · [Before (L2277-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2277-L2279)

```diff
-     function GZ(ZZ) {
-       return pZ(ZZ) === aZ.d.gameOrPluginOnPlayerAuthRejected.code
-     }
+   function ik(kk, ek) {
+     return kk === ek ? kk : `${kk} (${ek})`
+   }
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2281-L2282` → after: `L18908-L18920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18908-L18920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18908-L18920) · [Before (L2281-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2281-L2282)

```diff
-     function pZ(ZZ) {
-       return "object" === typeof ZZ && null !== ZZ ? ZZ.code : void 0
+   function Gk(kk) {
+     const ek = [];
+     let Ck = 0;
+     for (const Xk of kk.matchAll(wk)) {
+       Xk.index > Ck && ek.push(kk.slice(Ck, Xk.index));
+       const [, Sk, wk, Gk, Vk, Yk, dk] = Xk;
+       void 0 !== Sk ? ek.push(ik(Sk, wk)) : void 0 !== Gk || void 0 !== Vk ? ek.push((0, Tk.jsx)("strong", {
+         children: null !== Gk && void 0 !== Gk ? Gk : Vk
+       }, Xk.index)) : void 0 !== Yk ? ek.push((0, Tk.jsx)("em", {
+         children: Yk
+       }, Xk.index)) : ek.push((0, Tk.jsx)("code", {
+         children: dk
+       }, Xk.index)), Ck = Xk.index + Xk[0].length
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2284` → after: `L18922-L18923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18922-L18923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18922-L18923) · [Before (L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2284)

```diff
-     const yZ = new Set([aZ.d.failedConnectionArgs.code, aZ.d.failedConnectionArgs2.code, aZ.d.failedConnectionArgs4.code, aZ.d.failedConnectionArgs5.code]);
+     return Ck < kk.length && ek.push(kk.slice(Ck)), ek
+   }
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2286-L2289` → after: `L18925-L18936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18925-L18936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18925-L18936) · [Before (L2286-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2286-L2289)

```diff
-     function rZ(ZZ) {
-       return "refused" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.at) && yZ.has(ZZ.code)
-     }
-     let NZ = 0;
+   function Vk(kk, ek) {
+     let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+     const Xk = kk.map(((kk, ek) => (0, Tk.jsxs)("li", {
+       children: [Gk(kk.text), kk.children.length > 0 && Vk(kk.children, !1)]
+     }, ek)));
+     return ek ? (0, Tk.jsx)("ol", {
+       start: Ck,
+       children: Xk
+     }) : (0, Tk.jsx)("ul", {
+       children: Xk
+     })
+   }
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2291-L2292` → after: `L18938-L18985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18938-L18985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18938-L18985) · [Before (L2291-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2291-L2292)

```diff
-     function gZ() {
-       return NZ++, 1 === NZ ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+   function Yk(kk, ek) {
+     switch (kk.kind) {
+       case "heading":
+         return kk.level <= 2 ? (0, Tk.jsx)("h3", {
+           children: Gk(kk.text)
+         }, ek) : (0, Tk.jsx)("h4", {
+           children: Gk(kk.text)
+         }, ek);
+       case "paragraph":
+         return (0, Tk.jsx)("p", {
+           children: Gk(kk.text)
+         }, ek);
+       case "list":
+         return (0, Tk.jsx)(Xk.Fragment, {
+           children: Vk(kk.items, kk.ordered)
+         }, ek);
+ ... (32 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2295-L2298` → after: `L18989-L19021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18989-L19021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L18989-L19021) · [Before (L2295-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2295-L2298)

```diff
-     function IZ(ZZ) {
-       var fZ;
-       return null !== (fZ = Object.keys(sZ.d).find((fZ => sZ.d[fZ] === ZZ))) && void 0 !== fZ ? fZ : null
-     }
+   function dk(kk) {
+     let {
+       markdown: ek
+     } = kk, Ck = 0;
+     return (0, Tk.jsx)("div", {
+       className: "StudioAiAnswerText",
+       children: (0, Sk.z)(ek).map(((kk, ek) => {
+         if ("list" !== kk.kind || !kk.ordered) return Ck = 0, Yk(kk, ek);
+         const Sk = Ck + 1;
+         return Ck += kk.items.length, (0, Tk.jsx)(Xk.Fragment, {
+           children: Vk(kk.items, !0, Sk)
+         }, ek)
+       }))
+     })
+   }
+ }, 8635: (kk, ek, Ck) => {
+ ... (17 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2300-L2315` → after: `L19023-L19025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR19023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L19023-L19025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L19023-L19025) · [Before (L2300-L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2300-L2315)

```diff
-     function CZ(ZZ) {
-       return "notWhitelisted" === ZZ ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const KZ = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
-     }
-   },
-   13785: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ
-     });
-     let aZ = null,
-       sZ = null;
+   function ik(kk, ek) {
+     return `${kk.url}${encodeURIComponent(ek.toWellFormed())}`
+   }
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2317-L2320` → after: `L19027-L19034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR19027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L19027-L19034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L19027-L19034) · [Before (L2317-L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2317-L2320)

```diff
-     function GZ() {
-       return aZ ??= Promise.all([QZ.e(308), QZ.e(1)]).then((() => QZ(45027))).then((ZZ => (sZ = ZZ, ZZ)), (ZZ => {
-         throw aZ = null, ZZ
-       })), aZ
+   function Gk(kk) {
+     const ek = ik(Sk, kk);
+     return ek.length <= 3e4 ? {
+       url: ek,
+       sendsPrompt: !0
+     } : {
+       url: new URL(Sk.url).origin,
+       sendsPrompt: !1
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2322-L2374` → after: `L19036-L19040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR19036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L19036-L19040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L19036-L19040) · [Before (L2322-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2322-L2374)

```diff
-   },
-   13819: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => sZ,
-       e: () => aZ
-     });
-     const aZ = "skyblockSkills",
-       sZ = "skills_test_gym"
-   },
-   8518: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       B: () => NZ,
-       d: () => pZ,
-       e: () => sZ,
-       g: () => IZ,
-       i: () => CZ,
- ... (37 more removed lines; see GitHub link above)
+   }
+ }, 8639: (kk, ek, Ck) => {
+   function Xk(kk) {
+     return `#${[0,1,2].map((ek=>Math.round(Math.min(255,Math.max(0,kk[ek]))).toString(16).padStart(2,"0"))).join("")}`
+   }
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2376-L2378` → after: `L19042-L19062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR19042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L19042-L19062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L19042-L19062) · [Before (L2376-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2376-L2378)

```diff
-     function vZ(ZZ) {
-       return gZ.includes(ZZ)
-     }
+   function Sk(kk) {
+     return [parseInt(kk.slice(1, 3), 16), parseInt(kk.slice(3, 5), 16), parseInt(kk.slice(5, 7), 16)]
+   }
+   Ck.d(ek, {
+     b: () => Sk,
+     e: () => Xk
+   })
+ }, 55677: (kk, ek, Ck) => {
+   Ck.d(ek, {
+     e: () => Yk,
+     g: () => ik,
+     i: () => Sk,
+     m: () => Xk,
+     o: () => Vk
+   });
+   const Xk = 10,
+ ... (5 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2380-L2407` → after: `L19064-L19066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR19064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L19064-L19066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/129.js#L19064-L19066) · [Before (L2380-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/129.js#L2380-L2407)

```diff
-     function uZ(ZZ) {
-       return IZ.includes(ZZ)
-     }
-     const qZ = ["global", "perLobby", "none"]
-   },
-   13791: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
-   },
-   13799: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJg … [truncated]
-   },
-   13804: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9 … [truncated]
-   },
-   9991: ZZ => {
-     ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
- ... (12 more removed lines; see GitHub link above)
+   function Vk(kk) {
+     var ek, Ck, Xk, Sk, Vk, Yk, dk;
+     return kk.messages.length > wk || kk.messages.some((kk => kk.content.length > ik)) || (null !== (ek = null === (Ck = kk.toolsJson) || void 0 === Ck ? void 0 : Ck.length) && void 0 !== ek ? ek : 0) > Gk || (null !== (Xk = null === (Sk = kk.request) || void 0 === Sk ? void 0 :  … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/130.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/130.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [130];
+ export const ids = [130, 150];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L4)

```diff
-   10621: (ZZ, fZ, QZ) => {
+   14095: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L6-L10)

```diff
-       b: () => uZ,
-       e: () => qZ,
-       h: () => oZ,
-       i: () => vZ,
-       j: () => zZ
+       e: () => yk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L8-L10) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L12)

```diff
-     var aZ = QZ(1360),
+     var Xk = Ck(1579),
+       Sk = Ck(1359),
+       Tk = Ck(1363),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L14-L22` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L12-L24) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L14-L22)

```diff
-       GZ = QZ(1509),
-       pZ = QZ(2696),
-       yZ = QZ(1829),
-       rZ = QZ(4500),
-       NZ = QZ(2593),
-       gZ = QZ(10630),
-       IZ = QZ(10635),
-       CZ = QZ(10638),
-       KZ = QZ(1395);
+       ik = Ck(62),
+       Gk = Ck(2058),
+       Vk = Ck(5607),
+       Yk = Ck(1510),
+       dk = Ck(4277),
+       uk = Ck(2019),
+       Kk = Ck(5535),
+       Qk = Ck(5236),
+       Jk = Ck(5670),
+       Pk = Ck(1414),
+       xk = Ck(1402);
+     const ck = 15e3,
+       Ak = 2500;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L27-L28` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L29-L31) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L27-L28)

```diff
-         report: QZ,
-         group: aZ
+         eventName: Ck,
+         inPlace: Tk = !1,
+         children: yk
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L30-L38` → after: `L33-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L33-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L33-L241) · [Before (L30-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L30-L38)

```diff
-       const sZ = null === (fZ = QZ.teamLabels) || void 0 === fZ ? void 0 : fZ[aZ.team];
-       return (0, KZ.jsxs)("span", {
-         className: "PostMatchTeamName SmallTextBold",
-         style: {
-           "--teamColour": null === aZ.colour ? void 0 : (0, CZ.b)(aZ.colour)
-         },
-         children: [void 0 !== sZ && (0, KZ.jsx)(NZ.c, {
-           text: sZ
-         }), void 0 === sZ && aZ.team]
+       const {
+         t: Rk
+       } = (0, Yk.D)(), lk = Sk.g[Ck], [pk, nk] = (0, ik.useState)((() => Date.now() >= lk.endsAt.getTime())), [fk, Zk] = (0, ik.useState)("overall"), ak = function(kk, ek) {
+         const {
+           userContext: Ck,
+           isUserContextUpdating: Xk
+         } = (0, Pk.b)(), Sk = `${kk}:${ek}`, [Tk, wk] = (0, ik.useState)({
+           requestKey: Sk,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, ik.useEffect)((() => {
+           if (Xk) return;
+           let Tk, ik = !1;
+           const Vk = async () => {
+ ... (193 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L44` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L247-L248) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L44)

```diff
-         row: fZ
+         event: ek,
+         progress: Ck
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L48-L52` → after: `L252-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L252-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L252-L290) · [Before (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L48-L52)

```diff
-       } = (0, GZ.J)();
-       return fZ.isMvp || fZ.isSvp ? (0, KZ.jsx)("span", {
-         className: sZ()("PostMatchTag", fZ.isMvp ? "Tag-mvp" : "Tag-svp"),
-         children: QZ(fZ.isMvp ? "postMatch:mvp" : "postMatch:svp")
-       }) : null
+       } = (0, Yk.D)(), Sk = null !== Ck && ek.prizeGoals.some(((kk, ek) => Ck[ek] >= kk.target));
+       let Tk = 1 === ek.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return Sk && (Tk = "gameEvents:prizeEarned"), (0, xk.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, xk.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: Xk(Tk)
+         }), (0, xk.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: ek.prizeGoals.map(((kk, ek) => {
+             const Sk = null === Ck ? null : Math.min(Ck[ek], kk.target);
+             return (0, xk.jsxs)(ik.Fragment, {
+               children: [ek > 0 && (0, xk.jsx)("div", {
+                 className: "GameEventPanelGoalsOr",
+                 children: Xk("gameEvents:goalsOr")
+               }), (0, xk.jsxs)("div", {
+ ... (23 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L57` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L333) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L57)

```diff
-         row: fZ
+         gameNameWithVariation: ek
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L59-L64` → after: `L335-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L335-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L335-L425) · [Before (L59-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L59-L64)

```diff
-       const {
-         t: QZ
-       } = (0, GZ.J)();
-       return !0 !== fZ.left ? null : (0, KZ.jsx)("span", {
-         className: "PostMatchTag Tag-left",
-         children: QZ("postMatch:left")
+       const Ck = (0, qk.z)(ek),
+         [Xk, Sk] = (0, xk.useState)(null);
+       if ((0, xk.useEffect)((() => {
+           if (!Ck) return;
+           let kk = !0;
+           return Promise.all([(0, bk.f)(Ck), (0, Mk.g)()]).then((ek => {
+             let [Ck] = ek;
+             kk && Sk(Ck)
+           })).catch((kk => {
+             console.error(`Failed to load the page copy for ${Ck.name}`, kk)
+           })), () => {
+             kk = !1
+           }
+         }), [Ck]), !Ck || !Xk || Xk.name !== Ck.name) return null;
+       const Tk = (0, bk.e)(Xk),
+         wk = new Set((0, rk.d)((0, jk.o)()).map((kk => (0, qk.q)(kk)))),
+ ... (75 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L70` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L596) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L70)

```diff
-         row: fZ
+         icon: ek
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L72-L78` → after: `L598-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L598-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L598-L602) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L72-L78)

```diff
-       const {
-         t: QZ
-       } = (0, GZ.J)();
-       return fZ.isViewer ? (0, KZ.jsx)("span", {
-         className: "PostMatchTag Tag-you",
-         children: QZ("postMatch:you")
-       }) : null
+       return Object.hasOwn(Ve, ek) ? (0, zk.jsx)(Je, {
+         icon: ek
+       }, ek) : (0, zk.jsx)(Pe, {
+         url: Ge[ek]
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L84-L85` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L607) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L84-L85)

```diff
-         view: fZ,
-         lobbyOutfits: QZ
+         icon: ek
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L87-L109` → after: `L609-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L609-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L609-L642) · [Before (L87-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L87-L109)

```diff
-       const aZ = fZ.groups.flatMap((ZZ => {
-         if (fZ.report.teams || ZZ.rows.length <= hZ) return [{
-           key: ZZ.team,
-           group: ZZ
-         }];
-         const QZ = Math.ceil(ZZ.rows.length / 2);
-         return [{
-           key: `${ZZ.team}-1`,
-           group: {
-             ...ZZ,
-             rows: ZZ.rows.slice(0, QZ)
-           }
-         }, {
-           key: `${ZZ.team}-2`,
-           group: {
-             ...ZZ,
- ... (7 more removed lines; see GitHub link above)
+       const [Ck, Xk] = (0, xk.useState)(null), [Sk, Tk] = (0, xk.useState)(!1);
+       return (0, xk.useEffect)((() => {
+         let kk = !0;
+         return function(kk) {
+           let ek = ue.get(kk);
+           return void 0 === ek && (ek = (0, Bk.e)().then((ek => {
+             let {
+               drawBlockIcon: Ck
+             } = ek;
+             return Ck(kk, Ye, de, (() => Ve[kk]))
+           })).then((kk => kk.toDataURL())), ue.set(kk, ek), ek.catch((() => {
+             ue.delete(kk)
+           }))), ek
+         }(ek).then((ek => {
+           kk && Xk(ek)
+         }), (Ck => {
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L111-L115` → after: `L644-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L644-L647) · [Before (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L111-L115)

```diff
-         children: aZ.map((ZZ => (0, KZ.jsx)(nZ, {
-           view: fZ,
-           group: ZZ.group,
-           lobbyOutfits: QZ
-         }, ZZ.key)))
+         style: void 0 === ek ? void 0 : {
+           backgroundImage: `url("${ek}")`
+         },
+         "aria-hidden": "true"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L122-L124` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L653-L654) · [Before (L122-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L122-L124)

```diff
-         view: QZ,
-         group: aZ,
-         lobbyOutfits: NZ
+         name: ek,
+         color: Ck
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L126-L133` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L656-L659) · [Before (L126-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L126-L133)

```diff
-       const {
-         t: CZ
-       } = (0, GZ.J)(), hZ = (0, pZ.d)("players", gZ.b), oZ = NZ ? hZ : gZ.b, {
-         columns: nZ
-       } = QZ.report, JZ = !QZ.report.teams;
-       return (0, KZ.jsxs)("table", {
-         className: sZ()("PostMatchTable", {
-           Won: aZ.won
+       const Xk = ek === Ke;
+       return (0, zk.jsx)("span", {
+         className: Jk()("RankedTierName", {
+           RankedTierNameTop: Xk
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L135-L136` → after: `L661-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L661-L662) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L135-L136)

```diff
-         style: {
-           "--teamColour": null !== (fZ = aZ.colour) && void 0 !== fZ ? fZ : void 0
+         style: Xk ? void 0 : {
+           color: (0, Nk.g)(Ck)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L138-L148` → after: `L664-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L664-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L664-L696) · [Before (L138-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L138-L148)

```diff
-         children: [(0, KZ.jsx)("thead", {
-           children: (0, KZ.jsxs)("tr", {
-             children: [(0, KZ.jsxs)("th", {
-               className: "PostMatchTableName",
-               children: [JZ && CZ("postMatch:player"), !JZ && (0, KZ.jsxs)("span", {
-                 className: "PostMatchTableTeam",
-                 children: [(0, KZ.jsx)(vZ, {
-                   report: QZ.report,
-                   group: aZ
-                 }), aZ.won && (0, KZ.jsx)(yZ.d, {
-                   name: "trophy"
+         children: ek
+       })
+     }
+     var ce = Ck(1874),
+       Ae = Ck(1618);
+ 
+     function ye(kk) {
+       let {
+         min: ek,
+         max: Ck
+       } = kk;
+       return Ck === 1 / 0 ? `${ek}+` : `${ek}\u2013${Ck-1}`
+     }
+ 
+     function Ue() {
+       const {
+ ... (17 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L155-L186` → after: `L699-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L699-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L699-L726) · [Before (L155-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L155-L186)

```diff
-             }, ZZ.key)))]
-           })
-         }), (0, KZ.jsx)("tbody", {
-           children: aZ.rows.map((ZZ => {
-             const fZ = (0, gZ.n)(ZZ, oZ.byId);
-             return (0, KZ.jsxs)("tr", {
-               className: sZ()({
-                 IsLocal: ZZ.isLocal,
-                 Won: ZZ.won,
-                 Left: !0 === ZZ.left
-               }),
-               children: [(0, KZ.jsx)("td", {
-                 className: "PostMatchTableName",
-                 children: (0, KZ.jsxs)("div", {
-                   className: "PostMatchTablePlayer",
-                   children: [JZ && (0, KZ.jsx)("span", {
- ... (16 more removed lines; see GitHub link above)
+             }), (0, zk.jsx)("tbody", {
+               children: tk().reverse().map((kk => (0, zk.jsxs)("tr", {
+                 children: [(0, zk.jsx)("th", {
+                   scope: "row",
+                   children: (0, zk.jsxs)("div", {
+                     className: "RankGuideRank",
+                     children: [(0, zk.jsx)(Qe, {
+                       icon: kk.icon
+                     }), (0, zk.jsx)(xe, {
+                       name: kk.name,
+                       color: kk.color
+                     })]
+                   })
+                 }), (0, zk.jsxs)("td", {
+                   children: [(0, zk.jsx)("div", {
+                     className: "RankGuideRange",
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L188-L196` → after: `L728-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L728-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L728-L731) · [Before (L188-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L188-L196)

```diff
-                 })
-               }), nZ.map((fZ => {
-                 var QZ;
-                 return (0, KZ.jsx)("td", {
-                   children: null !== (QZ = ZZ.stats[fZ.key]) && void 0 !== QZ ? QZ : 0
-                 }, fZ.key)
-               }))]
-             }, ZZ.index)
-           }))
+                 })]
+               }, kk.name)))
+             })]
+           })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L200-L208` → after: `L735-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L735-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L735-L747) · [Before (L200-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L200-L208)

```diff
-   },
-   10635: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => rZ
-     });
-     var aZ = QZ(1829),
-       sZ = QZ(2820),
-       GZ = QZ(2593),
-       pZ = QZ(1395);
+     let Re = !1;
+ 
+     function le() {
+       if (Re) return;
+       Re = !0;
+       ce.NotificationProvider.showCustomPopup({
+         body: (0, zk.jsx)(Ue, {}),
+         middleScreenPopupClassName: "RankGuidePopup"
+       }).getResult().then((() => {
+         Re = !1
+       }))
+     }
+     const pe = Ik();
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L211-L224` → after: `L750-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L750-L756) · [Before (L211-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L211-L224)

```diff
-       let {
-         column: fZ
-       } = ZZ;
-       const QZ = fZ.icon;
-       return void 0 === QZ ? null : "item" in QZ ? (0, pZ.jsx)("span", {
-         className: "PostMatchStatIcon PostMatchItemIcon",
-         children: (0, pZ.jsx)(sZ.d, {
-           itemName: QZ.item,
-           amount: 0
-         })
-       }) : (0, pZ.jsx)(aZ.d, {
-         className: "PostMatchStatIcon",
-         name: QZ.icon
-       })
+       return `rankedStandingLines:${kk}`
+     }
+ 
+     function fe(kk, ek) {
+       try {
+         localStorage.setItem(ne(kk), String(ek))
+       } catch {}
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L229` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L762) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L229)

```diff
-         column: fZ
+         standing: Ck
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L232-L234` → after: `L773-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L773-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L773-L776) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L232-L234)

```diff
-         className: "PostMatchStatLabel",
-         children: [(0, pZ.jsx)(yZ, {
-           column: fZ
+         className: "RankedStanding",
+         children: [(0, zk.jsx)(gk.c, {
+           name: "pc" === Ck.inputClass ? "desktop" : "mobile-screen-button",
+           className: "RankedStandingDevice"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L236-L239` → after: `L778-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L778-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L778-L789) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L236-L239)

```diff
-           className: "PostMatchStatName",
-           children: (0, pZ.jsx)(GZ.c, {
-             text: fZ.label
-           })
+           className: "RankedStandingDeviceName",
+           children: "pc" === Ck.inputClass ? Xk("homePage:rankedOnPc") : Xk("homePage:rankedOnPhone")
+         }), Sk && (0, zk.jsx)(Qe, {
+           icon: Sk.icon
+         }), null !== Ck.tierName && null !== Ck.tierColor ? (0, zk.jsx)(xe, {
+           name: Ck.tierName,
+           color: Ck.tierColor
+         }) : (0, zk.jsx)("span", {
+           children: Xk("homePage:rankedUnranked")
+         }), (0, zk.jsx)("span", {
+           className: "RankedStandingMmr",
+           children: null !== (ek = Ck.mmr) && void 0 !== ek ? ek : `${Math.min(Ck.gamesPlayed,Dk)}/${Dk}`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L264-L265` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L796) · [Before (L264-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L264-L265)

```diff
-         view: fZ,
-         lobbyOutfits: QZ
+         gameNameWithVariation: ek
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L267-L276` → after: `L798-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L798-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L798-L852) · [Before (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L267-L276)

```diff
-       const GZ = (0, yZ.d)("players", IZ.b),
-         uZ = QZ ? GZ : IZ.b,
-         qZ = fZ.advanced,
-         [zZ, hZ] = (0, sZ.useState)((() => new Set)),
-         oZ = fZ.groups.flatMap((ZZ => ZZ.rows)),
-         nZ = (0, sZ.useRef)(null),
-         {
-           after: JZ
-         } = (0, KZ.k)(nZ, "x");
-       return (0, vZ.jsx)("div", {
+       const {
+         t: Ck
+       } = (0, Vk.D)(), {
+         userContext: Xk,
+         isUserContextUpdating: Sk
+       } = (0, Rk.b)(), Tk = (0, Wk.Db)(ek), wk = (0, Wk.Kb)(ek) === Hk && function(kk) {
+         return vk.includes(kk)
+       }(Tk), [ik, Gk] = (0, xk.useState)(null), Yk = `${Xk.getPlayerName()}|${ek}`;
+       (0, xk.useEffect)((() => {
+         let kk = !0;
+         return wk && !Sk && async function(kk, ek) {
+           try {
+             const Ck = await (0, Ok.postJsonWithMetricsCookiesAndJsonResponse)(`${mk.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
+               variation: ek
+             }, {
+               retries: 1
+ ... (39 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L278-L279` → after: `L854-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L854-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L854-L902) · [Before (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L278-L279)

```diff
-         className: pZ()("PostMatchAdvanced", {
-           MoreRight: JZ
+         type: "button",
+         className: "RankedStandings",
+         "aria-haspopup": "dialog",
+         onClick: le,
+         children: [(0, zk.jsx)("span", {
+           className: "RankedStandingsLabel",
+           children: Ck("homePage:rankGuide")
+         }), dk.map((kk => (0, zk.jsx)(Ze, {
+           standing: kk
+         }, kk.inputClass)))]
+       })
+     }
+     var qe = Ck(7963),
+       be = Ck(116),
+       re = Ck(2058),
+       Me = Ck(7897),
+ ... (33 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L281-L361` → after: `L904-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L904-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L904-L913) · [Before (L281-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L281-L361)

```diff
-         children: (0, vZ.jsxs)("table", {
-           className: "PostMatchAdvancedTable",
-           children: [(0, vZ.jsx)("thead", {
-             children: (0, vZ.jsxs)("tr", {
-               children: [(0, vZ.jsx)("th", {
-                 className: "PostMatchAdvancedCorner"
-               }), oZ.map((ZZ => {
-                 var fZ;
-                 const QZ = (0, IZ.n)(ZZ, uZ.byId);
-                 return (0, vZ.jsxs)("th", {
-                   className: pZ()("PostMatchAdvancedPlayer", {
-                     IsLocal: ZZ.isLocal,
-                     Left: !0 === ZZ.left
-                   }),
-                   style: {
-                     "--teamColour": null !== (fZ = ZZ.colour) && void 0 !== fZ ? fZ : void 0
- ... (65 more removed lines; see GitHub link above)
+         children: (0, zk.jsx)(gk.c, {
+           name: Ck ? "triangle-exclamation" : "star"
+         })
+       }) : (0, zk.jsx)("div", {
+         className: Jk()("FeaturedGamesPopupSlotThumbnail", Gk.j),
+         style: (0, Gk.h)(Sk),
+         role: "img",
+         "aria-label": ek.name,
+         children: (0, zk.jsx)(Gk.d, {
+           image: Sk
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L375-L378` → after: `L920-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L920-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L920-L921) · [Before (L375-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L375-L378)

```diff
-         report: fZ,
-         view: QZ,
-         advancedOpen: sZ,
-         lobbyOutfits: GZ = !0
+         schematicId: ek,
+         gameName: Ck
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L381-L387` → after: `L945-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L945-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L945-L1023) · [Before (L381-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L381-L387)

```diff
-         className: "PostMatchBody",
-         children: [sZ && (0, vZ.jsx)(uZ, {
-           view: QZ,
-           lobbyOutfits: GZ
-         }), !sZ && fZ.columns.length > 0 && (0, vZ.jsx)(aZ.h, {
-           view: QZ,
-           lobbyOutfits: GZ
+         className: "FeaturedGamesPopupBody",
+         children: [(0, zk.jsx)(Ae.c, {
+           role: "heading",
+           "aria-level": 1,
+           children: "Featured Games"
+         }), !wk && !Gk && (0, zk.jsx)("div", {
+           className: "FeaturedGamesPopupLoader",
+           children: (0, zk.jsx)(XC.b, {})
+         }), Gk && (0, zk.jsx)("div", {
+           className: "FeaturedGamesPopupError",
+           children: Gk
+         }), wk && (0, zk.jsxs)(zk.Fragment, {
+           children: [(0, zk.jsx)("div", {
+             className: "FeaturedGamesPopupSlots",
+             children: wk.map((kk => {
+               const Ck = kk.schematicId === ek,
+ ... (63 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L391-L407` → after: `L1027-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1027-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1027-L1030) · [Before (L391-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L391-L407)

```diff
-   },
-   10630: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => IZ,
-       d: () => qZ,
-       f: () => CZ,
-       g: () => yZ,
-       h: () => NZ,
-       l: () => gZ,
-       n: () => KZ,
-       o: () => zZ,
-       q: () => uZ,
-       s: () => pZ
-     });
-     var aZ = QZ(167),
-       sZ = QZ(7618);
- ... (1 more removed lines; see GitHub link above)
+     var TC = Ck(7958),
+       wC = Ck(7762);
+     const iC = 8,
+       GC = 12;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L410` → after: `L1033-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1033-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1033-L1055) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L410)

```diff
-       return Math.min(ZZ.winners.length, GZ)
+       let {
+         customLobbies: ek,
+         favouriteLobbies: Ck,
+         toggleLikeLobby: Xk,
+         showReport: Sk
+       } = kk;
+       const [Tk, wk] = (0, xk.useState)(iC);
+       return (0, xk.useEffect)((() => {
+         if (Tk >= ek.length) return;
+         let kk = !0;
+         return (0, Mk.g)().then((() => {
+           kk && wk(Tk + GC)
+         })), () => {
+           kk = !1
+         }
+       }), [Tk, ek.length]), (0, zk.jsx)(zk.Fragment, {
+ ... (7 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L414-L451` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1090) · [Before (L414-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L414-L451)

```diff
-       var QZ;
-       let sZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const GZ = new Set(ZZ.winnerIndices),
-         pZ = new Set(ZZ.svpIndices),
-         yZ = ZZ.players.map(((QZ, yZ) => {
-           var rZ;
-           return {
-             ...QZ,
-             index: yZ,
-             isLocal: null !== fZ && QZ.id === fZ,
-             isViewer: null !== sZ && sZ !== fZ && QZ.id === sZ,
-             won: GZ.has(yZ),
-             isMvp: ZZ.mvpIndex === yZ,
-             isSvp: pZ.has(yZ),
-             colour: ZZ.teams && null !== QZ.team && null !== (rZ = (0, aZ.mb)(QZ.team)) && void 0 !== rZ ? rZ : null
-           }
- ... (22 more removed lines; see GitHub link above)
+       const Ck = Be.h[kk.schematicId];
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L453-L473` → after: `L1092-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1092-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1092-L1106) · [Before (L453-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L453-L473)

```diff
-         report: ZZ,
-         result: rZ(ZZ, NZ),
-         rows: yZ,
-         local: NZ,
-         groups: gZ,
-         winners: yZ.filter((ZZ => ZZ.won && !0 !== ZZ.left)),
-         winningGroup: ZZ.teams ? gZ.find((ZZ => ZZ.won)) : void 0,
-         advanced: vZ(ZZ, yZ)
-       }
-     }
- 
-     function rZ(ZZ, fZ) {
-       switch (ZZ.outcome) {
-         case "coop":
-           return "coop";
-         case "draw":
- ... (5 more removed lines; see GitHub link above)
+         listedVariations: [],
+         backgroundImage: (0, wk.g)(kk, "large"),
+         badges: (0, dk.filterBadges)(null === Ck || void 0 === Ck ? void 0 : Ck.badges),
+         category: kk.gameCategory,
+         title: void 0 !== (null === Ck || void 0 === Ck ? void 0 : Ck.title) ? ek(Ck.title) : kk.name,
+         variationTitle: null,
+         description: void 0 !== (null === Ck || void 0 === Ck ? void 0 : Ck.description) ? ek(Ck.description) : kk.description,
+         ownerSocialPreviewWithoutLocation: "owner" in kk ? kk.owner : null,
+         ccu: kk.ccu,
+         favourites: kk.favourites,
+         isFavourite: null,
+         useRejoinLastLobbyButton: "persistWorld" in kk ? kk.persistWorld : null,
+         showWorldsInsteadOfCustomLobbies: !1,
+         canCreateCustomLobbies: !0,
+         countdownInformation: null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L478-L483` → after: `L1111-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1111-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1111-L1118) · [Before (L478-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L478-L483)

```diff
-       return ZZ.players.some((ZZ => null !== ZZ.place))
-     }
- 
-     function gZ(ZZ) {
-       var fZ;
-       return !0 === ZZ.left ? ZZ.index + 1 : null !== (fZ = ZZ.place) && void 0 !== fZ ? fZ : ZZ.index + 1
+       var ek, Ck, Xk;
+       return null !== (ek = null !== (Ck = (0, AC.j)() ? function(kk) {
+         for (const [ek, Ck] of Object.entries(yC)) {
+           const Xk = [ek, ...Ck.map((kk => (0, Wk.Hb)(ek, kk)))];
+           if (Xk.includes(kk)) return Xk
+         }
+         return null
+       }(kk) : null) && void 0 !== Ck ? Ck : null === (Xk = Be.b[kk]) || void 0 === Xk ? void 0 : Xk.listedVariations) && void 0 !== ek ? ek : null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L485-L489` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1120) · [Before (L485-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L485-L489)

```diff
-     const IZ = {
-       ids: [],
-       byId: {},
-       localId: null
-     };
+     const nC = (0, Fe.d)() ? (0, xk.lazy)((() => Promise.all([Ck.e(319), Ck.e(314), Ck.e(317), Ck.e(321), Ck.e(298)]).then((() => Ck(45120))))) : null;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L491-L494` → after: `L1122-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1122-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1122-L1130) · [Before (L491-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L491-L494)

```diff
-     function CZ(ZZ, fZ) {
-       var QZ, aZ;
-       const GZ = null === (QZ = fZ[ZZ.id]) || void 0 === QZ ? void 0 : QZ.cosmetics;
-       return GZ ? Object.entries((0, sZ.m)(GZ)) : null !== (aZ = ZZ.cosmetics) && void 0 !== aZ ? aZ : []
+     function fC() {
+       const {
+         gameNameWithVariation: kk
+       } = (0, Le.F)();
+       if ((0, xk.useEffect)(KC.s, []), kk && (0, Ie.s)(kk)) return (0, zk.jsx)(ZC, {
+         urlId: kk
+       }, kk);
+       const ek = kk && (0, te.k)(kk) ? kk : "firstParty";
+       return (0, zk.jsx)(qC, {}, ek)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L497-L500` → after: `L1133-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1133-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1133-L1170) · [Before (L497-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L497-L500)

```diff
-     function KZ(ZZ, fZ) {
-       var QZ;
-       const aZ = null === (QZ = fZ[ZZ.id]) || void 0 === QZ ? void 0 : QZ.cosmetics;
-       return aZ || (void 0 !== ZZ.cosmetics ? Object.fromEntries(ZZ.cosmetics) : void 0)
+     function ZC(kk) {
+       let {
+         urlId: ek
+       } = kk;
+       const {
+         t: Ck
+       } = (0, Vk.D)(), {
+         userContext: Xk,
+         isUserContextUpdating: Sk
+       } = (0, Rk.b)(), Tk = (0, xk.useMemo)((() => (0, je.j)(ek)), [ek]);
+       (0, xk.useMemo)((() => {
+         if (null === Tk) return;
+         const kk = Ok.userContextManager.peekCurrentUserContext();
+         (null !== kk ? re.c.getGame(kk, Tk.schematicId) : Ok.userContextManager.getCurrentUserContext().then((kk => re.c.getGame(kk, Tk.schematicId)))).catch((kk => {
+           null === (0, re.i)(kk) && console.error(`Failed to get the custom game ${Tk.schematicId}`, kk), (0, je.g)(ek)
+         }))
+ ... (22 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L504-L510` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1174) · [Before (L504-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L504-L510)

```diff
-       return ZZ.advanced.map((ZZ => ({
-         ...ZZ,
-         columns: ZZ.columns.filter((ZZ => fZ.some((fZ => {
-           var QZ;
-           return 0 !== (null !== (QZ = fZ.stats[ZZ.key]) && void 0 !== QZ ? QZ : 0)
-         }))))
-       }))).filter((ZZ => ZZ.columns.length > 0))
+       (0, ze.navigateToHomePage)(), (0, cC.g)(kk, ek)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L515-L516` → after: `L1224-L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1224-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1224-L1829) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L515-L516)

```diff
-       const QZ = null === (fZ = ZZ.winningGroup) || void 0 === fZ ? void 0 : fZ.rows;
-       return ZZ.groups.every((ZZ => 1 === ZZ.rows.length)) && 1 === (null === QZ || void 0 === QZ ? void 0 : QZ.length) && !0 !== QZ[0].left ? QZ[0] : void 0
+       ke = Nk.gameNameWithVariation, (0, xk.useEffect)((() => {
+         if (!PC.f.has(ke)) return xC.e.setViewingGame(ke), () => {
+           xC.e.setViewingGame(null)
+         }
+       }), [ke]);
+       const [ee, Ce] = (0, xk.useState)(""), Xe = xk.useRef(null), [Se, oe] = (0, xk.useState)(), Te = (0, te.k)(Bk.gameNameWithVariation), we = (0, xk.useMemo)((() => Te ? null : function(kk, ek, Ck) {
+         var Xk, Sk;
+         const Tk = Be.b[kk];
+         return (0, UC.L)(Tk) ? null : {
+           listedVariations: pC(kk),
+           backgroundImage: (0, wk.l)(kk, (0, wk.c)(Tk)),
+           badges: (0, dk.filterBadges)(Tk.badges),
+           category: Tk.type,
+           title: Ck(Tk.title),
+           variationTitle: Tk.variationTitle ? Ck(Tk.variationTitle) : null,
+           description: Ck(Tk.description),
+ ... (590 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L521` → after: `L1833-L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1833-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1833-L1866) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L521)

```diff
-       return "coop" !== ZZ.outcome
+       let {
+         variation: ek,
+         isSelected: Ck,
+         children: Sk
+       } = kk;
+       const Vk = Be.b[ek],
+         dk = (0, wk.l)(ek, (0, wk.n)(Vk)),
+         uk = (0, Tk.e)(dk),
+         Kk = (0, ik.f)([(0, wk.h)(ek, (0, wk.c)(Vk))]);
+       return (0, zk.jsxs)(Xk.e, {
+         as: ze.LinkPreserveSearch,
+         level: 3,
+         surface: "raised",
+         to: (0, qk.r)(ek),
+         replace: !0,
+         className: Jk()("GameInformationVariation", Gk.j, {
+ ... (18 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L524` → after: `L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1869) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L524)

```diff
-   10638: (ZZ, fZ, QZ) => {
+   10953: (kk, ek, Ck) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L526-L527` → after: `L1871-L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1871-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1871-L1872) · [Before (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L526-L527)

```diff
-       b: () => rZ,
-       e: () => NZ
+       c: () => Gk,
+       g: () => Vk
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L529` → after: `L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1874) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L529)

```diff
-     var aZ = QZ(8405);
+     var Xk = Ck(8639);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L552-L553` → after: `L1897-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1897-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1897-L1898) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L552-L553)

```diff
-         const ZZ = (0, aZ.b)((0, aZ.d)(pZ.map((ZZ => ZZ + (255 - ZZ) * yZ / 100))));
-         if (GZ(ZZ)) return (0, aZ.d)(ZZ)
+         const kk = (0, Xk.b)((0, Xk.e)(wk.map((kk => kk + (255 - kk) * ik / 100))));
+         if (Tk(kk)) return (0, Xk.e)(kk)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L566` → after: `L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1911) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L566)

```diff
-   10671: (ZZ, fZ, QZ) => {
+   10419: (kk, ek, Ck) => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L571-L580` → after: `L1915-L1974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1915-L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1915-L1974) · [Before (L571-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L571-L580)

```diff
-     var aZ = QZ(10648);
-     let sZ = {
-       open: async () => {
-         throw new Error(aZ.e.viewerLoadFailed.text)
-       },
-       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
-       encode: async () => null,
-       fileHandle: () => null,
-       markSaved: () => {}
-     };
+     var Xk = Ck(62),
+       Sk = Ck(2007),
+       Tk = Ck(2058),
+       wk = Ck(3168),
+       ik = Ck(1414),
+       Gk = Ck(2019),
+       Vk = Ck(1884),
+       Yk = Ck(1917),
+       dk = Ck(1363),
+       uk = Ck.n(dk),
+       Kk = Ck(10407),
+       Qk = Ck(1402);
+ 
+     function Jk(kk) {
+       let {
+         info: ek,
+ ... (44 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L583` → after: `L1977-L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1977-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1977-L1984) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L583)

```diff
-       sZ = ZZ
+       xk.NotificationProvider.showCustomPopup({
+         body: () => (0, Qk.jsx)(yk, {
+           ...kk
+         }),
+         middleScreenPopupClassName: "ApprovalInfoPopup",
+         onClose: () => {},
+         unlockPointerKey: "approvalInfoPopup"
+       })
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L586-L587` → after: `L1987-L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1987-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L1987-L2078) · [Before (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L586-L587)

```diff
-     function pZ() {
-       return sZ
+     function yk(kk) {
+       let {
+         schematicId: ek,
+         canOverride: Ck,
+         onApprovalChanged: dk
+       } = kk;
+       const {
+         t: uk
+       } = (0, Pk.D)(), {
+         userContext: Kk
+       } = (0, ik.b)(), xk = (0, wk.b)(), [Ak, yk] = (0, Xk.useState)(null), [Uk, Rk] = (0, Xk.useState)(null), [lk, pk] = (0, Xk.useState)(!1), nk = (0, Xk.useCallback)((() => {
+         Rk(null), Tk.c.getGameApprovalInfo(Kk, ek).then((kk => {
+           xk.current && yk(kk)
+         })).catch((kk => {
+           console.error("Failed to get game approval info", kk), xk.current && Rk(uk("studio:approvalLoadFailed"))
+         }))
+ ... (76 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L590` → after: `L2081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L2081) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L590)

```diff
-   10648: (ZZ, fZ, QZ) => {
+   10407: (kk, ek, Ck) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L593-L595` → after: `L2084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L2084) · [Before (L593-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L593-L595)

```diff
-       i: () => NZ,
-       l: () => gZ,
-       n: () => rZ
+       f: () => wk
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L597-L706` → after: `L2086-L2173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2086-L2173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L2086-L2173) · [Before (L597-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L597-L706)

```diff
-     var aZ = QZ(23);
-     const sZ = 1500,
-       GZ = 1e3,
-       pZ = {
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
-         recordingStopped: {
-           text: "Stopped recording",
-           type: "Success"
-         },
-         recordingSaved: {
-           text: "Recording saved",
-           type: "Success"
-         },
- ... (94 more removed lines; see GitHub link above)
+     var Xk = Ck(156),
+       Sk = Ck(1510);
+     const Tk = {
+       manuallyApproved: "studio:approvalStatusManuallyApproved",
+       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
+       manuallyDenied: "studio:approvalStatusManuallyDenied",
+       autoApproved: "studio:approvalStatusAutoApproved",
+       notApproved: "studio:approvalStatusNotApproved",
+       notIndexed: "studio:approvalStatusNotIndexed"
+     };
+ 
+     function wk() {
+       const {
+         t: kk,
+         selectedLanguage: ek
+       } = (0, Sk.D)();
+ ... (72 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L708-L709` → after: `L2175-L2176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2175-L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L2175-L2176) · [Before (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L708-L709)

```diff
-       },
-       yZ = new Set(Object.values(pZ).filter((ZZ => "Error" === ZZ.type)).map((ZZ => ZZ.text)));
+       }
+     }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L712` → after: `L2179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L2179) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L712)

```diff
-       return ZZ instanceof Error && yZ.has(ZZ.message) ? ZZ.message : void 0
+       return null === kk.manualOverride && kk.rows.some((kk => "reportHold" === kk.kind && !kk.passed))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L715-L716` → after: `L2201-L2232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2201-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L2201-L2232) · [Before (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L715-L716)

```diff
-     function NZ(ZZ) {
-       aZ.l.jI("hideBottomMessage", ZZ.text)
+     function Pk(kk, ek) {
+       const Ck = !0 === ek.debugResult.gameRefused,
+         Tk = Ck || ek.code === Xk.k.REQUEST_TO_MATCHMAKING ? (0, Kk.k)(ek.message) : null;
+       if (null !== Tk) return Uk(kk, kk((0, Kk.q)(Tk)), kk(Kk.n[Tk])), !0;
+       if (Ck) return async function(kk) {
+         const {
+           gameNameWithVariation: ek,
+           lobbyName: Ck,
+           shownLobbyName: Xk
+         } = Gk.gameBridge.latest("connectedGame"), Sk = "classic" === ek && (0, ik.w)(Ck) ? Xk : await (0, Vk.i)(kk, ek, Ck);
+         return "" !== Sk ? kk("general:cantJoinGame", {
+           game: Sk
+         }) : kk("general:cantJoinThisGame")
+       }(kk).then((Ck => {
+         Uk(kk, Ck, ek.message)
+       })), !0;
+ ... (16 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L719-L725` → after: `L2235-L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2235-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L2235-L2266) · [Before (L719-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L719-L725)

```diff
-     function gZ(ZZ) {
-       var fZ;
-       const QZ = null !== (fZ = ZZ.timeoutMs) && void 0 !== fZ ? fZ : "Error" === ZZ.type ? sZ : GZ;
-       aZ.l.jI("showBottomMessage", {
-         message: ZZ.text,
-         timeoutLength: QZ,
-         type: ZZ.type
+     function xk(kk, ek) {
+       !0 !== (null === ek || void 0 === ek ? void 0 : ek.takenDown) ? Uk(kk, kk("general:cantJoinThisGame"), Sk.e.customGameTakenDown.text) : Ak(kk, "lock", kk("studio:gameTakenDownTitle", {
+         game: ek.name
+       }), kk("studio:viewInStudio"), ek.schematicId)
+     }
+ 
+     function ck() {
+       return (0, Tk.u)(Gk.gameBridge.latest("connectedGame").gameNameWithVariation)
+     }
+     async function Ak(kk, ek, Ck, Xk, Sk) {
+       !0 === await dk.NotificationProvider.showPromptPopup({
+         icon: ek,
+         title: Ck,
+         confirmText: Xk,
+         cancelText: kk("general:cancel")
+       }).getResult() && (0, Qk.navigatePreserveSearch)((0, Jk.s)((0, wk.b)(Sk), "manage"))
+ ... (16 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L729` → after: `L2270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L2270) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L729)

```diff
-   8405: (ZZ, fZ, QZ) => {
+   8639: (kk, ek, Ck) => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L731` → after: `L2272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L2272) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L731)

```diff
-       return `#${[0,1,2].map((fZ=>Math.round(Math.min(255,Math.max(0,ZZ[fZ]))).toString(16).padStart(2,"0"))).join("")}`
+       return `#${[0,1,2].map((ek=>Math.round(Math.min(255,Math.max(0,kk[ek]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L739` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/130.js#L2280) · [Before (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/130.js#L739)

```diff
-       d: () => aZ
+       e: () => Xk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/131.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/131.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L4)

```diff
-   10630: (ZZ, fZ, QZ) => {
+   10940: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L8-L9` → after: `L7-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L7-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L7-L396) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L8-L9)

```diff
-       f: () => CZ,
-       g: () => yZ,
+       e: () => Pk,
+       i: () => Ak,
+       j: () => Qk,
+       n: () => xk
+     });
+     var Xk = Ck(1363),
+       Sk = Ck.n(Xk),
+       Tk = Ck(1510),
+       wk = Ck(2816),
+       ik = Ck(1917),
+       Gk = Ck(4689),
+       Vk = Ck(2721),
+       Yk = Ck(10942),
+       dk = Ck(10947),
+       uk = Ck(10953),
+       Kk = Ck(1402);
+ ... (374 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L11` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L398) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L11)

```diff
-       l: () => gZ,
+       k: () => uk,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L13-L15` → after: `L400-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L400-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L400-L403) · [Before (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L13-L15)

```diff
-       o: () => zZ,
-       q: () => uZ,
-       s: () => pZ
+       r: () => Vk,
+       v: () => Yk,
+       x: () => Kk,
+       z: () => xk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L17-L18` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L405-L406) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L17-L18)

```diff
-     var aZ = QZ(167),
-       sZ = QZ(7618);
+     var Xk = Ck(156),
+       Sk = Ck(7893);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L40` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L428) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L40)

```diff
-             colour: ZZ.teams && null !== QZ.team && null !== (rZ = (0, aZ.mb)(QZ.team)) && void 0 !== rZ ? rZ : null
+             colour: kk.teams && null !== Ck.team && null !== (Gk = (0, Xk.kb)(Ck.team)) && void 0 !== Gk ? Gk : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L43` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L431) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L43)

```diff
-         NZ = null !== (QZ = yZ.find((ZZ => ZZ.isLocal))) && void 0 !== QZ ? QZ : null,
+         Vk = null !== (Ck = ik.find((kk => kk.isLocal))) && void 0 !== Ck ? Ck : null,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L48` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L436) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L48)

```diff
-             const ZZ = null !== (QZ = aZ.team) && void 0 !== QZ ? QZ : "";
+             const kk = null !== (Ck = Xk.team) && void 0 !== Ck ? Ck : "";
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L95` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L483) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L95)

```diff
-       return !0 === ZZ.left ? ZZ.index + 1 : null !== (fZ = ZZ.place) && void 0 !== fZ ? fZ : ZZ.index + 1
+       return !0 === kk.left ? kk.index + 1 : null !== (ek = kk.place) && void 0 !== ek ? ek : kk.index + 1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L106` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L494) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L106)

```diff
-       return GZ ? Object.entries((0, sZ.m)(GZ)) : null !== (aZ = ZZ.cosmetics) && void 0 !== aZ ? aZ : []
+       return Tk ? Object.entries((0, Sk.k)(Tk)) : null !== (Xk = kk.cosmetics) && void 0 !== Xk ? Xk : []
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L120` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L508) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L120)

```diff
-           return 0 !== (null !== (QZ = fZ.stats[ZZ.key]) && void 0 !== QZ ? QZ : 0)
+           return 0 !== (null !== (Ck = ek.stats[kk.key]) && void 0 !== Ck ? Ck : 0)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L136` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L524) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L136)

```diff
-   10638: (ZZ, fZ, QZ) => {
+   10953: (kk, ek, Ck) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L138-L139` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L526-L527) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L138-L139)

```diff
-       b: () => rZ,
-       e: () => NZ
+       c: () => Gk,
+       g: () => Vk
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L141` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L529) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L141)

```diff
-     var aZ = QZ(8405);
+     var Xk = Ck(8639);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L164-L165` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L552-L553) · [Before (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L164-L165)

```diff
-         const ZZ = (0, aZ.b)((0, aZ.d)(pZ.map((ZZ => ZZ + (255 - ZZ) * yZ / 100))));
-         if (GZ(ZZ)) return (0, aZ.d)(ZZ)
+         const kk = (0, Xk.b)((0, Xk.e)(wk.map((kk => kk + (255 - kk) * ik / 100))));
+         if (Tk(kk)) return (0, Xk.e)(kk)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L178-L241` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L566) · [Before (L178-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L178-L241)

```diff
-   10733: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       f: () => IZ,
-       e: () => CZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(7695),
-       pZ = QZ(7703),
-       yZ = QZ(1509),
-       rZ = QZ(1909),
-       NZ = QZ(7483),
-       gZ = QZ(1395);
- 
-     function IZ(ZZ) {
-       let {
- ... (48 more removed lines; see GitHub link above)
+   10993: (kk, ek, Ck) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L245` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L594-L595) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L245)

```diff
-       i: () => vZ
+       l: () => Yk,
+       o: () => Gk
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L247-L589` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L597) · [Before (L247-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L247-L589)

```diff
-     QZ(10609);
-     var aZ = QZ(74),
-       sZ = QZ(10728),
-       GZ = QZ(1509),
-       pZ = QZ(1782),
-       yZ = QZ(1937),
-       rZ = QZ(1909),
-       NZ = QZ(1829),
-       gZ = QZ(10713),
-       IZ = QZ(10707),
-       CZ = QZ(1395);
- 
-     function KZ(ZZ) {
-       let {
-         clips: fZ,
-         saver: QZ,
- ... (327 more removed lines; see GitHub link above)
+     var Xk = Ck(26);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L708` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L716) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L708)

```diff
-       aZ.l.jI("hideBottomMessage", ZZ.text)
+       Xk.k.Xd("hideBottomMessage", kk.text)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L713-L714` → after: `L721-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L721-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L721-L722) · [Before (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L713-L714)

```diff
-       const QZ = null !== (fZ = ZZ.timeoutMs) && void 0 !== fZ ? fZ : "Error" === ZZ.type ? sZ : GZ;
-       aZ.l.jI("showBottomMessage", {
+       const Ck = null !== (ek = kk.timeoutMs) && void 0 !== ek ? ek : "Error" === kk.type ? Sk : Tk;
+       Xk.k.Xd("showBottomMessage", {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L721-L723` → after: `L729-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L729-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L729-L731) · [Before (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L721-L723)

```diff
-   8405: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return `#${[0,1,2].map((fZ=>Math.round(Math.min(255,Math.max(0,ZZ[fZ]))).toString(16).padStart(2,"0"))).join("")}`
+   8639: (kk, ek, Ck) => {
+     function Xk(kk) {
+       return `#${[0,1,2].map((ek=>Math.round(Math.min(255,Math.max(0,kk[ek]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L731` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/131.js#L739) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/131.js#L731)

```diff
-       d: () => aZ
+       e: () => Xk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/132.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/132.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L4)

```diff
-   8425: (ZZ, fZ, QZ) => {
+   10942: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L7` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L9-L15) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L7)

```diff
-       h: () => EZ
+       h: () => Pk,
+       k: () => uk,
+       n: () => ik,
+       r: () => Vk,
+       v: () => Yk,
+       x: () => Kk,
+       z: () => xk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L9-L28` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L17-L19) · [Before (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L9-L28)

```diff
-     var aZ = QZ(8434),
-       sZ = QZ(481);
-     const GZ = 120,
-       pZ = 260,
-       yZ = 1.15,
-       rZ = 1.2,
-       NZ = 2,
-       gZ = 1.08,
-       IZ = .8,
-       CZ = .95,
-       KZ = 8,
-       vZ = "[\"')\\]\u300d\u300f\uff09]*",
-       uZ = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${vZ}$`),
-       qZ = new RegExp(`[?\uff1f]${vZ}$`),
-       zZ = new RegExp(`[!\uff01]${vZ}$`),
-       hZ = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (4 more removed lines; see GitHub link above)
+     var Xk = Ck(156),
+       Sk = Ck(7893);
+     const Tk = 4;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L31-L33` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L22) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L31-L33)

```diff
-       let fZ = 2166136261;
-       for (let QZ = 0; QZ < ZZ.length; QZ++) fZ ^= ZZ.charCodeAt(QZ), fZ = Math.imul(fZ, 16777619);
-       return (fZ >>> 0) / 4294967295 * 2 - 1
+       return Math.min(kk.winners.length, Tk)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L36` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L25) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L36)

```diff
-     function AZ(ZZ) {
+     function ik(kk, ek) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L38-L46` → after: `L27-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L27-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L27-L85) · [Before (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L38-L46)

```diff
-       if (nZ.test(ZZ)) return 1;
-       const QZ = ZZ.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         aZ = QZ.replace(/[^0-9]/g, "");
-       if (aZ.length > 0 && !/\p{L}/u.test(QZ)) return Math.min(aZ.length, 4);
-       const sZ = null !== (fZ = QZ.match(cZ)) && void 0 !== fZ ? fZ : [];
-       if (0 === sZ.length) {
-         var GZ, pZ;
-         const ZZ = null !== (GZ = null === (pZ = QZ.match(/\p{L}/gu)) || void 0 === pZ ? void 0 : pZ.length) && void 0 !== GZ ? GZ : 0;
-         return 0 === ZZ ? 0 : Math.min(Math.max(1, Math.round(ZZ / 2.5)), KZ)
+       let Sk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Tk = new Set(kk.winnerIndices),
+         wk = new Set(kk.svpIndices),
+         ik = kk.players.map(((Ck, ik) => {
+           var Gk;
+           return {
+             ...Ck,
+             index: ik,
+             isLocal: null !== ek && Ck.id === ek,
+             isViewer: null !== Sk && Sk !== ek && Ck.id === Sk,
+             won: Tk.has(ik),
+             isMvp: kk.mvpIndex === ik,
+             isSvp: wk.has(ik),
+             colour: kk.teams && null !== Ck.team && null !== (Gk = (0, Xk.kb)(Ck.team)) && void 0 !== Gk ? Gk : null
+           }
+         })),
+ ... (43 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L54` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L90) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L54)

```diff
-       return ZZ.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+       return kk.players.some((kk => null !== kk.place))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L58-L59` → after: `L94-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L94-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L94-L106) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L58-L59)

```diff
-       const fZ = ZZ.replace(/[^\p{L}]/gu, "");
-       return fZ.length >= 2 && fZ === fZ.toUpperCase() && fZ !== fZ.toLowerCase()
+       var ek;
+       return !0 === kk.left ? kk.index + 1 : null !== (ek = kk.place) && void 0 !== ek ? ek : kk.index + 1
+     }
+     const dk = {
+       ids: [],
+       byId: {},
+       localId: null
+     };
+ 
+     function uk(kk, ek) {
+       var Ck, Xk;
+       const Tk = null === (Ck = ek[kk.id]) || void 0 === Ck ? void 0 : Ck.cosmetics;
+       return Tk ? Object.entries((0, Sk.k)(Tk)) : null !== (Xk = kk.cosmetics) && void 0 !== Xk ? Xk : []
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L64-L155` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L111-L112) · [Before (L64-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L64-L155)

```diff
-       const KZ = fZ && (0, aZ.k)(fZ),
-         vZ = null !== (QZ = null === KZ || void 0 === KZ ? void 0 : KZ.syllableMs) && void 0 !== QZ ? QZ : aZ.c,
-         oZ = function(ZZ) {
-           const fZ = [];
-           for (const aZ of (0, sZ.Bc)(ZZ))
-             if ("string" === typeof aZ)
-               for (const ZZ of aZ.split(/(\s+)/)) {
-                 if ("" === ZZ) continue;
-                 if (/^\s+$/.test(ZZ)) {
-                   fZ.push({
-                     kind: "space",
-                     text: ZZ
-                   });
-                   continue
-                 }
-                 if (!nZ.test(ZZ)) {
- ... (76 more removed lines; see GitHub link above)
+       const Xk = null === (Ck = ek[kk.id]) || void 0 === Ck ? void 0 : Ck.cosmetics;
+       return Xk || (void 0 !== kk.cosmetics ? Object.fromEntries(kk.cosmetics) : void 0)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L161-L164` → after: `L115-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L115-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L115-L122) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L161-L164)

```diff
-     function dZ(ZZ) {
-       if ("string" === typeof ZZ) return ZZ;
-       const fZ = MZ.f.get().getCurrentLanguageCode();
-       return (0, eZ.z)(fZ, ZZ.translationKey, (0, eZ.v)(ZZ.params, XZ.b.shown))
+     function Qk(kk, ek) {
+       return kk.advanced.map((kk => ({
+         ...kk,
+         columns: kk.columns.filter((kk => ek.some((ek => {
+           var Ck;
+           return 0 !== (null !== (Ck = ek.stats[kk.key]) && void 0 !== Ck ? Ck : 0)
+         }))))
+       }))).filter((kk => kk.columns.length > 0))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L168-L173` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L126-L128) · [Before (L168-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L168-L173)

```diff
-       const fZ = void 0 === ZZ.voice ? null : (0, aZ.n)(ZZ.voice),
-         QZ = fZ && (0, aZ.k)(fZ);
-       return {
-         plan: LZ(dZ(ZZ.line), QZ),
-         synth: QZ
-       }
+       var ek;
+       const Ck = null === (ek = kk.winningGroup) || void 0 === ek ? void 0 : ek.rows;
+       return kk.groups.every((kk => 1 === kk.rows.length)) && 1 === (null === Ck || void 0 === Ck ? void 0 : Ck.length) && !0 !== Ck[0].left ? Ck[0] : void 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L177-L183` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L133) · [Before (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L177-L183)

```diff
-       const fZ = [];
-       let QZ = [];
-       for (const [sZ, GZ] of ZZ.entries()) {
-         var aZ;
-         "space" === GZ.kind && (" " !== GZ.text || "icon" !== (null === (aZ = ZZ[sZ + 1]) || void 0 === aZ ? void 0 : aZ.kind)) ? (QZ.length > 0 && fZ.push(QZ), fZ.push([GZ]), QZ = []) : QZ.push(GZ)
-       }
-       return QZ.length > 0 && fZ.push(QZ), fZ
+       return "coop" !== kk.outcome
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L186` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L136) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L186)

```diff
-   65982: (ZZ, fZ, QZ) => {
+   10953: (kk, ek, Ck) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L188` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L138-L139) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L188)

```diff
-       d: () => hf
+       c: () => Gk,
+       g: () => Vk
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L190-L230` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L141-L145) · [Before (L190-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L190-L230)

```diff
-     var aZ = QZ(44712),
-       sZ = QZ(3988),
-       GZ = QZ(10348),
-       pZ = QZ(10264);
-     const yZ = GZ.p.map((ZZ => {
-         const fZ = (0, GZ.m)(ZZ.source, ZZ.reach).map((ZZ => pZ.j[ZZ].id)),
-           QZ = "water" === ZZ.family;
-         return Object.freeze({
-           name: ZZ.kind,
-           family: ZZ.family,
-           reach: ZZ.reach,
-           stepTicks: QZ ? 5 : 10,
-           slopeDistance: QZ ? 4 : 2,
-           sourceId: pZ.j[ZZ.source].id,
-           fallingId: pZ.j[(0, GZ.j)(ZZ.source)].id,
-           flowingIds: Object.freeze(fZ),
- ... (25 more removed lines; see GitHub link above)
+     var Xk = Ck(8639);
+     const Sk = "#35436e",
+       Tk = 3,
+       wk = "#35436e",
+       ik = 4.5;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L232-L233` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L147-L148) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L232-L233)

```diff
-     function IZ(ZZ, fZ) {
-       return fZ && "water" === ZZ ? 2 : 0
+     function Gk(kk) {
+       return Yk(kk, Sk, Tk)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L236-L249` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L151-L152) · [Before (L236-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L236-L249)

```diff
-     function CZ() {
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KZ() + 1,
-         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GZ.g,
-         QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GZ.c;
-       const aZ = new Uint8Array(ZZ);
-       for (const GZ of yZ) {
-         const pZ = ("water" === GZ.family ? 1 : 2) << 4,
-           yZ = fZ && "water" === GZ.family ? 128 : 0,
-           NZ = pZ | yZ | IZ(GZ.family, fZ);
-         for (const fZ of [GZ.stillId, GZ.sourceId]) fZ < ZZ && (aZ[fZ] = NZ);
-         for (const fZ of [GZ.fallingId, ...GZ.flowingIds]) fZ < ZZ && (aZ[fZ] = QZ ? pZ | yZ | 64 | ("flowing" !== (sZ = rZ.get(fZ)).state ? 0 : 2 + Math.round(12 * sZ.distance / sZ.kind.reach)) : NZ)
-       }
-       var sZ;
-       return aZ
+     function Vk(kk) {
+       return Yk(kk, wk, ik)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L252-L299` → after: `L155-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L155-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L155-L165) · [Before (L252-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L252-L299)

```diff
-     function KZ() {
-       let ZZ = 0;
-       for (const fZ of yZ) ZZ = Math.max(ZZ, fZ.stillId, fZ.sourceId, fZ.fallingId, ...fZ.flowingIds);
-       return ZZ
-     }
-     var vZ = QZ(65973),
-       uZ = QZ(45861);
-     class qZ {
-       constructor() {
-         this.bounds = new Int32Array(6 * uZ.f), this.next = new Float64Array(4 * uZ.f), this.sent = new Float64Array(4 * uZ.f), this.yV = 0, this.midX = 0, this.midY = 0, this.midZ = 0
-       }
-       KC(ZZ, fZ, QZ, aZ, sZ) {
-         this.midX = ZZ + aZ / 2, this.midY = fZ + sZ / 2, this.midZ = QZ + aZ / 2;
-         const GZ = this.bounds;
-         for (let pZ = 0; pZ < GZ.length; pZ += 6) GZ[pZ] = GZ[pZ + 1] = GZ[pZ + 2] = 2147483647, GZ[pZ + 3] = GZ[pZ + 4] = GZ[pZ + 5] = -2147483648
-       }
- ... (32 more removed lines; see GitHub link above)
+     function Yk(kk, ek, Ck) {
+       const Sk = dk((0, Xk.b)(ek)),
+         Tk = kk => {
+           return ek = dk(kk), Xk = Sk, (Math.max(ek, Xk) + .05) / (Math.min(ek, Xk) + .05) >= Ck;
+           var ek, Xk
+         },
+         wk = (0, Xk.b)(kk);
+       if (Tk(wk)) return kk;
+       for (let ik = 5; ik < 100; ik += 5) {
+         const kk = (0, Xk.b)((0, Xk.e)(wk.map((kk => kk + (255 - kk) * ik / 100))));
+         if (Tk(kk)) return (0, Xk.e)(kk)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L334` → after: `L171-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L171-L175) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L334)

```diff
-       return Math.sqrt(2 * (ZZ / 4 - nZ) / 24)
+       const [ek, Ck, Xk] = kk.map((kk => {
+         const ek = kk / 255;
+         return ek <= .03928 ? ek / 12.92 : ((ek + .055) / 1.055) ** 2.4
+       }));
+       return .2126 * ek + .7152 * Ck + .0722 * Xk
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L338-L442` → after: `L193-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L193-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L193-L209) · [Before (L338-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L338-L442)

```diff
-       const fZ = pZ.j[ZZ];
-       return 0 !== ZZ && !fZ.model && !fZ.iC && !fZ.transTex
-     }
-     const LZ = [(0, vZ.k)(0, ...JZ), (0, vZ.k)(.35, [228, 92, 24], [220, 84, 22]), (0, vZ.k)(.85, [206, 70, 18], [198, 64, 16]), (0, vZ.k)(1, [196, 62, 16], [188, 56, 14])],
-       eZ = {
-         ...cZ,
-         ramp: LZ,
-         size: [.09, .12],
-         life: [.8, 1.4],
-         shrinkFrom: .82
-       },
-       MZ = [0, 0, 0];
-     var XZ = function(ZZ) {
-       return ZZ[ZZ.Free = 0] = "Free", ZZ[ZZ.Hanging = 1] = "Hanging", ZZ[ZZ.Falling = 2] = "Falling", ZZ
-     }(XZ || {});
- 
- ... (89 more removed lines; see GitHub link above)
+       let {
+         title: ek,
+         owner: Ck,
+         goBack: Xk,
+         children: dk
+       } = kk;
+       const {
+         t: uk
+       } = (0, ik.D)();
+       return (0, Vk.c)(Xk), (0, Yk.jsxs)("div", {
+         className: Sk()("MatchListPage", (0, Tk.o)()),
+         children: [(0, Yk.jsx)("div", {
+           className: "MatchListPageBackground",
+           children: (0, Yk.jsx)("div", {
+             className: "MatchListPageBackgroundTexture",
+             style: {
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L444-L636` → after: `L211-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L211-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L211-L228) · [Before (L444-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L444-L636)

```diff
-             gZ = fZ
-           } else gZ = fZ
-         }
-         return this.active++, !0
-       }
-       step(ZZ, fZ, QZ) {
-         for (const aZ of this.drips) {
-           if (aZ.phase === XZ.Free) continue;
-           if (aZ.timer -= fZ, aZ.timer > 0) continue;
-           if (aZ.phase === XZ.Hanging) {
-             this.falls[aZ.drop].emit(ZZ, aZ.at, QZ) && (aZ.phase = XZ.Falling, aZ.timer = aZ.drop ? WZ(aZ.drop) + .05 : oZ);
-             continue
-           }
-           const sZ = this.at;
-           sZ[0] = aZ.at[0], sZ[1] = aZ.at[1] + nZ - aZ.drop / 4 + .03, sZ[2] = aZ.at[2], aZ.speck && !this.land.emit(ZZ, sZ, QZ) || (aZ.phase = XZ.Free, this.active--)
-         }
- ... (177 more removed lines; see GitHub link above)
+           })
+         }), (0, Yk.jsx)("div", {
+           className: "MatchListPageHeader",
+           children: (0, Yk.jsx)(Gk.b, {
+             onClick: Xk,
+             children: uk("general:back")
+           })
+         }), (0, Yk.jsxs)("div", {
+           className: "MatchListPageBody",
+           children: [(0, Yk.jsxs)("h1", {
+             className: "MatchListPageTitle FullyFancyText",
+             children: [ek, null !== Ck && (0, Yk.jsx)("span", {
+               className: "MatchListPageOwner SmallTextLight",
+               children: Ck
+             })]
+           }), dk]
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L639-L640` → after: `L231-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L231-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L231-L238) · [Before (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L639-L640)

```diff
-     function lZ(ZZ, fZ, QZ, aZ) {
-       ZZ[0] = fZ, ZZ[1] = QZ, ZZ[2] = aZ
+     function uk(kk) {
+       let {
+         children: ek
+       } = kk;
+       return (0, Yk.jsx)("div", {
+         className: "MatchListPageMessage",
+         children: ek
+       })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L644-L645` → after: `L260-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L260-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L260-L291) · [Before (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L644-L645)

```diff
-       let [fZ, QZ] = ZZ;
-       return fZ + Math.random() * (QZ - fZ)
+       let {
+         clips: ek,
+         saver: Ck,
+         goTo: wk,
+         openFullList: Gk
+       } = kk;
+       const {
+         t: Vk
+       } = (0, Tk.D)(), [Yk, dk] = (0, Xk.useState)(!1), Kk = Qk(ek);
+       if (0 === Kk.length) return null;
+       const Pk = Kk.length > Sk.d && !Yk;
+       return (0, uk.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, uk.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: Vk("matchHistory:savedMatches")
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L710-L711` → after: `L294-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L294-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L294-L298) · [Before (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L710-L711)

```diff
-     function Nf(ZZ, fZ) {
-       return Math.ceil((fZ * ZZ.life[1] + 1) * ZZ.count)
+     function Qk(kk) {
+       const {
+         removed: ek
+       } = (0, Yk.o)();
+       return kk.filter((kk => !ek.has(kk.key)))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L718-L719` → after: `L301-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L301-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L301-L383) · [Before (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L718-L719)

```diff
-     function vf(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       ZZ.xs[fZ] = QZ, ZZ.ys[fZ] = aZ, ZZ.zs[fZ] = sZ, ZZ.blockIds[fZ] = GZ, ZZ.surfaceYs[fZ] = pZ
+     function Jk(kk) {
+       let {
+         clips: ek,
+         saver: Ck,
+         goTo: Sk
+       } = kk;
+       const {
+         t: Kk,
+         selectedLanguage: Qk
+       } = (0, Tk.D)(), [Jk, Pk] = (0, Xk.useState)(new Set), [xk] = (0, Xk.useState)(Date.now), ck = (0, Tk.r)(Qk.code, "homePage:profileTimeAgo");
+       return (0, uk.jsx)("div", {
+         className: "MatchHistoryRows",
+         children: ek.map((kk => {
+           const ek = (0, dk.w)(kk.game);
+           return (0, uk.jsxs)("div", {
+             className: "SavedMatchRow",
+ ... (67 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L723-L845` → after: `L412-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L412-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L412-L454) · [Before (L723-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L723-L845)

```diff
-       return {
-         xs: new Int32Array(BZ),
-         ys: new Int32Array(BZ),
-         zs: new Int32Array(BZ),
-         blockIds: new Uint16Array(BZ),
-         surfaceYs: new Float32Array(BZ)
-       }
-     }
-     class qf {
-       constructor(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.localPlayerId = ZZ, this.sounds = fZ, this.lava = new Uint8Array(65536), this.fluidColumn = CZ(), this.embers = new vZ.i(ff, gf, Gf), this.pops = new vZ.i(Qf, If, pf), this.popSmoke = new vZ.i(af, Cf, yf), this.smoke = new vZ.i(sf, Kf, rf), this.drips = new EZ(this.l … [truncated]
-         for (const QZ of function(ZZ) {
-             return yZ.filter((fZ => fZ.family === ZZ)).flatMap((ZZ => [ZZ.stillId, ZZ.sourceId, ZZ.fallingId, ...ZZ.flowingIds]))
-           }("lava")) this.lava[QZ] = 1;
-         this.eye = fZ ? new HZ(ZZ, this.lava) : null
- ... (107 more removed lines; see GitHub link above)
+       var kk;
+       const {
+         t: ek
+       } = (0, Gk.D)(), Ck = (0, dk.useNavigatePreserveSearch)(), Rk = (0, Sk.x)(), {
+         urlId: lk = ""
+       } = (0, Sk.F)(), {
+         userContext: pk,
+         isUserContextUpdating: nk
+       } = (0, Qk.b)(), [fk, Zk] = (0, Xk.useState)({
+         status: "loading"
+       }), [ak, qk] = (0, Xk.useState)(0), bk = (0, Tk.o)().version, rk = (0, Xk.useRef)(null);
+       (0, Xk.useEffect)((() => {
+         wk.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), ik.g.close({
+           gameState: "landingPage"
+ ... (27 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L847` → after: `L456-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L456-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L456-L498) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L847)

```diff
-       }
+       }), [lk, pk, nk, ak, bk]);
+       const Mk = "loaded" !== fk.status || nk ? null : fk.profile,
+         jk = null !== (kk = null === Mk || void 0 === Mk ? void 0 : Mk.player.name) && void 0 !== kk ? kk : null,
+         Lk = null !== jk && pk.getPlayerName().toLowerCase() === jk.toLowerCase(),
+         {
+           clips: zk,
+           saver: hk,
+           sample: Dk
+         } = (0, ck.e)(Lk, null === Mk ? null : (0, Ak.Q)(Mk)),
+         Ek = (0, yk.i)(null !== zk && void 0 !== zk ? zk : []),
+         sk = (0, xk.i)(Rk.pathname),
+         Ik = (0, Kk.j)(sk);
+       return (0, Uk.jsxs)(Pk.f, {
+         title: ek("matchHistory:savedMatches"),
+         owner: null === jk || Lk ? null : jk,
+         goBack: Ik,
+ ... (27 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L850` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L501) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L850)

```diff
-   65973: (ZZ, fZ, QZ) => {
+   10965: (kk, ek, Ck) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L853-L854` → after: `L505-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L505-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L505-L507) · [Before (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L853-L854)

```diff
-       i: () => yZ,
-       k: () => sZ
+       g: () => Kk,
+       k: () => dk,
+       o: () => uk
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L856` → after: `L509-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L509-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L509-L516) · [Before (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L856)

```diff
-     const aZ = 1 / .6;
+     var Xk = Ck(10978),
+       Sk = Ck(417),
+       Tk = Ck(2058),
+       wk = Ck(129),
+       ik = Ck(1420),
+       Gk = Ck(10969);
+     const Vk = "~potg",
+       Yk = "~start";
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L858-L863` → after: `L518-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L518-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L518-L523) · [Before (L858-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L858-L863)

```diff
-     function sZ(ZZ, fZ, QZ) {
-       return {
-         at: ZZ,
-         colours: [fZ, QZ],
-         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
-       }
+     function dk(kk, ek) {
+       const {
+         from: Ck,
+         followEntityId: Sk
+       } = ek, Tk = null !== Sk && Xk.b.test(Sk) ? `~${Sk}` : "";
+       return "start" === Ck ? "" === Tk ? kk : `${kk}${Yk}${Tk}` : `${kk}${Vk}${Tk}`
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L869-L935` → after: `L526-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L526-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L526-L538) · [Before (L869-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L869-L935)

```diff
-     function pZ(ZZ) {
-       const [
-         [fZ, QZ, aZ],
-         [sZ, GZ, pZ]
-       ] = ZZ.colours, [yZ, rZ] = "number" === typeof ZZ.alpha ? [ZZ.alpha, ZZ.alpha] : ZZ.alpha, NZ = {
-         minColor: [fZ, QZ, aZ, yZ],
-         maxColor: [sZ, GZ, pZ, rZ]
-       }, gZ = [{
-         timeFraction: 0,
-         ...NZ
-       }];
-       return ZZ.hold && gZ.push({
-         timeFraction: ZZ.hold,
-         ...NZ
-       }), gZ.push({
-         timeFraction: 1,
- ... (51 more removed lines; see GitHub link above)
+     function uk() {
+       const kk = wk.currentUrl.getSearchParam(wk.MATCH_REPLAY_PARAM);
+       return null === kk ? null : (wk.currentUrl.removeSearchParam(wk.MATCH_REPLAY_PARAM), function(kk) {
+         const ek = kk.includes(Yk),
+           Ck = ek ? Yk : Vk,
+           Sk = kk.indexOf(Ck),
+           Tk = Sk < 0 ? kk : kk.slice(0, Sk);
+         if (!(0, Xk.j)(Tk)) return null;
+         if (Sk < 0) return {
+           key: Tk,
+           start: {
+             from: "start",
+             followEntityId: null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L937-L949` → after: `L540-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L540-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L540-L549) · [Before (L937-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L937-L949)

```diff
-         }(this.style, this.capacity), {
-           pos: fZ,
-           half: this.half
-         });
-         return sZ.isLive() ? (this.retryFrames = 0, this.particles = sZ, sZ) : (sZ.dispose(), this.failedFrame = QZ, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
-       }
-       hide() {
-         this.hidden = !0, this.dispose()
-       }
-       dispose() {
-         var ZZ;
-         null === (ZZ = this.particles) || void 0 === ZZ || ZZ.stop(), this.particles = null, this.retryFrames = 0
-       }
+         };
+         const wk = kk.slice(Sk + Ck.length);
+         return "" === wk || wk.startsWith("~") ? {
+           key: Tk,
+           start: {
+             from: ek ? "start" : "playOfTheGame",
+             followEntityId: Xk.b.test(wk.slice(1)) ? wk.slice(1) : null
+           }
+         } : null
+       }(kk))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L961-L962` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L553) · [Before (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L961-L962)

```diff
-       return "undefined" !== typeof window && (ZZ = (0, sZ.isMobile)(), fZ = (0, aZ.d)(), ZZ && null !== fZ && GZ.has(fZ));
-       var ZZ, fZ
+       return wk.currentUrl.getSearchParam(wk.MATCH_REPLAY_PARAM)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L982-L1008` → after: `L557-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L557-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L557-L578) · [Before (L982-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L982-L1008)

```diff
-       const fZ = aZ.j[ZZ];
-       return !!fZ && ZZ !== aZ.b && !fZ.model && !fZ.iC && !1 !== fZ.solid && !fZ.pY
-     }
-     class rZ {
-       constructor(ZZ) {
-         this.model = ZZ, this.reshapeOffsets = [...pZ, [0, -1, 0]]
-       }
-       handles(ZZ) {
-         const fZ = aZ.j[ZZ];
-         return (null === fZ || void 0 === fZ ? void 0 : fZ.model) === this.model && void 0 !== fZ.attachedTop
-       }
-       affects(ZZ) {
-         return this.handles(ZZ) || yZ(ZZ) || (0, GZ.p)(aZ.j[ZZ])
-       }
-       shape(ZZ, fZ, QZ, pZ, rZ) {
-         let NZ = this.handles(ZZ(fZ, QZ + 1, pZ)) ? sZ.f : 0;
- ... (11 more removed lines; see GitHub link above)
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kk();
+       if (null === ek) return kk;
+       const Ck = new URL(kk, window.location.origin);
+       return Ck.searchParams.set(wk.MATCH_REPLAY_PARAM, ek), Ck.pathname + Ck.search + Ck.hash
+     }
+     async function Jk(kk) {
+       (0, Gk.l)(Gk.d.matchDownloading);
+       try {
+         return {
+           bytes: await Tk.c.getMatchReplay(await ik.userContextManager.getCurrentUserContext(), kk),
+           source: {
+             fileName: kk.slice(kk.lastIndexOf("/") + 1),
+             matchKey: kk
+           }
+         }
+       } catch (ek) {
+ ... (6 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1012` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L582) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L1012)

```diff
-   8434: (ZZ, fZ, QZ) => {
+   10969: (kk, ek, Ck) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1014-L1018` → after: `L584-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L584-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L584-L587) · [Before (L1014-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L1014-L1018)

```diff
-       c: () => sZ,
-       g: () => aZ,
-       j: () => GZ,
-       k: () => rZ,
-       n: () => pZ
+       d: () => wk,
+       h: () => Vk,
+       l: () => Yk,
+       o: () => Gk
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1020-L1021` → after: `L589-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L589-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L589-L591) · [Before (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L1020-L1021)

```diff
-     const aZ = ["sine", "triangle", "square", "sawtooth"],
-       sZ = 55,
+     var Xk = Ck(26);
+     const Sk = 1500,
+       Tk = 1e3,
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1023-L1038` → after: `L593-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L593-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L593-L595) · [Before (L1023-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L1023-L1038)

```diff
-         soft: {
-           waveform: "sine",
-           pitchHz: 300,
-           glideSemitones: -.5,
-           durationMs: 80,
-           attackMs: 6,
-           releaseMs: 18,
-           lowpassHz: null,
-           volume: .6,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 3.5,
-             exclaimLiftSemitones: 1.5
-           },
-           syllableMs: 60
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1040-L1055` → after: `L597-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L597-L599) · [Before (L1040-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L1040-L1055)

```diff
-         regular: {
-           waveform: "triangle",
-           pitchHz: 195,
-           glideSemitones: -.6,
-           durationMs: 70,
-           attackMs: 2,
-           releaseMs: 12,
-           lowpassHz: null,
-           volume: 1,
-           intonation: {
-             variationSemitones: 1.5,
-             declineSemitones: 2,
-             questionRiseSemitones: 4,
-             exclaimLiftSemitones: 2
-           },
-           syllableMs: 52
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1057-L1072` → after: `L601-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L601-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L601-L603) · [Before (L1057-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L1057-L1072)

```diff
-         dark: {
-           waveform: "sawtooth",
-           pitchHz: 80,
-           glideSemitones: -.6,
-           durationMs: 85,
-           attackMs: 6,
-           releaseMs: 16,
-           lowpassHz: 420,
-           volume: 1.05,
-           intonation: {
-             variationSemitones: 1,
-             declineSemitones: 3.5,
-             questionRiseSemitones: 2.5,
-             exclaimLiftSemitones: 1
-           },
-           syllableMs: 64
+         recordingSaved: {
+           text: "Recording saved",
+           type: "Success"
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1074-L1089` → after: `L605-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L605-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L605-L607) · [Before (L1074-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L1074-L1089)

```diff
-         "high-pitched": {
-           waveform: "triangle",
-           pitchHz: 300,
-           glideSemitones: -.8,
-           durationMs: 55,
-           attackMs: 2,
-           releaseMs: 10,
-           lowpassHz: null,
-           volume: .8,
-           intonation: {
-             variationSemitones: 2.2,
-             declineSemitones: 2,
-             questionRiseSemitones: 5,
-             exclaimLiftSemitones: 3
-           },
-           syllableMs: 44
+         clipSaved: {
+           text: "Clip saved",
+           type: "Success"
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1091-L1106` → after: `L609-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L609-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L609-L611) · [Before (L1091-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L1091-L1106)

```diff
-         gruff: {
-           waveform: "sawtooth",
-           pitchHz: 105,
-           glideSemitones: -.8,
-           durationMs: 75,
-           attackMs: 4,
-           releaseMs: 14,
-           lowpassHz: 900,
-           volume: .85,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 3,
-             questionRiseSemitones: 3,
-             exclaimLiftSemitones: 2
-           },
-           syllableMs: 58
+         limitReached: {
+           text: "Your recording reached its size limit, so it was saved.",
+           type: "Warning"
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1108-L1123` → after: `L613-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L613-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L613-L615) · [Before (L1108-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L1108-L1123)

```diff
-         lively: {
-           waveform: "square",
-           pitchHz: 230,
-           glideSemitones: .6,
-           durationMs: 55,
-           attackMs: 2,
-           releaseMs: 10,
-           lowpassHz: 2400,
-           volume: .5,
-           intonation: {
-             variationSemitones: 2.6,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 5,
-             exclaimLiftSemitones: 3.5
-           },
-           syllableMs: 44
+         recordingDiscarded: {
+           text: "Your recording stopped and couldn't be saved.",
+           type: "Error"
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1125-L1140` → after: `L617-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L617-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L617-L620) · [Before (L1125-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L1125-L1140)

```diff
-         posh: {
-           waveform: "triangle",
-           pitchHz: 175,
-           glideSemitones: 1.2,
-           durationMs: 90,
-           attackMs: 6,
-           releaseMs: 20,
-           lowpassHz: 2e3,
-           volume: 1,
-           intonation: {
-             variationSemitones: 2,
-             declineSemitones: 4,
-             questionRiseSemitones: 5,
-             exclaimLiftSemitones: 2.5
-           },
-           syllableMs: 60
+         recordingTurnedOff: {
+           text: "This game turned off recording, so your recording was discarded",
+           type: "Error",
+           timeoutMs: 3e3
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1142-L1157` → after: `L622-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L622-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L622-L698) · [Before (L1142-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L1142-L1157)

```diff
-         mechanical: {
-           waveform: "square",
-           pitchHz: 140,
-           glideSemitones: 0,
-           durationMs: 60,
-           attackMs: 0,
-           releaseMs: 4,
-           lowpassHz: 1400,
-           volume: .55,
-           intonation: {
-             variationSemitones: 0,
-             declineSemitones: 0,
-             questionRiseSemitones: 0,
-             exclaimLiftSemitones: 0
-           },
-           syllableMs: 62
+         recordingFailed: {
+           text: "Your recording couldn't be saved, so try again.",
+           type: "Error"
+         },
+         clipFailed: {
+           text: "Your clip couldn't be saved, so try again.",
+           type: "Error"
+         },
+         clipEmpty: {
+           text: "Clip buffer is empty",
+           type: "Error"
+         },
+         clippingNotOn: {
+           text: "Clipping is not enabled",
+           type: "Error"
+         },
+ ... (61 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1159` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L700-L701) · [Before (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L1159)

```diff
-       };
+       },
+       ik = new Set(Object.values(wk).filter((kk => "Error" === kk.type)).map((kk => kk.text)));
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1162` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L704) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L1162)

```diff
-       return "string" !== typeof ZZ ? ZZ : Object.hasOwn(GZ, ZZ) ? GZ[ZZ] : null
+       return kk instanceof Error && ik.has(kk.message) ? kk.message : void 0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1165-L1166` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L707-L708) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L1165-L1166)

```diff
-     function yZ(ZZ, fZ, QZ) {
-       return Math.min(QZ, Math.max(fZ, ZZ))
+     function Vk(kk) {
+       Xk.k.Xd("hideBottomMessage", kk.text)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1170-L1191` → after: `L712-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L712-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/132.js#L712-L763) · [Before (L1170-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/132.js#L1170-L1191)

```diff
-       const fZ = yZ(ZZ.durationMs, 10, 500),
-         QZ = yZ(ZZ.attackMs, 0, fZ),
-         {
-           intonation: sZ
-         } = ZZ;
-       return {
-         waveform: aZ.includes(ZZ.waveform) ? ZZ.waveform : "sine",
-         pitchHz: yZ(ZZ.pitchHz, 20, 4e3),
-         glideSemitones: yZ(ZZ.glideSemitones, -24, 24),
-         durationMs: fZ,
-         attackMs: QZ,
-         releaseMs: yZ(ZZ.releaseMs, 0, fZ - QZ),
-         lowpassHz: null === ZZ.lowpassHz ? null : yZ(ZZ.lowpassHz, 20, 2e4),
-         volume: yZ(ZZ.volume, 0, 2),
-         intonation: {
-           variationSemitones: yZ(sZ.variationSemitones, 0, 6),
- ... (6 more removed lines; see GitHub link above)
+       var ek;
+       const Ck = null !== (ek = kk.timeoutMs) && void 0 !== ek ? ek : "Error" === kk.type ? Sk : Tk;
+       Xk.k.Xd("showBottomMessage", {
+         message: kk.text,
+         timeoutLength: Ck,
+         type: kk.type
+       })
+     }
+   },
+   8639: (kk, ek, Ck) => {
+     function Xk(kk) {
+       return `#${[0,1,2].map((ek=>Math.round(Math.min(255,Math.max(0,kk[ek]))).toString(16).padStart(2,"0"))).join("")}`
+     }
+ 
+     function Sk(kk) {
+       return [parseInt(kk.slice(1, 3), 16), parseInt(kk.slice(3, 5), 16), parseInt(kk.slice(5, 7), 16)]
+ ... (36 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/133.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/133.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61)

#### 1. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L4-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L4-L7) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L4-L13)

```diff
-   8451: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       Howl: () => sZ.Howl,
-       Howler: () => sZ.Howler,
-       howlerOutput: () => rZ,
-       howlerResumed: () => bZ,
-       musicOutput: () => nZ,
-       readyAudioContext: () => WZ,
-       resumeHowler: () => cZ,
-       whenAudioOutput: () => qZ
+   8662: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => jk,
+       i: () => Mk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L15-L19` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L9-L28) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L15-L19)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
-     const yZ = sZ.Howler,
-       rZ = yZ;
+     var Xk = Ck(8667),
+       Sk = Ck(447);
+     const Tk = 120,
+       wk = 260,
+       ik = 1.15,
+       Gk = 1.2,
+       Vk = 2,
+       Yk = 1.08,
+       dk = .8,
+       uk = .95,
+       Kk = 8,
+       Qk = "[\"')\\]\u300d\u300f\uff09]*",
+       Jk = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Qk}$`),
+       Pk = new RegExp(`[?\uff1f]${Qk}$`),
+       xk = new RegExp(`[!\uff01]${Qk}$`),
+       ck = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L21-L29` → after: `L30-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L30-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L30-L207) · [Before (L21-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L21-L29)

```diff
-     function NZ() {
-       var ZZ, fZ;
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
-       const QZ = navigator.audioSession;
-       let aZ;
-       "auto" === (null === QZ || void 0 === QZ ? void 0 : QZ.type) && (QZ.type = "ambient");
-       try {
-         aZ = new AudioContext({
-           sampleRate: 44100
+     function lk(kk) {
+       let ek = 2166136261;
+       for (let Ck = 0; Ck < kk.length; Ck++) ek ^= kk.charCodeAt(Ck), ek = Math.imul(ek, 16777619);
+       return (ek >>> 0) / 4294967295 * 2 - 1
+     }
+ 
+     function pk(kk) {
+       var ek;
+       if (yk.test(kk)) return 1;
+       const Ck = kk.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         Xk = Ck.replace(/[^0-9]/g, "");
+       if (Xk.length > 0 && !/\p{L}/u.test(Ck)) return Math.min(Xk.length, 4);
+       const Sk = null !== (ek = Ck.match(Rk)) && void 0 !== ek ? ek : [];
+       if (0 === Sk.length) {
+         var Tk, wk;
+         const kk = null !== (Tk = null === (wk = Ck.match(/\p{L}/gu)) || void 0 === wk ? void 0 : wk.length) && void 0 !== Tk ? Tk : 0;
+ ... (162 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L31-L32` → after: `L209-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L209-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L209-L246) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L31-L32)

```diff
-       } catch {
-         return
+       })),
+       Gk = new Map;
+     for (const Ae of ik) Gk.set(Ae.sourceId, Object.freeze({
+       kind: Ae,
+       state: "source",
+       distance: 0
+     })), Gk.set(Ae.fallingId, Object.freeze({
+       kind: Ae,
+       state: "falling",
+       distance: 0
+     })), Ae.flowingIds.forEach(((kk, ek) => {
+       Gk.set(kk, Object.freeze({
+         kind: Ae,
+         state: "flowing",
+         distance: ek + 1
+       }))
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L34-L35` → after: `L248-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L248-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L248-L334) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L34-L35)

```diff
-       const sZ = aZ.createGain();
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       var Sk;
+       return Xk
+     }
+ 
+     function Kk() {
+       let kk = 0;
+       for (const ek of ik) kk = Math.max(kk, ek.stillId, ek.sourceId, ek.fallingId, ...ek.flowingIds);
+       return kk
+     }
+     var Qk = Ck(66135),
+       Jk = Ck(46025);
+     class Pk {
+       constructor() {
+         this.bounds = new Int32Array(6 * Jk.f), this.next = new Float64Array(4 * Jk.f), this.sent = new Float64Array(4 * Jk.f), this.qE = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+       }
+       xd(kk, ek, Ck, Xk, Sk) {
+ ... (71 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L53` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L338-L339) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L53)

```diff
-       yZ.ctx && yZ.masterGain ? ZZ() : vZ.push(ZZ)
+       const ek = wk.h[kk];
+       return 0 !== kk && !ek.model && !ek.Md && !ek.transTex
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L57-L66` → after: `L355-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L355-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L355-L455) · [Before (L57-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L57-L66)

```diff
-       for (; yZ._html5AudioPool.length < yZ.html5PoolSize;) {
-         const ZZ = new Audio;
-         ZZ._unlocked = !0, yZ._releaseHtml5Audio(ZZ)
-       }
-       for (const fZ of yZ._howls)
-         if (!fZ._webAudio)
-           for (const QZ of fZ._getSoundIds()) {
-             var ZZ;
-             const aZ = null === (ZZ = fZ._soundById(QZ)) || void 0 === ZZ ? void 0 : ZZ._node;
-             aZ && !aZ._unlocked && (aZ._unlocked = !0, aZ.load())
+       return {
+         xs: new Int32Array(ck),
+         ys: new Int32Array(ck),
+         zs: new Int32Array(ck),
+         ceilings: new Uint16Array(ck)
+       }
+     }
+     class Mk {
+       constructor(kk, ek) {
+         this.lava = kk, this.fluidColumn = ek, this.hang = new Qk.e(lk, 4, qk), this.land = new Qk.e(ak, 4, qk), this.falls = Array.from({
+           length: 33
+         }, ((kk, ek) => new Qk.e(function(kk) {
+           if (0 === kk) return pk;
+           const ek = nk(kk) + .05;
+           return {
+             ...pk,
+ ... (85 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L69-L76` → after: `L462-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L462-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L462-L559) · [Before (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L69-L76)

```diff
-     yZ._setup = function() {
-       if (null === uZ || void 0 === uZ || uZ.call(this), yZ.ctx && yZ.masterGain && vZ.length > 0) {
-         const fZ = vZ;
-         vZ = [];
-         for (const QZ of fZ) try {
-           QZ()
-         } catch (ZZ) {
-           console.error("Audio output waiter failed", ZZ)
+     class jk {
+       constructor() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
+         this.marginMs = kk, this.dryMs = ek, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
+       }
+       get isIn() {
+         return this.in
+       }
+       update(kk, ek, Ck) {
+         if (kk === this.in) return !1;
+         if (this.in = kk, kk) {
+           const kk = Ck - this.outSinceMs;
+           return this.fresh = Number.isNaN(kk) || kk >= this.dryMs - this.marginMs, this.inSinceMs = Ck, !1
+         }
+         const Xk = Ck - this.inSinceMs;
+ ... (82 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L79-L87` → after: `L562-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L562-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L562-L789) · [Before (L79-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L79-L87)

```diff
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
-       const ZZ = yZ.ctx;
-       if (yZ._audioUnlocked || !ZZ) return;
-       yZ.autoUnlock = !1;
-       const fZ = ZZ.createBuffer(1, 1, 22050);
-       yZ._scratchBuffer = fZ;
-       const QZ = new AbortController;
-       let aZ = "afterPaint";
-       const sZ = () => {
+       beginSweep(kk, ek, Ck) {
+         gk(this.ear, kk[0], kk[1] + tk, kk[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - ek, .001)), this.upStretch = Math.max(1, 9 / Math.max(Ck + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
+       }
+       offer(kk, ek, Ck, Xk) {
+         if (!this.loopsOn) return;
+         const Sk = this.earSq(kk + .5, ek + 1, Ck + .5);
+         Sk < this.nearestSq && (this.nearestSq = Sk, gk(this.nearest, kk + .5, ek + 1, Ck + .5), gk(this.nearestCell, kk, ek, Ck), this.nearestId = Xk)
+       }
+       endSweep(kk, ek, Ck, Xk) {
+         const Sk = this.nearestSq < 81;
+         this.loopsOn && (Sk || Xk) ? (Sk || (gk(this.nearest, this.ear[0], this.ear[1] - tk, this.ear[2]), this.nearestId = -1), this.loops[1] && mk(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < mk(this.nearest[0], this.nearest[1], this.nearest[2], this.pla … [truncated]
+       }
+       pop(kk, ek) {
+         var Ck;
+         if (mk(ek[0], ek[1], ek[2], this.ear) > 36) return;
+         const Xk = (0, Dk.d)("lavaPop");
+ ... (212 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L89-L94` → after: `L791-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L791-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L791-L808) · [Before (L89-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L89-L94)

```diff
-           if (yZ._audioUnlocked) return;
-           null === (aZ = yZ._autoResume) || void 0 === aZ || aZ.call(yZ);
-           const sZ = ZZ.createBufferSource();
-           sZ.buffer = fZ, sZ.connect(ZZ.destination), sZ.start(0), ZZ.resume().catch((() => {})), sZ.onended = () => {
-             sZ.disconnect(0), yZ._audioUnlocked = !0, QZ.abort();
-             for (const ZZ of yZ._howls) ZZ._emit("unlock")
+           const Vk = ek[Pk];
+           if (0 === Vk) continue;
+           this.lavaSeen = !0;
+           const Yk = wk + Pk % Bk,
+             Kk = Ck[Pk],
+             Qk = Gk + Math.floor(Pk / Bk);
+           if (this.lights.add(Yk, ik, Kk, Qk), this.dripping && this.drips.consider(kk, Yk, Kk, Qk), !kk.isBlockInLoadedChunk(Yk, Kk + 1, Qk) || 0 !== kk.getBlockId(Yk, Kk + 1, Qk)) continue;
+           null === (uk = this.sounds) || void 0 === uk || uk.offer(Yk, Kk, Qk, Vk), this.seen++;
+           const Jk = this.seen <= ke ? this.seen - 1 : Math.floor(Math.random() * this.seen),
+             xk = Kk + 1 - (dk ? (15 & this.fluidColumn[Vk]) / 16 : 0);
+           Jk < ke && Qe(Xk, Jk, Yk, Kk, Qk, Vk, xk);
+           const ck = Yk + .5 - Tk[0],
+             Ak = Qk + .5 - Tk[2],
+             yk = Math.max(Math.abs(xk - Tk[1]), Math.abs(xk - this.feetY));
+           if (ck * ck + yk * yk + Ak * Ak <= ee * ee) {
+             this.nearSeen++;
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L97-L98` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L842-L843) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L97-L98)

```diff
-         rZ = () => {
-           zZ(), sZ()
+         onAfterRender(kk) {
+           Sk.onAfterRender(Ck, kk)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L100-L115` → after: `L845-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L845-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L845-L855) · [Before (L100-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L100-L115)

```diff
-         NZ = fZ => {
-           if (zZ(), "inTap" === aZ) {
-             if ("running" === ZZ.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sZ()
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
-             aZ = "inTap", sZ()
-           })))
-         };
-       for (const GZ of ["touchstart", "touchend"]) document.addEventListener(GZ, rZ, {
-         capture: !0,
-         signal: QZ.signal
-       });
-       for (const GZ of pZ.b) document.addEventListener(GZ, NZ, {
-         capture: !0,
-         signal: QZ.signal
-       })
+         onClose() {
+           Sk.dispose(Ck)
+         }
+       }
+     }
+   },
+   66135: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => Xk,
+       e: () => ik,
+       g: () => Sk
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L117-L118` → after: `L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L857) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L117-L118)

```diff
-     let hZ = 0;
-     const oZ = null === (aZ = yZ._autoSuspend) || void 0 === aZ ? void 0 : aZ.bind(sZ.Howler);
+     const Xk = 1 / .6;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L120-L129` → after: `L859-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L859-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L859-L905) · [Before (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L120-L129)

```diff
-     function nZ() {
-       WZ();
-       const {
-         ctx: ZZ,
-         masterGain: fZ
-       } = yZ;
-       return ZZ && fZ ? {
-         ctx: ZZ,
-         destination: fZ,
-         holdAwake: ZZ => {
+     function Sk(kk, ek, Ck) {
+       return {
+         at: kk,
+         colours: [ek, Ck],
+         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
+       }
+     }
+     const Tk = {
+       kind: "smokePuff"
+     };
+ 
+     function wk(kk) {
+       const [
+         [ek, Ck, Xk],
+         [Sk, Tk, wk]
+       ] = kk.colours, [ik, Gk] = "number" === typeof kk.alpha ? [kk.alpha, kk.alpha] : kk.alpha, Vk = {
+ ... (31 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L131-L147` → after: `L907-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L907-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L907-L950) · [Before (L131-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L131-L147)

```diff
-           (hZ += ZZ ? 1 : -1, ZZ) ? null === (fZ = yZ._autoResume) || void 0 === fZ || fZ.call(yZ): null === (QZ = yZ._autoSuspend) || void 0 === QZ || QZ.call(yZ)
-         },
-         sleep: () => {
-           var fZ;
-           if (hZ > 0 || "suspending" === yZ.state || "running" !== ZZ.state) return;
-           JZ(), null === (fZ = yZ._autoSuspend) || void 0 === fZ || fZ.call(yZ);
-           const QZ = yZ._suspendTimer;
-           if (null === QZ || void 0 === QZ) return;
-           clearTimeout(QZ), yZ._suspendTimer = null, yZ.state = "suspending";
-           const aZ = () => {
-             var ZZ, fZ;
-             (yZ.state = "suspended", yZ._resumeAfterSuspend) && (delete yZ._resumeAfterSuspend, null === (ZZ = yZ._autoResume) || void 0 === ZZ || ZZ.call(yZ), null === (fZ = yZ._autoSuspend) || void 0 === fZ || fZ.call(yZ))
-           };
-           ZZ.suspend().then(aZ, aZ)
-         },
-         wake: cZ
- ... (1 more removed lines; see GitHub link above)
+           return {
+             texture: null !== (Ck = kk.texture) && void 0 !== Ck ? Ck : kk.soft ? Tk : "square_particle",
+             capacity: ek,
+             minLifeTime: kk.life[0] / Xk,
+             maxLifeTime: kk.life[1] / Xk,
+             minEmitPower: kk.power[0] * Xk,
+             maxEmitPower: kk.power[1] * Xk,
+             minSize: kk.size[0],
+             maxSize: kk.size[1],
+             emitRate: 0,
+             gravity: [0, kk.lift * Xk * Xk, 0],
+             dir1: [-kk.spread, 1, -kk.spread],
+             dir2: [kk.spread, 1, kk.spread],
+             colorGradients: kk.ramp ? (Sk = kk.ramp, Sk.map((kk => {
+               let {
+                 at: ek,
+ ... (28 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L151` → after: `L962-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L962-L963) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L151)

```diff
-       yZ._suspendTimer && (clearTimeout(yZ._suspendTimer), yZ._suspendTimer = null)
+       return "undefined" !== typeof window && (kk = (0, Sk.isMobile)(), ek = (0, Xk.e)(), kk && null !== ek && Tk.has(ek));
+       var kk, ek
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L154-L158` → after: `L982-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L982-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L982-L1009) · [Before (L154-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L154-L158)

```diff
-     function cZ() {
-       const ZZ = yZ.ctx;
-       if (ZZ && "running" !== ZZ.state) {
-         if ("suspending" === yZ.state) return yZ._resumeAfterSuspend = !0, void ZZ.resume().catch((() => {}));
-         JZ(), ZZ.resume().then(AZ, (() => {}))
+     function ik(kk) {
+       const ek = Xk.h[kk];
+       return !!ek && kk !== Xk.c && !ek.model && !ek.Md && !1 !== ek.solid && !ek.Tm
+     }
+     class Gk {
+       constructor(kk) {
+         this.model = kk, this.reshapeOffsets = [...wk, [0, -1, 0]]
+       }
+       handles(kk) {
+         const ek = Xk.h[kk];
+         return (null === ek || void 0 === ek ? void 0 : ek.model) === this.model && void 0 !== ek.attachedTop
+       }
+       affects(kk) {
+         return this.handles(kk) || ik(kk) || (0, Tk.t)(Xk.h[kk])
+       }
+       shape(kk, ek, Ck, wk, Gk) {
+ ... (12 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L162-L163` → after: `L1162-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L1162-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L1162-L1163) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L162-L163)

```diff
-     function bZ() {
-       "suspending" !== yZ.state ? AZ() : yZ._resumeAfterSuspend = !0
+     function wk(kk) {
+       return "string" !== typeof kk ? kk : Object.hasOwn(Tk, kk) ? Tk[kk] : null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L166-L170` → after: `L1166-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L1166-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L1166-L1167) · [Before (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L166-L170)

```diff
-     function AZ() {
-       var ZZ;
-       yZ.state = "running";
-       for (const fZ of yZ._howls) fZ._emit("resume");
-       null === (ZZ = yZ._autoSuspend) || void 0 === ZZ || ZZ.call(yZ)
+     function ik(kk, ek, Ck) {
+       return Math.min(Ck, Math.max(ek, kk))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L173-L175` → after: `L1170-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L1170-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/133.js#L1170-L1192) · [Before (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/133.js#L173-L175)

```diff
-     function WZ() {
-       var ZZ;
-       (yZ.volume(), yZ.ctx && yZ.autoUnlock) && (null === (ZZ = yZ._unlockAudio) || void 0 === ZZ || ZZ.call(yZ))
+     function Gk(kk) {
+       const ek = ik(kk.durationMs, 10, 500),
+         Ck = ik(kk.attackMs, 0, ek),
+         {
+           intonation: Sk
+         } = kk;
+       return {
+         waveform: Xk.includes(kk.waveform) ? kk.waveform : "sine",
+         pitchHz: ik(kk.pitchHz, 20, 4e3),
+         glideSemitones: ik(kk.glideSemitones, -24, 24),
+         durationMs: ek,
+         attackMs: Ck,
+         releaseMs: ik(kk.releaseMs, 0, ek - Ck),
+         lowpassHz: null === kk.lowpassHz ? null : ik(kk.lowpassHz, 20, 2e4),
+         volume: ik(kk.volume, 0, 2),
+         intonation: {
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/134.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/134.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/134.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/134.js#L2)

```diff
- export const ids = [133, 134, 262];
+ export const ids = [134];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/134.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/134.js#L4)

```diff
-   8451: (ZZ, fZ, QZ) => {
+   8679: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L15-L17` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/134.js#L15-L17) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/134.js#L15-L17)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
+     var Xk, Sk = Ck(8684),
+       Tk = Ck(1175),
+       wk = Ck(7909);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/134.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/134.js#L23)

```diff
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
+       if (ik.ctx || !ik.usingWebAudio || "undefined" === typeof AudioContext || !(0, wk.h)()) return;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/134.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/134.js#L35)

```diff
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       Sk.gain.setValueAtTime(ik._muted ? 0 : null !== (kk = ik._volume) && void 0 !== kk ? kk : 1, Xk.currentTime), Sk.connect(Xk.destination), ik.ctx = Xk, ik.masterGain = Sk, null === (ek = ik._setup) || void 0 === ek || ek.call(ik)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/134.js#L79) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/134.js#L79)

```diff
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
+     }, (0, wk.h)() && (ik._unlockAudio = () => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/134.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/134.js#L104)

```diff
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
+           } else "afterPaint" === Xk && (Xk = "queued", (0, Tk.e)(ek.timeStamp, (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/134.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/134.js#L112)

```diff
-       for (const GZ of pZ.b) document.addEventListener(GZ, NZ, {
+       for (const Tk of wk.d) document.addEventListener(Tk, Vk, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/134.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/134.js#L177)

```diff
-     oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
+     Ak && (ik._autoSuspend = () => ck > 0 ? Sk.Howler : Ak()), Promise.all([Ck.e(265), Ck.e(264)]).then((() => Ck(14263))).catch((kk => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/135.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/135.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/135.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/135.js#L2)

```diff
- export const ids = [133, 135];
+ export const ids = [134, 135, 264];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L106` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/135.js#L4-L17) · [Before (L4-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/135.js#L4-L106)

```diff
-   39533: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       countDecodesAs: () => CZ,
-       decodedAudio: () => KZ
-     });
-     var aZ = QZ(6382),
-       sZ = QZ(1866),
-       GZ = QZ(8451);
-     const pZ = GZ.Howler,
-       yZ = new Map;
-     let rZ = 0;
-     const NZ = {
-         song: 0,
-         sound: 0
-       },
-       gZ = new WeakMap,
- ... (87 more removed lines; see GitHub link above)
+   14271: (kk, ek, Ck) => {
+     async function Xk(kk) {
+       const ek = await fetch(kk, {
+         priority: "low"
+       });
+       if (!ek.ok) throw new Error(`Fetching ${kk} failed: HTTP ${ek.status}`);
+       const Ck = ek.body.getReader();
+       for (; !(await Ck.read()).done;);
+     }
+     Ck.d(ek, {
+       d: () => Xk
+     })
+   },
+   8679: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L117-L119` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/135.js#L28-L30) · [Before (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/135.js#L117-L119)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
+     var Xk, Sk = Ck(8684),
+       Tk = Ck(1175),
+       wk = Ck(7909);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L125` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/135.js#L36) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/135.js#L125)

```diff
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
+       if (ik.ctx || !ik.usingWebAudio || "undefined" === typeof AudioContext || !(0, wk.h)()) return;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L137` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/135.js#L48) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/135.js#L137)

```diff
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       Sk.gain.setValueAtTime(ik._muted ? 0 : null !== (kk = ik._volume) && void 0 !== kk ? kk : 1, Xk.currentTime), Sk.connect(Xk.destination), ik.ctx = Xk, ik.masterGain = Sk, null === (ek = ik._setup) || void 0 === ek || ek.call(ik)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L181` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/135.js#L92) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/135.js#L181)

```diff
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
+     }, (0, wk.h)() && (ik._unlockAudio = () => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L206` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/135.js#L117) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/135.js#L206)

```diff
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
+           } else "afterPaint" === Xk && (Xk = "queued", (0, Tk.e)(ek.timeStamp, (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L214` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/135.js#L125) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/135.js#L214)

```diff
-       for (const GZ of pZ.b) document.addEventListener(GZ, NZ, {
+       for (const Tk of wk.d) document.addEventListener(Tk, Vk, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L279` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/135.js#L190) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/135.js#L279)

```diff
-     oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
+     Ak && (ik._autoSuspend = () => ck > 0 ? Sk.Howler : Ak()), Promise.all([Ck.e(265), Ck.e(264)]).then((() => Ck(14263))).catch((kk => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/136.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/136.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00)

#### 1. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [133, 135, 136];
+ export const ids = [134, 136, 137];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L4)

```diff
-   39533: (ZZ, fZ, QZ) => {
+   39839: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L9-L11)

```diff
-     var aZ = QZ(6382),
-       sZ = QZ(1866),
-       GZ = QZ(8451);
+     var Xk = Ck(6597),
+       Sk = Ck(1964),
+       Tk = Ck(8679);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L50)

```diff
-               rZ += GZ - (null !== (aZ = null === (sZ = yZ.get(fZ)) || void 0 === sZ ? void 0 : sZ.bytes) && void 0 !== aZ ? aZ : 0), yZ.set(fZ, {
+               Gk += Tk - (null !== (Xk = null === (Sk = ik.get(ek)) || void 0 === Sk ? void 0 : Sk.bytes) && void 0 !== Xk ? Xk : 0), ik.set(ek, {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L52)

```diff
-                 songBuffer: uZ(ZZ) ? QZ : null
+                 songBuffer: Jk(kk) ? Ck : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L68)

```diff
-     }(0, aZ.f)(KZ);
+     }(0, Xk.d)(Kk);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L106)

```diff
-   39567: (ZZ, fZ, QZ) => {
+   14271: (kk, ek, Ck) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L111) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L111)

```diff
-       if (!fZ.ok) throw new Error(`Fetching ${ZZ} failed: HTTP ${fZ.status}`);
+       if (!ek.ok) throw new Error(`Fetching ${kk} failed: HTTP ${ek.status}`);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L116)

```diff
-       b: () => aZ
+       d: () => Xk
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L119)

```diff
-   8451: (ZZ, fZ, QZ) => {
+   8679: (kk, ek, Ck) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L130-L132` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L130-L132) · [Before (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L130-L132)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
+     var Xk, Sk = Ck(8684),
+       Tk = Ck(1175),
+       wk = Ck(7909);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L138)

```diff
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
+       if (ik.ctx || !ik.usingWebAudio || "undefined" === typeof AudioContext || !(0, wk.h)()) return;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L150) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L150)

```diff
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       Sk.gain.setValueAtTime(ik._muted ? 0 : null !== (kk = ik._volume) && void 0 !== kk ? kk : 1, Xk.currentTime), Sk.connect(Xk.destination), ik.ctx = Xk, ik.masterGain = Sk, null === (ek = ik._setup) || void 0 === ek || ek.call(ik)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L194)

```diff
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
+     }, (0, wk.h)() && (ik._unlockAudio = () => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L219) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L219)

```diff
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
+           } else "afterPaint" === Xk && (Xk = "queued", (0, Tk.e)(ek.timeStamp, (() => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L227)

```diff
-       for (const GZ of pZ.b) document.addEventListener(GZ, NZ, {
+       for (const Tk of wk.d) document.addEventListener(Tk, Vk, {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L292) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L292)

```diff
-     oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
+     Ak && (ik._autoSuspend = () => ck > 0 ? Sk.Howler : Ak()), Promise.all([Ck.e(265), Ck.e(264)]).then((() => Ck(14263))).catch((kk => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L296)

```diff
-   39545: (ZZ, fZ, QZ) => {
+   14296: (kk, ek, Ck) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L303)

```diff
-         GZ: pZ = () => !1
+         ik: wk = () => !1
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L317)

```diff
-       b: () => aZ
+       c: () => Xk
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L320-L322` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L320-L321) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L320-L322)

```diff
-   39560: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => yZ,
+   14307: (kk, ek, Ck) => {
+     Ck.d(ek, {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L324-L325` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L323-L325) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L324-L325)

```diff
-       g: () => GZ,
-       j: () => sZ
+       h: () => wk,
+       j: () => Tk,
+       n: () => Sk
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L378-L380` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L378-L380) · [Before (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L378-L380)

```diff
-   39538: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => aZ
+   39841: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => Xk
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L384-L394` → after: `L384-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L384-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L384-L394) · [Before (L384-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L384-L394)

```diff
-   39554: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => CZ,
-       f: () => KZ,
-       g: () => vZ
-     });
-     var aZ = QZ(20),
-       sZ = QZ(1265),
-       GZ = QZ(39560),
-       pZ = QZ(23),
-       yZ = QZ(944);
+   14299: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => uk,
+       h: () => Kk,
+       k: () => Qk
+     });
+     var Xk = Ck(21),
+       Sk = Ck(1271),
+       Tk = Ck(14307),
+       wk = Ck(26),
+       ik = Ck(931);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L402) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L402)

```diff
-         GZ = pZ.l.subscribe("appManagerUpdated|gameState", (fZ => {
+         Tk = wk.k.subscribe("appManagerUpdated|gameState", (ek => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L412) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L412)

```diff
-             return (0, sZ.f)(QZ) || "inGame" === QZ && !ZZ.settled
+             return (0, Sk.d)(Ck) || "inGame" === Ck && !kk.settled
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L427) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L427)

```diff
-           pZ.l.unsubscribe(GZ)
+           wk.k.unsubscribe(Tk)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L431-L433` → after: `L431-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L431-L433) · [Before (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L431-L433)

```diff
-     const NZ = () => aZ.e.get("gameState"),
-       gZ = rZ(GZ.g, NZ, yZ.i),
-       IZ = rZ(GZ.j, NZ, yZ.i),
+     const Vk = () => Xk.b.get("gameState"),
+       Yk = Gk(Tk.j, Vk, ik.h),
+       dk = Gk(Tk.n, Vk, ik.h),
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L438-L445` → after: `L438-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L438-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L438-L454) · [Before (L438-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L438-L445)

```diff
-   39564: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => yZ
-     });
-     var aZ = QZ(13968),
-       sZ = QZ(39567),
-       GZ = QZ(8451),
-       pZ = QZ(39545);
+   14282: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => ik,
+       h: () => Gk
+     });
+     var Xk = Ck(14288),
+       Sk = Ck(14271),
+       Tk = Ck(8679),
+       wk = Ck(14296);
+ 
+     function ik(kk, ek) {
+       return kk.find((kk => {
+         var Ck;
+         const Xk = null === (Ck = /\.([^.]+)$/.exec(kk.split("?", 1)[0])) || void 0 === Ck ? void 0 : Ck[1];
+         return void 0 !== Xk && ek(Xk.toLowerCase())
+       }))
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L450-L455` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L459) · [Before (L450-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L450-L455)

```diff
-           const QZ = (sZ = (0, aZ.q)(fZ).src, GZ = ZZ.canPlay, sZ.find((ZZ => {
-             var fZ;
-             const QZ = null === (fZ = /\.([^.]+)$/.exec(ZZ.split("?", 1)[0])) || void 0 === fZ ? void 0 : fZ[1];
-             return void 0 !== QZ && GZ(QZ.toLowerCase())
-           })));
-           var sZ, GZ;
+           const Ck = ik((0, Xk.q)(ek).src, kk.canPlay);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L460` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L464) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L460)

```diff
-         const rZ = (0, aZ.h)(GZ),
+         const Gk = (0, Xk.g)(Tk),
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L462-L463` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L466-L467) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L462-L463)

```diff
-         fZ.has(rZ) || (fZ.add(rZ), NZ.push(...sZ((0, aZ.j)(rZ).filter((ZZ => ZZ !== GZ)))));
-         const [gZ, IZ] = null !== (yZ = [...aZ.e].find((ZZ => {
+         ek.has(Gk) || (ek.add(Gk), Vk.push(...Sk((0, Xk.i)(Gk).filter((kk => kk !== Tk)))));
+         const [Yk, dk] = null !== (ik = [...Xk.c].find((kk => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L466` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L470) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L466)

```diff
-         }))) && void 0 !== yZ ? yZ : [void 0, []];
+         }))) && void 0 !== ik ? ik : [void 0, []];
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L469` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L473) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L469)

```diff
-           for (const ZZ of IZ) fZ.has(ZZ) || (fZ.add(ZZ), NZ.push(...sZ((0, aZ.j)(ZZ))))
+           for (const kk of dk) ek.has(kk) || (ek.add(kk), Vk.push(...Sk((0, Xk.i)(kk))))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L471` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L475) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L471)

```diff
-         NZ.length > 0 && (0, pZ.b)(NZ, ZZ)
+         Vk.length > 0 && (0, wk.c)(Vk, kk)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L474-L475` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L478-L479) · [Before (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L474-L475)

```diff
-       ...QZ(39554).c,
-       fetchFile: sZ.b,
+       ...Ck(14299).e,
+       fetchFile: Sk.d,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L479-L486` → after: `L483-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L483-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L483-L490) · [Before (L479-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L479-L486)

```diff
-   39569: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => oZ,
-       g: () => zZ,
-       k: () => qZ
-     });
-     var aZ = QZ(2275),
-       sZ = QZ(8451);
+   39844: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Ak,
+       f: () => xk,
+       h: () => Pk
+     });
+     var Xk = Ck(2417),
+       Sk = Ck(8679);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L516` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L520) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L516)

```diff
-       ZZ !== vZ && (0, aZ.l)("audio") && (0, aZ.i)("audio", "lava: muffle " + (ZZ ? "on" : "off")), vZ = ZZ, hZ()
+       kk !== Qk && (0, Xk.n)("audio") && (0, Xk.i)("audio", "lava: muffle " + (kk ? "on" : "off")), Qk = kk, ck()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L526-L527` → after: `L530-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L530-L531) · [Before (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L526-L527)

```diff
-       if (!fZ || !QZ) return IZ = null, void((0, aZ.l)("audio") && (0, aZ.i)("audio", `muffle: no audio output yet, not muffled (${null!==ZZ&&void 0!==ZZ?ZZ:"out"})`));
-       IZ = ZZ, null !== CZ && (clearTimeout(CZ), CZ = null), NZ && NZ.context === fZ && gZ || (NZ = fZ.createBiquadFilter(), NZ.type = "lowpass", NZ.Q.value = GZ[null !== ZZ && void 0 !== ZZ ? ZZ : "water"].q, gZ = !1);
+       if (!ek || !Ck) return dk = null, void((0, Xk.n)("audio") && (0, Xk.i)("audio", `muffle: no audio output yet, not muffled (${null!==kk&&void 0!==kk?kk:"out"})`));
+       dk = kk, null !== uk && (clearTimeout(uk), uk = null), Vk && Vk.context === ek && Yk || (Vk = ek.createBiquadFilter(), Vk.type = "lowpass", Vk.Q.value = Tk[null !== kk && void 0 !== kk ? kk : "water"].q, Yk = !1);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L537` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L541) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L537)

```diff
-         return gZ ? (qZ.setValueAtTime(qZ.value, hZ), zZ.cancelScheduledValues(hZ), zZ.setValueAtTime(zZ.value, hZ), zZ.linearRampToValueAtTime(yZ, hZ + pZ)) : (qZ.setValueAtTime(uZ(fZ), hZ), zZ.cancelScheduledValues(hZ), zZ.setValueAtTime(yZ, hZ), NZ.connect(fZ.destination), QZ. … [truncated]
+         return Yk ? (Pk.setValueAtTime(Pk.value, ck), xk.cancelScheduledValues(ck), xk.setValueAtTime(xk.value, ck), xk.linearRampToValueAtTime(ik, ck + wk)) : (Pk.setValueAtTime(Jk(ek), ck), xk.cancelScheduledValues(ck), xk.setValueAtTime(ik, ck), Vk.connect(ek.destination), Ck. … [truncated]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L552` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L556) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L552)

```diff
-       ZZ && ZZ.context === fZ && (ZZ.connect(fZ.destination), JZ(ZZ, NZ)), NZ.disconnect(), (0, aZ.l)("audio") && (0, aZ.i)("audio", "muffle: low-pass out of the graph")
+       kk && kk.context === ek && (kk.connect(ek.destination), Uk(kk, Vk)), Vk.disconnect(), (0, Xk.n)("audio") && (0, Xk.i)("audio", "muffle: low-pass out of the graph")
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L563-L566` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L567-L570) · [Before (L563-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L563-L566)

```diff
-   39577: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => GZ,
-       e: () => aZ
+   39850: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Tk,
+       h: () => Xk
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L634` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/136.js#L638) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/136.js#L634)

```diff
-         return ZZ ? fZ : null
+         return kk ? ek : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/137.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/137.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [133, 137];
+ export const ids = [134, 137];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/137.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/137.js#L4)

```diff
-   42707: (ZZ, fZ, QZ) => {
+   39839: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/137.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/137.js#L6)

```diff
-       recoverAudio: () => yZ
+       countDecodesAs: () => uk,
+       decodedAudio: () => Kk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L8-L11` → after: `L9-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/137.js#L9-L32) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/137.js#L8-L11)

```diff
-     var aZ = QZ(1173),
-       sZ = QZ(8451),
-       GZ = QZ(7631);
-     let pZ = null;
+     var Xk = Ck(6597),
+       Sk = Ck(1964),
+       Tk = Ck(8679);
+     const wk = Tk.Howler,
+       ik = new Map;
+     let Gk = 0;
+     const Vk = {
+         song: 0,
+         sound: 0
+       },
+       Yk = new WeakMap,
+       dk = new WeakSet;
+ 
+     function uk(kk, ek) {
+       return Yk.set(kk, ek), kk
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L14-L31` → after: `L35-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L35-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/137.js#L35-L103) · [Before (L14-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/137.js#L14-L31)

```diff
-       var fZ;
-       const QZ = sZ.howlerOutput.ctx;
-       if (!QZ) return;
-       if (null === (fZ = pZ) || void 0 === fZ || fZ.abort(), pZ = null, "hidden" !== document.visibilityState && ("running" === QZ.state ? (0, sZ.howlerResumed)() : (0, sZ.resumeHowler)(), ZZ()), "running" === QZ.state) return;
-       const yZ = new AbortController;
-       pZ = yZ;
-       const rZ = ZZ => {
-         "running" !== QZ.state ? (0, aZ.b)(ZZ.timeStamp, sZ.resumeHowler) : yZ.abort()
-       };
-       for (const aZ of GZ.e) document.addEventListener(aZ, rZ, {
-         capture: !0,
-         signal: yZ.signal
-       });
-       QZ.addEventListener("statechange", (() => {
-         "running" === QZ.state && yZ.abort()
-       }), {
- ... (2 more removed lines; see GitHub link above)
+       if (dk.has(kk)) return;
+       dk.add(kk);
+       const ek = 1 === kk.decodeAudioData.length,
+         Ck = kk.decodeAudioData.bind(kk);
+       kk.decodeAudioData = (kk, Xk, Sk) => {
+         const Tk = kk => {
+           const ek = wk._howls.filter((kk => "loaded" !== kk._state));
+           try {
+             null === Xk || void 0 === Xk || Xk(kk)
+           } finally {
+             const Ck = ek.find((kk => "loaded" === kk._state));
+             void 0 !== Ck && "string" === typeof Ck._src && function(kk, ek, Ck) {
+               var Xk, Sk;
+               const Tk = Ck.length * Ck.numberOfChannels * Float32Array.BYTES_PER_ELEMENT,
+                 wk = Yk.get(kk);
+               Gk += Tk - (null !== (Xk = null === (Sk = ik.get(ek)) || void 0 === Sk ? void 0 : Sk.bytes) && void 0 !== Xk ? Xk : 0), ik.set(ek, {
+ ... (53 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L34` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/137.js#L106) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/137.js#L34)

```diff
-   8451: (ZZ, fZ, QZ) => {
+   8679: (kk, ek, Ck) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L45-L47` → after: `L117-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/137.js#L117-L119) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/137.js#L45-L47)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
+     var Xk, Sk = Ck(8684),
+       Tk = Ck(1175),
+       wk = Ck(7909);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L53` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/137.js#L125) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/137.js#L53)

```diff
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
+       if (ik.ctx || !ik.usingWebAudio || "undefined" === typeof AudioContext || !(0, wk.h)()) return;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L65` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/137.js#L137) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/137.js#L65)

```diff
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       Sk.gain.setValueAtTime(ik._muted ? 0 : null !== (kk = ik._volume) && void 0 !== kk ? kk : 1, Xk.currentTime), Sk.connect(Xk.destination), ik.ctx = Xk, ik.masterGain = Sk, null === (ek = ik._setup) || void 0 === ek || ek.call(ik)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L109` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/137.js#L181) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/137.js#L109)

```diff
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
+     }, (0, wk.h)() && (ik._unlockAudio = () => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L134` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/137.js#L206) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/137.js#L134)

```diff
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
+           } else "afterPaint" === Xk && (Xk = "queued", (0, Tk.e)(ek.timeStamp, (() => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L142` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/137.js#L214) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/137.js#L142)

```diff
-       for (const GZ of pZ.b) document.addEventListener(GZ, NZ, {
+       for (const Tk of wk.d) document.addEventListener(Tk, Vk, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L207` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/137.js#L279) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/137.js#L207)

```diff
-     oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
+     Ak && (ik._autoSuspend = () => ck > 0 ? Sk.Howler : Ak()), Promise.all([Ck.e(265), Ck.e(264)]).then((() => Ck(14263))).catch((kk => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/138.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/138.js#L3)

```diff
- export const ids = [138];
+ export const ids = [134, 138];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5-L9` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/138.js#L4-L21) · [Before (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/138.js#L5-L9)

```diff
-   8455: (ZZ, fZ, QZ) => {
-     var aZ;
-     ! function() {
-       var sZ = function() {
-         this.init()
+   42877: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       recoverAudio: () => ik
+     });
+     var Xk = Ck(1175),
+       Sk = Ck(8679),
+       Tk = Ck(7909);
+     let wk = null;
+ 
+     function ik(kk) {
+       var ek;
+       const Ck = Sk.howlerOutput.ctx;
+       if (!Ck) return;
+       if (null === (ek = wk) || void 0 === ek || ek.abort(), wk = null, "hidden" !== document.visibilityState && ("running" === Ck.state ? (0, Sk.howlerResumed)() : (0, Sk.resumeHowler)(), kk()), "running" === Ck.state) return;
+       const ik = new AbortController;
+       wk = ik;
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11-L163` → after: `L23-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L23-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/138.js#L23-L106) · [Before (L11-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/138.js#L11-L163)

```diff
-       sZ.prototype = {
-         init: function() {
-           var ZZ = this || GZ;
-           return ZZ._counter = 1e3, ZZ._html5AudioPool = [], ZZ.html5PoolSize = 10, ZZ._codecs = {}, ZZ._howls = [], ZZ._muted = !1, ZZ._volume = 1, ZZ._canPlayEvent = "canplaythrough", ZZ._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, Z … [truncated]
-         },
-         volume: function(ZZ) {
-           var fZ = this || GZ;
-           if (ZZ = parseFloat(ZZ), fZ.ctx || KZ(), "undefined" !== typeof ZZ && ZZ >= 0 && ZZ <= 1) {
-             if (fZ._volume = ZZ, fZ._muted) return fZ;
-             fZ.usingWebAudio && fZ.masterGain.gain.setValueAtTime(ZZ, GZ.ctx.currentTime);
-             for (var QZ = 0; QZ < fZ._howls.length; QZ++)
-               if (!fZ._howls[QZ]._webAudio)
-                 for (var aZ = fZ._howls[QZ]._getSoundIds(), sZ = 0; sZ < aZ.length; sZ++) {
-                   var pZ = fZ._howls[QZ]._soundById(aZ[sZ]);
-                   pZ && pZ._node && (pZ._node.volume = pZ._volume * ZZ)
-                 }
- ... (137 more removed lines; see GitHub link above)
+       for (const Xk of Tk.e) document.addEventListener(Xk, Gk, {
+         capture: !0,
+         signal: ik.signal
+       });
+       Ck.addEventListener("statechange", (() => {
+         "running" === Ck.state && ik.abort()
+       }), {
+         signal: ik.signal
+       })
+     }
+   },
+   8679: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       Howl: () => Sk.Howl,
+       Howler: () => Sk.Howler,
+       howlerOutput: () => Gk,
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L165-L168` → after: `L108-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L108-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/138.js#L108-L136) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/138.js#L165-L168)

```diff
-       };
-       var GZ = new sZ,
-         pZ = function(ZZ) {
-           ZZ.src && 0 !== ZZ.src.length ? this.init(ZZ) : console.error("An array of source files must be passed with any new Howl.")
+       }
+     }, (0, wk.h)() && (ik._unlockAudio = () => {
+       const kk = ik.ctx;
+       if (ik._audioUnlocked || !kk) return;
+       ik.autoUnlock = !1;
+       const ek = kk.createBuffer(1, 1, 22050);
+       ik._scratchBuffer = ek;
+       const Ck = new AbortController;
+       let Xk = "afterPaint";
+       const Sk = () => {
+           var Xk;
+           if (ik._audioUnlocked) return;
+           null === (Xk = ik._autoResume) || void 0 === Xk || Xk.call(ik);
+           const Sk = kk.createBufferSource();
+           Sk.buffer = ek, Sk.connect(kk.destination), Sk.start(0), kk.resume().catch((() => {})), Sk.onended = () => {
+             Sk.disconnect(0), ik._audioUnlocked = !0, Ck.abort();
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L170-L266` → after: `L138-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L138-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/138.js#L138-L172) · [Before (L170-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/138.js#L170-L266)

```diff
-       pZ.prototype = {
-         init: function(ZZ) {
-           var fZ = this;
-           return GZ.ctx || KZ(), fZ._autoplay = ZZ.autoplay || !1, fZ._format = "string" !== typeof ZZ.format ? ZZ.format : [ZZ.format], fZ._html5 = ZZ.html5 || !1, fZ._muted = ZZ.mute || !1, fZ._loop = ZZ.loop || !1, fZ._pool = ZZ.pool || 5, fZ._preload = "boolean" !== typeof ZZ … [truncated]
-             method: ZZ.xhr && ZZ.xhr.method ? ZZ.xhr.method : "GET",
-             headers: ZZ.xhr && ZZ.xhr.headers ? ZZ.xhr.headers : null,
-             withCredentials: !(!ZZ.xhr || !ZZ.xhr.withCredentials) && ZZ.xhr.withCredentials
-           }, fZ._duration = 0, fZ._state = "unloaded", fZ._sounds = [], fZ._endTimers = {}, fZ._queue = [], fZ._playLock = !1, fZ._onend = ZZ.onend ? [{
-             fn: ZZ.onend
-           }] : [], fZ._onfade = ZZ.onfade ? [{
-             fn: ZZ.onfade
-           }] : [], fZ._onload = ZZ.onload ? [{
-             fn: ZZ.onload
-           }] : [], fZ._onloaderror = ZZ.onloaderror ? [{
-             fn: ZZ.onloaderror
-           }] : [], fZ._onplayerror = ZZ.onplayerror ? [{
- ... (81 more removed lines; see GitHub link above)
+       for (const Tk of ["touchstart", "touchend"]) document.addEventListener(Tk, Gk, {
+         capture: !0,
+         signal: Ck.signal
+       });
+       for (const Tk of wk.d) document.addEventListener(Tk, Vk, {
+         capture: !0,
+         signal: Ck.signal
+       })
+     });
+     let ck = 0;
+     const Ak = null === (Xk = ik._autoSuspend) || void 0 === Xk ? void 0 : Xk.bind(Sk.Howler);
+ 
+     function yk() {
+       nk();
+       const {
+         ctx: kk,
+ ... (19 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L268-L891` → after: `L174-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L174-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/138.js#L174-L188) · [Before (L268-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/138.js#L268-L891)

```diff
-           if (!(NZ >= KZ)) {
-             var uZ = yZ._node;
-             if (QZ._webAudio) {
-               var qZ = function() {
-                 QZ._playLock = !1, vZ(), QZ._refreshBuffer(yZ);
-                 var ZZ = yZ._muted || QZ._muted ? 0 : yZ._volume;
-                 uZ.gain.setValueAtTime(ZZ, GZ.ctx.currentTime), yZ._playStart = GZ.ctx.currentTime, "undefined" === typeof uZ.bufferSource.start ? yZ._loop ? uZ.bufferSource.noteGrainOn(0, NZ, 86400) : uZ.bufferSource.noteGrainOn(0, NZ, gZ) : yZ._loop ? uZ.bufferSource.start(0, N … [truncated]
-                   QZ._emit("play", yZ._id), QZ._loadQueue()
-                 }), 0)
-               };
-               "running" === GZ.state && "interrupted" !== GZ.ctx.state ? qZ() : (QZ._playLock = !0, QZ.once("resume", qZ), QZ._clearTimer(yZ._id))
-             } else {
-               var zZ = function() {
-                 uZ.currentTime = NZ, uZ.muted = yZ._muted || QZ._muted || GZ._muted || uZ.muted, uZ.volume = yZ._volume * GZ.volume(), uZ.playbackRate = yZ._rate;
-                 try {
-                   var aZ = uZ.play();
- ... (608 more removed lines; see GitHub link above)
+           kk.suspend().then(Xk, Xk)
+         },
+         wake: Rk
+       } : null
+     }
+ 
+     function Uk() {
+       ik._suspendTimer && (clearTimeout(ik._suspendTimer), ik._suspendTimer = null)
+     }
+ 
+     function Rk() {
+       const kk = ik.ctx;
+       if (kk && "running" !== kk.state) {
+         if ("suspending" === ik.state) return ik._resumeAfterSuspend = !0, void kk.resume().catch((() => {}));
+         Uk(), kk.resume().then(pk, (() => {}))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L893` → after: `L190-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/138.js#L190-L209) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/138.js#L893)

```diff
-     }()
+     }
+ 
+     function lk() {
+       "suspending" !== ik.state ? pk() : ik._resumeAfterSuspend = !0
+     }
+ 
+     function pk() {
+       var kk;
+       ik.state = "running";
+       for (const ek of ik._howls) ek._emit("resume");
+       null === (kk = ik._autoSuspend) || void 0 === kk || kk.call(ik)
+     }
+ 
+     function nk() {
+       var kk;
+       (ik.volume(), ik.ctx && ik.autoUnlock) && (null === (kk = ik._unlockAudio) || void 0 === kk || kk.call(ik))
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/139.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/139.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226)

#### 1. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L4-L182` → after: `L5-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L5-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/139.js#L5-L163) · [Before (L4-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/139.js#L4-L182)

```diff
-   8475: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => CZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(1829),
-       pZ = QZ(1923),
-       yZ = QZ(5619),
-       rZ = QZ(826),
-       NZ = QZ(5596),
-       gZ = QZ(6945),
-       IZ = QZ(1395);
- 
-     function CZ(ZZ) {
-       let {
- ... (163 more removed lines; see GitHub link above)
+   8684: (kk, ek, Ck) => {
+     var Xk;
+     ! function() {
+       var Sk = function() {
+         this.init()
+       };
+       Sk.prototype = {
+         init: function() {
+           var kk = this || Tk;
+           return kk._counter = 1e3, kk._html5AudioPool = [], kk.html5PoolSize = 10, kk._codecs = {}, kk._howls = [], kk._muted = !1, kk._volume = 1, kk._canPlayEvent = "canplaythrough", kk._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, k … [truncated]
+         },
+         volume: function(kk) {
+           var ek = this || Tk;
+           if (kk = parseFloat(kk), ek.ctx || Kk(), "undefined" !== typeof kk && kk >= 0 && kk <= 1) {
+             if (ek._volume = kk, ek._muted) return ek;
+             ek.usingWebAudio && ek.masterGain.gain.setValueAtTime(kk, Tk.ctx.currentTime);
+ ... (143 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L184-L248` → after: `L165-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L165-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/139.js#L165-L782) · [Before (L184-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/139.js#L184-L248)

```diff
-       }), [QZ, ...fZ]);
-       return [yZ, (0, aZ.useCallback)((ZZ => {
-         rZ((fZ => "loaded" === fZ.status ? {
-           status: "loaded",
-           data: ZZ(fZ.data)
-         } : fZ))
-       }), [])]
-     }
- 
-     function GZ(ZZ, fZ, QZ, aZ) {
-       return sZ(ZZ, fZ, QZ, aZ)[0]
-     }
- 
-     function pZ() {
-       for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-       return fZ.some((ZZ => "error" === ZZ.status)) ? "error" : fZ.some((ZZ => "loading" === ZZ.status)) ? "loading" : "ready"
- ... (49 more removed lines; see GitHub link above)
+       };
+       var Tk = new Sk,
+         wk = function(kk) {
+           kk.src && 0 !== kk.src.length ? this.init(kk) : console.error("An array of source files must be passed with any new Howl.")
+         };
+       wk.prototype = {
+         init: function(kk) {
+           var ek = this;
+           return Tk.ctx || Kk(), ek._autoplay = kk.autoplay || !1, ek._format = "string" !== typeof kk.format ? kk.format : [kk.format], ek._html5 = kk.html5 || !1, ek._muted = kk.mute || !1, ek._loop = kk.loop || !1, ek._pool = kk.pool || 5, ek._preload = "boolean" !== typeof kk … [truncated]
+             method: kk.xhr && kk.xhr.method ? kk.xhr.method : "GET",
+             headers: kk.xhr && kk.xhr.headers ? kk.xhr.headers : null,
+             withCredentials: !(!kk.xhr || !kk.xhr.withCredentials) && kk.xhr.withCredentials
+           }, ek._duration = 0, ek._state = "unloaded", ek._sounds = [], ek._endTimers = {}, ek._queue = [], ek._playLock = !1, ek._onend = kk.onend ? [{
+             fn: kk.onend
+           }] : [], ek._onfade = kk.onfade ? [{
+             fn: kk.onfade
+ ... (602 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L250-L253` → after: `L784-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L784-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/139.js#L784-L789) · [Before (L250-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/139.js#L250-L253)

```diff
-         for (let rZ = sZ.exec(ZZ); rZ; rZ = sZ.exec(ZZ)) {
-           const QZ = CZ(ZZ, fZ, rZ.index) - rZ.index;
-           if (rZ[0] = rZ[0].slice(QZ), rZ.index += QZ, GZ.push(rZ), !fZ.global) break;
-           sZ.lastIndex = pZ(rZ)
+         for (var Tk = Xk._getSoundIds(Ck), wk = 0; wk < Tk.length; wk++) {
+           var ik = Xk._soundById(Tk[wk]);
+           if (ik) {
+             if ("number" !== typeof kk) return ik._stereo;
+             ik._stereo = kk, ik._pos = [kk, 0, 0], ik._node && (ik._pannerAttr.panningModel = "equalpower", ik._panner && ik._panner.pan || ek(ik, Sk), "spatial" === Sk ? "undefined" !== typeof ik._panner.positionX ? (ik._panner.positionX.setValueAtTime(kk, Howler.ctx.currentTime … [truncated]
+           }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L256-L263` → after: `L792-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L792-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/139.js#L792-L811) · [Before (L256-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/139.js#L256-L263)

```diff
-       }(ZZ, fZ, QZ.notAfter) : function(ZZ, fZ, QZ) {
-         const aZ = new RegExp(fZ.source, `${fZ.flags.replace(/[gy]/g,"")}g`),
-           sZ = [];
-         for (let GZ = aZ.exec(ZZ); GZ; GZ = aZ.exec(ZZ))
-           if (!QZ || QZ(GZ)) {
-             if (sZ.push(GZ), !fZ.global) break;
-             "" === GZ[0] && (aZ.lastIndex = CZ(ZZ, fZ, aZ.lastIndex))
-           } else aZ.lastIndex = CZ(ZZ, fZ, GZ.index);
+       }, Howl.prototype.pos = function(kk, Ck, Xk, Sk) {
+         var Tk = this;
+         if (!Tk._webAudio) return Tk;
+         if ("loaded" !== Tk._state) return Tk._queue.push({
+           event: "pos",
+           action: function() {
+             Tk.pos(kk, Ck, Xk, Sk)
+           }
+         }), Tk;
+         if (Ck = "number" !== typeof Ck ? 0 : Ck, Xk = "number" !== typeof Xk ? -.5 : Xk, "undefined" === typeof Sk) {
+           if ("number" !== typeof kk) return Tk._pos;
+           Tk._pos = [kk, Ck, Xk]
+         }
+         for (var wk = Tk._getSoundIds(Sk), ik = 0; ik < wk.length; ik++) {
+           var Gk = Tk._soundById(wk[ik]);
+           if (Gk) {
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L265-L473` → after: `L813-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L813-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/139.js#L813-L891) · [Before (L265-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/139.js#L265-L473)

```diff
-       }(ZZ, fZ, QZ)
-     }
- 
-     function gZ(ZZ, fZ, QZ, aZ) {
-       let sZ = "",
-         GZ = 0;
-       for (const pZ of NZ(ZZ, fZ, QZ)) sZ += ZZ.slice(GZ, pZ.index) + aZ(pZ), GZ = pZ.index + pZ[0].length;
-       return sZ + ZZ.slice(GZ)
-     }
- 
-     function IZ(ZZ, fZ, QZ) {
-       const aZ = [];
-       let sZ = 0;
-       for (const GZ of NZ(ZZ, fZ, QZ)) aZ.push(ZZ.slice(sZ, GZ.index)), sZ = GZ.index + GZ[0].length;
-       return [...aZ, ZZ.slice(sZ)]
-     }
- ... (193 more removed lines; see GitHub link above)
+       }, Howl.prototype.orientation = function(kk, Ck, Xk, Sk) {
+         var Tk = this;
+         if (!Tk._webAudio) return Tk;
+         if ("loaded" !== Tk._state) return Tk._queue.push({
+           event: "orientation",
+           action: function() {
+             Tk.orientation(kk, Ck, Xk, Sk)
+           }
+         }), Tk;
+         if (Ck = "number" !== typeof Ck ? Tk._orientation[1] : Ck, Xk = "number" !== typeof Xk ? Tk._orientation[2] : Xk, "undefined" === typeof Sk) {
+           if ("number" !== typeof kk) return Tk._orientation;
+           Tk._orientation = [kk, Ck, Xk]
+         }
+         for (var wk = Tk._getSoundIds(Sk), ik = 0; ik < wk.length; ik++) {
+           var Gk = Tk._soundById(wk[ik]);
+           if (Gk) {
+ ... (63 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L475-L479` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/139.js#L893-L894) · [Before (L475-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/139.js#L475-L479)

```diff
-       return aZ
-     }
-   },
-   10169: () => {},
-   8472: () => {}
+     }()
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/140.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/140.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L4)

```diff
-   55201: ZZ => {
+   8708: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => uk
+     });
+     var Xk = Ck(1363),
+       Sk = Ck.n(Xk),
+       Tk = Ck(1917),
+       wk = Ck(2019),
+       ik = Ck(5812),
+       Gk = Ck(814),
+       Vk = Ck(5784),
+       Yk = Ck(7178),
+       dk = Ck(1402);
+ 
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L6-L7` → after: `L19-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L19-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L19-L47) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L6-L7)

```diff
-       var fZ = new Error("Cannot find module '" + ZZ + "'");
-       throw fZ.code = "MODULE_NOT_FOUND", fZ
+       let {
+         game: ek,
+         defer: Ck = !1
+       } = kk;
+       const Xk = (0, Gk.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         uk = (0, Vk.g)(ek, Xk),
+         Kk = (0, ik.e)(uk, {
+           defer: Ck
+         }),
+         Qk = void 0 !== Kk.blurhash;
+       return (0, dk.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [Kk.isLoading && !Qk && (0, dk.jsx)(wk.b, {
+           loaderType: "Secondary"
+         }), !Kk.failed && (null !== Kk.src || Qk) && (0, dk.jsx)("div", {
+           className: Sk()("SchematicImage", Yk.j, {
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L11` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L50) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L11)

```diff
-   55259: (ZZ, fZ, QZ) => {
+   10454: (kk, ek, Ck) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L14-L24` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L53-L56) · [Before (L14-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L14-L24)

```diff
-       d: () => sZ
-     });
-     const aZ = "Sends one question to the AI",
-       sZ = {
-         title: aZ,
-         "data-asks-ai": !0
-       }
-   },
-   55166: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ
+       e: () => dk,
+       h: () => Qk,
+       i: () => Kk,
+       l: () => uk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L26-L2367` → after: `L58-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L58-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L58-L67) · [Before (L26-L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L26-L2367)

```diff
-     const aZ = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	declare const lobbyOwnerId: string | null
- 
- 	interface Console {
- 		/** Log a message to chat. */
- 		log(message: any): void
- 	}
- 	declare const console: Console
- ... (2326 more removed lines; see GitHub link above)
+     Ck(10460);
+     var Xk = Ck(62),
+       Sk = Ck(2085),
+       Tk = Ck(1510),
+       wk = Ck(1917),
+       ik = Ck(2079),
+       Gk = Ck(1414),
+       Vk = Ck(10462),
+       Yk = Ck(1402);
+     const dk = (0, Xk.createContext)(!1);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L2369-L3097` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L69-L71) · [Before (L2369-L3097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L2369-L3097)

```diff
- 	// Special Armour
- 	| "Stomp Damage"
- 	| "Knockback Resist"
- 
- 	// Bows & Crossbows
- 	| "Arrow Speed"
- 	| "Arrow Damage"
- 	| "Quick Charge"
- 
- 	// Tools
- 	| "Break Speed"
- 	| "Momentum"
- 	| "Mining Yield"
- 	| "Farming Yield"
- 	| "Mining Aura"
- 	| "Digging Aura"
- ... (713 more removed lines; see GitHub link above)
+     function uk() {
+       return (0, Xk.useContext)(dk)
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L3099-L3100` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L73-L78) · [Before (L3099-L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L3099-L3100)

```diff
- 	altYVelocityInaccuracy?: number
- 	altInaccuracyFromJump?: number
+     function Kk() {
+       const {
+         userContext: kk
+       } = (0, Gk.b)(), [ek] = (0, Sk.f)();
+       return ek.get(Vk.r) === Vk.o && kk.playerHasRank("developer")
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L3102` → after: `L80-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L80-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L80-L94) · [Before (L3102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L3102)

```diff
- 	hasVerticalInaccuracy?: boolean
+     function Qk(kk) {
+       let {
+         to: ek
+       } = kk;
+       const {
+         t: Ck
+       } = (0, Tk.D)();
+       return (0, Yk.jsxs)(ik.LinkPreserveSearch, {
+         className: "StudioMonetiseLink StudioMonetiseArrowLink",
+         to: ek,
+         children: [(0, Yk.jsx)(wk.c, {
+           name: "eye"
+         }), Ck("creatorMonetise:viewAsCreator")]
+       })
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L3104` → after: `L96-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L96-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L96-L139) · [Before (L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L3104)

```diff
- 	keepScopeOnShot?: boolean
+     function Jk(kk) {
+       let {
+         name: ek,
+         exitTo: Ck,
+         tabTo: Xk
+       } = kk;
+       const {
+         t: Sk
+       } = (0, Tk.D)(), [Gk, Vk] = Sk("creatorMonetise:viewingAs", {
+         name: "\x01"
+       }).split("\x01");
+       return (0, Yk.jsxs)("div", {
+         className: "CreatorViewBar",
+         children: [(0, Yk.jsxs)("span", {
+           className: "CreatorViewBarText",
+           children: [(0, Yk.jsx)(wk.c, {
+ ... (28 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L3106` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L141-L145) · [Before (L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L3106)

```diff
- 	aimZoomFactor?: number
+     function ik(kk) {
+       let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Ck = (0, Sk.s)((0, Xk.b)(kk), "monetise");
+       return ek ? `${Ck}&${Tk}=${wk}` : Ck
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L3108-L3117` → after: `L147-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L147-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L147-L162) · [Before (L3108-L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L3108-L3117)

```diff
- 	// Kickback
- 	kickbackDecreaseRate: number
- 	minKickback?: number
- 	maxKickback?: number
- 	kickbackRate?: number
- }
- type NonOverridableStats =
- 	// Precomputed values
- 	| "msPerRound"
- 	| "msPerRoundTouchScreen"
+     function Gk(kk) {
+       let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Ck = `${Sk.x.monetise}/${encodeURIComponent(kk)}`;
+       return ek ? `${Ck}?${Tk}=${wk}` : Ck
+     }
+     const Vk = "/docs/how-to-monetise-your-game"
+   },
+   10411: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Gk
+     });
+     var Xk = Ck(1363),
+       Sk = Ck.n(Xk),
+       Tk = Ck(745),
+       wk = Ck(1510),
+       ik = Ck(1402);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L3119-L3241` → after: `L164-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L164-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L164-L189) · [Before (L3119-L3241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L3119-L3241)

```diff
- 	// These two don't even work lol
- 	// TODO: Fix them
- 	| "tagSpeedMult"
- 	| "subsequentTagSpeedReductionScalar"
- type GunCategory = (_TypeOf["gunCategories"])[number]
- type WeaponComboInfo = Readonly<{
- 	comboWindowMs: number
- 	comboMultipliers: readonly number[]
- 	backstabAngle?: number // If present, hitting an enemy from behind within this angle (radians) skip to end of combo
- }>
- type AnyMetadataItem = Partial<BlockMetadataItem & NonBlockMetadataItem>
- type CustomItemStat = (_TypeOf["customItemStats"])[number]
- type InvenItem = { name: string; amount: number | null; attributes: ItemAttributes; typeObj: any }
- type RecipesForItem = RecursiveReadonly<
- 	{
- 		requires: { items: ItemName[]; amt: number }[]
- ... (107 more removed lines; see GitHub link above)
+     function Gk(kk) {
+       let {
+         ccu: ek
+       } = kk;
+       const {
+         t: Ck
+       } = (0, wk.D)();
+       return (0, ik.jsxs)("div", {
+         className: Sk()("StudioLiveCcu", {
+           StudioLiveCcuUnknown: null === ek
+         }),
+         children: [(0, ik.jsx)("span", {
+           className: "StudioLiveCcuDot"
+         }), Ck("studio:liveCcu", {
+           players: null === ek ? "-" : (0, Tk.K)(ek)
+         })]
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L3243-L3245` → after: `L191-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L191-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L191-L223) · [Before (L3243-L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L3243-L3245)

```diff
- 	// If a mob drops an item, then we choose a random amount within these bounds.
- 	dropMinAmount?: number
- 	dropMaxAmount?: number
+     function Sk(kk, ek, Ck, Sk) {
+       let {
+         keepOnReload: Tk,
+         keepOnFailedReload: wk = !1
+       } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+       const [ik, Gk] = (0, Xk.useState)({
+         status: "loading"
+       });
+       (0, Xk.useEffect)((() => {
+         if (!Ck) return;
+         let ek = !1;
+         return Gk((kk => "loaded" === kk.status && !0 === (null === Tk || void 0 === Tk ? void 0 : Tk(kk.data)) ? kk : {
+           status: "loading"
+         })), kk().then((kk => {
+           ek || Gk({
+             status: "loaded",
+ ... (17 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L3247-L4189` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L225-L227) · [Before (L3247-L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L3247-L4189)

```diff
- 	// If true, the item will "burst" out of the mob rather than just dropping.
- 	applyBurstImpulseToDrop?: boolean
- }>
- type MobBurstAttackInfo = Readonly<{
- 	burstAttackIntervals: readonly number[]
- }>
- type MobArmour = Partial<Readonly<Record<ArmourPart, MobArmourPiece>>>
- type MobWarpTargetSpecialAttackInfo = Readonly<{
- 	cooldown: number
- 	range: number
- 	sound: string | null
- 	delay: number
- 	minDestinationRadius: number
- 	maxDestinationRadius: number
- 	swingArm: boolean
- 	particleOpts: TempMobParticleOpts | null
- ... (927 more removed lines; see GitHub link above)
+     function Tk(kk, ek, Ck, Xk) {
+       return Sk(kk, ek, Ck, Xk)[0]
+     }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4191-L4452` → after: `L229-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L229-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L229-L232) · [Before (L4191-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L4191-L4452)

```diff
- type ClientOptions = {
- 		canChange: boolean
- 		/** How far, in blocks from the eye, the player can break, place and use blocks. 0 to 20. */
- 		blockReach: number
- 		ezBridging: boolean
- 		/** How long an ez bridging block grows before it is solid. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezBridgingGrowMs: number
- 		ezTowering: boolean
- 		/** How long an ez towering block grows before it is solid, for players who can't jump up (flying, no jump, or able to fly); everyone else jumps instead. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezToweringGrowMs: number
- 		speedMultiplier: number
- 		crouchingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		walkingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		runningSpeed: number
- ... (246 more removed lines; see GitHub link above)
+     function wk() {
+       for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
+       return ek.some((kk => "error" === kk.status)) ? "error" : ek.some((kk => "loading" === kk.status)) ? "loading" : "ready"
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4454` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L234) · [Before (L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L4454)

```diff
-   8460: (ZZ, fZ, QZ) => {
+   8686: (kk, ek, Ck) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4461-L4463` → after: `L241-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L241-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L241-L245) · [Before (L4461-L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L4461-L4463)

```diff
-       e: () => rZ,
-       h: () => NZ,
-       j: () => yZ,
+       b: () => Gk,
+       c: () => Vk,
+       d: () => ik,
+       f: () => Xk,
+       g: () => Sk,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4465-L4469` → after: `L247-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L247-L249) · [Before (L4465-L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L4465-L4469)

```diff
-       o: () => sZ,
-       p: () => GZ,
-       q: () => pZ,
-       s: () => gZ,
-       t: () => IZ
+       l: () => wk,
+       m: () => Yk,
+       q: () => dk
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4483` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L263) · [Before (L4483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L4483)

```diff
-       return ZZ.index > 0 && new RegExp(`[${fZ}]`).test(ZZ.input[ZZ.index - 1])
+       return kk.index > 0 && new RegExp(`[${ek}]`).test(kk.input[kk.index - 1])
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4491` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L271) · [Before (L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L4491)

```diff
-           sZ = new RegExp(`[^${QZ}](?:${fZ.source})`, `${aZ}g`),
+           Sk = new RegExp(`[^${Ck}](?:${ek.source})`, `${Xk}g`),
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4497` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L277) · [Before (L4497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L4497)

```diff
-           yZ = new RegExp(`(?:${fZ.source})`, `${aZ}y`).exec(ZZ);
+           ik = new RegExp(`(?:${ek.source})`, `${Xk}y`).exec(kk);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4509` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L289) · [Before (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L4509)

```diff
-         const aZ = new RegExp(fZ.source, `${fZ.flags.replace(/[gy]/g,"")}g`),
+         const Xk = new RegExp(ek.source, `${ek.flags.replace(/[gy]/g,"")}g`),
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4536` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L316) · [Before (L4536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L4536)

```diff
-       return QZ + (fZ.unicode && (null !== (aZ = ZZ.codePointAt(QZ)) && void 0 !== aZ ? aZ : 0) > 65535 ? 2 : 1)
+       return Ck + (ek.unicode && (null !== (Xk = kk.codePointAt(Ck)) && void 0 !== Xk ? Xk : 0) > 65535 ? 2 : 1)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4539` → after: `L319-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L319-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L319-L327) · [Before (L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L4539)

```diff
-   55247: ZZ => {
+   10352: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => wk,
+       e: () => ik,
+       g: () => Tk,
+       j: () => Sk
+     });
+     var Xk = Ck(10300);
+ 
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4541-L4542` → after: `L329-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L329-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L329-L507) · [Before (L4541-L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L4541-L4542)

```diff
-       var fZ = new Error("Cannot find module '" + ZZ + "'");
-       throw fZ.code = "MODULE_NOT_FOUND", fZ
+       return kk.split(" / ").pop()
+     }
+ 
+     function Tk(kk, ek) {
+       return /^-?\d+$/.test(ek) ? `${kk} ${ek}` : ek
+     }
+ 
+     function wk(kk, ek) {
+       for (const [Ck, Sk] of Object.entries(kk))
+         if (Ck !== Xk.c)
+           for (const [kk, Xk] of Object.entries(Sk)) ek(Ck, kk, Xk)
+     }
+ 
+     function ik(kk, ek) {
+       wk(kk, ((kk, Ck, Xk) => {
+         for (const [Sk, Tk] of Object.entries(Xk)) ek(kk, Ck, Sk, Tk)
+ ... (163 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4546-L4553` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/140.js#L510-L511) · [Before (L4546-L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/140.js#L4546-L4553)

```diff
-   55192: () => {},
-   55230: () => {},
-   55216: () => {},
-   55251: () => {},
-   55222: () => {},
-   55220: () => {},
-   55209: () => {},
-   55239: () => {}
+   10460: () => {},
+   8701: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/141.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/141.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417)

#### 1. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4-L17` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/141.js#L4) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/141.js#L4-L17)

```diff
-   8475: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => CZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(1829),
-       pZ = QZ(1923),
-       yZ = QZ(5619),
-       rZ = QZ(826),
-       NZ = QZ(5596),
-       gZ = QZ(6945),
-       IZ = QZ(1395);
- 
+   55458: kk => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L19-L44` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/141.js#L6-L7) · [Before (L19-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/141.js#L19-L44)

```diff
-       let {
-         game: fZ
-       } = ZZ;
-       const QZ = (0, rZ.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         aZ = (0, NZ.d)(fZ, QZ),
-         CZ = (0, yZ.g)(aZ),
-         KZ = void 0 !== CZ.blurhash;
-       return (0, IZ.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
-           loaderType: "Secondary"
-         }), !CZ.failed && (null !== CZ.src || KZ) && (0, IZ.jsx)("div", {
-           className: sZ()("SchematicImage", gZ.i, {
-             SchematicImageFadeIn: CZ.fadeIn && !KZ
-           }),
-           style: (0, gZ.e)(CZ),
- ... (10 more removed lines; see GitHub link above)
+       var ek = new Error("Cannot find module '" + kk + "'");
+       throw ek.code = "MODULE_NOT_FOUND", ek
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L47-L49` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/141.js#L11-L14) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/141.js#L47-L49)

```diff
-   8465: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => WZ
+   55523: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => Xk,
+       f: () => Sk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L51-L72` → after: `L16-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L16-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/141.js#L16-L35) · [Before (L51-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/141.js#L51-L72)

```diff
-     QZ(8472);
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(481),
-       yZ = QZ(1331),
-       rZ = QZ(746),
-       NZ = QZ(1509),
-       gZ = QZ(1422),
-       IZ = QZ(1957),
-       CZ = QZ(8475),
-       KZ = QZ(1909),
-       vZ = QZ(8482),
-       uZ = QZ(1923),
-       qZ = QZ(1970),
-       zZ = QZ(3124),
- ... (6 more removed lines; see GitHub link above)
+     const Xk = "Sends one question to the AI",
+       Sk = {
+         title: Xk,
+         "data-asks-ai": !0
+       }
+   },
+   55423: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => Xk
+     });
+     const Xk = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L74-L120` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/141.js#L37-L41) · [Before (L74-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/141.js#L74-L120)

```diff
-     function AZ() {
-       const {
-         t: ZZ
-       } = (0, NZ.J)(), fZ = (0, qZ.useNavigatePreserveSearch)(), QZ = (0, nZ.n)(), sZ = (0, aZ.useMemo)((() => [...oZ.c].sort(((fZ, aZ) => {
-         var sZ, GZ;
-         const pZ = (null !== (sZ = (0, nZ.d)(aZ, QZ)) && void 0 !== sZ ? sZ : 0) - (null !== (GZ = (0, nZ.d)(fZ, QZ)) && void 0 !== GZ ? GZ : 0);
-         return 0 !== pZ ? pZ : (0, cZ.s)(fZ, ZZ).localeCompare((0, cZ.s)(aZ, ZZ))
-       }))), [QZ, ZZ]);
-       return (0, bZ.jsxs)(bZ.Fragment, {
-         children: [(0, bZ.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, bZ.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: ZZ("studio:firstPartyGames")
-           })
-         }), (0, bZ.jsx)(vZ.b, {
- ... (31 more removed lines; see GitHub link above)
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L122-L233` → after: `L43-L4454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L43-L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/141.js#L43-L4454) · [Before (L122-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/141.js#L122-L233)

```diff
-     function WZ() {
-       const {
-         t: ZZ
-       } = (0, NZ.J)(), fZ = (0, qZ.useNavigatePreserveSearch)(), {
-         userContext: QZ,
-         isUserContextUpdating: sZ
-       } = (0, gZ.d)(), {
-         isCreating: oZ,
-         create: nZ
-       } = (0, zZ.g)(), [WZ, SZ] = (0, aZ.useState)(null), [LZ, eZ] = (0, aZ.useState)(null), [MZ, XZ] = (0, aZ.useState)(!1);
-       (0, aZ.useEffect)((() => {
-         sZ || (XZ(!1), IZ.c.getPublishedGamePreviews(QZ, {
-           searchQuery: null,
-           pageNumber: 1,
-           pageSize: 50,
-           onlyFavouriteGames: !1,
- ... (96 more removed lines; see GitHub link above)
+ 	interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4396 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L235` → after: `L4456-L4461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4456-L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/141.js#L4456-L4461) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/141.js#L235)

```diff
-   8490: (ZZ, fZ, QZ) => {
+   8686: (kk, ek, Ck) => {
+     function Xk(kk) {
+       return {
+         notAfter: kk
+       }
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L238` → after: `L4464-L4471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4464-L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/141.js#L4464-L4471) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/141.js#L238)

```diff
-       d: () => NZ
+       c: () => Vk,
+       d: () => ik,
+       f: () => Xk,
+       g: () => Sk,
+       k: () => Tk,
+       l: () => wk,
+       m: () => Yk,
+       q: () => dk
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L240-L244` → after: `L4473-L4474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4473-L4474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/141.js#L4473-L4474) · [Before (L240-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/141.js#L240-L244)

```diff
-     var aZ = QZ(746),
-       sZ = QZ(1509),
-       GZ = QZ(1794),
-       pZ = QZ(1994),
-       yZ = QZ(1395);
+     const Sk = Xk("\\w$."),
+       Tk = Xk("\\w.,");
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L247-L264` → after: `L4477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/141.js#L4477) · [Before (L247-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/141.js#L247-L264)

```diff
-       let {
-         ccu: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, sZ.J)(), pZ = QZ("studio:liveCcu", {
-         players: (0, aZ.M)(fZ)
-       });
-       return (0, yZ.jsx)(GZ.h, {
-         tooltipInner: pZ,
-         hoverOnly: !0,
-         children: (0, yZ.jsx)("span", {
-           className: "StudioTableThumbnailCcu SmallTextBold",
-           role: "img",
-           "aria-label": pZ,
-           children: (0, aZ.M)(fZ)
- ... (2 more removed lines; see GitHub link above)
+       return ek => Gk(ek, kk)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L268-L284` → after: `L4481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/141.js#L4481) · [Before (L268-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/141.js#L268-L284)

```diff
-       let {
-         thumbnail: fZ,
-         name: QZ,
-         ccu: aZ = null
-       } = ZZ;
-       return (0, yZ.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, yZ.jsxs)("div", {
-           className: "StudioTableThumbnail",
-           children: [fZ, null !== aZ && (0, yZ.jsx)(rZ, {
-             ccu: aZ
-           })]
-         }), (0, yZ.jsx)("span", {
-           className: "StudioTableGameName",
-           children: QZ
-         })]
- ... (1 more removed lines; see GitHub link above)
+       return ek => !kk.test(ek.input.slice(0, ek.index))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L287-L295` → after: `L4484-L4533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4484-L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/141.js#L4484-L4533) · [Before (L287-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/141.js#L287-L295)

```diff
-     function gZ(ZZ) {
-       let {
-         game: fZ
-       } = ZZ;
-       return (0, yZ.jsx)("img", {
-         className: "StudioTableThumbnailImage",
-         src: (0, pZ.r)(fZ),
-         alt: ""
-       })
+     function Gk(kk, ek) {
+       return kk.index > 0 && new RegExp(`[${ek}]`).test(kk.input[kk.index - 1])
+     }
+ 
+     function Vk(kk, ek, Ck) {
+       return function(kk) {
+         return void 0 !== kk && "function" !== typeof kk
+       }(Ck) ? function(kk, ek, Ck) {
+         const Xk = ek.flags.replace(/[gy]/g, ""),
+           Sk = new RegExp(`[^${Ck}](?:${ek.source})`, `${Xk}g`),
+           Tk = [],
+           wk = Ck => {
+             const Xk = Ck.index + Ck[0].length;
+             return ("" === Ck[0] ? uk(kk, ek, Xk) : Xk) - 1
+           },
+           ik = new RegExp(`(?:${ek.source})`, `${Xk}y`).exec(kk);
+ ... (34 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L308-L330` → after: `L4543-L4544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4543-L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/141.js#L4543-L4544) · [Before (L308-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/141.js#L308-L330)

```diff
-       let {
-         columns: fZ,
-         rows: QZ,
-         getRowKey: sZ,
-         renderRow: yZ,
-         className: rZ,
-         style: NZ
-       } = ZZ;
-       return (0, pZ.jsxs)("table", {
-         className: GZ()("Table", rZ),
-         style: NZ,
-         children: [(0, pZ.jsx)("thead", {
-           children: (0, pZ.jsx)("tr", {
-             children: fZ.map((ZZ => (0, pZ.jsx)("th", {
-               children: ZZ.header
-             }, ZZ.key)))
- ... (7 more removed lines; see GitHub link above)
+       var ek = new Error("Cannot find module '" + kk + "'");
+       throw ek.code = "MODULE_NOT_FOUND", ek
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L333` → after: `L4548-L4555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4548-L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/141.js#L4548-L4555) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/141.js#L333)

```diff
-   8472: () => {}
+   55453: () => {},
+   55494: () => {},
+   55473: () => {},
+   55513: () => {},
+   55490: () => {},
+   55482: () => {},
+   55470: () => {},
+   55498: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/142.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/142.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088)

#### 1. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L4)

```diff
-   8475: (ZZ, fZ, QZ) => {
+   8708: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L8)

```diff
-     var aZ = QZ(1360),
+     var Xk = Ck(1363),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L10-L20` → after: `L10-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L10-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L10-L21) · [Before (L10-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L10-L20)

```diff
-       GZ = QZ(1829),
-       pZ = QZ(1923),
-       yZ = QZ(5619),
-       rZ = QZ(826),
-       NZ = QZ(5596),
-       gZ = QZ(6945),
-       IZ = QZ(1395);
- 
-     function CZ(ZZ) {
-       let {
-         game: fZ
+       Tk = Ck(1917),
+       wk = Ck(2019),
+       ik = Ck(5812),
+       Gk = Ck(814),
+       Vk = Ck(5784),
+       Yk = Ck(7178),
+       dk = Ck(1402);
+ 
+     function uk(kk) {
+       let {
+         game: ek,
+         defer: Ck = !1
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L23-L24` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L24-L27) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L23-L24)

```diff
-         aZ = (0, NZ.d)(fZ, QZ),
-         CZ = (0, yZ.g)(aZ),
+         uk = (0, Vk.g)(ek, Xk),
+         Kk = (0, ik.e)(uk, {
+           defer: Ck
+         }),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L28` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L31) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L28)

```diff
-         children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
+         children: [Kk.isLoading && !Qk && (0, dk.jsx)(wk.b, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L31` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L34) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L31)

```diff
-           className: sZ()("SchematicImage", gZ.i, {
+           className: Sk()("SchematicImage", Yk.j, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L34-L35` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L37-L38) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L34-L35)

```diff
-           style: (0, gZ.e)(CZ),
-           children: (0, IZ.jsx)(gZ.c, {
+           style: (0, Yk.h)(Kk),
+           children: (0, dk.jsx)(Yk.d, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L40` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L43) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L40)

```diff
-           children: (0, IZ.jsx)(GZ.d, {
+           children: (0, dk.jsx)(Tk.c, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L47` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L50) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L47)

```diff
-   10182: (ZZ, fZ, QZ) => {
+   8694: (kk, ek, Ck) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L51-L53` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L54-L56) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L51-L53)

```diff
-     QZ(8472);
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+     Ck(8701);
+     var Xk = Ck(62),
+       Sk = Ck(1363),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L55-L145` → after: `L58-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L58-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L58-L75) · [Before (L55-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L55-L145)

```diff
-       pZ = QZ(481),
-       yZ = QZ(10180),
-       rZ = QZ(1331),
-       NZ = QZ(746),
-       gZ = QZ(1323),
-       IZ = QZ(1509),
-       CZ = QZ(1957),
-       KZ = QZ(6969),
-       vZ = QZ(1422),
-       uZ = QZ(8475),
-       qZ = QZ(5331),
-       zZ = QZ(5333),
-       hZ = QZ(1909),
-       oZ = QZ(7498),
-       nZ = QZ(8482),
-       JZ = QZ(1923),
- ... (75 more removed lines; see GitHub link above)
+       wk = Ck(447),
+       ik = Ck(1340),
+       Gk = Ck(745),
+       Vk = Ck(1510),
+       Yk = Ck(1414),
+       dk = Ck(2058),
+       uk = Ck(8708),
+       Kk = Ck(2007),
+       Qk = Ck(8715),
+       Jk = Ck(2019),
+       Pk = Ck(2079),
+       xk = Ck(3250),
+       ck = Ck(1917),
+       Ak = Ck(1334),
+       yk = Ck(5001),
+       Uk = Ck(8724),
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L151-L257` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L80-L85) · [Before (L151-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L151-L257)

```diff
-       } = (0, IZ.J)(), sZ = (0, cZ.useNavigatePreserveSearch)(), {
-         userContext: GZ,
-         isUserContextUpdating: LZ
-       } = (0, vZ.d)(), HZ = (0, AZ.n)(), [VZ, DZ] = (0, bZ.m)(), YZ = (OZ = VZ.get(EZ), XZ.some((ZZ => ZZ.scope === OZ)) ? OZ : iZ);
-       var OZ;
-       const FZ = function(ZZ) {
-           return pZ.fb.includes(ZZ) ? ZZ : null
-         }(VZ.get(tZ)),
-         TZ = (0, bZ.h)(VZ.get(bZ.e)),
-         [RZ, mZ] = (0, aZ.useState)(null),
-         [lZ, xZ] = (0, aZ.useState)(!1);
- 
-       function wZ(ZZ) {
-         DZ((fZ => {
-           (0, bZ.i)(fZ, EZ, ZZ.scope === iZ ? null : ZZ.scope), (0, bZ.i)(fZ, tZ, ZZ.category), (0, bZ.l)(fZ, ZZ.page)
-         }))
- ... (91 more removed lines; see GitHub link above)
+       } = (0, Vk.D)(), ek = (0, Pk.useNavigatePreserveSearch)(), Ck = (0, yk.h)(), Sk = (0, Xk.useMemo)((() => [...Ak.e].sort(((ek, Xk) => {
+         var Sk, Tk;
+         const wk = (null !== (Sk = (0, yk.b)(Xk, Ck)) && void 0 !== Sk ? Sk : 0) - (null !== (Tk = (0, yk.b)(ek, Ck)) && void 0 !== Tk ? Tk : 0);
+         return 0 !== wk ? wk : (0, Rk.o)(ek, kk).localeCompare((0, Rk.o)(Xk, kk))
+       }))), [Ck, kk]);
+       return (0, lk.jsxs)(lk.Fragment, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L262-L359` → after: `L90-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L90-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L90-L108) · [Before (L262-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L262-L359)

```diff
-             children: QZ("studio:leaderboard")
-           })
-         }), (0, MZ.jsxs)("div", {
-           className: "StudioLeaderboardBanner",
-           children: [!Zf && (0, MZ.jsx)("div", {
-             children: QZ("studio:leaderboardBanner")
-           }), Zf && (0, MZ.jsx)("div", {
-             children: QZ("studio:leaderboardDormantBanner")
-           }), (0, MZ.jsx)("div", {
-             children: QZ("studio:leaderboardMetricsBanner", {
-               days: pZ.lb
-             })
-           })]
-         }), jZ && (0, MZ.jsx)("div", {
-           className: "StudioLeaderboardScopes",
-           children: XZ.map((ZZ => (0, MZ.jsx)(hZ.U, {
- ... (82 more removed lines; see GitHub link above)
+             children: kk("studio:firstPartyGames")
+           })
+         }), (0, lk.jsx)(Qk.d, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: kk("general:game")
+           }, {
+             key: "ccu",
+             header: kk("studio:metricCcu")
+           }],
+           rows: Sk,
+           getRowKey: kk => kk,
+           renderRow: Xk => {
+             var Sk;
+             return (0, lk.jsxs)("tr", {
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L361-L362` → after: `L110-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L110-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L110-L116) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L361-L362)

```diff
-               children: [(0, MZ.jsx)(PZ, {
-                 position: ZZ.position
+               children: [(0, lk.jsx)("td", {
+                 children: (0, lk.jsx)(Uk.e, {
+                   thumbnail: (0, lk.jsx)(Uk.c, {
+                     game: Xk
+                   }),
+                   name: (0, Rk.o)(Xk, kk)
+                 })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L364-L384` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L118) · [Before (L364-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L364-L384)

```diff
-                 children: (0, MZ.jsx)(SZ.d, {
-                   thumbnail: ZZ.thumbnail,
-                   name: ZZ.name,
-                   ccu: Zf ? null : ZZ.ccu
-                 })
-               }), (0, MZ.jsxs)("td", {
-                 className: "StudioLeaderboardOwner",
-                 children: [null === ZZ.owner && "-", null !== ZZ.owner && (0, MZ.jsx)(qZ.h, {
-                   playerSocialPreview: ZZ.owner,
-                   showLocation: !1
-                 })]
-               }), null === FZ && (0, MZ.jsx)("td", {
-                 children: (0, pZ.vb)(ZZ.category)
-               }), jZ && (0, MZ.jsx)(kZ, {
-                 discoverability: ZZ.discoverability
-               }), (0, MZ.jsx)(UZ, {
- ... (5 more removed lines; see GitHub link above)
+                 children: (0, Gk.K)(null !== (Sk = (0, yk.b)(Xk, Ck)) && void 0 !== Sk ? Sk : 0)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L402-L417` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L125-L126) · [Before (L402-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L402-L417)

```diff
-   },
-   8490: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => gZ,
-       d: () => NZ
-     });
-     var aZ = QZ(746),
-       sZ = QZ(1509),
-       GZ = QZ(1794),
-       pZ = QZ(1994),
-       yZ = QZ(1395);
- 
-     function rZ(ZZ) {
-       let {
-         ccu: fZ
-       } = ZZ;
+ 
+     function nk() {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L420-L421` → after: `L129-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L129-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L129-L258) · [Before (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L420-L421)

```diff
-       } = (0, sZ.J)(), pZ = QZ("studio:liveCcu", {
-         players: (0, aZ.M)(fZ)
+       } = (0, Vk.D)(), ek = (0, Pk.useNavigatePreserveSearch)(), {
+         userContext: Ck,
+         isUserContextUpdating: Sk
+       } = (0, Yk.b)(), {
+         isCreating: Ak,
+         create: yk
+       } = (0, xk.j)(), [nk, fk] = (0, Xk.useState)(null), [Zk, ak] = (0, Xk.useState)(null), [qk, bk] = (0, Xk.useState)(!1);
+       (0, Xk.useEffect)((() => {
+         Sk || (bk(!1), dk.c.getPublishedGamePreviews(Ck, {
+           searchQuery: null,
+           pageNumber: 1,
+           pageSize: 50,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !0,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+ ... (114 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L423` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L260) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L423)

```diff
-       return (0, yZ.jsx)(GZ.h, {
+       return (0, ik.jsx)(Tk.g, {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L430` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L267) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L430)

```diff
-           children: (0, aZ.M)(fZ)
+           children: (0, Xk.K)(ek)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L461` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L298) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L461)

```diff
-         src: (0, pZ.r)(fZ),
+         src: (0, wk.m)(ek),
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L466` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L303) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L466)

```diff
-   10191: (ZZ, fZ, QZ) => {
+   8715: (kk, ek, Ck) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L468-L470` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L305) · [Before (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L468-L470)

```diff
-       b: () => IZ,
-       d: () => gZ,
-       h: () => NZ
+       d: () => ik
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L472-L547` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L307-L308) · [Before (L472-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L472-L547)

```diff
-     var aZ = QZ(10180),
-       sZ = QZ(746),
-       GZ = QZ(1509),
-       pZ = QZ(4513),
-       yZ = QZ(1794),
-       rZ = QZ(1395);
- 
-     function NZ(ZZ) {
-       const fZ = (0, aZ.d)(ZZ);
-       return 0 === fZ ? (0, sZ.M)(Math.round(ZZ)) : ZZ.toLocaleString(void 0, {
-         minimumFractionDigits: fZ,
-         maximumFractionDigits: fZ
-       })
-     }
-     const gZ = [{
-       id: "superGems",
- ... (60 more removed lines; see GitHub link above)
+     var Xk = Ck(62),
+       Sk = Ck(1363),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L549` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L310) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L549)

```diff
-       pZ = QZ(1395);
+       wk = Ck(1402);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L577-L608` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/142.js#L338) · [Before (L577-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/142.js#L577-L608)

```diff
-   10180: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return Math.round(10 * ZZ) >= 1e3 ? 0 : Math.round(100 * ZZ) < 100 ? 2 : 1
-     }
- 
-     function sZ(ZZ) {
-       const {
-         earningsPerPlayer_total: fZ,
-         earningsPerPlayer_superGems: QZ,
-         earningsPerPlayer_memberCores: aZ
-       } = ZZ;
-       return void 0 === fZ || void 0 === QZ || void 0 === aZ ? null : {
-         total: fZ,
-         superGems: QZ,
-         memberCores: aZ
-       }
- ... (16 more removed lines; see GitHub link above)
+   8701: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/143.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/143.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/143.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/143.js#L4)

```diff
-   8475: (ZZ, fZ, QZ) => {
+   8708: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/143.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/143.js#L8)

```diff
-     var aZ = QZ(1360),
+     var Xk = Ck(1363),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/143.js#L10-L16) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/143.js#L10-L16)

```diff
-       GZ = QZ(1829),
-       pZ = QZ(1923),
-       yZ = QZ(5619),
-       rZ = QZ(826),
-       NZ = QZ(5596),
-       gZ = QZ(6945),
-       IZ = QZ(1395);
+       Tk = Ck(1917),
+       wk = Ck(2019),
+       ik = Ck(5812),
+       Gk = Ck(814),
+       Vk = Ck(5784),
+       Yk = Ck(7178),
+       dk = Ck(1402);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L20` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/143.js#L20-L21) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/143.js#L20)

```diff
-         game: fZ
+         game: ek,
+         defer: Ck = !1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L23-L24` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/143.js#L24-L27) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/143.js#L23-L24)

```diff
-         aZ = (0, NZ.d)(fZ, QZ),
-         CZ = (0, yZ.g)(aZ),
+         uk = (0, Vk.g)(ek, Xk),
+         Kk = (0, ik.e)(uk, {
+           defer: Ck
+         }),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L28` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/143.js#L31) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/143.js#L28)

```diff
-         children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
+         children: [Kk.isLoading && !Qk && (0, dk.jsx)(wk.b, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L31` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/143.js#L34) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/143.js#L31)

```diff
-           className: sZ()("SchematicImage", gZ.i, {
+           className: Sk()("SchematicImage", Yk.j, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L34-L35` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/143.js#L37-L38) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/143.js#L34-L35)

```diff
-           style: (0, gZ.e)(CZ),
-           children: (0, IZ.jsx)(gZ.c, {
+           style: (0, Yk.h)(Kk),
+           children: (0, dk.jsx)(Yk.d, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L40` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/143.js#L43) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/143.js#L40)

```diff
-           children: (0, IZ.jsx)(GZ.d, {
+           children: (0, dk.jsx)(Tk.c, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L47-L49` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/143.js#L50-L52) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/143.js#L47-L49)

```diff
-   39825: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => CZ
+   10479: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       default: () => sk
```
