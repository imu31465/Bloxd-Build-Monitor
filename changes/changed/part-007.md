# Changed — Bundle Modifications Report (Part 007 / 077)

- **Updated at**: `2026-12-16T01:21 JST`
- **Part**: `7 / 77` (**299** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (bgtm8b.a4ed267c → f5x29.8b65fa83 · continued)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 22. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L248-L250` → after: `L1757-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1757-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L1757-L1834) · [Before (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L248-L250)

```diff
-       const yO = OO,
-         EO = null === yO || void 0 === yO ? void 0 : yO.files;
-       return "number" === typeof(null === yO || void 0 === yO ? void 0 : yO.apiVersion) && "string" === typeof yO.name && (null === yO.author || "string" === typeof yO.author) && (void 0 === yO.keepCircleShadows || "boolean" === typeof yO.keepCircleShadows) && "object" === typeof … [truncated]
+       let {
+         socialLinks: JD,
+         editable: FD = !1,
+         userContext: kD,
+         onLinksUpdated: sD
+       } = DD;
+       if (!FD && 0 === JD.length) return null;
+       const xD = new Map(JD.map((DD => [DD.platform, DD]))),
+         dD = FD ? UD.s : JD.map((DD => DD.platform));
+       return (0, eD.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
+         children: (0, eD.jsx)("div", {
+           className: "PlayerProfileSocialLinksList",
+           children: dD.map((DD => (0, eD.jsx)(rD, {
+             platform: DD,
+             link: xD.get(DD),
+ ... (62 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L254-L259` → after: `L1838-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1838-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L1838-L1874) · [Before (L254-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L254-L259)

```diff
-       return {
-         apiVersion: yO.apiVersion,
-         name: OO.name,
-         author: OO.ownerName,
-         description: OO.description || null,
-         keepCircleShadows: !0 === yO.keepCircleShadows
+       for (const [FD, kD] of JD) DD.setPlayerCosmetics(FD, kD);
+       if (null === kD.gameBridge.latest("connectedGame").websocketUrl) UD.save(DD, JD);
+       else
+         for (const [FD, sD] of JD) kD.gameBridge.send("updateMyCosmetic", {
+           BD: FD,
+           LD: sD
+         })
+     }
+   },
+   41707: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => sD,
+       e: () => UD
+     });
+     var kD = FD(66);
+     class sD {
+ ... (21 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L266` → after: `L1879-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1879-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L1879-L1882) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L266)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(OO)}`
+       const [JD, FD] = (0, kD.useState)((() => DD.get()));
+       return (0, kD.useEffect)((() => (FD(DD.get()), DD.subscribe((() => {
+         FD(DD.get())
+       })))), [DD]), JD
```

#### 25. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L268-L269` → after: `L1884-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1884-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L1884-L1902) · [Before (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L268-L269)

```diff
-     const UO = "Screenshot generation failed.",
-       RO = "Its screenshots couldn't be generated:";
+   },
+   38343: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => BD,
+       f: () => pD,
+       h: () => hD,
+       k: () => yD
+     });
+     var kD = FD(708),
+       sD = FD(1517),
+       UD = FD(1455),
+       xD = FD(1393),
+       dD = FD(2475);
+     const uD = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L272-L273` → after: `L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L1905) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L272-L273)

```diff
-       var yO;
-       return OO === UO || null !== (yO = null === OO || void 0 === OO ? void 0 : OO.startsWith(RO)) && void 0 !== yO && yO
+       return uD[DD]
```

#### 27. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L276-L277` → after: `L1908-L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1908-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L1908-L1909) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L276-L277)

```diff
-     function cO(OO, yO) {
-       return `shaderPacks/${OO}/${yO}.json`
+     function zD(DD) {
+       return (0, dD.b)(DD) ? "outdated" : DD instanceof kD.c ? 429 === DD.httpCode ? "busy" : "server" : "offline"
```

#### 28. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L280-L281` → after: `L1912-L1918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1912-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L1912-L1918) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L280-L281)

```diff
-     function FO(OO, yO, EO, kO) {
-       return null === yO.renderId ? fO(OO, yO.baselineVersion, EO, kO) : `${OO}/${function(OO,yO,EO,kO){return`shaderPacks/${OO}/${yO}/${EO}-${kO}.webp`}(yO.packId,yO.renderId,EO,kO)}`
+     function jD(DD, JD, FD) {
+       return (0, xD.postJsonWithMetricsCookiesAndJsonResponse)(`${UD.clientSideServerUrls.indexUrl}${JD}`, FD, {
+         retries: 3
+       }, DD.getMetricsCookies()).catch((DD => (console.error("Bad response from the server when trying to change name:", JD, DD), {
+         outcome: "failed",
+         failure: zD(DD)
+       })))
```

#### 29. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L284-L285` → after: `L1921-L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1921-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L1921-L1936) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L284-L285)

```diff
-     function fO(OO, yO, EO, kO) {
-       return `${OO}/${function(OO,yO,EO){return`shaderPacks/baseline/${OO}/${yO}-${EO}.webp`}(yO,EO,kO)}`
+     function tD(DD) {
+       return "outcome" in DD && "failed" === DD.outcome
+     }
+ 
+     function eD(DD) {
+       return console.error("Error when trying to get with new name from DB", DD), {
+         outcome: "refused",
+         message: DD
+       }
+     }
+     async function yD(DD) {
+       const JD = await jD(DD, "/index/name/random", {});
+       return tD(JD) ? JD : "err" in JD ? eD(JD.err) : (DD.setPlayerName(JD.name), {
+         outcome: "changed",
+         name: JD.name
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/173.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/173.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e)

#### 1. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/173.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/173.js#L2)

```diff
- export const ids = [173, 182];
+ export const ids = [173];
```

#### 2. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L4` → after: `L4-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L4-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/173.js#L4-L202) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/173.js#L4)

```diff
-   42735: (OO, yO, EO) => {
+   38205: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       MetaInventoryTutorial: () => bD
+     });
+     FD(9366);
+     var kD = FD(66),
+       sD = FD(84),
+       UD = FD(1952),
+       xD = FD(18),
+       dD = FD(11939),
+       uD = FD(1447),
+       pD = FD(1862),
+       zD = FD(1761),
+       jD = FD(38212),
+       tD = FD(1385),
+       eD = FD(6440),
+ ... (183 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L7-L186` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/173.js#L205) · [Before (L7-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/173.js#L7-L186)

```diff
-       installListedShaderPack: () => hO
-     });
-     var kO = EO(9106),
-       LO = EO(5400),
-       zO = EO(1363),
-       nO = EO(9164),
-       dO = EO(5394),
-       BO = EO(5386),
-       HO = EO(9204),
-       QO = EO(9186);
-     async function hO(OO) {
-       const yO = await (0, nO.loadPageShaderPackCompiler)();
-       if (null === yO) return {
-         kind: "failed",
-         reason: "compiler"
-       };
- ... (164 more removed lines; see GitHub link above)
+       d: () => nD,
```

#### 4. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L190-L209` → after: `L209-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L209-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/173.js#L209-L543) · [Before (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/173.js#L190-L209)

```diff
-     var kO = EO(5354),
-       LO = EO(9195),
-       zO = EO(9204),
-       nO = EO(5425),
-       dO = EO(725);
-     const BO = 100,
-       HO = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function QO(OO) {
-       var yO;
-       const EO = null !== (yO = OO.warnings) && void 0 !== yO ? yO : [],
-         kO = OO.errors.length > 0 && 0 === OO.moreErrors && OO.errors.every((OO => null !== OO.file && HO.some((yO => OO.message.includes(yO))) && EO.some((yO => yO.file === OO.file && yO.line === OO.line))));
-       return kO ? {
-         forWarnings: kO,
-         errors: EO,
-         warnings: []
- ... (4 more removed lines; see GitHub link above)
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(66),
+       xD = FD(84),
+       dD = FD(1763),
+       uD = FD(1862),
+       pD = FD(1761),
+       zD = FD(1536),
+       jD = FD(1447),
+       tD = FD(38221),
+       eD = FD(1349);
+ 
+     function yD(DD) {
+       const [JD, FD] = (0, UD.useState)((() => (0, tD.o)(DD)));
+       return (0, UD.useEffect)((() => (FD((0, tD.o)(DD)), (0, tD.M)((() => {
+         FD((0, tD.o)(DD))
+ ... (319 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L292` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/173.js#L546) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/173.js#L292)

```diff
-   9106: (OO, yO, EO) => {
+   38221: (DD, JD, FD) => {
```

#### 6. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L294-L295` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/173.js#L548-L549) · [Before (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/173.js#L294-L295)

```diff
-       D: () => FO,
-       E: () => zO,
+       A: () => cD,
+       C: () => ED,
```

#### 7. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L299-L307` → after: `L553-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L553-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/173.js#L553-L557) · [Before (L299-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/173.js#L299-L307)

```diff
-       N: () => VO,
-       O: () => QO,
-       R: () => cO,
-       S: () => hO,
-       W: () => HO,
-       c: () => wO,
-       f: () => DO,
-       g: () => bO,
-       k: () => tO,
+       M: () => ND,
+       d: () => uD,
+       e: () => VD,
+       i: () => dD,
+       l: () => mD,
```

#### 8. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L309-L312` → after: `L559-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L559-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/173.js#L559-L561) · [Before (L309-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/173.js#L309-L312)

```diff
-       s: () => gO,
-       v: () => fO,
-       w: () => BO,
-       z: () => LO
+       r: () => nD,
+       u: () => iD,
+       w: () => TD
```

#### 9. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L314` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/173.js#L563) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/173.js#L314)

```diff
-     const kO = ["forest", "desert", "water", "night", "cave"];
+     var kD = FD(27);
```

#### 10. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L316-L326` → after: `L565-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L565-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/173.js#L565-L605) · [Before (L316-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/173.js#L316-L326)

```diff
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
+         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
+         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
+       },
+       UD = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
+       xD = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
+       dD = UD.filter((DD => "docsButton" !== DD)),
+       uD = xD.filter((DD => "aiHelperButton" !== DD)),
+       pD = "codeEditorTutorials",
+       zD = {
+         codeBlockIntro: "codeBlockIntroShown",
+         worldCodeIntro: "worldCodeIntroShown"
+       },
+       jD = {
+         welcome: "welcomeComplete",
+         docsOverview: "docsOverviewComplete",
+         aiHelperOverview: "aiHelperOverviewComplete"
+ ... (25 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L328-L332` → after: `L607-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L607-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/173.js#L607-L630) · [Before (L328-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/173.js#L328-L332)

```diff
-       },
-       zO = ["popular", "updated", "newest"],
-       nO = 3,
-       dO = 32,
-       BO = 300;
+       }
+       return tD
+     }
+ 
+     function fD(DD) {
+       const JD = SD();
+       JD[DD] || (tD = {
+         ...JD,
+         [DD]: !0
+       }, kD.h.setItem(pD, tD))
+     }
+ 
+     function nD(DD) {
+       return "docsOverview" === DD ? UD : "aiHelperOverview" === DD ? xD : eD ? sD[eD] : []
+     }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L335-L344` → after: `L633-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L633-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/173.js#L633-L656) · [Before (L335-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/173.js#L335-L344)

```diff
-       return OO.slice(0, yO).replace(/[\uD800-\uDBFF]$/, "")
-     }
-     const QO = 64,
-       hO = 512,
-       VO = 18e5;
- 
-     function tO(OO) {
-       const yO = OO,
-         EO = null === yO || void 0 === yO ? void 0 : yO.files;
-       return "number" === typeof(null === yO || void 0 === yO ? void 0 : yO.apiVersion) && "string" === typeof yO.name && (null === yO.author || "string" === typeof yO.author) && (void 0 === yO.keepCircleShadows || "boolean" === typeof yO.keepCircleShadows) && "object" === typeof … [truncated]
+       if (! function(DD) {
+           return rD ? rD.name === DD : "welcome" === DD
+         }(DD) || !qD(JD) || ID(DD).has(JD)) return !1;
+       if (rD) return !0;
+       const FD = zD[JD];
+       return FD ? !SD()[FD] || hD.has(JD) : !SD()[jD[DD]]
+     }
+ 
+     function CD(DD) {
+       var JD;
+       return null !== (JD = nD(DD).find((JD => cD(DD, JD)))) && void 0 !== JD ? JD : null
+     }
+ 
+     function ZD(DD) {
+       var JD;
+       fD(jD[DD]), (null === (JD = rD) || void 0 === JD ? void 0 : JD.name) === DD && (rD = null)
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L348-L353` → after: `L660-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L660-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/173.js#L660-L705) · [Before (L348-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/173.js#L348-L353)

```diff
-       return {
-         apiVersion: yO.apiVersion,
-         name: OO.name,
-         author: OO.ownerName,
-         description: OO.description || null,
-         keepCircleShadows: !0 === yO.keepCircleShadows
+       const FD = nD(DD),
+         kD = ID(DD);
+       for (let sD = FD.indexOf(JD) - 1; sD >= 0; sD--)
+         if (kD.has(FD[sD]) && qD(FD[sD])) return FD[sD];
+       return null
+     }
+ 
+     function TD(DD, JD) {
+       return null !== bD(DD, JD)
+     }
+ 
+     function iD(DD, JD) {
+       const FD = bD(DD, JD);
+       FD && (ID(DD).delete(FD), LD())
+     }
+ 
+ ... (30 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L356-L381` → after: `L708-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/173.js#L708-L709) · [Before (L356-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/173.js#L356-L381)

```diff
-     const wO = "Bloxdhub",
-       bO = "https://bloxdhub.com/shaders";
- 
-     function DO(OO) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(OO)}`
-     }
-     const UO = "Screenshot generation failed.",
-       RO = "Its screenshots couldn't be generated:";
- 
-     function KO(OO) {
-       var yO;
-       return OO === UO || null !== (yO = null === OO || void 0 === OO ? void 0 : OO.startsWith(RO)) && void 0 !== yO && yO
-     }
- 
-     function cO(OO, yO) {
-       return `shaderPacks/${OO}/${yO}.json`
- ... (10 more removed lines; see GitHub link above)
+   },
+   9366: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 1. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L2)

```diff
- export const ids = [174];
+ export const ids = [174, 175];
```

#### 2. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L4)

```diff
-   9224: (OO, yO, EO) => {
+   9403: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L6-L9)

```diff
-       d: () => wO,
-       e: () => cO,
-       i: () => bO,
-       l: () => KO
+       b: () => sD
```

#### 4. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L11-L22` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L8) · [Before (L11-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L11-L22)

```diff
-     var kO = EO(58),
-       LO = EO(9227),
-       zO = EO(6302),
-       nO = EO(1643),
-       dO = EO(4740),
-       BO = EO(1230),
-       HO = EO.n(BO),
-       QO = EO(1631),
-       hO = EO(2158),
-       VO = EO(9217),
-       tO = EO(9256),
-       gO = EO(1265);
+     var kD = FD(1349);
```

#### 5. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L26-L32` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L12-L13) · [Before (L26-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L26-L32)

```diff
-         label: yO,
-         onClick: EO,
-         checked: kO,
-         circleInfoText: LO,
-         className: dO,
-         disabled: BO,
-         note: QO
+         href: JD,
+         children: FD
```

#### 6. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L34-L66` → after: `L15-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L15-L22) · [Before (L34-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L34-L66)

```diff
-       return (0, gO.jsxs)("div", {
-         "aria-disabled": BO || void 0,
-         "data-pad-focusable": !0,
-         className: HO()("SettingBox CheckboxContainer", {
-           [dO]: dO,
-           SettingBoxDisabled: BO
-         }),
-         onClick: () => {
-           BO || EO(!kO)
-         },
-         children: [(0, gO.jsxs)("div", {
-           className: "CheckboxInputAndText",
-           children: [(0, gO.jsx)("label", {
-             className: "CheckboxClickableLabel",
-             children: (0, gO.jsx)(zO.d, {
-               className: "SettingsCheckbox",
- ... (17 more removed lines; see GitHub link above)
+       return (0, kD.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: JD,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [FD, " ", (0, kD.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
```

#### 7. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L71-L141` → after: `L47-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L47-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L47-L57) · [Before (L71-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L71-L141)

```diff
-     function bO(OO) {
-       let {
-         name: yO,
-         onChange: EO,
-         min: LO,
-         max: zO,
-         step: dO,
-         initValue: BO,
-         circleInfoText: QO,
-         format: hO,
-         formatLabel: VO = hO,
-         className: tO,
-         padStep: wO,
-         disabled: bO = !1,
-         selectableMax: DO,
-         cappedNote: UO,
- ... (55 more removed lines; see GitHub link above)
+     function jD() {
+       const {
+         t: DD
+       } = (0, kD.I)();
+       return (0, UD.jsxs)(UD.Fragment, {
+         children: [DD("aiHelperSafetyCheck:notice"), " ", (0, UD.jsx)(sD.b, {
+           href: pD,
+           children: DD("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, UD.jsx)(sD.b, {
+           href: zD,
+           children: DD("aiHelperSafetyCheck:privacyPolicy")
```

#### 8. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L147-L149` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L62-L71) · [Before (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L147-L149)

```diff
-     function UO(OO) {
-       var yO;
-       return (null !== (yO = String(OO).split(".")[1]) && void 0 !== yO ? yO : "").length
+     function tD() {
+       const {
+         t: DD
+       } = (0, kD.I)();
+       return (0, UD.jsxs)(UD.Fragment, {
+         children: [DD("superBotXd:deepSeekNotice"), " ", (0, UD.jsx)(sD.b, {
+           href: xD,
+           children: DD("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L152-L271` → after: `L74-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L74-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L74-L85) · [Before (L152-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L152-L271)

```diff
-     function RO(OO) {
-       let {
-         value: yO,
-         min: EO,
-         max: zO,
-         step: nO,
-         onChange: dO,
-         orientation: BO,
-         reverse: HO,
-         setIsChanging: QO,
-         tooltip: hO,
-         labels: wO,
-         handleLabel: bO,
-         format: RO,
-         onChangeStart: KO,
-         onChangeComplete: cO,
- ... (104 more removed lines; see GitHub link above)
+     function eD() {
+       const {
+         t: DD
+       } = (0, kD.I)();
+       return (0, UD.jsxs)(UD.Fragment, {
+         children: [DD("aiHelperChatGpt:notice"), " ", (0, UD.jsx)(sD.b, {
+           href: dD,
+           children: DD("aiHelperChatGpt:terms")
+         }), " ", (0, UD.jsx)(sD.b, {
+           href: uD,
+           children: DD("aiHelperChatGpt:privacyPolicy")
+         })]
```

#### 10. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L274-L284` → after: `L88-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L88-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L88-L105) · [Before (L274-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L274-L284)

```diff
-     async function KO() {
-       const OO = QO.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: ""
-       });
-       !0 === await OO.getResult() && (0, hO.reloadBloxd)()
-     }
+   },
+   9391: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => mD
+     });
+     const kD = 36;
+     var sD = FD(66),
+       UD = FD(1447),
+       xD = FD(791),
+       dD = FD(877),
+       uD = FD(1862),
+       pD = FD(1710),
+       zD = FD(18),
+       jD = FD(2235),
+       tD = FD(5484),
+       eD = FD(5488),
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L288-L292` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L109) · [Before (L288-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L288-L292)

```diff
-         label: yO,
-         options: EO,
-         value: kO,
-         onChange: LO,
-         circleInfoText: zO
+         allowsPersonalizedAds: JD
```

#### 12. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L294-L300` → after: `L111-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L111-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L111-L220) · [Before (L294-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L294-L300)

```diff
-       return (0, gO.jsxs)("div", {
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, gO.jsxs)("div", {
-           className: "SliderText",
-           children: [yO, zO && (0, gO.jsx)(nO.e, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: zO
+       return (0, hD.jsxs)(hD.Fragment, {
+         children: [(0, hD.jsx)("h2", {
+           children: "4. Cookies and Tracking Technologies"
+         }), (0, hD.jsx)("h3", {
+           children: "4.1 What Are Cookies?"
+         }), (0, hD.jsx)("p", {
+           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
+         }), (0, hD.jsx)("h3", {
+           children: "4.2 Types of Cookies We Use"
+         }), (0, hD.jsx)("p", {
+           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
+         }), (0, hD.jsxs)("table", {
+           children: [(0, hD.jsxs)("tr", {
+             children: [(0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "Type of Cookie"
+ ... (94 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L346-L358` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L228) · [Before (L346-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L346-L358)

```diff
-         details: yO,
-         owner: EO,
-         onChanged: LO
-       } = OO;
-       const {
-         t: nO
-       } = (0, KO.B)(), dO = (0, QO.useNavigatePreserveSearch)(), {
-         userContext: BO
-       } = (0, DO.d)(), [VO, tO] = (0, kO.useState)(!1), [gO, wO] = (0, kO.useState)(null), [bO, RO] = (0, kO.useState)(!1), {
-         packId: cO,
-         name: FO,
-         description: mO,
-         live: jO
+         allowsPersonalizedAds: JD
```

#### 14. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L360-L373` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L230) · [Before (L360-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L360-L373)

```diff
-       async function sO(OO) {
-         let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LO;
-         tO(!0), wO(null);
-         try {
-           await OO(), yO()
-         } catch (EO) {
-           console.error("Failed to change a shader pack", EO), wO((0, vO.z)(EO, nO, "shaderPackListing:ownerActionFailed"))
-         } finally {
-           tO(!1)
-         }
-       }
-       const oO = (0, vO.s)(BO);
-       return (0, JO.jsxs)("section", {
-         className: "ShaderPackOwnerPanel",
+       return (0, hD.jsxs)(hD.Fragment, {
```

#### 15. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L375-L386` → after: `L232-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L232-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L232-L308) · [Before (L375-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L375-L386)

```diff
-           className: "ShaderPackSectionTitle",
-           children: nO("general:manage")
-         }), (0, vO.Y)(EO, !(null === jO || void 0 === jO || !jO.renderId), Date.now(), nO).map((OO => (0, JO.jsxs)("div", {
-           className: fO()("ShaderPackOwnerNotice", {
-             Warning: "warning" === OO.tone
-           }),
-           children: [(0, JO.jsx)(GO.c, {
-             name: "warning" === OO.tone ? "triangle-exclamation" : "circle-info"
-           }), (0, JO.jsxs)("div", {
-             children: [OO.text, OO.detail && (0, JO.jsx)("pre", {
-               className: "ShaderPackOwnerNoticeDetail",
-               children: OO.detail
+           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
+         }), (0, hD.jsx)("h3", {
+           children: "2.1 Visitors"
+         }), (0, hD.jsx)("h4", {
+           children: "2.1.1 Data Collection and Usage"
+         }), (0, hD.jsxs)("p", {
+           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
+         }), (0, hD.jsxs)("table", {
+           children: [(0, hD.jsxs)("tr", {
+             children: [(0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "Type of Information"
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "What We Collect"
+ ... (61 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L389-L394` → after: `L311-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L311-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L311-L327) · [Before (L389-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L389-L394)

```diff
-         }, OO.text))), yO.ban && (0, JO.jsxs)("div", {
-           className: "ShaderPackOwnerNotice Warning",
-           children: [(0, JO.jsx)(GO.c, {
-             name: "ban"
-           }), (0, JO.jsxs)("div", {
-             children: ["Banned by ", yO.ban.byName, " on ", new Date(yO.ban.at).toLocaleString()]
+         }), (0, hD.jsx)("p", {
+           children: "Visitors can also buy from the store without logging in; section 2.3.3 describes what is collected when they do."
+         }), (0, hD.jsx)("p", {
+           children: "On our mobile apps, your phone keeps your guest login in its own backup (the iPhone Keychain, or Google's Block Store on Android, end-to-end encrypted where your phone supports it), so reinstalling or moving to a new phone usually keeps your account. Deleting … [truncated]
+         }), (0, hD.jsxs)("p", {
+           children: ["Data Retention:\xa0Data related to visitors is retained as long as the account is active, or ", kD, " months after your last play session. If a user requests account deletion, the associated data will be deleted promptly, typically within 30 days after the r … [truncated]
+         }), (0, hD.jsx)("h3", {
+           children: "2.2 Chat Rooms"
+         }), (0, hD.jsx)("p", {
+           children: "Bloxd.io includes online social features, such as chat rooms, where players can interact. We implement several measures to ensure chat safety:"
+         }), (0, hD.jsxs)("ul", {
+           children: [(0, hD.jsx)("li", {
+             children: "Automated Moderation: Tools are used to automatically detect and filter inappropriate content."
+           }), (0, hD.jsx)("li", {
+             children: "Manual Moderation: Human moderators review flagged content to ensure compliance with our chat safety rules."
+           }), (0, hD.jsx)("li", {
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L396-L490` → after: `L329-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L329-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L329-L333) · [Before (L396-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L396-L490)

```diff
-         }), gO && (0, JO.jsx)("div", {
-           className: "ShaderPackOwnerError",
-           children: gO
-         }), (0, JO.jsxs)("div", {
-           className: "ShaderPackOwnerActions",
-           children: [(0, JO.jsxs)(hO.X, {
-             disabled: VO,
-             onClick: () => {
-               !async function() {
-                 const OO = await ZO.NotificationProvider.showInputPopup({
-                   title: "shaderPackListing:renameTitle",
-                   initialValue: FO,
-                   maxLength: zO.G,
-                   submitText: "general:save",
-                   validate: OO => OO.trim().length < zO.I ? nO("shaderPackListing:nameTooShort", {
-                     min: String(zO.I)
- ... (79 more removed lines; see GitHub link above)
+         }), eD.b && (0, hD.jsxs)(hD.Fragment, {
+           children: [(0, hD.jsx)("p", {
+             children: "We keep chat logs for moderation because it is in our legitimate interest, and our players', to keep chat safe."
+           }), (0, hD.jsx)("p", {
+             children: "Chat you send, including private messages, may appear in other players\u2019 session recordings, watched only by Bloxd staff, sometimes with the help of AI tools, to fix problems in the game, and staff watching one may read the chat sent in its games from t … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L492-L503` → after: `L335-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L335-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L335-L583) · [Before (L492-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L492-L503)

```diff
-         }), bO && (0, JO.jsx)(kO.Suspense, {
-           fallback: (0, JO.jsx)(HO.d, {}),
-           children: (0, JO.jsx)(pO, {
-             existing: {
-               packId: cO,
-               name: FO,
-               description: mO
-             },
-             onPublished: () => {
-               RO(!1), LO()
-             }
-           })
+         }), (0, hD.jsx)("p", {
+           children: "Before participating in chat rooms, players and their guardians are encouraged to review our Community Conduct."
+         }), (0, hD.jsx)("h3", {
+           children: "2.3 Registered Players and Store Purchases"
+         }), (0, hD.jsx)("h4", {
+           children: "2.3.1 Age Requirements and Parental Consent"
+         }), (0, hD.jsxs)("p", {
+           children: ["Accounts on Bloxd.io can only be created by players aged 13 or older, or by younger players with parental consent. The same applies to store purchases, whether or not you are logged in. For those registering through Google, Google will verify the user\u2019s … [truncated]
+             href: "https://families.google.com/familylink/privacy/child-policy",
+             children: "Google\u2019s Child Privacy Policy"
+           }), "."]
+         }), (0, hD.jsx)("h4", {
+           children: "2.3.2 Data Collection for Registered Players"
+         }), (0, hD.jsx)("p", {
+           children: "When creating an account, the following data is collected to provide personalized services and enhance user experience:"
+         }), (0, hD.jsxs)("table", {
+ ... (233 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L507-L515` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L587) · [Before (L507-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L507-L515)

```diff
-     var jO = EO(74),
-       sO = EO(2382),
-       oO = EO(1443),
-       iO = EO(9217),
-       lO = EO(1363),
-       TO = EO(9123),
-       uO = EO(9115),
-       qO = EO(9131),
-       xO = EO(1431);
+     var BD = FD(9399);
```

#### 20. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L519` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L591) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L519)

```diff
-         item: yO
+         allowsPersonalizedAds: JD
```

#### 21. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L521-L559` → after: `L593-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L593-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L593-L1069) · [Before (L521-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L521-L559)

```diff
-       const {
-         t: EO
-       } = (0, KO.B)(), [LO] = (0, TO.j)(), [nO, dO] = (0, kO.useState)(LO), [BO, HO] = (0, kO.useState)(!1), [QO, hO] = (0, kO.useState)(!1), {
-         s3Url: VO
-       } = lO.clientSideServerUrls, {
-         width: tO,
-         height: gO
-       } = zO.z.large, wO = (0, zO.D)(VO, yO, nO, "large"), {
-         renderVersion: bO
-       } = yO;
-       return (0, JO.jsxs)("div", {
-         className: "ShaderPackPreviews",
-         children: [(0, JO.jsx)(qO.d, {
-           selected: nO,
-           onSelect: OO => {
-             dO(OO), HO(!1)
- ... (23 more removed lines; see GitHub link above)
+       return (0, hD.jsxs)(hD.Fragment, {
+         children: [(0, hD.jsx)("h3", {
+           children: "3.3 Service Providers"
+         }), (0, hD.jsx)("p", {
+           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
+         }), (0, hD.jsx)("h4", {
+           children: "Hosting and Data Storage"
+         }), (0, hD.jsxs)("table", {
+           children: [(0, hD.jsxs)("tr", {
+             children: [(0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "Service Provider"
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "What They Collect"
+ ... (461 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L596-L607` → after: `L1075-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1075-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1075-L1250) · [Before (L596-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L596-L607)

```diff
- 
-     function IO(OO) {
-       let {
-         fullUrl: yO,
-         largeUrl: EO,
-         alt: LO,
-         onClose: zO
-       } = OO;
-       const nO = (0, kO.useRef)(null);
-       return (0, oO.s)("popup", nO, zO), (0, kO.useEffect)((() => {
-         function OO(OO) {
-           "Escape" === OO.key && (OO.stopPropagation(), zO())
+     const SD = {
+         CA: {
+           name: "Canada",
+           status: "bySubdivision"
+         },
+         US: {
+           name: "the United States",
+           status: "bySubdivision"
+         },
+         AT: {
+           name: "Austria",
+           status: "off"
+         },
+         AX: {
+           name: "\xc5land",
+           status: "off"
+ ... (160 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L609-L610` → after: `L1252-L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1252-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1252-L1508) · [Before (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L609-L610)

```diff
-         return window.addEventListener("keydown", OO, !0), () => {
-           window.removeEventListener("keydown", OO, !0)
+       },
+       fD = {
+         "CA-QC": {
+           name: "Quebec",
+           status: "linked"
+         },
+         "CA-AB": {
+           name: "Alberta",
+           status: "linked"
+         },
+         "CA-BC": {
+           name: "British Columbia",
+           status: "linked"
+         },
+         "CA-MB": {
+           name: "Manitoba",
+ ... (241 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L612-L628` → after: `L1510-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1510-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1510-L1514) · [Before (L612-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L612-L628)

```diff
-       }), [zO]), (0, jO.createPortal)((0, JO.jsxs)("div", {
-         ref: nO,
-         className: "ShaderPackFullSize",
-         onClick: zO,
-         children: [(0, JO.jsx)("img", {
-           className: "ShaderPackFullSizeImage",
-           src: yO,
-           alt: LO,
-           draggable: !1,
-           style: {
-             backgroundImage: `url(${EO})`
-           }
-         }), (0, JO.jsx)(hO.h, {
-           className: "ShaderPackFullSizeClose",
-           onClick: zO
-         })]
- ... (1 more removed lines; see GitHub link above)
+       };
+     new Set;
+ 
+     function nD(DD, JD) {
+       return DD.replace(/^the /, "").localeCompare(JD.replace(/^the /, ""))
```

#### 25. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L630` → after: `L1516-L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1516-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1516-L1518) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L630)

```diff
-     const YO = 5;
+     const qD = new Intl.ListFormat("en-GB", {
+       type: "conjunction"
+     });
```

#### 26. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L632-L637` → after: `L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1520) · [Before (L632-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L632-L637)

```diff
-     function XO(OO) {
-       let {
-         item: yO,
-         packUrl: EO,
-         baselineUrl: LO
-       } = OO;
+     function ID() {
```

#### 27. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L639-L715` → after: `L1522-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1522-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1522-L1565) · [Before (L639-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L639-L715)

```diff
-         t: nO
-       } = (0, KO.B)(), [dO, BO] = (0, kO.useState)(50), HO = (0, kO.useRef)(!1), QO = (0, kO.useRef)(null), {
-         width: hO,
-         height: VO
-       } = zO.z.large;
- 
-       function tO(OO) {
-         BO((yO => (0, sO.c)(yO + OO, 0, 100)))
-       }
- 
-       function gO(OO) {
-         const yO = OO.currentTarget.getBoundingClientRect();
-         BO((0, sO.c)((OO.clientX - yO.left) / yO.width * 100, 0, 100))
-       }
-       return (0, iO.c)(QO, {
-         adjust: OO => {
- ... (61 more removed lines; see GitHub link above)
+         countries: DD,
+         subdivisions: JD
+       } = function(DD) {
+         const JD = [],
+           FD = [];
+         for (const [kD, sD] of Object.entries(SD))
+           if ("bySubdivision" === sD.status) {
+             const JD = Object.entries(fD).filter((JD => {
+               let [FD, sD] = JD;
+               return FD.startsWith(`${kD}-`) && DD(sD)
+             })).map((DD => {
+               let [, JD] = DD;
+               return JD.name
+             }));
+             JD.length > 0 && FD.push({
+               country: sD.name,
+ ... (28 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L719-L732` → after: `L1569-L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1569-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1569-L1602) · [Before (L719-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L719-L732)

```diff
-     function aO(OO) {
-       let {
-         side: yO,
-         onClick: EO,
-         children: kO
-       } = OO;
-       return (0, JO.jsx)("button", {
-         type: "button",
-         className: `ShaderPackStageButton ${yO}`,
-         onClick: EO,
-         children: (0, JO.jsx)("span", {
-           className: "ShaderPackStageButtonFace SmallTextBold",
-           children: kO
-         })
+     function cD() {
+       return (0, hD.jsxs)(hD.Fragment, {
+         children: [(0, hD.jsx)("h3", {
+           id: "session-recordings",
+           children: "2.5 Session Recordings"
+         }), (0, hD.jsx)("p", {
+           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
+         }), (0, hD.jsx)("p", {
+           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
+         }), (0, hD.jsx)("p", {
+           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
+         }), (0, hD.jsx)("p", {
+           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
+         }), (0, hD.jsx)("p", {
+           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
+         }), (0, hD.jsx)("p", {
+ ... (18 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L796-L826` → after: `L1606-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1606-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1606-L1613) · [Before (L796-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L796-L826)

```diff
-     function SO(OO) {
-       let {
-         packUse: yO
-       } = OO;
-       const {
-         t: EO
-       } = (0, KO.B)(), {
-         webGpuUsable: kO,
-         inUse: LO,
-         busy: zO,
-         errorKey: nO,
-         use: dO
-       } = yO, BO = (0, rO.e)(), HO = LO && !BO;
-       return (0, JO.jsxs)("div", {
-         className: "ShaderPackUse",
-         children: [(0, JO.jsxs)(hO.j, {
- ... (15 more removed lines; see GitHub link above)
+     function CD() {
+       return (0, hD.jsxs)(hD.Fragment, {
+         children: [(0, hD.jsx)("h3", {
+           children: "2.6 Our Staff Analytics Tool"
+         }), (0, hD.jsx)("p", {
+           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
+         }), (0, hD.jsx)("p", {
+           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L832-L881` → after: `L1619-L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1619-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1619-L1654) · [Before (L832-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L832-L881)

```diff
-       var OO;
-       const {
-         t: yO
-       } = (0, KO.B)(), EO = (0, QO.useNavigatePreserveSearch)(), {
-         packId: zO
-       } = (0, LO.z)(), {
-         userContext: nO,
-         isUserContextUpdating: dO
-       } = (0, DO.d)(), [VO, gO] = (0, kO.useState)(null), [wO, RO] = (0, kO.useState)(null), [cO, FO] = (0, kO.useState)(0), fO = (0, kO.useRef)(0);
- 
-       function GO() {
-         var OO;
-         null !== (OO = (0, QO.getPreviousLocation)()) && void 0 !== OO && OO.startsWith(vO.V) ? EO(-1) : EO(vO.V)
-       }(0, bO.b)(GO), (0, TO.d)(), (0, kO.useEffect)((() => {
-         if (dO || void 0 === zO) return;
-         const OO = ++fO.current;
- ... (34 more removed lines; see GitHub link above)
+       return (0, hD.jsxs)(hD.Fragment, {
+         children: [(0, hD.jsx)("h2", {
+           children: "8. Your Rights"
+         }), (0, hD.jsx)("h3", {
+           children: "8.1 Your Choices and Control"
+         }), (0, hD.jsx)("p", {
+           children: "As a user of Bloxd.io, you have the right to:"
+         }), (0, hD.jsxs)("ul", {
+           children: [(0, hD.jsx)("li", {
+             children: "Access Your Data: Request a copy of the personal information we hold about you."
+           }), (0, hD.jsx)("li", {
+             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
+           }), (0, hD.jsx)("li", {
+             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
+           }), (0, hD.jsx)("li", {
+             children: "Limit Data Collection: Request that we limit the collection or use of your data."
+ ... (20 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L883-L901` → after: `L1656-L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1656-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1656-L1674) · [Before (L883-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L883-L901)

```diff
-         }), null !== pO && null === wO && (0, JO.jsxs)("div", {
-           className: "ShaderPackInformationBody",
-           children: [(0, JO.jsxs)("header", {
-             className: "ShaderPackInformationHeader",
-             children: [(0, JO.jsx)("h1", {
-               className: "FullyFancyText",
-               children: pO.name
-             }), oO]
-           }), pO.live && (0, JO.jsx)(NO, {
-             item: pO.live
-           }), pO.live && (0, JO.jsx)(yy, {
-             item: pO.live,
-             ownerPreview: pO.ownerPreview,
-             bloxdhubSlug: pO.bloxdhubSlug,
-             actions: oO
-           }), pO.owner && (0, JO.jsx)(mO, {
- ... (3 more removed lines; see GitHub link above)
+         }), eD.b && (0, hD.jsx)("p", {
+           children: "For session recordings, you can also object to your child being recorded, or ask to see or delete recordings of their play; section 2.5 says which copies a deletion request might not remove."
+         }), (0, hD.jsx)("h3", {
+           children: "8.3 How to Exercise Your Rights"
+         }), (0, hD.jsx)("p", {
+           children: "To exercise any of these rights, contact us using the information provided below. We may require proof of identity before proceeding with your request. Responses will typically be provided within 30 days."
+         }), (0, hD.jsx)("h3", {
+           children: "8.4 Your California Privacy Rights"
+         }), (0, hD.jsx)("p", {
+           children: "If you are a California resident, the California Consumer Privacy Act, as amended by the California Privacy Rights Act (together, the \u201cCCPA\u201d), gives you the rights below. This section supplements the rest of this Privacy Policy."
+         }), (0, hD.jsx)("p", {
+           children: "Personal Information We Collect: In the past 12 months we have collected the following categories of personal information, from you, from your device, and from the service providers listed in section 3.3, for the purposes described in sections 2 and 3:"
+         }), (0, hD.jsxs)("ul", {
+           children: [(0, hD.jsx)("li", {
+             children: "Identifiers, such as your username, email address, user ID, IP address and device advertising identifiers."
+           }), (0, hD.jsx)("li", {
+ ... (3 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L909-L911` → after: `L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1703) · [Before (L909-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L909-L911)

```diff
-         item: yO,
-         favourites: EO,
-         packUse: kO
+         section: JD
```

#### 33. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L913-L924` → after: `L1705-L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1705-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1705-L1739) · [Before (L913-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L913-L924)

```diff
-       const LO = EO.isFavourite(yO.packId);
-       return (0, JO.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [RO.featureFlags.settings.canUseShaderPacks && (0, JO.jsx)(SO, {
-           packUse: kO
-         }), (0, JO.jsx)(hO.u, {
-           className: "ShaderPackInformationLike",
-           onClick: () => {
-             EO.toggle(yO.packId)
-           },
-           isLiked: !0 === LO,
-           isLoading: null === LO
+       return (0, hD.jsxs)(hD.Fragment, {
+         children: [(0, hD.jsxs)("h3", {
+           children: [JD, " The AI Helper in the Code Editor"]
+         }), (0, hD.jsx)("p", {
+           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
+         }), (0, hD.jsxs)("ul", {
+           children: [(0, hD.jsxs)("li", {
+             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
+               href: BD.j,
+               children: "business privacy terms"
+             }), " say."]
+           }), (0, hD.jsx)("li", {
+             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
+           }), (0, hD.jsxs)("li", {
+             children: ["ChatGPT: on our website, when Bot.xd or Super Bot.xd can\u2019t answer you (it is busy or isn\u2019t working, you have no usage left or you can\u2019t use it yet), or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab tha … [truncated]
+               href: BD.o,
+ ... (19 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L931-L934` → after: `L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1746) · [Before (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L931-L934)

```diff
-         item: yO,
-         ownerPreview: EO,
-         bloxdhubSlug: kO,
-         actions: LO
+         section: JD
```

#### 35. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L936-L984` → after: `L1748-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1748-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1748-L1778) · [Before (L936-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L936-L984)

```diff
-       const {
-         t: dO
-       } = (0, KO.B)(), BO = (0, wO.o)(), HO = null === kO ? null : (0, zO.f)(kO);
-       return (0, JO.jsxs)("div", {
-         className: "ShaderPackFacts",
-         children: [yO.description && (0, JO.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: yO.description
-         }), (0, JO.jsxs)("div", {
-           className: "ShaderPackFeatureList",
-           children: [(null !== EO || null !== HO) && (0, JO.jsx)("div", {
-             className: "ShaderPackAuthor",
-             children: null !== EO ? (0, JO.jsxs)(JO.Fragment, {
-               children: [(0, JO.jsx)(gO.d, {
-                 playerSocialPreview: EO,
-                 showLocation: !1,
- ... (33 more removed lines; see GitHub link above)
+       return (0, hD.jsxs)(hD.Fragment, {
+         children: [(0, hD.jsx)("h4", {
+           children: "AI Helper"
+         }), (0, hD.jsxs)("table", {
+           children: [(0, hD.jsxs)("tr", {
+             children: [(0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "Service Provider"
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "What They Collect"
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "What They Do"
+ ... (15 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L986-L999` → after: `L1780-L1794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1780-L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1780-L1794) · [Before (L986-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L986-L999)

```diff
-           }), (0, JO.jsx)(Ey, {
-             label: dO("shaderPackListing:updated"),
-             time: yO.listedUpdatedAt,
-             now: BO
-           }), (0, JO.jsx)(Ey, {
-             label: dO("shaderPackListing:created"),
-             time: yO.publishedAt,
-             now: BO
-           }), null !== yO.gpuCost && (0, JO.jsxs)("div", {
-             children: [(0, JO.jsx)("dt", {
-               children: dO("shaderPackListing:lag")
-             }), (0, JO.jsx)("dd", {
-               children: dO("shaderPackListing:lagPercent", {
-                 percent: String((0, vO.R)(yO.gpuCost))
+           }), (0, hD.jsxs)("tr", {
+             children: [(0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: (0, hD.jsx)("a", {
+                   href: BD.j,
+                   children: "OpenAI"
+                 })
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsxs)("p", {
+                 children: ["AI Helper questions, game code and chats, as section ", JD, " describes"]
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "Runs the AI model that answers Bot.xd and writes Studio\u2019s AI overviews."
```

#### 37. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1002-L1007` → after: `L1797-L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1797-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1797-L1811) · [Before (L1002-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L1002-L1007)

```diff
-           }), (0, JO.jsxs)("div", {
-             children: [(0, JO.jsx)("dt", {
-               children: dO("shaderPackListing:size")
-             }), (0, JO.jsx)("dd", {
-               children: dO("shaderPackListing:sizeValue", {
-                 kilobytes: String((0, vO.N)(yO.sourceBytes))
+           }), (0, hD.jsxs)("tr", {
+             children: [(0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: (0, hD.jsx)("a", {
+                   href: BD.h,
+                   children: "Mistral AI"
+                 })
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsxs)("p", {
+                 children: ["AI Helper questions, game code and answers, as section ", JD, " describes"]
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "Runs the safety check, with your consent."
```

#### 38. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1010-L1014` → after: `L1814-L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1814-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1814-L1829) · [Before (L1010-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L1010-L1014)

```diff
-           }), (0, JO.jsxs)("div", {
-             children: [(0, JO.jsx)("dt", {
-               children: dO("shaderPackListing:files")
-             }), (0, JO.jsx)("dd", {
-               children: yO.fileCount
+           }), (0, hD.jsxs)("tr", {
+             children: [(0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: (0, hD.jsx)("a", {
+                   href: BD.d,
+                   children: "DeepSeek"
+                 })
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsxs)("p", {
+                 children: ["AI Helper questions, game code and chats, as section ", JD, " describes"]
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "Runs the AI model that answers Super Bot.xd questions."
+               })
```

#### 39. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1021-L1026` → after: `L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1836) · [Before (L1021-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L1021-L1026)

```diff
-     function Ey(OO) {
-       let {
-         label: yO,
-         time: EO,
-         now: kO
-       } = OO;
+     function TD() {
```

#### 40. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1028-L1044` → after: `L1838-L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1838-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1838-L1915) · [Before (L1028-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L1028-L1044)

```diff
-         t: LO,
-         selectedLanguage: zO
-       } = (0, KO.B)(), nO = new Date(EO);
-       let BO = nO.toLocaleDateString();
-       if (kO - EO <= 30 * dO.f) {
-         const OO = (0, KO.q)(zO.code, "shaderPackListing:timeAgo");
-         BO = LO("shaderPackListing:timeAgo", {
-           time: (0, dO.W)(OO, EO, kO)
-         })
-       }
-       return (0, JO.jsx)(VO.g, {
-         tooltipInner: nO.toLocaleString(),
-         children: (0, JO.jsxs)("div", {
-           children: [(0, JO.jsx)("dt", {
-             children: yO
-           }), (0, JO.jsx)("dd", {
- ... (1 more removed lines; see GitHub link above)
+         t: DD
+       } = (0, UD.I)(), JD = !(0, dD.shouldUseUkPrivacyPolicy)(), FD = eD.b ? "2.7" : "2.5";
+       return (0, hD.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, hD.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: DD("homePage:privacyPolicy")
+         }), (0, hD.jsx)("p", {
+           children: (0, hD.jsxs)("em", {
+             children: ["Last updated: ", tD.h.toLocaleDateString()]
+           })
+         }), (0, hD.jsx)("p", {
+           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
+         }), (0, hD.jsx)("h2", {
+           children: "1. Who We Are"
+         }), (0, hD.jsx)("p", {
+ ... (62 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1046` → after: `L1917-L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1917-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1917-L1994) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L1046)

```diff
-         })
+         }), (0, hD.jsx)("h3", {
+           children: "5.2 Staff Training and Compliance"
+         }), (0, hD.jsxs)("ul", {
+           children: [(0, hD.jsx)("li", {
+             children: "Our team is trained to manage your data securely and in accordance with data protection laws like GDPR\xa0and COPPA."
+           }), (0, hD.jsx)("li", {
+             children: "Internal procedures are in place to ensure that only authorized personnel can access sensitive data."
+           })]
+         }), (0, hD.jsx)("h3", {
+           children: "5.3 Data Breach Notification"
+         }), (0, hD.jsx)("p", {
+           children: "In the unlikely event of a data breach that affects your personal information:"
+         }), (0, hD.jsxs)("ul", {
+           children: [(0, hD.jsx)("li", {
+             children: "We will promptly notify\xa0affected users, as required by law."
+           }), (0, hD.jsx)("li", {
+ ... (62 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1086-L1091` → after: `L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L1998) · [Before (L1086-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L1086-L1091)

```diff
-     function HO(OO) {
-       let {
-         selected: yO,
-         onSelect: EO,
-         imageUrl: kO
-       } = OO;
+     function iD() {
```

#### 43. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1093-L1118` → after: `L2000-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L2000-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L2000-L2014) · [Before (L1093-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L1093-L1118)

```diff
-         t: HO
-       } = (0, nO.B)();
-       return (0, BO.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: zO.L.map((OO => {
-           const zO = kO(OO);
-           return (0, BO.jsxs)("button", {
-             type: "button",
-             "aria-pressed": OO === yO,
-             className: LO()("ShaderPackViewOption", {
-               Selected: OO === yO
-             }),
-             onClick: () => {
-               EO(OO)
-             },
-             children: [null !== zO && (0, BO.jsx)("img", {
- ... (10 more removed lines; see GitHub link above)
+         adMobPrivacyOptionsRequired: DD
+       } = (0, zD.p)(["adMobPrivacyOptionsRequired"]);
+       if (!DD) return null;
+       return (0, hD.jsx)(uD.h, {
+         className: "PrivacyChoicesButton",
+         onClick: () => {
+           (async () => {
+             try {
+               await jD.appBridge.request("ads.showPrivacyOptions", {})
+             } catch (DD) {
+               console.error("Failed to open AdMob privacy options:", DD)
+             }
+           })()
+         },
+         children: "Manage Privacy Choices"
```

#### 44. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1138-L1190` → after: `L2018-L2020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L2018-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L2018-L2020) · [Before (L1138-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L1138-L1190)

```diff
-     function hO(OO, yO, EO) {
-       const LO = (0, kO.useRef)(EO);
-       LO.current = EO, (0, kO.useEffect)((() => {
-         const EO = OO.current;
-         if (!yO || null === EO) return;
-         let kO = null;
-         const zO = OO => {
-             kO = null;
-             const yO = OO.touches[0];
-             1 !== OO.touches.length || !(OO.target instanceof Element) || yO.clientX < HO || yO.clientX > window.innerWidth - HO || null !== OO.target.closest(QO) || (kO = {
-               x: yO.clientX,
-               y: yO.clientY,
-               time: OO.timeStamp,
-               target: OO.target
-             })
-           },
- ... (37 more removed lines; see GitHub link above)
+     function mD() {
+       return (0, sD.useEffect)((() => {
+         const DD = window.location.hash.slice(1);
```

#### 45. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1192-L1205` → after: `L2022-L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R2022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L2022-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L2022-L2028) · [Before (L1192-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L1192-L1205)

```diff
-         const EO = OO.closest("[data-pad-slider]");
-         return EO && null !== (yO = LO.get(EO)) && void 0 !== yO ? yO : null
-       },
-       nO = (OO, yO) => {
-         const EO = (0, kO.useRef)(yO);
-         EO.current = yO, (0, kO.useEffect)((() => {
-           if (OO.current) return ((OO, yO) => (LO.set(OO, yO), () => {
-             LO.get(OO) === yO && LO.delete(OO)
-           }))(OO.current, {
-             adjust: OO => {
-               EO.current.adjust(OO)
-             },
-             setFraction: OO => {
-               EO.current.setFraction(OO)
+         "" !== DD && (null === (JD = document.getElementById(DD)) || void 0 === JD || JD.scrollIntoView())
+       }), []), (0, hD.jsxs)(hD.Fragment, {
+         children: [(0, xD.isDiscordClient)() && (0, hD.jsx)(hD.Fragment, {
+           children: (0, hD.jsx)(uD.h, {
+             className: "PrivacyChoicesButton",
+             onClick: () => {
+               (0, pD.m)()
```

#### 46. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1207-L1209` → after: `L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L2030) · [Before (L1207-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L1207-L1209)

```diff
-             endDrag: () => {
-               EO.current.endDrag()
-             }
+             children: "Adjust Discord Privacy Choices"
```

#### 47. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1211-L1212` → after: `L2032-L2036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R2032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L2032-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/174.js#L2032-L2036) · [Before (L1211-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/174.js#L1211-L1212)

```diff
-         }), [OO])
-       }
+         }), (0, hD.jsx)(iD, {}), (0, hD.jsx)(yD.c, {
+           className: "PrivacyPolicyLinks"
+         }), (0, hD.jsx)(TD, {})]
+       })
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/175.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/175.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9)

#### 1. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/175.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/175.js#L2)

```diff
- export const ids = [175, 183];
+ export const ids = [175];
```

#### 2. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L4-L12` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/175.js#L4-L13) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/175.js#L4-L12)

```diff
-   9195: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       SHADER_PACK_PRESETS: () => BO,
-       isShaderPackPreset: () => HO,
-       loadShaderPackPreset: () => hO,
-       shippedPresetOf: () => QO,
-       toStoredPreset: () => VO,
-       turnOffFailedPreset: () => gO,
-       withCurrentPreset: () => tO
+   9399: (DD, JD, FD) => {
+     FD.d(JD, {
+       WorldCodeAiChatGptNotice: () => eD,
+       WorldCodeAiDeepSeekNotice: () => tD,
+       WorldCodeAiMistralNotice: () => jD,
+       d: () => xD,
+       h: () => zD,
+       j: () => pD,
+       k: () => uD,
+       o: () => dD
```

#### 3. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L14-L19` → after: `L15-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/175.js#L15-L22) · [Before (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/175.js#L14-L19)

```diff
-     var kO = EO(9156),
-       LO = EO(9204),
-       zO = EO(5411),
-       nO = EO(1144),
-       dO = EO(5354);
-     const BO = ["low", "high", "ultra"];
+     var kD = FD(1447),
+       sD = FD(9403),
+       UD = FD(1349);
+     const xD = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       dD = "https://openai.com/policies/terms-of-use/",
+       uD = "https://openai.com/policies/privacy-policy/",
+       pD = "https://openai.com/enterprise-privacy/",
+       zD = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 4. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L21-L28` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/175.js#L24) · [Before (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/175.js#L21-L28)

```diff
-     function HO(OO) {
-       return BO.includes(OO)
-     }
- 
-     function QO(OO) {
-       return HO(OO.preset) ? OO.preset : void 0
-     }
-     async function hO(OO) {
+     function jD() {
```

#### 5. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L30-L297` → after: `L26-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/175.js#L26-L36) · [Before (L30-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/175.js#L30-L297)

```diff
-         PRESET_SOURCES: yO
-       } = await EO.e(261).then((() => EO(37590)));
-       return (0, kO.e)(yO[OO])
-     }
- 
-     function VO(OO, yO, EO) {
-       return {
-         ...(0, LO.toStoredShaderPack)(OO, yO),
-         preset: EO
-       }
-     }
-     async function tO(OO, yO) {
-       if (!HO(OO.preset)) return OO;
-       const EO = await wO(OO.preset);
-       return null === EO || bO(OO, EO) && !(0, dO.l)(OO.validation) ? OO : await (0, LO.replaceShaderPack)(OO, EO, yO) ? EO : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), OO)
-     }
- ... (252 more removed lines; see GitHub link above)
+         t: DD
+       } = (0, kD.I)();
+       return (0, UD.jsxs)(UD.Fragment, {
+         children: [DD("aiHelperSafetyCheck:notice"), " ", (0, UD.jsx)(sD.b, {
+           href: pD,
+           children: DD("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, UD.jsx)(sD.b, {
+           href: zD,
+           children: DD("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L301-L318` → after: `L40-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/175.js#L40-L48) · [Before (L301-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/175.js#L301-L318)

```diff
-       return bO((async () => {
-         await zO.g.removeItem(hO)
-       }))
-     }
- 
-     function FO(OO, yO) {
-       return bO((async () => null === await (0, HO.h)(!0) && GO(OO, yO)))
-     }
- 
-     function fO(OO, yO, EO) {
-       return bO((async () => JSON.stringify(await (0, HO.h)()) === JSON.stringify(OO) && (null === yO ? (await ZO(), !0) : GO(yO, EO))))
-     }
-     async function GO(OO, yO) {
-       const EO = await zO.g.setItem(HO.d, OO);
-       return EO && TO(OO, yO), EO
-     }
- ... (2 more removed lines; see GitHub link above)
+       const {
+         t: DD
+       } = (0, kD.I)();
+       return (0, UD.jsxs)(UD.Fragment, {
+         children: [DD("superBotXd:deepSeekNotice"), " ", (0, UD.jsx)(sD.b, {
+           href: xD,
+           children: DD("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L322-L396` → after: `L52-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L52-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/175.js#L52-L63) · [Before (L322-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/175.js#L322-L396)

```diff
-       return bO(ZO)
-     }
- 
-     function JO(OO) {
-       return bO((async () => {
-         const yO = await (0, HO.h)(!0);
-         return !(null === yO || !OO(yO)) && (await ZO(), !0)
-       }))
-     }
- 
-     function pO(OO, yO) {
-       return "active" === mO(OO, yO).kind
-     }
- 
-     function mO(OO, yO) {
-       var EO;
- ... (59 more removed lines; see GitHub link above)
+       const {
+         t: DD
+       } = (0, kD.I)();
+       return (0, UD.jsxs)(UD.Fragment, {
+         children: [DD("aiHelperChatGpt:notice"), " ", (0, UD.jsx)(sD.b, {
+           href: dD,
+           children: DD("aiHelperChatGpt:terms")
+         }), " ", (0, UD.jsx)(sD.b, {
+           href: uD,
+           children: DD("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 1. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/176.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/176.js#L2)

```diff
- export const ids = [176];
+ export const ids = [175, 176, 722];
```

#### 2. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/176.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/176.js#L4-L6)

```diff
-   9164: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       loadPageShaderPackCompiler: () => gy
+   9403: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => sD
```

#### 3. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L8-L23` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/176.js#L8-L36) · [Before (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/176.js#L8-L23)

```diff
-     var kO = {};
-     EO.r(kO), EO.d(kO, {
-       x_: () => LO,
-       Cx: () => zO,
-       default: () => CO,
-       N_: () => nO,
-       P_: () => dO,
-       initSync: () => aO,
-       HE: () => BO,
-       kN: () => HO,
-       r_: () => QO,
-       A_: () => hO,
-       RJ: () => VO,
-       e_: () => tO,
-       zN: () => gO,
-       S_: () => wO
+     var kD = FD(1349);
+ 
+     function sD(DD) {
+       let {
+         href: JD,
+         children: FD
+       } = DD;
+       return (0, kD.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: JD,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [FD, " ", (0, kD.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L25-L112` → after: `L38-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/176.js#L38-L45) · [Before (L25-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/176.js#L25-L112)

```diff
-     class LO {
-       static __wrap(OO) {
-         const yO = Object.create(LO.prototype);
-         return yO.__wbg_ptr = OO, DO.register(yO, yO.__wbg_ptr, yO), yO
-       }
-       __destroy_into_raw() {
-         const OO = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, DO.unregister(this), OO
-       }
-       free() {
-         const OO = this.__destroy_into_raw();
-         IO.smEi(OO, 0)
-       }
-       get M_() {
-         let OO, yO;
-         try {
- ... (72 more removed lines; see GitHub link above)
+     var kD = FD(1447),
+       sD = FD(9403),
+       UD = FD(1349);
+     const xD = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       dD = "https://openai.com/policies/terms-of-use/",
+       uD = "https://openai.com/policies/privacy-policy/",
+       pD = "https://openai.com/enterprise-privacy/",
+       zD = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 5. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L114-L131` → after: `L47-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L47-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/176.js#L47-L59) · [Before (L114-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/176.js#L114-L131)

```diff
-     function zO(OO, yO, EO, kO, zO, nO, dO) {
-       const BO = oO(OO, IO.ttZC),
-         HO = YO,
-         QO = oO(yO, IO.ttZC),
-         hO = YO,
-         VO = oO(EO, IO.ttZC),
-         tO = YO,
-         gO = sO(kO, IO.ttZC),
-         wO = YO,
-         bO = oO(zO, IO.ttZC),
-         DO = YO,
-         UO = oO(nO, IO.ttZC),
-         RO = YO,
-         KO = oO(dO, IO.ttZC),
-         cO = YO,
-         FO = IO.WpIg(BO, HO, QO, hO, VO, tO, gO, wO, bO, DO, UO, RO, KO, cO);
- ... (2 more removed lines; see GitHub link above)
+     function jD() {
+       const {
+         t: DD
+       } = (0, kD.I)();
+       return (0, UD.jsxs)(UD.Fragment, {
+         children: [DD("aiHelperSafetyCheck:notice"), " ", (0, UD.jsx)(sD.b, {
+           href: pD,
+           children: DD("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, UD.jsx)(sD.b, {
+           href: zD,
+           children: DD("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L135-L137` → after: `L63-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L63-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/176.js#L63-L71) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/176.js#L135-L137)

```diff
-       const OO = IO.XS1G();
-       var yO = RO(OO[0], OO[1]);
-       return IO.qGdx(OO[0], 4 * OO[1], 4), yO
+       const {
+         t: DD
+       } = (0, kD.I)();
+       return (0, UD.jsxs)(UD.Fragment, {
+         children: [DD("superBotXd:deepSeekNotice"), " ", (0, UD.jsx)(sD.b, {
+           href: xD,
+           children: DD("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L415-L766` → after: `L76-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L76-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/176.js#L76-L86) · [Before (L415-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/176.js#L415-L766)

```diff
-         instance: EO,
-         module: kO
-       } = await async function(OO, yO) {
-         if ("function" === typeof Response && OO instanceof Response) {
-           if (!OO.ok) throw new Error(`failed to fetch Wasm: ${OO.status} ${OO.statusText} fetching '${OO.url}'`);
-           if ("function" === typeof WebAssembly.instantiateStreaming) try {
-             return await WebAssembly.instantiateStreaming(OO, yO)
-           } catch (EO) {
-             if (! function(OO) {
-                 switch (OO) {
-                   case "basic":
-                   case "cors":
-                   case "default":
-                     return !0
-                 }
-                 return !1
- ... (336 more removed lines; see GitHub link above)
+         t: DD
+       } = (0, kD.I)();
+       return (0, UD.jsxs)(UD.Fragment, {
+         children: [DD("aiHelperChatGpt:notice"), " ", (0, UD.jsx)(sD.b, {
+           href: dD,
+           children: DD("aiHelperChatGpt:terms")
+         }), " ", (0, UD.jsx)(sD.b, {
+           href: uD,
+           children: DD("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/177.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/177.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046)

#### 1. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/177.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/177.js#L2)

```diff
- export const ids = [177, 265];
+ export const ids = [177];
```

#### 2. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/177.js#L4)

```diff
-   37625: (OO, yO, EO) => {
+   9406: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/177.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/177.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => zO,
-       reportCappedWasmFailure: () => BO,
-       reportUncappedWasmFailure: () => dO,
-       reportWasmCrash: () => LO,
-       reportWasmFailure: () => nO
+       default: () => UD
```

#### 4. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L12-L44` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/177.js#L8-L9) · [Before (L12-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/177.js#L12-L44)

```diff
-     var kO = EO(2195);
- 
-     function LO(OO) {
-       (0, kO.reportClientError)("wasm_load", OO.message, OO.code)
-     }
-     const zO = kO.MAX_ERRORS_PER_VISIT - 4;
- 
-     function nO(OO, yO, EO, LO) {
-       (0, kO.reportClientError)(OO, yO, EO, !1, kO.MAX_ERRORS_PER_VISIT, {
-         context: LO
-       })
-     }
- 
-     function dO(OO, yO, EO, LO) {
-       (0, kO.reportClientError)(OO, yO, EO, !1, 1 / 0, {
-         context: LO
- ... (17 more removed lines; see GitHub link above)
+     var kD = FD(1447),
+       sD = FD(1349);
```

#### 5. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L47-L58` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/177.js#L12-L22) · [Before (L47-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/177.js#L47-L58)

```diff
-       return nO()('(()=>{var OO={d:(yO,EO)=>{for(var kO in EO)OO.o(EO,kO)&&!OO.o(yO,kO)&&Object.defineProperty(yO,kO,{enumerable:!0,get:EO[kO]})},o:(OO,yO)=>Object.prototype.hasOwnProperty.call(OO,yO),r:OO=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(O … [truncated]
-     }
-     var BO = EO(3174),
-       HO = EO(40452),
-       QO = EO(9171);
-     let hO = null;
- 
-     function VO() {
-       return hO ??= (async () => (0, HO.c)((() => (0, BO.x)(new URL(new URL(new EO.U(EO(40457)).href, globalThis.location?.href).href), (0, QO.e)("bloxd_wasm_textures", "optional")))))().catch((OO => {
-         throw function(OO, yO) {
-           return new Error(`${OO}: ${yO instanceof Error?`${yO.name}: ${yO.message}`:String(yO)}`, {
-             cause: yO
+       const {
+         t: DD
+       } = (0, kD.I)();
+       return (0, sD.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, sD.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: DD("homePage:termsOfService")
+         }), (0, sD.jsx)("p", {
+           children: (0, sD.jsx)("em", {
+             children: "Last updated: December 14, 2026"
```

#### 6. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L60-L538` → after: `L24-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L24-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/177.js#L24-L244) · [Before (L60-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/177.js#L60-L538)

```diff
-         }((0, BO.B)(OO), OO)
-       })), hO
-     }
-     var tO = EO(3171),
-       gO = (EO(37625), EO(5764), EO(5755));
-     EO(2195), EO(40436), EO(40445);
-     EO(910);
- 
-     function wO() {
-       return "undefined" === typeof WebAssembly
-     }
-     var bO = EO(5777),
-       DO = EO(5772),
-       UO = EO(5739);
- 
-     function RO(OO) {
- ... (463 more removed lines; see GitHub link above)
+         }), (0, sD.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, sD.jsx)("h3", {
+           children: "1. General Information"
+         }), (0, sD.jsx)("p", {
+           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
+         }), (0, sD.jsx)("h3", {
+           children: "2. Definitions"
+         }), (0, sD.jsx)("p", {
+           children: (0, sD.jsxs)("ul", {
+             children: [(0, sD.jsx)("li", {
+               children: '"Account" means the account you create to access the Services.'
+             }), (0, sD.jsx)("li", {
+               children: '"Company" refers to Bloxd LTD and its affiliates, subsidiaries, and associated entities.'
+             }), (0, sD.jsx)("li", {
+               children: '"Services" includes the Bloxd.io website, our iOS and Android apps, games, content, and related services provided by us.'
+ ... (205 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/178.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/178.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2)

#### 1. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/178.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/178.js#L4-L7)

```diff
-   42917: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => dO,
-       d: () => BO
+   9415: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => tD
```

#### 2. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L9-L12` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/178.js#L8-L16) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/178.js#L9-L12)

```diff
-     var kO = EO(40452),
-       LO = EO(42921),
-       zO = EO(5562),
-       nO = EO(2908);
+     var kD = FD(1875),
+       sD = FD(66),
+       UD = FD(121),
+       xD = FD(1952),
+       dD = FD(412),
+       uD = FD(414),
+       pD = FD(2578);
+     const zD = new URL(dD.n[uD.e.PRODUCTION]).origin;
+     var jD = FD(1349);
```

#### 3. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L15-L36` → after: `L19-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L19-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/178.js#L19-L40) · [Before (L15-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/178.js#L15-L36)

```diff
-       (0, nO.h)() && (0, kO.j)()
-     }
- 
-     function BO() {
-       (0, zO.i)() && (0, LO.p)()
-     }
-   },
-   42939: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => HO,
-       d: () => QO
-     });
-     var kO = EO(42943),
-       LO = EO(42899),
-       zO = EO(6368),
-       nO = EO(910),
- ... (6 more removed lines; see GitHub link above)
+       const DD = (0, xD.u)();
+       return (0, sD.useEffect)((() => {
+         const JD = UD.currentUrl.getSearchParam("code");
+         UD.currentUrl.removeSearchParam("code"), null === JD && (console.error("No authorization code found in the URL"), window.close());
+         const FD = {
+           type: `oauth_authentication_${DD.providerName}`,
+           code: JD
+         };
+         for (const DD of (sD = window.location.origin) === zD ? [sD, `https://${pD.d}`] : [sD]) {
+           var kD;
+           null === (kD = window.opener) || void 0 === kD || kD.postMessage(FD, DD)
+         }
+         var sD;
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/179.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/179.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14)

#### 1. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4-L3110` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L4-L6) · [Before (L4-L3110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L4-L3110)

```diff
-   37630: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => nO,
-       f: () => zO
-     });
-     var kO = EO(849),
-       LO = EO(37635);
- 
-     function zO() {
-       var OO;
-       return null !== (OO = (0, kO.t)()) && void 0 !== OO ? OO : "unknown"
-     }
- 
-     function nO(OO, yO, EO, kO, zO) {
-       const nO = null === yO ? "untimed" : `${Math.round(yO)} ms`;
-       return `frames stalled, ${EO}, gpu ${(0,LO.d)(zO)}, blocking ${nO}, drawn ${Math.round(OO)} ms apart, timers ${kO.timers}, timer gap ${Math.round(kO.longestGapMs)} ms`
- ... (3091 more removed lines; see GitHub link above)
+   9422: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => ND
```

#### 2. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3112-L3157` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L8-L34) · [Before (L3112-L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L3112-L3157)

```diff
-     var kO = EO(5370),
-       LO = EO(5377),
-       zO = EO(24),
-       nO = EO(6196),
-       dO = EO(849),
-       BO = EO(32);
-     EO(5346);
-     const HO = {
-         adreno_6: 1,
-         adreno_7: .1
-       },
-       QO = "lowFullModelDraw";
- 
-     function hO() {
-       const OO = (0, dO.p)(),
-         yO = null === OO ? void 0 : HO[OO];
- ... (30 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(1952),
+       UD = FD(1319),
+       xD = FD.n(UD),
+       dD = FD(414),
+       uD = FD(7637),
+       pD = FD(1788),
+       zD = FD(1942),
+       jD = FD(6774),
+       tD = FD(1862),
+       eD = FD(6352),
+       yD = FD(5051),
+       hD = FD(6780),
+       rD = FD(2204),
+       GD = FD(6770),
+       BD = FD(1385),
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3160-L3353` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L37-L41) · [Before (L3160-L3353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L3160-L3353)

```diff
-       var yO;
-       return null !== (yO = OO.harnessPolicy) && void 0 !== yO ? yO : GO
-     }
-     class vO {
-       constructor(OO) {
-         this.deps = OO, this.pagePack = void 0, this.loaded = null, this.policy = GO, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this. … [truncated]
-           status: "none"
-         }))).then((async OO => (this.loaded = OO, "active" === OO.status && (this.handOverToPreviews(OO.pack, ZO(OO)), this.policy = await this.homePolicy(OO), this.handOver()), OO)))
-       }
-       async join(OO) {
-         this.leave();
-         const yO = this.game,
-           [EO, zO] = await Promise.all([this.pagePack, this.policyOf(OO)]);
-         if (yO !== this.game || "none" === EO.status) return null;
-         const nO = "active" === EO.status ? (0, kO.q)(EO.pack, zO) : (0, LO.l)(EO.variants, zO);
-         if (nO && "active" === EO.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
- ... (178 more removed lines; see GitHub link above)
+       let {
+         pack: JD,
+         view: FD,
+         favourite: kD,
+         notice: sD
```

#### 4. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3455-L3531` → after: `L46-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L46-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L46-L101) · [Before (L3455-L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L3455-L3531)

```diff
-       } = OO, LO = Math.max(1, Math.min(EO, hO)), zO = (0, kO.d)(yO, LO, {
-         willReadFrequently: !0
-       });
-       if (!zO) throw new Error("no 2D context to read the texture back");
-       zO.globalCompositeOperation = "copy";
-       const nO = new Uint8Array(yO * EO * 4);
-       for (let kO = 0; kO < EO; kO += LO) {
-         const dO = Math.min(LO, EO - kO);
-         zO.drawImage(OO, 0, kO, yO, dO, 0, 0, yO, dO), nO.set(zO.getImageData(0, 0, yO, dO).data, kO * yO * 4)
-       }
-       return {
-         width: yO,
-         height: EO,
-         pixels: nO
-       }
-     }
- ... (61 more removed lines; see GitHub link above)
+       } = uD.w.thumb, {
+         live: jD
+       } = JD;
+       return (0, bD.jsx)("div", {
+         className: "ShaderPackCard",
+         children: (0, bD.jsxs)(VD.e, {
+           level: 3,
+           size: "medium",
+           interactive: !0,
+           surface: "raised",
+           className: "ShaderPackCardTile",
+           children: [(0, bD.jsxs)(zD.LinkPreserveSearch, {
+             to: (0, CD.eb)(JD.packId),
+             className: "ShaderPackCardLink",
+             children: [jD && (0, bD.jsx)("img", {
+               className: "ShaderPackCardImage",
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3533` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L103) · [Before (L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L3533)

```diff
-     const gO = [2e3, 1e4, 3e4, 6e4, 12e4];
+     var iD = FD(9436);
```

#### 6. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3535-L3588` → after: `L105-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L105-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L105-L136) · [Before (L3535-L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L3535-L3588)

```diff
-     function wO() {}
-     class bO {
-       constructor(OO) {
-         let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gO,
-           EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
-         this.core = OO, this.retryMs = yO, this.keepBelow = EO, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
-       }
-       async swap(OO) {
-         let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HO,
-           EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const kO = ++this.started,
-           LO = {
-             decode: EO.decode,
-             wholeAtlas: EO.wholeAtlas
-           };
-         return this.loadAndHandOver(yO, LO, OO, (() => {
- ... (38 more removed lines; see GitHub link above)
+     function mD(DD) {
+       let {
+         results: JD,
+         loading: FD,
+         failed: kD,
+         onRetry: sD,
+         view: UD,
+         previewView: dD
+       } = DD;
+       const {
+         t: uD
+       } = (0, qD.I)(), pD = (0, iD.j)(), zD = Date.now(), jD = null === JD ? 0 : "owned" === JD.kind ? JD.packs.length : JD.page.results.length;
+       return (0, bD.jsxs)("div", {
+         className: xD()("ShaderPackBrowseResults", {
+           Loading: FD && null !== JD
+         }),
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3590-L3638` → after: `L138-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L138-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L138-L142) · [Before (L3590-L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L3590-L3638)

```diff
-             nO = await this.loadAndHandOver(OO.sources, OO.load, LO, EO, kO);
-           if (!1 !== nO || void 0 === yO || this.stopped()) return nO;
-           if (LO = wO, await new Promise((OO => {
-               setTimeout(OO, yO)
-             })), EO()) return null
-         }
-       }
-       stopped() {
-         return !0 === this.core.isStopped
-       }
-       async loadAndHandOver(OO, yO, EO, kO) {
-         let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-         if (this.stopped()) return null;
-         const zO = this.core.terrainTextureNames();
-         var nO;
-         if (0 === zO.length) return null === (nO = LO.onTaken) || void 0 === nO || nO.call(LO, null, new Set), !0;
- ... (33 more removed lines; see GitHub link above)
+             view: dD,
+             favourite: {
+               isFavourite: pD.isFavourite(DD.packId),
+               onToggle: () => {
+                 pD.toggle(DD.packId)
```

#### 8. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3645-L3761` → after: `L145-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L145-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L145-L160) · [Before (L3645-L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L3645-L3761)

```diff
-           }(hO.textures, dO.heldUntil)
-         });
-         if (gO) {
-           var wO;
-           const OO = new Set(HO.failures.flatMap((OO => {
-             let {
-               name: yO
-             } = OO;
-             return null === yO ? [] : [yO]
-           })));
-           null === (wO = LO.onTaken) || void 0 === wO || wO.call(LO, VO ? hO : null, OO)
-         }
-         return gO
-       }
-     }
-   },
- ... (101 more removed lines; see GitHub link above)
+           }, DD.packId)))
+         }), "owned" === (null === JD || void 0 === JD ? void 0 : JD.kind) && jD > 0 && (0, bD.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+           children: JD.packs.map((DD => {
+             var JD;
+             return (0, bD.jsx)(TD, {
+               pack: DD,
+               view: dD,
+               notice: DD.owner ? (0, CD.db)(DD.owner, !(null === (JD = DD.live) || void 0 === JD || !JD.renderId), zD, uD)[0] : void 0
+             }, DD.packId)
+           }))
+         }), null !== JD && 0 === jD && (0, bD.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: uD(KD(UD))
+         })]
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3774` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L164) · [Before (L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L3774)

```diff
-       return OO.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+       return "mine" === DD.section ? "shaderPackListing:noOwnPacks" : (0, CD.z)(DD) ? "general:noResults" : "favourites" === DD.section ? "shaderPackListing:noFavourites" : "general:noResults"
```

#### 10. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3776` → after: `L166-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L166-L171) · [Before (L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L3776)

```diff
-     let dO = null;
+     var ED = FD(9449);
+     const YD = 24,
+       MD = {
+         favourites: "general:favourites",
+         mine: "shaderPackListing:mine"
+       };
```

#### 11. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3785-L3828` → after: `L175-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L175-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L175-L200) · [Before (L3785-L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L3785-L3828)

```diff
-       return dO
-     }
- 
-     function HO() {
-       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
-       const yO = `WGPU-${BO()}`,
-         kO = (OO, kO) => {
-           const {
-             reason: nO,
-             message: dO
-           } = kO, BO = String(dO);
-           if ((0, LO.u)(nO, BO)) return;
-           const HO = {
-             pipeline: null !== OO && void 0 !== OO ? OO : "",
-             reason: String(nO),
-             browserMessage: BO
- ... (28 more removed lines; see GitHub link above)
+       const {
+         t: ID
+       } = (0, qD.I)(), cD = (0, zD.useNavigatePreserveSearch)(), ZD = (0, sD.p)(), {
+         userContext: VD,
+         isUserContextUpdating: TD
+       } = (0, BD.b)(), [KD, ND] = (0, iD.i)(), [aD, RD] = (0, iD.e)(), HD = (0, kD.useRef)(!1), [oD, gD] = (0, jD.n)(), vD = (0, CD.H)(oD), [PD, lD] = (0, kD.useState)(null !== (DD = vD.searchQuery) && void 0 !== DD ? DD : ""), OD = (0, kD.useRef)(null), {
+         searchQuery: QD
+       } = vD;
+       (0, kD.useEffect)((() => {
+         lD(null !== QD && void 0 !== QD ? QD : ""), OD.current && (OD.current.value = null !== QD && void 0 !== QD ? QD : "")
+       }), [QD]);
+       const [XD, wD] = (0, kD.useState)(null), [WD, AD] = (0, kD.useState)(!1), [DJ, JJ] = (0, kD.useState)(!1), [FJ, kJ] = (0, kD.useState)(0), sJ = (0, kD.useRef)(0), UJ = JSON.stringify(vD), xJ = (0, CD.t)();
+ 
+       function dJ() {
+         null !== xJ ? (cD(xJ), LD.d.openPage(dD.n.SETTINGS, {
+           openSettingsCategory: "Ct"
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3916-L3930` → after: `L204-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L204-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L204-L412) · [Before (L3916-L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L3916-L3930)

```diff
-     function pO(OO) {
-       const {
-         hooks: yO,
-         moduleCodes: EO,
-         reads: hO
-       } = OO;
-       return Array.from(OO.variantFlags, ((OO, VO) => {
-         const tO = VO * zO,
-           KO = EO[LO + VO];
-         return {
-           key: fO(VO),
-           hooks: {
-             vertex: FO(yO[tO]),
-             surface: FO(yO[tO + 1]),
-             light: FO(yO[tO + 2])
+       function pJ() {
+         const DD = PD.trim() || null;
+         uJ({
+           searchQuery: DD,
+           ...null !== DD && !HD.current && (0, CD.v)(vD) && {
+             withFeatures: [],
+             withoutFeatures: []
+           }
+         })
+       }(0, GD.c)(dJ), (0, iD.b)(), (0, kD.useEffect)((() => {
+         if (TD) return;
+         const DD = ++sJ.current,
+           JD = JSON.parse(UJ);
+         AD(!0), JJ(!1), async function(DD) {
+           if ("mine" === DD.section) return {
+             kind: "owned",
+ ... (193 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3932-L3946` → after: `L414-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L414-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L414-L423) · [Before (L3932-L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L3932-L3946)

```diff
-           moduleCode: EO[VO],
-           sceneDepth: 0 !== (OO & nO),
-           sunShadow: 0 !== (OO & BO),
-           airShadow: 0 !== (OO & HO),
-           movesVertices: 0 !== (OO & dO),
-           discards: 0 !== (OO & QO),
-           sky: 0 !== (OO & gO) ? kO.f : 0 !== (OO & wO) ? kO.e : null,
-           noise: 0 !== (OO & bO),
-           stars: 0 !== (OO & DO),
-           texel: 0 !== (OO & UO),
-           skyCells: 0 !== (OO & RO),
-           skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(EO[VO]),
-           reads: {
-             vertex: ZO(hO[2 * VO]),
-             fragment: ZO(hO[2 * VO + 1])
+           view: vD,
+           previewView: KD
+         }), "listing" === (null === XD || void 0 === XD ? void 0 : XD.kind) && (0, bD.jsx)(hD.d, {
+           className: "ShaderPackBrowsePagination",
+           page: XD.page.pageNumber,
+           totalPages: XD.page.totalPages,
+           onSetPage: DD => {
+             gD((JD => {
+               (0, jD.l)(JD, DD)
+             }))
```

#### 14. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3948-L3952` → after: `L425-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L425-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L425-L432) · [Before (L3948-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L3948-L3952)

```diff
-           ...KO ? {
-             retryModuleCode: KO
-           } : {}
-         }
-       }))
+           getPageHref: function(DD) {
+             const JD = new URLSearchParams(oD);
+             (0, jD.l)(JD, DD);
+             const FD = JD.toString();
+             return FD ? `${ZD.pathname}?${FD}` : ZD.pathname
+           }
+         })]
+       })
```

#### 15. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3955` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L435) · [Before (L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L3955)

```diff
-   40843: (OO, yO, EO) => {
+   9431: (DD, JD, FD) => {
```

#### 16. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3957-L3972` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L437) · [Before (L3957-L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L3957-L3972)

```diff
-       A: () => dO,
-       D: () => BO,
-       G: () => nO,
-       J: () => RO,
-       L: () => bO,
-       O: () => DO,
-       R: () => UO,
-       d: () => LO,
-       f: () => kO,
-       g: () => wO,
-       j: () => tO,
-       m: () => KO,
-       n: () => QO,
-       p: () => hO,
-       t: () => zO,
-       w: () => HO
+       d: () => dD
```

#### 17. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L3974-L4056` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L439-L442) · [Before (L3974-L4056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L3974-L4056)

```diff
-     const kO = 3,
-       LO = 0,
-       zO = 1,
-       nO = 2,
-       dO = {
-         uniform: 3,
-         ZV: 4,
-         special: 5,
-         volume: 6,
-         sampler: 7,
-         entities: 8,
-         entityGrids: 9
-       },
-       BO = 10,
-       HO = {
-         uniform: 11,
- ... (67 more removed lines; see GitHub link above)
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(1447),
+       xD = FD(1349);
```

#### 18. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4059-L4071` → after: `L445-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L445-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L445-L457) · [Before (L4059-L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L4059-L4071)

```diff
-       const yO = new Uint32Array(Math.max(1, OO.length));
-       return OO.forEach(((OO, EO) => {
-         let {
-           id: kO,
-           rotation: LO
-         } = OO;
-         yO[EO] = 65535 & kO | (3 & LO) << 16
-       })), yO
-     }
-     const KO = {
-       off: 0,
-       strict: 1,
-       allow: 2
+       let {
+         item: JD,
+         className: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, UD.I)();
+       return null === JD.renderId || JD.previewsOutdated ? (0, xD.jsx)("div", {
+         className: sD()("ShaderPackPreviewsNotice", FD),
+         children: (0, xD.jsx)("span", {
+           children: kD(null === JD.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 19. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4074` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L460) · [Before (L4074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L4074)

```diff
-   40890: (OO, yO, EO) => {
+   9449: (DD, JD, FD) => {
```

#### 20. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4076-L4080` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L462) · [Before (L4076-L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L4076-L4080)

```diff
-       c: () => kO,
-       d: () => zO,
-       h: () => BO,
-       j: () => nO,
-       l: () => LO
+       c: () => pD
```

#### 21. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4082-L4109` → after: `L464-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L464-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L464-L469) · [Before (L4082-L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L4082-L4109)

```diff
-     const kO = /^alloc_failed (\d+) bytes$/;
- 
-     function LO(OO, yO) {
-       return zO(OO, yO) ? `trap=alloc_failed ${yO} bytes` : `trap=${OO}`
-     }
- 
-     function zO(OO, yO) {
-       return "unreachable" === OO && yO > 0
-     }
- 
-     function nO(OO, yO, EO) {
-       const kO = function(OO) {
-         return OO instanceof WebAssembly.RuntimeError ? /unreachable/i.test(OO.message) ? "unreachable" : /out of bounds/i.test(OO.message) ? "out_of_bounds" : "runtime_error" : (OO instanceof RangeError || OO instanceof Error && "InternalError" === OO.name) && /call stack|recurs … [truncated]
-       }(OO);
-       if ("unreachable" !== kO) return {
-         kind: kO,
- ... (12 more removed lines; see GitHub link above)
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(7637),
+       xD = FD(1447),
+       dD = FD(7630),
+       uD = FD(1349);
```

#### 22. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4112` → after: `L472-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L472-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/179.js#L472-L504) · [Before (L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/179.js#L4112)

```diff
-       return OO.replace(/\s*\n\s*/g, " / ").slice(0, dO)
+       let {
+         selected: JD,
+         onSelect: FD,
+         imageUrl: kD
+       } = DD;
+       const {
+         t: pD
+       } = (0, xD.I)();
+       return (0, uD.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: UD.M.map((DD => {
+           const UD = kD(DD);
+           return (0, uD.jsxs)("button", {
+             type: "button",
+             "aria-pressed": DD === JD,
+             className: sD()("ShaderPackViewOption", {
+ ... (17 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/180.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/180.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19)

#### 1. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L4)

```diff
-   9182: (OO, yO, EO) => {
+   9546: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L7-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L8-L9) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L7-L9)

```diff
-       i: () => pO,
-       j: () => GO,
-       k: () => fO
+       f: () => rD,
+       g: () => SD
```

#### 3. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L11-L28` → after: `L11-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L11-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L11-L22) · [Before (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L11-L28)

```diff
-     var kO = EO(5377);
-     const LO = 8,
-       zO = 3,
-       nO = 1,
-       dO = 2,
-       BO = 4,
-       HO = 8,
-       QO = 16,
-       hO = 32,
-       VO = 64,
-       tO = 128,
-       gO = 256,
-       wO = 512,
-       bO = 1024,
-       DO = 2048,
-       UO = 16384,
- ... (2 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(9549),
+       UD = FD(6565),
+       xD = FD(1761),
+       dD = FD(4850),
+       uD = FD(1319),
+       pD = FD.n(uD),
+       zD = FD(1748),
+       jD = FD(2481),
+       tD = FD(9542),
+       eD = FD(9577),
+       yD = FD(1349);
```

#### 4. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L31-L34` → after: `L25-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L25-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L25-L68) · [Before (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L31-L34)

```diff
-       if (!OO) return 0;
-       const yO = KO.indexOf(OO);
-       if (yO <= 0) throw new Error(`"${OO}" is not a shader pack hook function`);
-       return yO
+       let {
+         label: JD,
+         onClick: FD,
+         checked: kD,
+         circleInfoText: sD,
+         className: dD,
+         disabled: uD,
+         note: zD
+       } = DD;
+       return (0, yD.jsxs)("div", {
+         "aria-disabled": uD || void 0,
+         "data-pad-focusable": !0,
+         className: pD()("SettingBox CheckboxContainer", {
+           [dD]: dD,
+           SettingBoxDisabled: uD
+         }),
+ ... (28 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L38-L41` → after: `L72-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L72-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L72-L143) · [Before (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L38-L41)

```diff
-       if (0 === OO) return null;
-       const yO = KO[OO];
-       if (void 0 === yO) throw new Error(`${OO} is not a shader pack hook function id`);
-       return yO
+       let {
+         name: JD,
+         onChange: FD,
+         min: sD,
+         max: UD,
+         step: dD,
+         initValue: uD,
+         circleInfoText: zD,
+         format: jD,
+         formatLabel: tD = jD,
+         className: eD,
+         padStep: hD,
+         disabled: rD = !1,
+         selectableMax: GD,
+         cappedNote: BD,
+         cappedNoteOnPush: SD = !1,
+ ... (56 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L45-L49` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L148-L149) · [Before (L45-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L45-L49)

```diff
-       const yO = kO.b.length;
-       return {
-         strict: OO >= yO,
-         program: kO.b[OO % yO]
-       }
+       var JD;
+       return (null !== (JD = String(DD).split(".")[1]) && void 0 !== JD ? JD : "").length
```

#### 7. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L53` → after: `L153-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L153-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L153-L283) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L53)

```diff
-       return Number(OO.strict) * kO.b.length + kO.b.indexOf(OO.program)
+       let {
+         value: JD,
+         min: FD,
+         max: UD,
+         step: xD,
+         onChange: dD,
+         orientation: uD,
+         reverse: pD,
+         setIsChanging: zD,
+         tooltip: jD,
+         labels: hD,
+         handleLabel: rD,
+         format: LD,
+         onChangeStart: SD,
+         onChangeComplete: fD,
+         padStep: nD,
+ ... (115 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L57` → after: `L287-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L287-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L287-L308) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L57)

```diff
-       return "" === OO ? [] : OO.split(" ")
+       let {
+         label: JD,
+         options: FD,
+         value: kD,
+         onChange: sD,
+         circleInfoText: UD
+       } = DD;
+       return (0, yD.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, yD.jsxs)("div", {
+           className: "SliderText",
+           children: [JD, UD && (0, yD.jsx)(xD.c, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: UD
+           })]
+         }), (0, yD.jsx)(dD.c, {
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L61-L64` → after: `L346-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L346-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L346-L506) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L61-L64)

```diff
-       if (null === OO) return 0;
-       if (OO === kO.f) return gO;
-       if (OO === kO.e) return wO;
-       throw new Error(`"${OO}" is not what bloxdSky calls`)
+       let {
+         details: JD,
+         owner: FD,
+         onChanged: sD
+       } = DD;
+       const {
+         t: xD
+       } = (0, fD.I)(), dD = (0, zD.useNavigatePreserveSearch)(), {
+         userContext: uD
+       } = (0, BD.b)(), [tD, eD] = (0, kD.useState)(!1), [yD, hD] = (0, kD.useState)(null), [rD, GD] = (0, kD.useState)(!1), {
+         packId: SD,
+         name: nD,
+         description: qD,
+         live: TD
+       } = JD;
+       async function iD(DD) {
+ ... (145 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L68-L77` → after: `L519-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L519-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L519-L647) · [Before (L68-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L68-L77)

```diff
-       const yO = {
-         variantFlags: new Uint16Array(LO),
-         hooks: new Uint8Array(LO * zO),
-         moduleCodes: Array(LO).fill(""),
-         reads: Array(2 * LO).fill("")
-       };
-       for (const EO of OO) {
-         const OO = GO(EO.key),
-           kO = (OO, yO) => null === EO.hooks.surface || EO.reads.fragment.includes(OO) ? 0 : yO;
-         yO.variantFlags[OO] = (EO.sceneDepth ? nO : 0) | (EO.movesVertices ? dO : 0) | (EO.sunShadow ? BO : 0) | (EO.airShadow ? HO : 0) | (EO.discards ? QO : 0) | kO("localPosition", hO) | kO("enchantSpeed", VO) | kO("enchantTier", tO) | vO(EO.sky) | (EO.noise ? bO : 0) | (EO.st … [truncated]
+       let {
+         item: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, fD.I)(), [sD] = (0, MD.i)(), [xD, dD] = (0, kD.useState)(sD), [uD, pD] = (0, kD.useState)(!1), [zD, jD] = (0, kD.useState)(!1), {
+         s3Url: tD
+       } = YD.clientSideServerUrls, {
+         width: eD,
+         height: yD
+       } = UD.w.large, hD = (0, UD.z)(tD, JD, xD, "large"), {
+         renderVersion: rD
+       } = JD;
+       return (0, VD.jsxs)("div", {
+         className: "ShaderPackPreviews",
+         children: [(0, VD.jsx)(aD.c, {
+ ... (113 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L79-L82` → after: `L649-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L649-L652) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L79-L82)

```diff
-       if (OO.some((OO => void 0 !== OO.retryModuleCode))) {
-         const EO = Array(LO).fill("");
-         for (const yO of OO) EO[GO(yO.key)] = yO.retryModuleCode ?? "";
-         yO.moduleCodes.push(...EO)
+ 
+       function yD(DD) {
+         const JD = DD.currentTarget.getBoundingClientRect();
+         uD((0, mD.h)((DD.clientX - JD.left) / JD.width * 100, 0, 100))
```

#### 12. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L84` → after: `L654-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L654-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L654-L717) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L84)

```diff
-       return yO
+       return (0, ED.h)(zD, {
+         adjust: DD => {
+           eD(DD * gD)
+         },
+         setFraction: DD => {
+           uD(100 * DD)
+         },
+         endDrag: () => {}
+       }), (0, VD.jsxs)(RD.e, {
+         level: 3,
+         surface: "raised",
+         ref: zD,
+         className: "ShaderPackCompare",
+         "data-pad-slider": "",
+         "data-pad-focusable": "",
+         role: "slider",
+ ... (48 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L88-L91` → after: `L721-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L721-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L721-L724) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L88-L91)

```diff
-       const {
-         hooks: yO,
-         moduleCodes: EO,
-         reads: hO
+       let {
+         side: JD,
+         onClick: FD,
+         children: kD
```

#### 14. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L93-L121` → after: `L726-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L726-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L726-L763) · [Before (L93-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L93-L121)

```diff
-       return Array.from(OO.variantFlags, ((OO, VO) => {
-         const tO = VO * zO,
-           KO = EO[LO + VO];
-         return {
-           key: fO(VO),
-           hooks: {
-             vertex: FO(yO[tO]),
-             surface: FO(yO[tO + 1]),
-             light: FO(yO[tO + 2])
-           },
-           moduleCode: EO[VO],
-           sceneDepth: 0 !== (OO & nO),
-           sunShadow: 0 !== (OO & BO),
-           airShadow: 0 !== (OO & HO),
-           movesVertices: 0 !== (OO & dO),
-           discards: 0 !== (OO & QO),
- ... (13 more removed lines; see GitHub link above)
+       return (0, VD.jsx)("button", {
+         type: "button",
+         className: `ShaderPackStageButton ${JD}`,
+         onClick: FD,
+         children: (0, VD.jsx)("span", {
+           className: "ShaderPackStageButtonFace SmallTextBold",
+           children: kD
+         })
+       })
+     }
+     var lD = FD(9546),
+       OD = FD(987),
+       QD = FD(1060),
+       XD = FD(5597);
+     const wD = {
+       compiler: "shaderPack:compilerUnavailable",
+ ... (22 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L123` → after: `L765-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L765-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L765-L794) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L123)

```diff
-       }))
+       }), [tD, eD]), {
+         webGpuUsable: sD,
+         inUse: xD,
+         busy: uD,
+         errorKey: zD,
+         use: () => {
+           null !== DD && async function(DD) {
+             pD(!0), jD(null);
+             try {
+               const {
+                 installListedShaderPack: kD
+               } = await Promise.all([FD.e(107), FD.e(182), FD.e(181), FD.e(188)]).then((() => FD(43768))), sD = await kD({
+                 packId: DD.packId,
+                 sourceHash: DD.sourceHash,
+                 name: DD.name,
+                 ownerName: DD.ownerName,
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L200-L210` → after: `L797-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L797-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L797-L829) · [Before (L200-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L200-L210)

```diff
-     function bO() {
-       const OO = gO.map((OO => {
-           let {
-             name: yO,
-             type: EO
-           } = OO;
-           return `    ${yO}: ${EO},\n`
-         })).join(""),
-         yO = `@group(${kO})`,
-         EO = QO;
-       return `struct ${VO} {\n${OO}}\n${yO} @binding(${LO}) var<uniform> ${tO}: ${VO};\n${yO} @binding(${EO.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${yO} @binding(${EO.sampler}) var bloxdNoiseSampler: sampler;\n`
+     function AD(DD) {
+       let {
+         packUse: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, fD.I)(), {
+         webGpuUsable: kD,
+         inUse: sD,
+         busy: UD,
+         errorKey: xD,
+         use: dD
+       } = JD, uD = (0, QD.e)(), pD = sD && !uD;
+       return (0, VD.jsxs)("div", {
+         className: "ShaderPackUse",
+         children: [(0, VD.jsxs)(jD.q, {
+ ... (17 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L214-L217` → after: `L833-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L833-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L833-L1037) · [Before (L214-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L214-L217)

```diff
-       const OO = new Uint8Array(hO * hO * 4);
-       for (let yO = 0; yO < OO.length; yO++) {
-         let EO = yO ^ yO >>> 16;
-         EO = Math.imul(EO, 2146121005), EO ^= EO >>> 15, EO = Math.imul(EO, 2221713035), OO[yO] = (EO ^ EO >>> 16) >>> 24
+       var DD;
+       const {
+         t: JD
+       } = (0, fD.I)(), FD = (0, zD.useNavigatePreserveSearch)(), {
+         packId: UD
+       } = (0, sD.u)(), {
+         userContext: xD,
+         isUserContextUpdating: dD
+       } = (0, BD.b)(), [eD, hD] = (0, kD.useState)(null), [rD, SD] = (0, kD.useState)(null), [nD, qD] = (0, kD.useState)(0), ID = (0, kD.useRef)(0);
+ 
+       function cD() {
+         var DD;
+         null !== (DD = (0, zD.getPreviousLocation)()) && void 0 !== DD && DD.startsWith(ZD.$) ? FD(-1) : FD(ZD.$)
+       }(0, GD.c)(cD), (0, MD.b)(), (0, kD.useEffect)((() => {
+         if (dD || void 0 === UD) return;
+         const DD = ++ID.current;
+ ... (189 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L219` → after: `L1039-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1039-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L1039-L1048) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L219)

```diff
-       return OO
+       return (0, VD.jsx)(eD.f, {
+         tooltipInner: xD.toLocaleString(),
+         children: (0, VD.jsxs)("div", {
+           children: [(0, VD.jsx)("dt", {
+             children: JD
+           }), (0, VD.jsx)("dd", {
+             children: uD
+           })]
+         })
+       })
```

#### 19. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L222-L226` → after: `L1060-L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1060-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L1060-L1073) · [Before (L222-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L222-L226)

```diff
-     function UO(OO, yO) {
-       const EO = new DataView(OO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, wO),
-         [kO, LO, zO, nO, dO, BO] = gO;
-       EO.setFloat32(kO.offset, yO.seconds, !0), EO.setUint32(LO.offset, yO.lit ? 1 : 0, !0);
-       for (let HO = 0; HO < 3; HO++) EO.setInt32(zO.offset + 4 * HO, yO.renderOffset[HO], !0), EO.setFloat32(nO.offset + 4 * HO, yO.sunDirection[HO], !0), EO.setFloat32(dO.offset + 4 * HO, yO.eyePosition[HO], !0), EO.setFloat32(BO.offset + 4 * HO, yO.shadowDirection[HO], !0)
+     function dD(DD) {
+       let {
+         item: JD,
+         className: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, UD.I)();
+       return null === JD.renderId || JD.previewsOutdated ? (0, xD.jsx)("div", {
+         className: sD()("ShaderPackPreviewsNotice", FD),
+         children: (0, xD.jsx)("span", {
+           children: kD(null === JD.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 20. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L230-L237` → after: `L1088-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1088-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L1088-L1120) · [Before (L230-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L230-L237)

```diff
-       const yO = new Uint32Array(Math.max(1, OO.length));
-       return OO.forEach(((OO, EO) => {
-         let {
-           id: kO,
-           rotation: LO
-         } = OO;
-         yO[EO] = 65535 & kO | (3 & LO) << 16
-       })), yO
+       let {
+         selected: JD,
+         onSelect: FD,
+         imageUrl: kD
+       } = DD;
+       const {
+         t: pD
+       } = (0, xD.I)();
+       return (0, uD.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: UD.M.map((DD => {
+           const UD = kD(DD);
+           return (0, uD.jsxs)("button", {
+             type: "button",
+             "aria-pressed": DD === JD,
+             className: sD()("ShaderPackViewOption", {
+ ... (17 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L239-L242` → after: `L1122-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1122-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L1122-L1181) · [Before (L239-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L239-L242)

```diff
-     const KO = {
-       off: 0,
-       strict: 1,
-       allow: 2
+   },
+   9577: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => UD,
+       h: () => jD
+     });
+     var kD = FD(66);
+     const sD = "data-tab-swipe-ignore",
+       UD = {
+         [sD]: ""
+       },
+       xD = 60,
+       dD = 2.5,
+       uD = 700,
+       pD = 24,
+       zD = `input, textarea, select, [contenteditable], [${sD}]`;
+ ... (44 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L245-L278` → after: `L1184-L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1184-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L1184-L1187) · [Before (L245-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L245-L278)

```diff
-   54364: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       SHADER_PACK_BUILT_IN_PRESETS: () => LO.c,
-       SHADER_PACK_INPUTS_BINDING: () => nO.d,
-       SHADER_PACK_INPUTS_GROUP: () => nO.f,
-       SHADER_PACK_INPUTS_SIZE: () => nO.g,
-       SHADER_PACK_INPUTS_VAR: () => nO.j,
-       SHADER_PACK_MODES: () => nO.m,
-       SHADER_PACK_NOISE_BINDINGS: () => nO.n,
-       SHADER_PACK_NOISE_SIZE: () => nO.p,
-       SHADER_PACK_PROGRAMS: () => kO.b,
-       SHADER_PACK_SCENE_DEPTH_BINDING: () => nO.t,
-       SHADER_PACK_SKY_BINDINGS: () => nO.w,
-       SHADER_PACK_SUN_SHADOW_BINDINGS: () => nO.A,
-       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => nO.D,
-       SHADER_PACK_TEXTURES_BINDING: () => nO.G,
- ... (18 more removed lines; see GitHub link above)
+   9542: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => UD,
+       h: () => xD
```

#### 23. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L280-L283` → after: `L1189-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L1189-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/180.js#L1189-L1213) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/180.js#L280-L283)

```diff
-     var kO = EO(5377),
-       LO = EO(5370),
-       zO = EO(9182),
-       nO = EO(40843)
+     var kD = FD(66);
+     const sD = new WeakMap,
+       UD = DD => {
+         var JD;
+         const FD = DD.closest("[data-pad-slider]");
+         return FD && null !== (JD = sD.get(FD)) && void 0 !== JD ? JD : null
+       },
+       xD = (DD, JD) => {
+         const FD = (0, kD.useRef)(JD);
+         FD.current = JD, (0, kD.useEffect)((() => {
+           if (DD.current) return ((DD, JD) => (sD.set(DD, JD), () => {
+             sD.get(DD) === JD && sD.delete(DD)
+           }))(DD.current, {
+             adjust: DD => {
+               FD.current.adjust(DD)
+             },
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/181.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/181.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8)

#### 1. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/181.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/181.js#L2)

```diff
- export const ids = [181];
+ export const ids = [181, 189];
```

#### 2. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/181.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/181.js#L4)

```diff
-   37586: (OO, yO, EO) => {
+   9509: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L6-L8` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/181.js#L6-L12) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/181.js#L6-L8)

```diff
-       compilePagePack: () => QO,
-       prefetchCompiler: () => BO,
-       reconcileHint: () => HO
+       SHADER_PACK_PRESETS: () => uD,
+       isShaderPackPreset: () => pD,
+       loadShaderPackPreset: () => jD,
+       shippedPresetOf: () => zD,
+       toStoredPreset: () => tD,
+       turnOffFailedPreset: () => yD,
+       withCurrentPreset: () => eD
```

#### 4. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L10-L45` → after: `L14-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L14-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/181.js#L14-L28) · [Before (L10-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/181.js#L10-L45)

```diff
-     var kO = EO(9164),
-       LO = EO(9204),
-       zO = EO(5425),
-       nO = EO(9186),
-       dO = EO(9195);
- 
-     function BO() {
-       (0, kO.loadPageShaderPackCompiler)()
-     }
-     async function HO() {
-       const OO = await (0, kO.loadPageShaderPackCompiler)();
-       await (OO ? (0, LO.reconcileStoredShaderPackHint)(OO) : (0, LO.forgetShaderPackActiveHint)())
-     }
-     async function QO(OO) {
-       var yO;
-       const EO = await (0, kO.loadPageShaderPackCompiler)();
- ... (20 more removed lines; see GitHub link above)
+     var kD = FD(9476),
+       sD = FD(9517),
+       UD = FD(5597),
+       xD = FD(1200),
+       dD = FD(5564);
+     const uD = ["low", "high", "ultra"];
+ 
+     function pD(DD) {
+       return uD.includes(DD)
+     }
+ 
+     function zD(DD) {
+       return pD(DD.preset) ? DD.preset : void 0
+     }
+     async function jD(DD) {
```

#### 5. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L47-L158` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/181.js#L30-L32) · [Before (L47-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/181.js#L47-L158)

```diff
-         name: gO,
-         keepCircleShadows: wO
-       } = hO.manifest, bO = (0, dO.shippedPresetOf)(hO);
-       return {
-         status: "active",
-         pack: {
-           name: gO,
-           variants: tO.variants,
-           keepCircleShadows: !0 === wO,
-           ...bO && {
-             preset: bO,
-             presetCopy: hO
-           }
-         }
-       }
-     }
- ... (96 more removed lines; see GitHub link above)
+         PRESET_SOURCES: JD
+       } = await FD.e(274).then((() => FD(38112)));
+       return (0, kD.f)(JD[DD])
```

#### 6. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L163-L169` → after: `L37-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L37-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/181.js#L37-L396) · [Before (L163-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/181.js#L163-L169)

```diff
-         headerVersion: (0, zO.pageShaderPackValidationVersion)(OO),
-         ok: 0 === yO.length,
-         errors: yO.slice(0, BO),
-         moreErrors: Math.max(0, yO.length - BO),
-         offInStrict: EO.offInStrict,
-         warnings: EO.warnings
-       }
+         ...(0, sD.toStoredShaderPack)(DD, JD),
+         preset: FD
+       }
+     }
+     async function eD(DD, JD) {
+       if (!pD(DD.preset)) return DD;
+       const FD = await hD(DD.preset);
+       return null === FD || rD(DD, FD) && !(0, dD.n)(DD.validation) ? DD : await (0, sD.replaceShaderPack)(DD, FD, JD) ? FD : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), DD)
+     }
+     async function yD(DD) {
+       var JD, FD;
+       if (!pD(DD.preset)) return;
+       const kD = null !== (0, dD.i)(DD),
+         uD = kD ? await hD(DD.preset) : null,
+         zD = await (0, UD.i)(!0);
+       if ((null === zD || void 0 === zD ? void 0 : zD.preset) !== DD.preset) return;
+ ... (344 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/182.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/182.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa)

#### 1. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L4` → after: `L4-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L4-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/182.js#L4-L647) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/182.js#L4)

```diff
-   42735: (OO, yO, EO) => {
+   9478: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       loadPageShaderPackCompiler: () => yJ
+     });
+     var kD = {};
+     FD.r(kD), FD.d(kD, {
+       i9: () => sD,
+       rY: () => UD,
+       default: () => PD,
+       N7: () => xD,
+       R7: () => dD,
+       initSync: () => vD,
+       HD: () => uD,
+       fY: () => pD,
+       Z2: () => zD,
+       I5: () => jD,
+ ... (628 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L7-L88` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/182.js#L650) · [Before (L7-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/182.js#L7-L88)

```diff
-       installListedShaderPack: () => hO
-     });
-     var kO = EO(9106),
-       LO = EO(5400),
-       zO = EO(1363),
-       nO = EO(9164),
-       dO = EO(5394),
-       BO = EO(5386),
-       HO = EO(9204),
-       QO = EO(9186);
-     async function hO(OO) {
-       const yO = await (0, nO.loadPageShaderPackCompiler)();
-       if (null === yO) return {
-         kind: "failed",
-         reason: "compiler"
-       };
- ... (66 more removed lines; see GitHub link above)
+       d: () => VD,
```

#### 3. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L92-L183` → after: `L654-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L654-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/182.js#L654-L688) · [Before (L92-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/182.js#L92-L183)

```diff
-     var kO = EO(5354),
-       LO = EO(9195),
-       zO = EO(9204),
-       nO = EO(5425),
-       dO = EO(725);
-     const BO = 100,
-       HO = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function QO(OO) {
-       var yO;
-       const EO = null !== (yO = OO.warnings) && void 0 !== yO ? yO : [],
-         kO = OO.errors.length > 0 && 0 === OO.moreErrors && OO.errors.every((OO => null !== OO.file && HO.some((yO => OO.message.includes(yO))) && EO.some((yO => yO.file === OO.file && yO.line === OO.line))));
-       return kO ? {
-         forWarnings: kO,
-         errors: EO,
-         warnings: []
- ... (76 more removed lines; see GitHub link above)
+     var kD = FD(5573);
+     const sD = 8,
+       UD = 3,
+       xD = 1,
+       dD = 2,
+       uD = 4,
+       pD = 8,
+       zD = 16,
+       jD = 32,
+       tD = 64,
+       eD = 128,
+       yD = 256,
+       hD = 512,
+       rD = 1024,
+       GD = 2048,
+       BD = 16384,
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L185-L191` → after: `L690-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L690-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/182.js#L690-L766) · [Before (L185-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/182.js#L185-L191)

```diff
-         headerVersion: (0, zO.pageShaderPackValidationVersion)(OO),
-         ok: 0 === yO.length,
-         errors: yO.slice(0, BO),
-         moreErrors: Math.max(0, yO.length - BO),
-         offInStrict: EO.offInStrict,
-         warnings: EO.warnings
-       }
+         strict: DD >= JD,
+         program: kD.d[DD % JD]
+       }
+     }
+ 
+     function ID(DD) {
+       return Number(DD.strict) * kD.d.length + kD.d.indexOf(DD.program)
+     }
+ 
+     function cD(DD) {
+       return "" === DD ? [] : DD.split(" ")
+     }
+ 
+     function CD(DD) {
+       if (null === DD) return 0;
+       if (DD === kD.n) return yD;
+ ... (61 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/183.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/183.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad)

#### 1. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/183.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/183.js#L2)

```diff
- export const ids = [183];
+ export const ids = [183, 278];
```

#### 2. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/183.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/183.js#L4)

```diff
-   9204: (OO, yO, EO) => {
+   38157: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L6-L23` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/183.js#L6-L10) · [Before (L6-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/183.js#L6-L23)

```diff
-       forgetOwnShaderPack: () => cO,
-       forgetShaderPackActiveHint: () => lO,
-       isOtherApiVersion: () => jO,
-       isShaderPackActive: () => pO,
-       loadOwnShaderPack: () => KO,
-       pageShaderPackValidationVersion: () => sO,
-       reconcileStoredShaderPackHint: () => iO,
-       removeShaderPack: () => vO,
-       removeShaderPackIf: () => JO,
-       replaceShaderPack: () => fO,
-       restoreOwnShaderPack: () => RO,
-       saveShaderPack: () => DO,
-       saveShaderPackIfNone: () => FO,
-       shaderPackNeedsCheck: () => oO,
-       storedPackOutcome: () => mO,
-       storedShaderPackFiles: () => gO,
- ... (2 more removed lines; see GitHub link above)
+       CAPPED_COUNTS_VISIT_CAP: () => UD,
+       reportCappedWasmFailure: () => uD,
+       reportUncappedWasmFailure: () => dD,
+       reportWasmCrash: () => sD,
+       reportWasmFailure: () => xD
```

#### 4. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L25-L33` → after: `L12-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L12-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/183.js#L12-L51) · [Before (L25-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/183.js#L25-L33)

```diff
-     var kO = EO(5400),
-       LO = EO(5394),
-       zO = EO(32),
-       nO = EO(5354),
-       dO = EO(1001),
-       BO = EO(5416),
-       HO = EO(5411),
-       QO = EO(5425);
-     const hO = "shaderPackOwn";
+     var kD = FD(2522);
+ 
+     function sD(DD) {
+       (0, kD.reportClientError)("wasm_load", DD.message, DD.code)
+     }
+     const UD = kD.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function xD(DD, JD, FD, sD) {
+       (0, kD.reportClientError)(DD, JD, FD, !1, kD.MAX_ERRORS_PER_VISIT, {
+         context: sD
+       })
+     }
+ 
+     function dD(DD, JD, FD, sD) {
+       (0, kD.reportClientError)(DD, JD, FD, !1, 1 / 0, {
+         context: sD
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L36` → after: `L54-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L54-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/183.js#L54-L378) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/183.js#L36)

```diff
-     function tO(OO, yO, EO) {
+     function tD() {
+       return jD ??= (async () => (0, pD.d)((() => (0, uD.v)(new URL(new URL(new FD.U(FD(41174)).href, globalThis.location?.href).href), (0, zD.c)("bloxd_wasm_textures", "optional")))))().catch((DD => {
+         throw function(DD, JD) {
+           return new Error(`${DD}: ${JD instanceof Error?`${JD.name}: ${JD.message}`:String(JD)}`, {
+             cause: JD
+           })
+         }((0, uD.C)(DD), DD)
+       })), jD
+     }
+     var eD = FD(3289),
+       yD = (FD(38157), FD(5986), FD(5982));
+     FD(2522), FD(41153), FD(41158);
+     FD(977);
+ 
+     function hD() {
+       return "undefined" === typeof WebAssembly
+ ... (309 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L38-L57` → after: `L380-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L380-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/183.js#L380-L454) · [Before (L38-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/183.js#L38-L57)

```diff
-         manifest: OO.manifest,
-         files: (0, kO.q)(OO.files),
-         validation: yO,
-         ...EO && {
-           listing: EO
-         }
-       }
-     }
- 
-     function gO(OO) {
-       return Object.keys(OO.files).map((yO => ({
-         path: yO,
-         source: OO.files[yO]
-       })))
-     }
-     let wO = Promise.resolve();
- ... (4 more removed lines; see GitHub link above)
+         arrayBufferDetached: (0, kD.T)(null === (JD = (0, kD.M)(FD, "detached")) || void 0 === JD ? void 0 : JD.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
+     }
+     const uD = 500;
+ 
+     function pD(DD) {
+       let JD = "[object Object]";
+       try {
+         JD = String(DD)
+       } catch {}
+       if ("[object Object]" !== JD) return JD;
+       try {
+         var FD, kD;
+         return null !== (FD = null === (kD = JSON.stringify(DD)) || void 0 === kD ? void 0 : kD.slice(0, uD)) && void 0 !== FD ? FD : JD
+       } catch {
+         return JD
+ ... (59 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L61-L63` → after: `L458-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L458-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/183.js#L458-L467) · [Before (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/183.js#L61-L63)

```diff
-       return bO((async () => {
-         const EO = await GO(OO, yO);
-         return EO && void 0 === OO.preset && await zO.g.removeItem(hO), EO
+       return (0, kD.i)(((FD, sD) => {
+         const UD = () => {
+           let DD;
+           try {
+             DD = JD()
+           } catch (UD) {
+             return void sD(UD)
+           }(0, kD.w)(DD, FD, sD)
+         };
+         (0, kD.w)(DD, UD, UD)
```

#### 8. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L68-L126` → after: `L528-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/183.js#L528-L536) · [Before (L68-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/183.js#L68-L126)

```diff
-       return bO((async () => {
-         const EO = await (0, HO.h)(!0);
-         return !(null !== EO && void 0 === EO.preset && !await zO.g.setItem(hO, EO)) && (null === OO ? (await ZO(), !0) : GO(OO, yO))
-       }))
-     }
- 
-     function RO(OO) {
-       return bO((async () => {
-         var yO;
-         const EO = null !== (yO = await zO.g.getItem(hO)) && void 0 !== yO ? yO : null;
-         return null !== EO && await GO(EO, OO) ? (await zO.g.removeItem(hO), EO) : null
-       }))
-     }
-     async function KO() {
-       var OO;
-       return null !== (OO = await zO.g.getItem(hO)) && void 0 !== OO ? OO : null
- ... (43 more removed lines; see GitHub link above)
+       const FD = Object.prototype.hasOwnProperty.call(sD, DD) ? sD[DD]() : void 0;
+       if (void 0 !== FD) return {
+         sha256: FD,
+         onMismatch: () => {
+           (0, UD.n)(DD, JD)
+         },
+         onReloaded: () => {
+           (0, UD.n)(DD, "reload")
+         }
```

#### 9. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L128-L182` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/183.js#L538) · [Before (L128-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/183.js#L128-L182)

```diff
-       if ((0, nO.c)(OO)) return {
-         kind: "active"
-       };
-       if (jO(OO)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (EO = OO.validation) || void 0 === EO ? void 0 : EO.ok) && (OO.validation.failedInGame || !OO.validation.fromRecheck)) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
-       };
-       if (null === yO) return {
-         kind: "none",
-         reason: "noCompiler"
-       };
-       const kO = oO(OO, yO);
- ... (39 more removed lines; see GitHub link above)
+       throw new kD.f(`${DD} has no release digest, so this build refuses it`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/184.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/184.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e)

#### 1. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L4)

```diff
-   11792: (OO, yO, EO) => {
+   43926: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L6)

```diff
-       c: () => dO
+       d: () => dD,
+       g: () => uD
```

#### 3. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L8-L11` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L9-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L8-L11)

```diff
-     var kO = EO(21),
-       LO = EO(1358),
-       zO = EO(9224),
-       nO = EO(1265);
+     var kD = FD(41165),
+       sD = FD(43931),
+       UD = FD(5763),
+       xD = FD(3138);
```

#### 4. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L13-L32` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L14-L19) · [Before (L13-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L13-L32)

```diff
-     function dO(OO) {
-       let {
-         note: yO
-       } = OO;
-       const {
-         t: EO
-       } = (0, LO.B)(), {
-         clientEscMenuOptions: dO
-       } = (0, kO.r)(["clientEscMenuOptions"]);
-       return (0, nO.jsx)(zO.d, {
-         label: EO("touchSettings:actionButtons"),
-         checked: dO.touchActionButtons,
-         onClick: OO => {
-           kO.e.setClientEscMenuOptions({
-             touchActionButtons: OO
-           })
- ... (4 more removed lines; see GitHub link above)
+     function dD() {
+       (0, xD.k)() && (0, kD.o)()
+     }
+ 
+     function uD() {
+       (0, UD.h)() && (0, sD.l)()
```

#### 5. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L35` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L22) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L35)

```diff
-   11775: (OO, yO, EO) => {
+   43946: (DD, JD, FD) => {
```

#### 6. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L38` → after: `L25-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L25-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L25-L58) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L38)

```diff
-       f: () => mO
+       h: () => zD
+     });
+     var kD = FD(43951),
+       sD = FD(43912),
+       UD = FD(6623),
+       xD = FD(977),
+       dD = FD(41450),
+       uD = FD(43926);
+     async function pD(DD, JD) {
+       return await Promise.all([(0, UD.h)(void 0, !0), (0, xD.l)()]), (0, uD.d)(), (0, uD.g)(), (0, kD.p)(DD, sD.g, {
+         ...JD,
+         memoryMaximumBytes: (0, dD.o)()
+       })
+     }
+     async function zD() {
+       return await (0, UD.h)(void 0, !0), (0, kD.t)((0, dD.o)())
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L40-L63` → after: `L60-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L60-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L60-L76) · [Before (L40-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L40-L63)

```diff
-     EO(11779);
-     var kO = EO(1358),
-       LO = EO(58),
-       zO = EO(2407),
-       nO = EO(2411),
-       dO = EO(1230),
-       BO = EO.n(dO),
-       HO = EO(1431),
-       QO = EO(1768),
-       hO = EO(21),
-       VO = EO(92),
-       tO = EO(718),
-       gO = EO(9224),
-       wO = EO(4082),
-       bO = EO(860),
-       DO = EO(2417),
- ... (8 more removed lines; see GitHub link above)
+     var kD = FD(3289),
+       sD = FD(3313),
+       UD = FD(41165),
+       xD = FD(9484),
+       dD = FD(7353),
+       uD = FD(43931);
+     let pD = null,
+       zD = !1;
+     const jD = new Map,
+       tD = new Map;
+     let eD = null;
+ 
+     function yD(DD) {
+       const JD = JD => DD.filter((DD => jD.get(DD)?.state === JD)).length,
+         FD = JD("compiled");
+       return FD > 0 && FD === DD.length ? "compiled" : FD + JD("compiling") > 0 ? "compiling" : "none"
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L66-L71` → after: `L79-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L79-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L79-L87) · [Before (L66-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L66-L71)

```diff
-       return (0, ZO.jsxs)(ZO.Fragment, {
-         children: [(0, ZO.jsx)(GO.d, {}), (0, ZO.jsxs)("div", {
-           className: "SettingBoxGroup",
-           children: [(0, ZO.jsx)(FO.c, {}), (0, ZO.jsx)(cO.c, {}), (0, ZO.jsx)(KO.c, {}), (0, ZO.jsx)(fO.c, {})]
-         })]
-       })
+       return eD ?? yD([...jD.keys()])
+     }
+ 
+     function rD(DD, JD, FD) {
+       if (null === pD) pD = nD(DD, JD, FD?.memoryMaximumBytes);
+       else if (function(DD, JD, FD) {
+           JD !== DD.build ? console.warn(`Bloxd wasm: ${JD.name} was asked for after ${DD.build.name} started loading, which this thread keeps`) : FD.name !== DD.workers.name && console.warn(`Bloxd wasm: ${FD.name} was asked for workers after ${DD.workers.name}, which this thread … [truncated]
+         }(pD, DD, JD), pD.recycled && null !== pD.ej.compiled) return pD = LD(pD.build, pD.workers, pD.ej.compiled, FD?.memoryMaximumBytes ?? pD.memoryMaximumBytes), pD.loaded;
+       return FD?.reloadFailedDownload && !zD && (0, kD.T)() && (zD = !0, pD = nD(pD.build, pD.workers, pD.memoryMaximumBytes)), pD.loaded
```

#### 9. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L77-L195` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L91) · [Before (L77-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L77-L195)

```diff
-       const {
-         t: OO
-       } = (0, kO.B)(), {
-         isTouchScreen: yO,
-         clientEscMenuOptions: EO,
-         gameState: nO
-       } = (0, hO.r)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), dO = (0, wO.k)("ezBridging"), BO = (0, wO.k)("ezTowering"), HO = "inGame" !== nO || !0 === dO, DO = (0, bO.g)(), UO = null !== DO && ("inGame" !== nO || !0 === BO), [, KO] = (0, LO.useReducer)((OO => OO  … [truncated]
-       return (0, ZO.jsxs)("div", {
-         className: "SettingsMenuRightInner",
-         children: [cO && (0, ZO.jsxs)("div", {
-           className: "SettingBox SettingBoxWithButton",
-           children: [(0, ZO.jsx)("div", {
-             children: OO("controller:settingsControlsNote")
-           }), (0, ZO.jsx)(QO.X, {
-             onClick: () => {
-               hO.e.set({
- ... (103 more removed lines; see GitHub link above)
+       return null !== pD && !pD.recycled && null !== pD.ej.compiled && "ready" === (0, kD.x)() && (0, kD.k)() === pD.build && "function" === typeof pD.build.bindings.Zt
```

#### 10. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L198-L226` → after: `L94-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L94-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L94-L121) · [Before (L198-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L198-L226)

```diff
-     function jO(OO) {
-       let {
-         title: yO,
-         defaultOpen: EO,
-         children: kO
-       } = OO;
-       const [zO, nO] = (0, LO.useState)(EO);
-       return (0, ZO.jsxs)("div", {
-         className: BO()("ControlsSection", {
-           Collapsed: !zO
-         }),
-         children: [(0, ZO.jsxs)("div", {
-           className: "ControlsSectionHeader",
-           "data-pad-focusable": !0,
-           onClick: () => {
-             nO(!zO)
- ... (13 more removed lines; see GitHub link above)
+     function BD() {
+       return !(null === pD || !GD()) && (pD.build.bindings.Zt(), (0, kD.V)(), tD.clear(), pD = {
+         ...pD,
+         loaded: (0, sD.i)((DD => {
+           DD(!1)
+         })),
+         recycled: !0
+       }, !0)
+     }
+ 
+     function LD(DD, JD, FD, sD) {
+       const UD = (0, kD.C)((() => ((0, dD.p)(), tD.clear(), tD.set(DD.name, {
+         path: "ej",
+         ms: 0
+       }), tD.set(JD.name, {
+         path: "ej",
+ ... (12 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L230-L252` → after: `L125-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L125-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L125-L134) · [Before (L230-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L230-L252)

```diff
-       let {
-         noaAction: yO,
-         forceUpdate: EO,
-         clashesWith: dO,
-         showPadGlyph: hO
-       } = OO;
-       const {
-         t: VO
-       } = (0, kO.B)(), tO = (0, UO.e)(yO), [gO, wO] = (0, LO.useState)(!1), [bO, RO] = (0, LO.useState)("controls:clickToEnterNewBinding"), [KO, cO] = (0, LO.useState)(null), [FO, fO] = (0, LO.useState)(null), GO = (0, LO.useRef)(null);
-       (0, LO.useEffect)((() => {
-         gO && GO.current && GO.current.focus()
-       }), [gO]);
-       const vO = zO.w[yO].filter((OO => nO.i[OO]));
-       let JO = null;
-       const pO = [],
-         mO = dO.flatMap((OO => {
- ... (7 more removed lines; see GitHub link above)
+       if (null === pD) return (0, sD.i)((DD => {
+         DD(!1)
+       }));
+       if (!pD.recycled && (0, kD.R)()) {
+         const {
+           build: JD,
+           workers: FD,
+           ej: kD
+         } = pD, sD = DD ?? pD.memoryMaximumBytes;
+         pD = null === kD.compiled ? nD(JD, FD, sD) : LD(JD, FD, kD.compiled, sD)
```

#### 12. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L254-L354` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L136) · [Before (L254-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L254-L354)

```diff
-       pO.length > 0 && (JO = VO("controls:sharedBindingsWarning") + " ", JO += pO.join(", "));
-       const jO = () => {
-           wO(!1), cO(null), RO("controls:clickToEnterNewBinding"), fO(null)
-         },
-         sO = () => "BindingInput_" + yO;
-       return (0, ZO.jsxs)(HO.b, {
-         level: 3,
-         surface: "panel",
-         className: BO()("ControlRow", {
-           WarningBorder: null !== JO
-         }),
-         children: [(0, ZO.jsxs)("div", {
-           className: "ControlRowInner",
-           children: [(0, ZO.jsxs)("div", {
-             className: "ControlName",
-             children: [VO(zO.x[yO].translationKey, zO.x[yO].params), hO && tO && (0, ZO.jsx)(DO.b, {
- ... (85 more removed lines; see GitHub link above)
+       return pD.loaded
```

#### 13. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L412-L469` → after: `L139-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L139-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L139-L144) · [Before (L412-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L412-L469)

```diff
-     function HO() {
-       const {
-         t: OO
-       } = (0, zO.B)(), {
-         joystickMode: yO,
-         touchSpeedCurve: EO,
-         autorun: HO,
-         jumpLock: QO,
-         touchEdgeGuard: hO
-       } = (0, LO.r)(["clientEscMenuOptions"]).clientEscMenuOptions;
-       return (0, dO.jsxs)(dO.Fragment, {
-         children: [(0, dO.jsx)(nO.e, {
-           label: OO("settingsMenu:joystick"),
-           options: kO.pb.map((yO => ({
-             value: yO,
-             label: OO(BO[yO])
- ... (42 more removed lines; see GitHub link above)
+     function fD(DD, JD) {
+       if (null !== pD) return (0, sD.g)([]);
+       const FD = DD.filter((DD => !jD.has(DD.name))).map((DD => {
+         const FD = new AbortController,
+           kD = () => {
+             dD.downloaded = !1, null !== pD && FD.abort()
```

#### 14. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L471-L473` → after: `L146-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L146-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L146-L170) · [Before (L471-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L471-L473)

```diff
-           circleInfoText: OO("touchSettings:stopAtEdgesInfo")
-         })]
-       })
+           dD = {
+             compiled: (0, UD.d)((() => (0, uD.c)(DD, (0, xD.c)(DD.name, "ahead"), {
+               priority: JD,
+               yD: FD.signal,
+               onDownloaded: () => {
+                 dD.downloaded = !0
+               },
+               onRefetch: kD,
+               retries: {
+                 onRetry: kD
+               }
+             }))),
+             cancel: FD,
+             downloaded: !1,
+             state: "compiling"
+           };
+ ... (9 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L492-L511` → after: `L173-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L173-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L173-L201) · [Before (L492-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L492-L511)

```diff
-     function gO() {
-       const {
-         t: OO
-       } = (0, dO.B)(), yO = (0, zO.q)(), EO = nO.c.filter((OO => void 0 !== yO[OO])).length;
-       return (0, tO.jsx)("div", {
-         className: "ControlsContainer QuickChatPhrasesSection",
-         children: (0, tO.jsxs)(VO.d, {
-           title: OO("quickChat:settingsTitle"),
-           defaultOpen: !1,
-           children: [nO.c.map(((OO, EO) => (0, tO.jsx)(wO, {
-             phraseKey: OO,
-             number: EO + 1,
-             custom: yO[OO]
-           }, OO))), EO > 1 && (0, tO.jsx)(QO.N, {
-             className: "QuickChatPhrasesResetAll",
-             onClick: zO.h,
- ... (4 more removed lines; see GitHub link above)
+     function nD(DD, JD, FD) {
+       eD ??= yD(JD.name === DD.name ? [DD.name] : [DD.name, JD.name]);
+       const UD = {
+           compiled: null
+         },
+         xD = (0, kD.C)((async () => {
+           (0, dD.p)(), tD.clear();
+           const FD = ID(DD),
+             kD = JD.name === DD.name ? FD : ID(JD);
+           for (const {
+               cancel: DD
+             }
+             of jD.values()) DD.abort();
+           jD.clear(), await (0, sD.g)([FD, kD]);
+           const xD = await FD,
+             uD = await kD;
+ ... (13 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L515-L557` → after: `L205-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L205-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L205-L218) · [Before (L515-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L515-L557)

```diff
-       let {
-         phraseKey: yO,
-         number: EO,
-         custom: nO
-       } = OO;
-       const {
-         t: VO
-       } = (0, dO.B)(), gO = VO(yO), wO = null !== nO && void 0 !== nO ? nO : gO, bO = (0, LO.useRef)(null);
-       return (0, LO.useEffect)((() => {
-         const OO = bO.current;
-         return () => {
-           var EO;
-           OO && (null !== (EO = (0, zO.e)()[yO]) && void 0 !== EO ? EO : gO) === wO && (0, zO.p)(yO, OO.value, gO)
-         }
-       }), [yO, gO, wO]), (0, tO.jsxs)(HO.b, {
-         level: 3,
- ... (27 more removed lines; see GitHub link above)
+       return tD.get(DD)
+     }
+ 
+     function ID(DD) {
+       let JD = performance.now();
+       const FD = jD.get(DD.name);
+       jD.delete(DD.name);
+       const kD = !0 === FD?.downloaded ? FD : void 0;
+       return void 0 !== FD && void 0 === kD && FD.cancel.abort(), (0, sD.i)(((FD, xD) => {
+         const dD = (kD, sD) => {
+             tD.set(DD.name, {
+               path: sD,
+               ms: performance.now() - JD
+             }), FD(kD)
```

#### 17. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L559-L563` → after: `L220-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L220-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L220-L248) · [Before (L559-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L559-L563)

```diff
-           children: (0, tO.jsx)(BO.c, {
-             name: "rotate-left"
-           })
-         })]
-       })
+           uD = () => {
+             (0, sD.w)(CD(DD, "load", {}, (() => {
+               (0, UD.k)() && (JD = performance.now())
+             })), (DD => {
+               let {
+                 module: JD,
+                 path: FD
+               } = DD;
+               dD(JD, FD)
+             }), xD)
+           };
+         void 0 === kD ? uD() : (0, sD.w)(kD.compiled, (DD => {
+           dD(DD, "ahead")
+         }), uD)
+       }))
+     }
+ ... (13 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L566` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L251) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L566)

```diff
-   11893: (OO, yO, EO) => {
+   43912: (DD, JD, FD) => {
```

#### 19. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L568` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L253-L254) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L568)

```diff
-       b: () => nO
+       d: () => sD,
+       g: () => kD
```

#### 20. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L570-L626` → after: `L256-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L256-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L256-L266) · [Before (L570-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L570-L626)

```diff
-     var kO = EO(1230),
-       LO = EO.n(kO),
-       zO = EO(1265);
- 
-     function nO(OO) {
-       let {
-         label: yO,
-         value: EO,
-         swatches: kO,
-         customLabel: nO,
-         onChange: dO
-       } = OO;
-       const BO = !kO.some((OO => OO.colour === EO));
-       return (0, zO.jsxs)("div", {
-         className: "SettingBox SettingsColourRow",
-         children: [(0, zO.jsx)("div", {
- ... (41 more removed lines; see GitHub link above)
+     const kD = {
+       name: "bloxd_wasm_workers",
+       url: function() {
+         return new FD.U(FD(43917))
+       }
+     };
+     const sD = {
+       name: "bloxd_wasm_models",
+       url: function() {
+         return new FD.U(FD(43924))
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L629` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L269) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L629)

```diff
-   9224: (OO, yO, EO) => {
+   41165: (DD, JD, FD) => {
```

#### 22. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L632-L634` → after: `L272-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L272-L274) · [Before (L632-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L632-L634)

```diff
-       e: () => cO,
-       i: () => bO,
-       l: () => KO
+       h: () => pD,
+       k: () => zD,
+       o: () => UD
```

#### 23. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L636-L647` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L276-L277) · [Before (L636-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L636-L647)

```diff
-     var kO = EO(58),
-       LO = EO(9227),
-       zO = EO(6302),
-       nO = EO(1643),
-       dO = EO(4740),
-       BO = EO(1230),
-       HO = EO.n(BO),
-       QO = EO(1631),
-       hO = EO(2158),
-       VO = EO(9217),
-       tO = EO(9256),
-       gO = EO(1265);
+     var kD = FD(3313);
+     let sD = null;
```

#### 24. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L649-L693` → after: `L279-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L279-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L279-L288) · [Before (L649-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L649-L693)

```diff
-     function wO(OO) {
-       let {
-         label: yO,
-         onClick: EO,
-         checked: kO,
-         circleInfoText: LO,
-         className: dO,
-         disabled: BO,
-         note: QO
-       } = OO;
-       return (0, gO.jsxs)("div", {
-         "aria-disabled": BO || void 0,
-         "data-pad-focusable": !0,
-         className: HO()("SettingBox CheckboxContainer", {
-           [dO]: dO,
-           SettingBoxDisabled: BO
- ... (29 more removed lines; see GitHub link above)
+     function UD() {
+       if (null === sD) {
+         const DD = (0, kD.i)((DD => {
+           DD()
+         }));
+         sD = {
+           core: DD,
+           optional: DD
+         }
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L697-L768` → after: `L292-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L292-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L292-L297) · [Before (L697-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L697-L768)

```diff
-       let {
-         name: yO,
-         onChange: EO,
-         min: LO,
-         max: zO,
-         step: dO,
-         initValue: BO,
-         circleInfoText: QO,
-         format: hO,
-         formatLabel: VO = hO,
-         className: tO,
-         padStep: wO,
-         disabled: bO = !1,
-         selectableMax: DO,
-         cappedNote: UO,
-         cappedNoteOnPush: KO = !1,
- ... (56 more removed lines; see GitHub link above)
+       return (0, kD.i)((JD => {
+         const FD = () => {
+           JD()
+         };
+         (0, kD.w)(DD, FD, FD)
+       }))
```

#### 26. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L772-L774` → after: `L300-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L300-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L300-L311) · [Before (L772-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L772-L774)

```diff
-     function UO(OO) {
-       var yO;
-       return (null !== (yO = String(OO).split(".")[1]) && void 0 !== yO ? yO : "").length
+     function dD(DD, JD) {
+       return (0, kD.i)(((FD, sD) => {
+         const UD = () => {
+           let DD;
+           try {
+             DD = JD()
+           } catch (UD) {
+             return void sD(UD)
+           }(0, kD.w)(DD, FD, sD)
+         };
+         (0, kD.w)(DD, UD, UD)
+       }))
```

#### 27. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L778-L908` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L315-L317) · [Before (L778-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L778-L908)

```diff
-       let {
-         value: yO,
-         min: EO,
-         max: zO,
-         step: nO,
-         onChange: dO,
-         orientation: BO,
-         reverse: HO,
-         setIsChanging: QO,
-         tooltip: hO,
-         labels: wO,
-         handleLabel: bO,
-         format: RO,
-         onChangeStart: KO,
-         onChangeComplete: cO,
-         padStep: FO,
- ... (115 more removed lines; see GitHub link above)
+       if (null === sD) return DD();
+       const JD = dD(sD.core, DD);
+       return sD.core = xD(JD), JD
```

#### 28. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L912-L933` → after: `L321-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L321-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L321-L342) · [Before (L912-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L912-L933)

```diff
-       let {
-         label: yO,
-         options: EO,
-         value: kO,
-         onChange: LO,
-         circleInfoText: zO
-       } = OO;
-       return (0, gO.jsxs)("div", {
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, gO.jsxs)("div", {
-           className: "SliderText",
-           children: [yO, zO && (0, gO.jsx)(nO.e, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: zO
-           })]
-         }), (0, gO.jsx)(dO.c, {
- ... (6 more removed lines; see GitHub link above)
+       if (null === sD) return DD();
+       const JD = sD.optional,
+         FD = dD((0, kD.i)((DD => {
+           const FD = () => {
+               DD()
+             },
+             UD = () => {
+               (0, kD.w)((0, kD.i)((DD => {
+                 const JD = () => {
+                   const FD = sD?.core;
+                   if (void 0 === FD) return void DD();
+                   const UD = () => {
+                     sD?.core === FD ? DD() : JD()
+                   };
+                   (0, kD.w)(FD, UD, UD)
+                 };
+ ... (6 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L951-L966` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L346) · [Before (L951-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L951-L966)

```diff
-       const {
-         t: OO
-       } = (0, zO.B)(), {
-         gameState: yO
-       } = (0, LO.r)(["gameState"]), EO = (0, nO.l)((0, HO.k)("runningSpeed"), (0, HO.k)("walkingSpeed")), VO = !(0, dO.u)((0, BO.f)().hudElements, "sprint");
-       return "inGame" !== yO || EO ? (0, hO.jsx)(QO.d, {
-         label: OO("touchSettings:sprintKey"),
-         checked: VO,
-         onClick: OO => {
-           (0, dO.S)("sprint", !OO), (0, kO.reportAnalyticsClick)({
-             id: "touch_settings.sprint_key",
-             value: OO ? "show" : "hide"
-           })
-         },
-         circleInfoText: OO("touchSettings:sprintKeyInfo")
-       }) : null
+       return null !== sD
```

#### 30. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L969` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L349) · [Before (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L969)

```diff
-   11818: (OO, yO, EO) => {
+   9484: (DD, JD, FD) => {
```

#### 31. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L973-L977` → after: `L353-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L353-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L353-L368) · [Before (L973-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L973-L977)

```diff
-     var kO = EO(21),
-       LO = EO(11824),
-       zO = EO(1358),
-       nO = EO(9224),
-       dO = EO(1265);
+     var kD = FD(3297);
+     const sD = {
+       bloxd_wasm: () => "6256d55c279961d58dba74f0b325e636d586c3325f23eb6077bc32b8fbdb25db",
+       bloxd_wasm_client: () => "1ce5822f2aca3f25f57df9456f15527596774ef786b0dca6143f840ab4557002",
+       bloxd_wasm_workers: () => "59f4f914ac9b81934e8e472cbc20a57457ee12ec8104aaff53855b8bc9a96df2",
+       bloxd_wasm_models: () => "59746aa40359cea33783217b83cd7bc25d9217a0935b9e417be037dda947196e",
+       bloxd_wasm_webgpu: () => "60768b75b0fcfc3ec806c2983080f70e5abed296c6dede7ec4ba69285552eb97",
+       bloxd_wasm_webgl: () => "c3a6f0b9a1f5820a70998d050bac7baa00ed60e223cd881e044868a6f2346803",
+       bloxd_wasm_webgl1: () => "45b7c654747c6d4b336c54bafc422efaddcf32ca40599b9aeb6cf3178516aa28",
+       bloxd_wasm_replay: () => "a40837462e34d08a9f0d144f78d34a769d8c47ee8d238f96bcbda74e9e92652e",
+       bloxd_wasm_recorder: () => "a1d1ccf0f229ba28dd99873d60757c722cdeecd393d7e270ac46257def05a048",
+       bloxd_wasm_anim: () => "667cc7d43000d99190898a3040d777e92126e26f0772a962997dac8357e8ba33",
+       bloxd_wasm_textures: () => "7e79a38e1c1e0b747c6d30a15252988c6304c95caae6323d9e905694e7610123",
+       bloxd_wasm_shader_pack: () => "761f0c090609ced0ea44a7b149bae02e943c4cfab2caf5d6522b26299eca5472"
+     };
+     var UD = FD(7353);
```

#### 32. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L979-L994` → after: `L370-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L370-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L370-L381) · [Before (L979-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L979-L994)

```diff
-     function BO() {
-       const {
-         t: OO
-       } = (0, zO.B)(), {
-         clientEscMenuOptions: yO
-       } = (0, kO.r)(["clientEscMenuOptions"]);
-       return (0, LO.c)() ? (0, dO.jsx)(nO.d, {
-         label: OO("settingsMenu:vibration"),
-         checked: yO.vibration,
-         onClick: OO => {
-           kO.e.setClientEscMenuOptions({
-             vibration: OO
-           })
-         },
-         circleInfoText: OO("settingsMenu:vibrationInfo")
-       }) : null
+     function xD(DD, JD) {
+       const FD = Object.prototype.hasOwnProperty.call(sD, DD) ? sD[DD]() : void 0;
+       if (void 0 !== FD) return {
+         sha256: FD,
+         onMismatch: () => {
+           (0, UD.n)(DD, JD)
+         },
+         onReloaded: () => {
+           (0, UD.n)(DD, "reload")
+         }
+       };
+       throw new kD.f(`${DD} has no release digest, so this build refuses it`)
```

#### 33. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L997` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L384) · [Before (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L997)

```diff
-   11833: (OO, yO, EO) => {
+   43938: (DD, JD, FD) => {
```

#### 34. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L999-L1000` → after: `L386-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L386-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L386-L389) · [Before (L999-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L999-L1000)

```diff
-       f: () => YE,
-       d: () => aE
+       d: () => zD,
+       g: () => jD,
+       h: () => pD,
+       i: () => uD
```

#### 35. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1002-L1016` → after: `L391-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L391-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L391-L395) · [Before (L1002-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L1002-L1016)

```diff
-     var kO = EO(58),
-       LO = EO(1787),
-       zO = EO(21),
-       nO = EO(1358),
-       dO = EO(1631),
-       BO = EO(9224),
-       HO = EO(11841),
-       QO = EO(1768),
-       hO = EO(1230),
-       VO = EO.n(hO),
-       tO = EO(1710),
-       gO = EO(1674),
-       wO = EO(11849),
-       bO = EO(4134),
-       DO = EO(1265);
+     var kD = FD(3304),
+       sD = FD(3297),
+       UD = FD(43944);
+     const xD = new Map;
+     let dD = null;
```

#### 36. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1019-L1025` → after: `L398-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L398-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L398-L402) · [Before (L1019-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L1019-L1025)

```diff
-       let {
-         className: yO,
-         keepPlace: EO
-       } = OO;
-       return EO ? (0, DO.jsx)("div", {
-         className: VO()(yO, "Placeholder")
-       }) : null
+       const JD = DD.url();
+       xD.set(JD.href, {
+         url: JD,
+         replace: !0 === xD.get(JD.href)?.replace
+       })
```

#### 37. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1029-L1057` → after: `L406-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L406-L409) · [Before (L1029-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L1029-L1057)

```diff
-       let {
-         id: yO,
-         elements: EO,
-         actionButtons: kO,
-         keyNames: LO,
-         className: zO,
-         keepPlace: dO,
-         onHidden: BO
-       } = OO;
-       const {
-         t: HO
-       } = (0, nO.B)();
-       if (!wO.h[yO].hide) return (0, DO.jsx)(UO, {
-         className: zO,
-         keepPlace: dO
-       });
- ... (13 more removed lines; see GitHub link above)
+       const JD = DD.url();
+       (0, UD.k)(JD), xD.set(JD.href, {
+         url: JD,
+         replace: !0
```

#### 38. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1061-L1095` → after: `L413-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L413-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L413-L423) · [Before (L1061-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L1061-L1095)

```diff
-     function KO(OO) {
-       let {
-         id: yO,
-         elements: EO,
-         actionButtons: kO,
-         keyNames: LO,
-         className: zO,
-         keepPlace: dO,
-         onlyWhenMoved: BO,
-         locked: HO,
-         onReset: hO
-       } = OO;
-       const {
-         t: VO
-       } = (0, nO.B)(), tO = (0, bO.I)(EO[yO]);
-       return BO && tO ? (0, DO.jsx)(UO, {
- ... (19 more removed lines; see GitHub link above)
+     function zD() {
+       let DD = 0;
+       for (const {
+           url: JD,
+           replace: FD
+         }
+         of xD.values())(0, UD.i)(JD, FD) && DD++;
+       return {
+         due: xD.size - DD,
+         filledBefore: DD
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1099-L1132` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L468) · [Before (L1099-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L1099-L1132)

```diff
-       let {
-         id: yO,
-         actionButtons: EO,
-         keyNames: kO,
-         className: LO,
-         keepPlace: zO,
-         locked: dO,
-         lockable: BO,
-         onLocked: HO
-       } = OO;
-       const {
-         t: hO
-       } = (0, nO.B)();
-       return BO || dO ? (0, DO.jsx)(QO.X, {
-         className: LO,
-         ariaLabel: hO(dO ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
- ... (18 more removed lines; see GitHub link above)
+       return DD.pathname.slice(DD.pathname.lastIndexOf("/") + 1)
```

#### 40. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1136-L1161` → after: `L472-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L472-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L472-L486) · [Before (L1136-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L1136-L1161)

```diff
-       let {
-         className: yO,
-         open: EO,
-         name: kO,
-         onToggle: LO
-       } = OO;
-       const {
-         t: zO
-       } = (0, nO.B)();
-       return (0, DO.jsx)(QO.X, {
-         className: yO,
-         ariaLabel: zO(EO ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
-           name: kO
-         }),
-         pressed: EO,
-         analyticsClick: {
- ... (10 more removed lines; see GitHub link above)
+       try {
+         if ("undefined" === typeof localStorage) return null;
+         const JD = JSON.parse(localStorage.getItem(DD) ?? "[]");
+         return Array.isArray(JD) ? JD.filter((DD => "string" === typeof DD)) : []
+       } catch (JD) {
+         return console.warn(`Bloxd wasm: the record ${DD} could not be read: taking it as empty`, JD), null
+       }
+     }
+ 
+     function uD(DD, JD, FD) {
+       try {
+         localStorage.setItem(DD, JSON.stringify(JD.slice(-UD)))
+       } catch (kD) {
+         console.warn(`Bloxd wasm: ${FD}`, kD)
+       }
```

#### 41. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1165-L1168` → after: `L490-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L490-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L490-L495) · [Before (L1165-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L1165-L1168)

```diff
-       var EO;
-       OO.contains(document.activeElement) && yO.focus({
-         preventScroll: !0
-       }), null === (EO = (0, tO.h)()) || void 0 === EO || EO.handOverPadFocus(OO, yO)
+       return DD.filter((DD => DD !== JD))
+     }
+ 
+     function zD(DD, JD, FD) {
+       const kD = dD(DD);
+       null !== kD && uD(DD, [...pD(kD, JD), JD], FD)
```

#### 42. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1172-L1174` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L499-L501) · [Before (L1172-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L1172-L1174)

```diff
-       const yO = OO.closest("[data-hud-row]"),
-         EO = null === yO || void 0 === yO ? void 0 : yO.querySelector(".HudElementRowName");
-       return !(!yO || !EO) && (fO(yO, EO), !0)
+       return function(DD, JD) {
+         return dD(DD)?.includes(xD(JD)) ?? !1
+       }(kD, DD)
```

#### 43. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1178-L1338` → after: `L504-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L504-L505) · [Before (L1178-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L1178-L1338)

```diff
-     function vO(OO, yO) {
-       return "joystick" === OO && !yO
-     }
- 
-     function JO() {
-       const {
-         t: OO
-       } = (0, nO.B)();
-       return (0, DO.jsx)(QO.X, {
-         className: "HudFixJoystickButton",
-         analyticsClick: {
-           id: "hud_layout.fix_joystick"
-         },
-         onClick: OO => {
-           const yO = OO.currentTarget;
-           if (!GO(yO)) {
- ... (145 more removed lines; see GitHub link above)
+     function tD(DD) {
+       zD(kD, xD(DD), `${xD(DD)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
```

#### 44. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1342-L1393` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L509-L511) · [Before (L1342-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L1342-L1393)

```diff
-       let {
-         portraitPhone: yO,
-         row: EO,
-         hidden: LO,
-         moved: zO
-       } = OO;
-       const {
-         rowIcons: nO,
-         pinnedIcons: dO,
-         trayState: BO
-       } = EO, HO = yO ? (0, uO.E)(nO) : [], QO = nO.filter((OO => "settings" === OO)), hO = nO.filter((OO => "settings" !== OO && !HO.includes(OO))).reverse(), tO = HO.length > 0 && "gone" === BO, wO = [...QO, ...tO ? ["tray"] : [], ...hO].filter((OO => "tray" === OO || LO.has(OO … [truncated]
-         const yO = wO.indexOf(OO);
-         return yO < 0 ? void 0 : yO
-       }, UO = (OO, yO) => (0, DO.jsx)(rO, {
-         id: OO,
-         hidden: LO,
- ... (36 more removed lines; see GitHub link above)
+       const JD = dD(kD),
+         FD = xD(DD);
+       !0 === JD?.includes(FD) && uD(kD, pD(JD, FD), `${FD} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
```

#### 45. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1396-L1460` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L514-L515) · [Before (L1396-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L1396-L1460)

```diff
-     function eO(OO) {
-       let {
-         icon: yO
-       } = OO;
-       return (0, DO.jsx)("div", {
-         className: "TopRightIcon",
-         children: (0, DO.jsx)("div", {
-           className: "UiItemIcon SmallTextBold",
-           children: (0, DO.jsx)("div", {
-             className: "ScaleOnHover",
-             children: (0, DO.jsx)(gO.c, {
-               name: yO
-             })
-           })
-         })
-       })
- ... (49 more removed lines; see GitHub link above)
+     function yD(DD, JD) {
+       return JD ? `${xD(DD)}#replace` : xD(DD)
```

#### 46. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1479-L1525` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L518-L519) · [Before (L1479-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L1479-L1525)

```diff
-     function Oy(OO) {
-       let {
-         ghost: yO
-       } = OO;
-       const {
-         t: EO
-       } = (0, nO.B)();
-       return (0, DO.jsx)("div", {
-         className: VO()("EffectInfosWrapper", {
-           HudPreviewGhost: yO
-         }),
-         ...XO("effects"),
-         children: MO.map((OO => {
-           let {
-             icon: yO,
-             labelKey: kO,
- ... (31 more removed lines; see GitHub link above)
+     function hD(DD, JD) {
+       return dD(sD)?.includes(yD(DD, JD)) ?? !1
```

#### 47. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1529-L1532` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L523) · [Before (L1529-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L1529-L1532)

```diff
-       return OO && {
-         ...OO,
-         trayState: (0, uO.H)(yO, (0, uO.E)(OO.rowIcons)).state
-       }
+       zD(sD, yD(DD, JD), `${xD(DD)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), tD(DD)
```

#### 48. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1534-L1545` → after: `L525-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L525-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L525-L550) · [Before (L1534-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L1534-L1545)

```diff
-     const Ey = {
-         J: "JumpKey",
-         C: "CrouchKey"
-       },
-       ky = {
-         P: {
-           icon: "crosshairs",
-           labelKey: "touchKeys:scope"
-         },
-         X: {
-           icon: "feather-pointed",
-           labelKey: "touchKeys:fly"
+   },
+   43931: (DD, JD, FD) => {
+     FD.d(JD, {
+       g: () => MD,
+       c: () => HD,
+       i: () => ND,
+       l: () => KD
+     });
+     var kD = FD(3304),
+       sD = FD(3297),
+       UD = FD(3313),
+       xD = FD(43938),
+       dD = FD(43944),
+       uD = FD(7353);
+     const pD = Reflect.apply,
+       zD = "undefined" === typeof Worker ? void 0 : Worker,
+ ... (10 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1547-L1909` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L552-L553) · [Before (L1547-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L1547-L1909)

```diff
-       },
-       Ly = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
-       zy = {
-         0: "swords",
-         1: "hammer",
-         2: "cube",
-         3: "cubes",
-         5: "cookie"
-       };
- 
-     function ny(OO) {
-       let {
-         presence: yO,
-         portraitPhone: EO,
-         hidden: kO,
-         actionButtons: LO,
- ... (347 more removed lines; see GitHub link above)
+       }();
+     let GD = !1;
```

#### 50. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1912-L2077` → after: `L556-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L556-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L556-L568) · [Before (L1912-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L1912-L2077)

```diff
-       const [OO, yO] = (0, kO.useState)({}), EO = (0, kO.useCallback)((OO => {
-         yO((yO => [...new Set([...Object.keys(yO), ...Object.keys(OO)])].every((EO => yO[EO] === OO[EO])) ? yO : OO))
-       }), []);
-       return [OO, EO]
-     }
-     const By = .05,
-       Hy = 2 * By;
- 
-     function Qy(OO) {
-       var yO;
-       let {
-         selected: EO,
-         layout: kO,
-         actionButtons: LO,
-         keyNames: zO,
-         overlaps: dO,
- ... (150 more removed lines; see GitHub link above)
+       return rD && !GD
+     }
+     class LD {
+       worker = null;
+       failed = !1;
+       constructor() {
+         if (BD()) try {
+           this.worker = fD(), pD(eD, this.worker, ["error", () => {
+             this.failed = !0
+           }])
+         } catch {
+           this.stop()
+         }
```

#### 51. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2079-L2129` → after: `L570-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L570-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L570-L573) · [Before (L2079-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2079-L2129)

```diff
-     }
- 
-     function cy(OO, yO, EO) {
-       let {
-         keysAbove: kO
-       } = EO;
-       const LO = [...OO.documentElement.classList].filter((OO => !by.has(OO) && !Uy.has(OO))),
-         zO = [...yO.documentElement.classList].filter((OO => Uy.has(OO))),
-         nO = [gy, wy.hotbar, wy.hasShop, wy.hasBag, ...Object.values(ty.c)];
-       kO && nO.push(wy.keysAbove), yO.documentElement.className = [...LO, ...nO, ...zO].join(" ")
-     }
-     const Fy = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
-       fy = ["--in-game-zoom", "--ui-size"];
- 
-     function Gy(OO, yO, EO, kO, LO) {
-       const zO = (0, bO.y)(EO, kO, "joystick"),
- ... (35 more removed lines; see GitHub link above)
+       take() {
+         const DD = this.worker;
+         if (this.worker = null, null !== DD && this.failed) throw pD(tD, DD, []), new Error("it did not run");
+         return DD
```

#### 52. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2131-L2209` → after: `L575-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L575-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L575-L577) · [Before (L2131-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2131-L2209)

```diff
-     }
- 
-     function py(OO, yO) {
-       const [EO, kO] = Jy(OO, "hotbar", (yO => {
-         const EO = EO => {
-           var kO, LO;
-           return yO((0, qO.B)(EO, (0, qO.U)())), null !== (kO = null === (LO = OO.querySelector(".HotBarGameItemsContainer")) || void 0 === LO ? void 0 : LO.getBoundingClientRect().width) && void 0 !== kO ? kO : 0
-         };
-         return [EO(1), EO(bO.j)]
-       }));
-       return EO <= 0 ? bO.j : Math.min(bO.j, Math.max(1, Math.floor(kO / EO / yO + 1e-6) * yO))
-     }
-     const my = 3,
-       jy = .5,
-       sy = OO => OO.right - OO.left;
-     const oy = (OO, yO) => Math.abs((0, lO.e)(OO).x - (0, lO.e)(yO).x) + Math.abs((0, lO.e)(OO).y - (0, lO.e)(yO).y) + Math.abs(sy(OO) - sy(yO));
- ... (63 more removed lines; see GitHub link above)
+       stop() {
+         const DD = this.worker;
+         this.worker = null, null !== DD && pD(tD, DD, [])
```

#### 53. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2232-L2393` → after: `L580-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L580-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L580-L603) · [Before (L2232-L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2232-L2393)

```diff
-     const Xy = OO => 0 === OO.dx && 0 === OO.dy,
-       ay = .001,
-       Cy = OO => Math.abs(OO.dx) >= 5e-4 || Math.abs(OO.dy) >= 5e-4 ? OO : {
-         dx: OO.dx,
-         dy: OO.dy < 0 ? -.001 : ay
-       };
- 
-     function Py(OO) {
-       let {
-         preview: yO,
-         stageRef: EO,
-         ringRef: LO,
-         centreLineRef: zO,
-         snapCentre: nO,
-         ready: dO,
-         measure: BO,
- ... (146 more removed lines; see GitHub link above)
+     class SD {
+       decoded;
+       worker;
+       reject;
+       constructor(DD, JD, FD, xD, dD) {
+         try {
+           this.worker = dD?.take() ?? fD()
+         } catch (zD) {
+           throw GD = !0, new Error(`The zstd decoder's worker did not start: ${(0,kD.d)(zD)}`)
+         }
+         const uD = this.worker;
+         this.decoded = (0, UD.i)(((JD, UD) => {
+           this.reject = UD;
+           const dD = (DD, JD) => {
+             pD(eD, uD, [DD, JD])
+           };
+ ... (8 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2396-L2440` → after: `L608-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L608-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L608-L615) · [Before (L2396-L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2396-L2440)

```diff
-             const UO = EO.home;
-             let RO = !1;
-             const KO = OO => {
-                 RO = !1;
-                 let LO = (0, lO.w)(OO.box, kO / HO, dO / HO, wO);
-                 const zO = QO.width / 2;
-                 if (nO && Math.abs((0, lO.e)(EO.origin).x + LO.x - zO) <= Ny / HO) {
-                   const yO = zO - (0, lO.e)(EO.origin).x,
-                     kO = (0, lO.w)(OO.box, yO, LO.y, wO);
-                   RO = Math.abs(kO.x - yO) < .01, RO && (LO = kO)
-                 }
-                 const BO = (0, lO.F)(EO.from, LO.x - OO.skew.x, LO.y - OO.skew.y, QO.width, QO.height);
-                 EO.to = Cy(BO), EO.anchor = OO, yO(EO.id, EO.to)
-               },
-               FO = (0, lO.w)(UO.anchor.box, kO / HO, dO / HO, wO),
-               GO = zO.current,
- ... (29 more removed lines; see GitHub link above)
+           })), dD("error", (() => {
+             GD = !0, UD(new Error("The zstd decoder's worker did not run"))
+           })), dD("messageerror", (() => {
+             UD(new Error(`${DD}'s decoder sent a piece that could not be read`))
+           }))
+         })), (0, sD.M)(this.decoded), pD(jD, uD, [
+           [DD, JD]
+         ])
```

#### 55. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2442-L2473` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L617-L618) · [Before (L2442-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2442-L2473)

```diff
-     }
-     var ry = EO(9256),
-       Wy = EO(11866),
-       Ay = EO(11884),
-       ey = EO(11886);
-     const Sy = "<!DOCTYPE html><html><head></head><body></body></html>";
- 
-     function My(OO, yO) {
-       return Object.keys(OO).filter((OO => OO !== yO)).map((yO => OO[yO]))
-     }
- 
-     function OE(OO) {
-       return OO.map((OO => {
-         let {
-           id: yO,
-           box: EO
- ... (16 more removed lines; see GitHub link above)
+       push(DD) {
+         pD(jD, this.worker, [DD, [pD(hD, DD, [])]])
```

#### 56. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2475-L2490` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L620-L621) · [Before (L2475-L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2475-L2490)

```diff
-       const kO = OO => (0, lO.T)(yO.filter((yO => {
-           let {
-             id: EO
-           } = yO;
-           return OO(EO)
-         })).map((OO => {
-           let {
-             box: yO
-           } = OO;
-           return yO
-         }))),
-         LO = {};
-       for (const dO of new Set(yO.map((OO => OO.id)))) LO[dO] = kO((OO => OO === dO));
-       for (const [dO, BO] of wO.o) {
-         const OO = kO((OO => BO.has(OO)));
-         OO && (LO[dO] = OO)
+       end() {
+         pD(jD, this.worker, [null])
```

#### 57. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2492-L2497` → after: `L623-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L623-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L623-L630) · [Before (L2492-L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2492-L2497)

```diff
-       const zO = OO.querySelector(".TouchInventoryKeys"),
-         nO = zO ? (0, lO.m)(zO.getBoundingClientRect()) : null;
-       return {
-         boxes: LO,
-         pieces: yO,
-         pairHome: nO
+       markWorkerFailed() {
+         GD = !0
+       }
+       fail(DD) {
+         this.reject(DD), this.terminate()
+       }
+       terminate() {
+         pD(tD, this.worker, [])
```

#### 58. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2501-L2540` → after: `L634-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L634-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L634-L639) · [Before (L2501-L2540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2501-L2540)

```diff
-     function EE(OO, yO, EO) {
-       const kO = yO.right - yO.left,
-         LO = yO.bottom - yO.top;
-       return Jy(OO, "cluster", (yO => {
-         const zO = EO => {
-             yO(EO);
-             const kO = [...OO.querySelectorAll(`[${wO.f}]:not(.HudPreviewGhost)`)].filter((OO => wO.c.has(OO.getAttribute(wO.f)))).map((OO => (0, lO.m)(OO.getBoundingClientRect()))),
-               LO = (0, lO.T)(kO);
-             return LO ? {
-               w: LO.right - LO.left,
-               h: LO.bottom - LO.top
-             } : null
-           },
-           nO = OO => !OO || OO.w <= kO && OO.h <= LO,
-           dO = zO(1),
-           BO = zO(bO.j);
- ... (24 more removed lines; see GitHub link above)
+     function fD() {
+       if (globalThis.Worker !== zD) throw new Error("Worker is not the one the page loaded with");
+       return new Worker(new URL(FD.p + FD.u(95), FD.b), {
+         name: "wasmZstdDecoder",
+         type: "module"
+       })
```

#### 59. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2542-L2564` → after: `L641-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L641-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L641-L666) · [Before (L2542-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2542-L2564)

```diff
- 
-     function zE(OO, yO) {
-       let {
-         layout: EO,
-         orientation: LO,
-         viewport: zO,
-         replicaKey: nO,
-         joystickFixed: dO,
-         busy: BO
-       } = yO;
-       const [HO, QO] = (0, kO.useState)(null), [hO, VO] = (0, kO.useState)({
-         boxes: {},
-         pieces: []
-       }), [tO, gO] = (0, kO.useState)({
-         top: 0,
-         right: 0,
- ... (7 more removed lines; see GitHub link above)
+     const nD = Reflect.apply,
+       qD = ArrayBuffer,
+       ID = "undefined" === typeof Response ? void 0 : Response,
+       cD = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
+       CD = function() {
+         let DD;
+         void 0 !== cD && new cD({
+           __proto__: null,
+           start(JD) {
+             const {
+               enqueue: FD,
+               close: kD,
+               error: sD
+             } = Object.getPrototypeOf(JD);
+             DD = {
+               enqueue: FD,
+ ... (10 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2566` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L668) · [Before (L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2566)

```diff
-           EO.open(), EO.write(Sy), EO.close()
+           return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== CD && (0, uD.e)(ID, "Response", !0) && (0, uD.e)(cD, "ReadableStream", !0) && (0, uD.e)(CD.enqueue, "enqueue") && (0, uD.e)(CD.close, "close") && (0, uD.e)(CD.e … [truncated]
```

#### 61. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2568-L2574` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L670) · [Before (L2568-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2568-L2574)

```diff
-           const EO = () => {
-             const kO = OO.contentDocument;
-             "about:srcdoc" === (null === kO || void 0 === kO ? void 0 : kO.URL) && "complete" === kO.readyState && (OO.removeEventListener("load", EO), yO(kO))
-           };
-           return OO.addEventListener("load", EO), OO.srcdoc = Sy, () => {
-             OO.removeEventListener("load", EO)
-           }
+           return !1
```

#### 62. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2576-L2581` → after: `L672-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L672-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L672-L695) · [Before (L2576-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2576-L2581)

```diff
-         return yO(EO), () => {}
-       }(OO.current, QO)), [OO]);
-       const GO = (0, kO.useCallback)((() => {
-           HO && ((0, uO.C)(HO), VO(yE(HO)), gO(function(OO, yO) {
-             const EO = vy(OO),
-               [kO, LO, zO, nO] = yO ? (0, qO.x)(yO, window.innerWidth, window.innerHeight, EO) : EO;
+       }();
+     async function VD(DD, JD, FD, xD, dD, uD, pD) {
+       const zD = new qD(JD),
+         {
+           controller: jD,
+           compiled: tD
+         } = function(DD) {
+           try {
+             let DD;
+             const JD = new cD({
+                 __proto__: null,
+                 start(JD) {
+                   DD = JD
+                 }
+               }, {
+                 __proto__: null
+ ... (8 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2583-L2586` → after: `L697-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L697-L698) · [Before (L2583-L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2583-L2586)

```diff
-               top: kO,
-               right: LO,
-               bottom: zO,
-               left: nO
+               controller: DD,
+               compiled: (0, sD.M)((0, sD.s)((0, sD.Z)(FD)))
```

#### 64. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2588-L2659` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L700-L701) · [Before (L2588-L2659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2588-L2659)

```diff
-           }(HO, fO)))
-         }), [HO, fO]),
-         ZO = (0, kO.useCallback)((() => {
-           HO && DO(kE(HO))
-         }), [HO]),
-         vO = (0, kO.useRef)((() => {}));
-       return vO.current = () => {
-         ZO(), BO() || GO()
-       }, (0, kO.useLayoutEffect)((() => {
-         if (HO) return Ky(document, HO, (() => {
-           vO.current()
-         }), FO)
-       }), [HO, FO]), (0, kO.useLayoutEffect)(ZO, [ZO, zO]), (0, kO.useLayoutEffect)((() => {
-         HO && (cy(document, HO, {
-           keysAbove: bO
-         }), Gy(document, HO, EO, LO, dO), ZO(), GO())
- ... (56 more removed lines; see GitHub link above)
+           } catch (JD) {
+             throw new Error(`${DD} could not be streamed into a compile: ${(0,kD.d)(JD)}`)
```

#### 65. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2661-L2667` → after: `L703-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L703-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L703-L712) · [Before (L2661-L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2661-L2667)

```diff
-         },
-         hO = My(EO, OO),
-         VO = {
-           left: 0,
-           top: 0,
-           right: LO.width,
-           bottom: LO.height
+         }(DD),
+         {
+           enqueue: eD,
+           close: yD,
+           error: hD
+         } = CD,
+         rD = DD => {
+           try {
+             nD(hD, jD, [DD])
+           } catch {}
```

#### 66. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2669-L2727` → after: `L714-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L714-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L714-L755) · [Before (L2669-L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2669-L2727)

```diff
-       return QE[(0, lO.D)(QE.map((OO => QO[OO])), hO, {
-         bounds: VO
-       })]
-     }
- 
-     function VE() {
-       const [OO, yO] = (0, sO.c)();
-       return (0, kO.useMemo)((() => ({
-         width: OO,
-         height: yO
-       })), [OO, yO])
-     }
- 
-     function tE(OO) {
-       var yO;
-       const {
- ... (43 more removed lines; see GitHub link above)
+       let GD = 0;
+       const BD = (FD, kD) => {
+         if (GD + kD > JD) throw new Error(`${DD} decoded past its module's ${JD} bytes`);
+         nD(sD.S, new sD.i(zD), [new sD.i(FD), GD]);
+         try {
+           nD(eD, jD, [new sD.i(zD, GD, kD)])
+         } catch {}
+         GD += kD
+       };
+       let LD, fD;
+       try {
+         LD = new SD(DD, JD, BD, xD, pD)
+       } catch (iD) {
+         throw rD(iD), iD
+       }
+       const ZD = DD => {
+ ... (26 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2736-L2742` → after: `L758-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L758-L760) · [Before (L2736-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2736-L2742)

```diff
-               ...EO,
-               inventory: {
-                 left: nO.x - BO,
-                 top: nO.y - HO,
-                 right: nO.x + BO,
-                 bottom: nO.y + HO
-               }
+               ok: DD,
+               status: FD,
+               body: nD(sD.Q, JD, [])
```

#### 68. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2744-L2825` → after: `L762-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L762-L763) · [Before (L2744-L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2744-L2825)

```diff
-           }(yE(CO), (yO => (0, bO.y)(OO, LO, yO)[2]));
-         return {
-           boxes: EO,
-           keysAbove: yO,
-           shopAlone: LE(CO)
-         }
-       }), [CO, SO, MO, LO]), Ey = (0, kO.useRef)(null), ky = (0, kO.useRef)(null), Ly = (0, kO.useRef)(EO);
-       Ly.current = EO;
-       const zy = (0, kO.useCallback)((() => {
-         null !== Ey.current && (cancelAnimationFrame(Ey.current), Ey.current = null)
-       }), []);
-       (0, kO.useEffect)((() => zy), [EO, zy]);
-       const dy = (0, kO.useRef)(-1 / 0),
-         {
-           lockable: Hy
-         } = OO,
- ... (66 more removed lines; see GitHub link above)
+           } catch {
+             throw new Error(`${DD} came in a response a page script made`)
```

#### 69. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2827-L2876` → after: `L765-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L765-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L765-L769) · [Before (L2827-L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2827-L2876)

```diff
-         }
-       }), [PO, eO]), (0, kO.useImperativeHandle)(cO, (() => ({
-         setScale: (OO, yO) => {
-           Qy((0, bO.fb)(EO, LO, OO, {
-             scale: yO
-           }))
-         },
-         setKeyStyle: OO => {
-           MO({
-             ...EO,
-             ...OO
-           })
-         },
-         keepLocks: (OO, yO) => (zy(), iy(OO, yO, LO, fO, Oy, {
-           canKeep: Hy
-         })),
- ... (34 more removed lines; see GitHub link above)
+         }(DD, uD);
+         if (!pD) throw new Error(`Fetching ${DD} failed: HTTP ${zD}`);
+         xD();
+         const tD = nD(sD.E, jD, []);
+         fD = tD;
```

#### 70. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2878-L2890` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L771) · [Before (L2878-L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2878-L2890)

```diff
-           const OO = Ly.current;
-           if (!CO || OO === Zy.current.layout && Jy === Zy.current.input) return !1;
-           const LO = dy.current + nE - performance.now();
-           return OO === Zy.current.layout && (LO > 0 || XO()) ? (EO = setTimeout((() => {
-             kO() && yO()
-           }), Math.max(LO, nE / 4)), !1) : (Zy.current = {
-             layout: OO,
-             input: Jy,
-             caps: {
-               hotbar: py(CO, By),
-               cluster: EE(CO, (0, lO.P)(fO.width, fO.height, WO), By)
-             }
-           }, !0)
+           bD(tD)
```

#### 71. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2892-L2893` → after: `L773-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L773-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L773-L781) · [Before (L2892-L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2892-L2893)

```diff
-         return kO(), yO(), () => {
-           clearTimeout(EO)
+         for ((0, UD.w)(LD.decoded, eD, eD);;) {
+           let JD;
+           try {
+             JD = await nD(sD.O, tD, [])
+           } catch (iD) {
+             throw new Error(`Downloading ${DD} failed: ${(0,kD.d)(iD)}`)
+           }
+           if (JD.done) break;
+           xD(), LD.push(JD.value)
```

#### 72. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2895-L2992` → after: `L783-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L783-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L783-L795) · [Before (L2895-L2992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2895-L2992)

```diff
-       }), [PO, cy, CO, fO, WO, Jy, XO]);
-       const my = OO => ({
-         left: OO.left * IO,
-         top: OO.top * IO,
-         width: (OO.right - OO.left) * IO,
-         height: (OO.bottom - OO.top) * IO
-       });
-       return (0, DO.jsx)("div", {
-         ref: vO,
-         className: VO()("HudPreviewBox", {
-           Fill: KO
-         }),
-         style: {
-           height: fO.height * IO
-         },
-         children: (0, DO.jsxs)("div", {
- ... (82 more removed lines; see GitHub link above)
+         if (VD = !0, LD.end(), await LD.decoded, dD(), GD !== JD) throw new Error(`${DD} ended before its module did`)
+       } catch (iD) {
+         throw rD(iD), ZD(iD), iD
+       }
+       LD.terminate();
+       try {
+         nD(yD, jD, [])
+       } catch {}
+       const TD = await tD;
+       return void 0 !== uD && await (0, sD.r)(DD, new sD.i(zD), {
+         sha256: uD.sha256,
+         onMismatch: () => {}
+       }), TD
```

#### 73. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L2999-L3117` → after: `L799-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L799-L801) · [Before (L2999-L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L2999-L3117)

```diff
-       let {
-         onScale: yO,
-         onHidden: EO,
-         onReset: LO,
-         locked: zO,
-         lockable: dO,
-         onLocked: BO,
-         onClose: HO,
-         ...hO
-       } = OO;
-       const {
-         t: VO
-       } = (0, nO.B)(), tO = (0, kO.useRef)(null);
-       (0, mO.s)("popup", tO, HO),
-       function(OO) {
-         const yO = (0, kO.useRef)(OO);
- ... (103 more removed lines; see GitHub link above)
+       try {
+         (0, sD.M)(DD.cancel())
+       } catch {}
```

#### 74. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3119-L3145` → after: `L803-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L803-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L803-L805) · [Before (L3119-L3145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L3119-L3145)

```diff
-     var UE = EO(11893);
-     const RE = [{
-         colour: EO(4139).c,
-         name: "default"
-       }, {
-         colour: "#e34f4f",
-         name: "red"
-       }, {
-         colour: "#e8590c",
-         name: "orange"
-       }, {
-         colour: "#07940e",
-         name: "green"
-       }, {
-         colour: "#2671d7",
-         name: "blue"
- ... (11 more removed lines; see GitHub link above)
+     const TD = ".zst.bin",
+       iD = 1e3;
+     let mD = !1;
```

#### 75. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3147-L3176` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L807-L808) · [Before (L3147-L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L3147-L3176)

```diff
-     function cE(OO) {
-       let {
-         colour: yO,
-         previewApi: EO
-       } = OO;
-       const {
-         t: zO
-       } = (0, nO.B)(), [dO, BO] = (0, kO.useState)(null), HO = (0, kO.useRef)(null), QO = (0, kO.useRef)(), hO = (0, kO.useRef)(!1), VO = (0, kO.useCallback)((() => {
-         clearTimeout(QO.current), null !== HO.current && ((0, bO.U)(HO.current), HO.current = null)
-       }), []);
-       return (0, kO.useEffect)((() => VO), [VO]), (0, DO.jsx)(UE.b, {
-         label: zO("hudLayout:keyColour"),
-         value: null !== dO && void 0 !== dO ? dO : yO,
-         swatches: RE.map((OO => ({
-           colour: OO.colour,
-           label: zO(`hudLayout:keyColour_${OO.name}`)
- ... (14 more removed lines; see GitHub link above)
+     function KD() {
+       mD = !0
```

#### 76. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3178-L3181` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L810) · [Before (L3178-L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L3178-L3181)

```diff
-     const FE = EO(1238).b ? ".SettingsMenu" : ".SettingsMenuRight",
-       fE = 150,
-       GE = 1500;
-     const ZE = OO => `${Math.round(100*OO)}%`;
+     let ED = null;
```

#### 77. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3184-L3206` → after: `L813-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L813-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L813-L818) · [Before (L3184-L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L3184-L3206)

```diff
-       let {
-         info: yO,
-         tuple: EO,
-         props: kO
-       } = OO;
-       const {
-         t: LO
-       } = (0, nO.B)();
-       return (0, DO.jsx)(BO.i, {
-         name: LO("hudLayout:size"),
-         min: bO.n,
-         max: bO.j,
-         step: By,
-         initValue: EO[2],
-         disabled: kO.locked.has(yO.id),
-         selectableMax: kO.scaleCaps[yO.id],
- ... (7 more removed lines; see GitHub link above)
+       return ED ??= function() {
+         const DD = new Map,
+           JD = "bloxd_wasm_webgpu:6079163,bloxd_wasm_webgl:6462528,bloxd_wasm_webgl1:5283443,bloxd_wasm_workers:222745,bloxd_wasm_models:479530,bloxd_wasm_client:3885095";
+         for (const FD of JD?.split(",") ?? []) {
+           const [JD = "", kD] = FD.split(":"), sD = Number(kD);
+           Number.isInteger(sD) && sD > 0 && DD.set(JD, sD)
```

#### 78. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3208` → after: `L820-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L820-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L820-L882) · [Before (L3208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L3208)

```diff
-       })
+         return DD
+       }(), ED.get(DD)
+     }
+     async function MD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const uD = YD(DD.name);
+       if (void 0 === uD) return RD(await HD(DD, JD, FD), "cold-wasm");
+       const pD = ZD && !mD ? new LD : null;
+       let zD;
+       try {
+         if ((0, dD.e)(DD.url()) && await async function(DD) {
+             const JD = new AbortController;
+             let FD;
+             const kD = (0, UD.i)((DD => {
+               FD = setTimeout((() => {
+                 JD.abort(), DD(null)
+ ... (47 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3210-L3349` → after: `L884-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L884-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L884-L889) · [Before (L3210-L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L3210-L3349)

```diff
- 
-     function JE(OO) {
-       const {
-         t: yO
-       } = (0, nO.B)(), {
-         present: EO,
-         elements: LO,
-         selected: zO,
-         onSelect: dO,
-         onHidden: BO,
-         onReset: HO,
-         note: QO,
-         actionButtons: hO,
-         keyNames: tO,
-         sizeBesidePreview: gO,
-         locked: UO,
- ... (124 more removed lines; see GitHub link above)
+     async function ND(DD) {
+       const JD = DD.url(),
+         FD = void 0 !== YD(DD.name);
+       FD && (0, dD.e)(JD) || await (0, sD.y)((FD ? aD(DD) : null) ?? JD, {
+         priority: "low",
+         keep: !1
```

#### 80. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3357-L3419` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L894) · [Before (L3357-L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L3357-L3419)

```diff
-       let {
-         preview: yO,
-         quick: EO,
-         onFullScreen: LO,
-         resting: zO,
-         onSidePanel: dO
-       } = OO;
-       const {
-         t: BO
-       } = (0, nO.B)(), HO = VE(), hO = (0, kO.useRef)(null), {
-         width: VO
-       } = (0, iO.b)(hO), tO = Math.floor(HO.width * Math.min(1, yO.maxHeight / HO.height)), wO = VO - tO - jE, bO = wO >= pE, UO = VO > 0;
-       (0, kO.useEffect)((() => {
-         UO && dO(bO)
-       }), [UO, bO, dO]);
-       const RO = (0, lO.M)(bO ? tO : VO, HO.width, HO.height, yO.maxHeight),
- ... (47 more removed lines; see GitHub link above)
+       return !mD && ZD && BD() ? `${DD.url().href}${TD}` : null
```

#### 81. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3429-L3431` → after: `L897-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L897-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L897-L902) · [Before (L3429-L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L3429-L3431)

```diff
-     function uE(OO, yO, EO) {
-       const [kO, LO, zO, nO] = OO;
-       return "sides" === yO ? [kO, EO, zO, EO] : [EO, LO, EO, nO]
+     function RD(DD, JD) {
+       return {
+         __proto__: null,
+         module: DD,
+         path: JD
+       }
```

#### 82. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3436-L3630` → after: `L905-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L905-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L905-L910) · [Before (L3436-L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L3436-L3630)

```diff
-     function NE(OO) {
-       let {
-         safe: yO,
-         onPreview: EO,
-         onCommit: zO
-       } = OO;
-       const {
-         t: dO
-       } = (0, nO.B)(), HO = (0, qO.x)(null !== yO && void 0 !== yO ? yO : qE, window.innerWidth, window.innerHeight, vy(document).map(Math.round)), hO = (0, kO.useRef)(null !== yO && void 0 !== yO ? yO : qE);
-       hO.current = null !== yO && void 0 !== yO ? yO : qE;
-       const VO = OO => {
-         const yO = Math.min(TE(OO), "sides" === OO ? Math.max(HO[1], HO[3]) : Math.max(HO[0], HO[2]));
-         return (0, DO.jsx)(BO.i, {
-           name: dO("sides" === OO ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
-           min: 0,
-           max: TE(OO),
- ... (179 more removed lines; see GitHub link above)
+     function HD(DD, JD, FD) {
+       return void 0 === YD(DD.name) ? (0, sD.v)(DD.url(), JD, FD) : (0, sD.v)(DD.url(), JD, {
+         ...FD,
+         hideThen: !0,
+         onDownloaded: () => {
+           (0, dD.l)(DD.url()), FD.onDownloaded?.()
```

#### 83. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3805-L3904` → after: `L914-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L914-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L914-L920) · [Before (L3805-L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L3805-L3904)

```diff
-   },
-   11540: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => DO,
-       i: () => bO,
-       m: () => QO,
-       o: () => UO,
-       p: () => RO,
-       s: () => VO
-     });
-     var kO = EO(2070),
-       LO = EO(2167);
-     const zO = OO => OO >= 56320 && OO <= 57343,
-       nO = OO => OO >= 55296 && OO <= 56319,
-       dO = (OO, yO) => yO >= 2 && zO(OO.charCodeAt(yO - 1)) && nO(OO.charCodeAt(yO - 2)) ? yO - 2 : Math.max(0, yO - 1),
-       BO = (OO, yO) => {
- ... (84 more removed lines; see GitHub link above)
+     async function oD(DD, JD, FD, UD) {
+       const xD = aD(DD);
+       if (null === xD) return null;
+       try {
+         return await (0, sD.W)(xD, ((DD, kD, sD) => VD(xD, JD, DD, kD, sD, FD, UD)))
+       } catch (dD) {
+         return console.warn(`${(0,kD.d)(dD)}: loading ${DD.url().href} instead`), null
```

#### 84. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L3909-L4135` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/184.js#L923) · [Before (L3909-L4135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/184.js#L3909-L4135)

```diff
-   },
-   11763: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => BO,
-       e: () => zO,
-       g: () => nO,
-       j: () => LO,
-       n: () => dO
-     });
-     var kO = EO(2470);
-     const LO = "controllerPadShopOpen",
-       zO = OO => kO.p.includes(OO),
-       nO = OO => Object.values(OO).some((OO => !1 !== OO.canBuy && !OO.isRewardedAd)),
-       dO = (OO, yO, EO) => {
-         var kO, LO, nO, dO;
-         const BO = OO.filter((OO => !zO(OO))),
- ... (211 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/185.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/185.js` (127 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072)

#### 1. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L4)

```diff
-   11881: (OO, yO, EO) => {
+   38162: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD,
+       d: () => UD
+     });
+     var kD = FD(905),
+       sD = FD(38170);
+ 
+     function UD() {
+       var DD;
+       return null !== (DD = (0, kD.v)()) && void 0 !== DD ? DD : "unknown"
+     }
+ 
+     function xD(DD, JD, FD, kD, UD) {
+       const xD = null === JD ? "untimed" : `${Math.round(JD)} ms`;
+       return `frames stalled, ${FD}, gpu ${(0,sD.d)(UD)}, blocking ${xD}, drawn ${Math.round(DD)} ms apart, timers ${kD.timers}, timer gap ${Math.round(kD.longestGapMs)} ms`
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L7-L9` → after: `L25-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L25-L30) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L7-L9)

```diff
-       g: () => BO,
-       i: () => tO,
-       j: () => QO
+       d: () => uD,
+       h: () => xD,
+       l: () => zD,
+       p: () => jD,
+       r: () => eD,
+       s: () => tD
```

#### 3. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L11-L26` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L32-L33) · [Before (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L11-L26)

```diff
-     var kO = EO(11854),
-       LO = EO(4185);
-     const zO = [{
-         id: "shop",
-         key: ".TouchInventoryKey.ShopKey",
-         x: "--touch-shop-onscreen-x",
-         y: "--touch-shop-onscreen-y",
-         on: "--touch-shop-onscreen-on"
-       }, {
-         id: "bag",
-         key: ".TouchInventoryKey.BagKey",
-         x: "--touch-bag-onscreen-x",
-         y: "--touch-bag-onscreen-y",
-         on: null
-       }],
-       nO = ".HotBarContainer.Touch .TouchInventoryKeys";
+     var kD = FD(870),
+       sD = FD(6837);
```

#### 4. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L29` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L36) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L29)

```diff
-       return zO.find((yO => OO.matches(yO.key)))
+       return xD(DD) === kD.d.gameOrPluginOnPlayerAuthRejected.code
```

#### 5. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L33-L34` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L40) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L33-L34)

```diff
-       var yO, EO;
-       return null !== (yO = null === (EO = dO(OO)) || void 0 === EO ? void 0 : EO.id) && void 0 !== yO ? yO : null
+       return "object" === typeof DD && null !== DD ? DD.code : void 0
```

#### 6. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L38-L59` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L45) · [Before (L38-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L38-L59)

```diff
-       const yO = OO.getBoundingClientRect(),
-         EO = function(OO) {
-           var yO;
-           const EO = dO(OO),
-             kO = null === (yO = OO.parentElement) || void 0 === yO ? void 0 : yO.style;
-           return EO && kO ? {
-             x: parseFloat(kO.getPropertyValue(EO.x)) || 0,
-             y: parseFloat(kO.getPropertyValue(EO.y)) || 0
-           } : {
-             x: 0,
-             y: 0
-           }
-         }(OO);
-       return {
-         left: yO.left - EO.x,
-         top: yO.top - EO.y,
- ... (6 more removed lines; see GitHub link above)
+       return "refused" === (null === DD || void 0 === DD ? void 0 : DD.at) && dD.has(DD.code)
```

#### 7. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L62-L63` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L49-L50) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L62-L63)

```diff
-     function QO(OO, yO) {
-       return OO.classList.contains((0, LO.H)(yO))
+     function zD() {
+       return pD++, 1 === pD ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
```

#### 8. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L66-L67` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L53-L55) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L66-L67)

```diff
-     function hO(OO, yO) {
-       return ["hotbar", "inventory", yO].some((yO => OO.classList.contains((0, LO.H)(yO)) || "" !== OO.style.getPropertyValue((0, LO.M)(yO))))
+     function jD(DD) {
+       var JD;
+       return null !== (JD = Object.keys(sD.c).find((JD => sD.c[JD] === DD))) && void 0 !== JD ? JD : null
```

#### 9. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L71` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L59) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L71)

```diff
-       return Math.abs(OO) < 1 ? 0 : Math.round(OO)
+       return "notWhitelisted" === DD ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
```

#### 10. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L73` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L61-L68) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L73)

```diff
- 
+     const eD = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
+     }
+   },
+   38170: (DD, JD, FD) => {
```

#### 11. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L75-L115` → after: `L70-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L70-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L70-L87) · [Before (L75-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L75-L115)

```diff
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(OO) {
-         var yO;
-         const EO = OO.defaultView;
-         if (!EO || !OO.body) return null;
-         let kO = gO.get(OO);
-         null !== (yO = kO) && void 0 !== yO && yO.isConnected || (kO = OO.createElement("div"), kO.setAttribute("aria-hidden", "true"), kO.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibilit … [truncated]
-         const LO = kO.getBoundingClientRect();
-         if (LO.width <= 0 || LO.height <= 0) return null;
-         return {
-           top: LO.top,
-           right: EO.innerWidth - LO.right,
-           bottom: EO.innerHeight - LO.bottom,
-           left: LO.left
-         }
-       }(OO);
-       const EO = OO.querySelector(nO),
- ... (25 more removed lines; see GitHub link above)
+       return String(DD).replace(/\d/g, (DD => String.fromCharCode(97 + Number(DD))))
+     }
+     FD.d(JD, {
+       d: () => kD
+     })
+   },
+   41544: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => UD,
+       h: () => xD
+     });
+     var kD = FD(41529);
+     const sD = ["boot", "core_ready", "joined"];
+     class UD {
+       constructor(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L117-L125` → after: `L89-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L89-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L89-L112) · [Before (L117-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L117-L125)

```diff
-         of BO) {
-         let OO = {
-           x: 0,
-           y: 0
-         };
-         if (QO && !HO) continue;
-         const yO = null !== bO && void 0 !== bO ? bO : QO ? HO : null;
-         if (yO) {
-           const EO = (0, kO.Q)(yO, dO);
+       }
+       get open() {
+         return null !== this.startMs && !this.over
+       }
+       start(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
+         return null === this.startMs && !this.over && (this.startMs = DD, this.step = FD, this.stepAtMs = DD, JD || this.show(DD), !0)
+       }
+       reach(DD, JD) {
+         !this.open || sD.indexOf(DD) <= sD.indexOf(this.step) || (this.step = DD, this.stepAtMs = JD, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(JD - this.visibleFromMs, 0), this.visibleFromMs = JD, this.gap.restart(JD)))
+       }
+       pageShown(DD) {
+         this.open && null === this.visibleFromMs && this.show(DD)
+       }
+       done() {
+         this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L127-L131` → after: `L114-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L114-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L114-L130) · [Before (L127-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L127-L131)

```diff
-             x: VO(EO.x),
-             y: VO(EO.y)
-           }
-         }
-         OO.x === nO.x && OO.y === nO.y || (0 === OO.x && 0 === OO.y ? (EO.style.removeProperty(zO.x), EO.style.removeProperty(zO.y), zO.on && EO.style.removeProperty(zO.on)) : (EO.style.setProperty(zO.x, `${OO.x}px`), EO.style.setProperty(zO.y, `${OO.y}px`), zO.on && EO.style.set … [truncated]
+             end: DD,
+             step: this.step,
+             stepVisibleMs: this.stepVisibleMs + dD,
+             visibleMs: this.visibleMs + dD,
+             waitedMs: Math.max(JD - xD, 0),
+             stepWaitedMs: Math.max(JD - this.stepAtMs, 0),
+             hides: this.hides,
+             page: null === uD ? "" : this.gap.words(!1, JD),
+             seenMs: null !== (FD = null === uD || void 0 === uD ? void 0 : uD.spanMs) && void 0 !== FD ? FD : 0,
+             rafs: null !== (kD = null === uD || void 0 === uD ? void 0 : uD.rafs) && void 0 !== kD ? kD : 0,
+             timers: null !== (sD = null === uD || void 0 === uD ? void 0 : uD.timers) && void 0 !== sD ? sD : 0,
+             timerGapMs: null !== (UD = null === uD || void 0 === uD ? void 0 : uD.longestGapMs) && void 0 !== UD ? UD : 0
+           };
+         return this.done(), pD
+       }
+       show(DD) {
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L136` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L159) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L136)

```diff
-   11872: (OO, yO, EO) => {
+   41562: (DD, JD, FD) => {
```

#### 15. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L138-L145` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L161-L162) · [Before (L138-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L138-L145)

```diff
-       B: () => gO,
-       F: () => QO,
-       H: () => wO,
-       J: () => GO,
-       N: () => ZO,
-       O: () => hO,
-       d: () => LO,
-       f: () => zO,
+       e: () => xD,
+       h: () => pD,
```

#### 16. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L147-L155` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L164) · [Before (L147-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L147-L155)

```diff
-       j: () => BO,
-       k: () => dO,
-       l: () => nO,
-       m: () => cO,
-       p: () => VO,
-       r: () => fO,
-       t: () => HO,
-       v: () => KO,
-       z: () => bO
+       m: () => UD
```

#### 17. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L157-L166` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L166-L167) · [Before (L157-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L157-L166)

```diff
-     var kO = EO(11874);
-     const LO = 6,
-       zO = 4,
-       nO = ["HudMove-inventory", "HudLocked-inventory"],
-       dO = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"],
-       BO = [...nO, "HudMove-shop", "HudMove-bag"];
- 
-     function HO(OO) {
-       return OO.contains("TouchHotbar") && !OO.contains("TouchHotbarKeysAbove") && !nO.some((yO => OO.contains(yO)))
-     }
+     var kD = FD(870),
+       sD = FD(3352);
```

#### 18. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L169-L182` → after: `L170-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L170-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L170-L173) · [Before (L169-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L169-L182)

```diff
-       let {
-         left: yO,
-         right: EO,
-         height: kO,
-         rowTop: nO,
-         besideBottom: dO,
-         obstacles: BO
-       } = OO;
-       const HO = BO.filter((OO => OO.left < EO + LO && OO.right > yO - LO));
-       let QO = dO;
-       for (let LO = 0; LO <= HO.length; LO++) {
-         const OO = HO.filter((OO => OO.top < QO + zO && OO.bottom > QO - kO - zO));
-         if (0 === OO.length) break;
-         QO = Math.min(...OO.map((OO => OO.top))) - zO
+       const JD = DD.endsWith(kD.n);
+       return {
+         text: (JD ? DD.slice(0, -kD.n.length) : DD) || null,
+         dropsCache: JD
```

#### 19. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L187-L195` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L178-L180) · [Before (L187-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L187-L195)

```diff
-     function hO(OO) {
-       let {
-         start: yO,
-         end: EO,
-         width: kO,
-         zoneRight: zO
-       } = OO;
-       const nO = Math.max(0, Math.floor(EO - yO - kO));
-       return null === zO ? 0 : Math.min(nO, Math.max(0, Math.ceil(zO + LO - yO)))
+     function dD(DD, JD) {
+       const FD = pD(DD);
+       return null !== FD.name && "" === kD.d[FD.name].text && null !== JD ? JD : FD.reason
```

#### 20. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L200-L209` → after: `L186-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L186-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L186-L207) · [Before (L200-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L200-L209)

```diff
-       const EO = OO.querySelector(".JoystickZone"),
-         kO = null === EO || void 0 === EO ? void 0 : EO.getBoundingClientRect();
-       if (!EO || !kO || 0 === kO.width) return null;
-       const LO = null === (yO = EO.parentElement) || void 0 === yO ? void 0 : yO.getBoundingClientRect();
-       return LO && LO.width > 0 ? Math.min(kO.right, LO.left + LO.width * tO) : kO.right
-     }
-     const tO = .35;
- 
-     function gO(OO) {
-       return Array.from(OO.children).filter((OO => !OO.classList.contains("HotBarRow")))
+       let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const UD = null !== (JD = Object.keys(kD.d).find((JD => kD.d[JD].code === DD))) && void 0 !== JD ? JD : null;
+       if (null === UD) return {
+         code: DD,
+         name: UD,
+         reason: null !== FD && void 0 !== FD ? FD : `${xD}\nCode: ${DD}`,
+         canReconnect: !1,
+         automaticallyReconnect: !1,
+         requiresRefresh: !1
+       };
+       const {
+         text: dD,
+         canReconnect: pD = !1
+       } = kD.d[UD], zD = DD === kD.d.outdatedVersion.code || DD === kD.d.loadRecaptchaError.code;
+       return {
+         code: DD,
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L211-L218` → after: `L209-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L209-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L209-L221) · [Before (L211-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L211-L218)

```diff
- 
-     function wO(OO, yO, EO, kO) {
-       let LO = OO;
-       for (let zO = 0; zO < yO.length; zO++) {
-         const OO = EO(LO),
-           zO = yO.filter((yO => yO.left < OO.right && yO.right > OO.left && yO.top < OO.bottom && yO.bottom > OO.top));
-         if (0 === zO.length) break;
-         LO = kO(Math.min(...zO.map((OO => OO.top))))
+   },
+   41507: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => kD,
+       f: () => zD,
+       g: () => xD,
+       j: () => sD,
+       n: () => dD,
+       r: () => pD
+     });
+     class kD extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
```

#### 22. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L224-L251` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L226) · [Before (L224-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L224-L251)

```diff
-       return function(OO) {
-         const yO = [],
-           EO = (OO, kO) => {
-             const LO = OO.getBoundingClientRect();
-             if (LO.width > 0 && LO.height > 0) yO.push(OO);
-             else if (kO < 2)
-               for (const yO of Array.from(OO.children)) EO(yO, kO + 1)
-           };
-         for (const kO of OO) EO(kO, 0);
-         return yO
-       }(gO(OO).flatMap((OO => OO.classList.contains("AuraBarWrapper") ? [] : OO.classList.contains("BottomScreenStatBarList") ? Array.from(OO.children) : [OO]))).filter((OO => !OO.matches(DO)))
-     }
-     const DO = "[data-over-keys]",
-       UO = 8;
- 
-     function RO(OO, yO, EO) {
- ... (12 more removed lines; see GitHub link above)
+       return DD instanceof RangeError && /call stack/i.test(DD.message) || DD instanceof Error && "InternalError" === DD.name && /recursion/i.test(DD.message)
```

#### 23. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L255-L269` → after: `L231-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L231-L232) · [Before (L255-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L255-L269)

```diff
-       const yO = OO.querySelector(".BottomMiddleElements"),
-         EO = yO ? Array.from(yO.querySelectorAll(DO)) : [];
-       if (0 === EO.length || OO.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const LO = Array.from(OO.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(kO.i).filter((OO => null !== OO));
-       for (const kO of EO) {
-         const OO = kO.getBoundingClientRect(),
-           yO = parseFloat(kO.style.getPropertyValue("--over-keys-lift")) || 0,
-           EO = OO.width > 0 ? RO({
-             left: OO.left,
-             top: OO.top + yO,
-             right: OO.right,
-             bottom: OO.bottom + yO
-           }, LO, 0) : 0;
-         EO !== yO && (0 === EO ? kO.style.removeProperty("--over-keys-lift") : kO.style.setProperty("--over-keys-lift", `${EO}px`))
-       }
+       var JD;
+       return DD instanceof WebAssembly.RuntimeError || DD instanceof kD || sD(DD) && UD.test(null !== (JD = DD.stack) && void 0 !== JD ? JD : "")
```

#### 24. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L273-L275` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L236-L237) · [Before (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L273-L275)

```diff
-       var EO;
-       const kO = null === (EO = OO.querySelector(":scope > .AuraBarWrapper")) || void 0 === EO ? void 0 : EO.getBoundingClientRect();
-       return (kO && kO.height > 0 ? kO.top : yO) - zO
+       if (xD(DD)) throw DD;
+       console.error(JD, DD)
```

#### 25. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L280-L298` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L241) · [Before (L280-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L280-L298)

```diff
-       const zO = OO => OO.map((OO => OO.getBoundingClientRect())),
-         nO = QO({
-           ...EO,
-           obstacles: zO(EO.obstacles.filter((OO => !OO.matches(FO))))
-         }),
-         dO = yO.ownerDocument.defaultView,
-         BO = `${null===dO||void 0===dO?void 0:dO.innerWidth}x${null===dO||void 0===dO?void 0:dO.innerHeight}:${kO}:${Math.round(EO.rowTop)}`,
-         HO = OO.get(yO),
-         hO = (null === HO || void 0 === HO ? void 0 : HO.at) === BO ? (VO = HO.rise, tO = nO, null === VO ? tO : null === tO ? VO : Math.max(VO, tO)) : nO;
-       var VO, tO;
-       const gO = QO({
-         ...EO,
-         besideBottom: null === hO ? EO.besideBottom : EO.rowTop - hO,
-         obstacles: zO(EO.obstacles)
-       });
-       return LO && OO.set(yO, {
- ... (3 more removed lines; see GitHub link above)
+       if (JD % sD !== 0 || JD + FD > DD.byteLength) throw new kD(`${UD}: ${FD} bytes at ${JD}, ${sD}-aligned, outside ${DD.byteLength} bytes of memory`)
```

#### 26. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L301-L303` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L244-L245) · [Before (L301-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L301-L303)

```diff
-     function GO(OO, yO, EO, kO) {
-       var LO;
-       return (null === yO || void 0 === yO ? void 0 : yO.shift) !== EO.shift && OO.style.setProperty(kO.shift, `${EO.shift}px`), (null === yO || void 0 === yO ? void 0 : yO.rise) !== EO.rise && ZO(OO, kO.riseClass, kO.rise, EO.rise), (null !== (LO = null === yO || void 0 === yO ? … [truncated]
+     function pD(DD, JD, FD, kD, sD) {
+       return 0 === FD ? null : (uD(JD, FD, kD * DD.BYTES_PER_ELEMENT, DD.BYTES_PER_ELEMENT, sD), new DD(JD, FD, kD))
```

#### 27. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L306-L307` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L248-L249) · [Before (L306-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L306-L307)

```diff
-     function ZO(OO, yO, EO, kO) {
-       OO.classList.toggle(yO, null !== kO), null === kO ? OO.style.removeProperty(EO) : OO.style.setProperty(EO, `${kO}px`)
+     function zD(DD, JD, FD, kD, sD) {
+       return 0 === JD ? null : (uD(DD, JD, FD, kD, sD), new DataView(DD, JD, FD))
```

#### 28. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L310` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L252) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L310)

```diff
-   11866: (OO, yO, EO) => {
+   41610: (DD, JD, FD) => {
```

#### 29. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L312-L313` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L254) · [Before (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L312-L313)

```diff
-       c: () => QO,
-       e: () => hO
+       d: () => kD
```

#### 30. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L315-L390` → after: `L256-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L256-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L256-L266) · [Before (L315-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L315-L390)

```diff
-     var kO = EO(11872),
-       LO = EO(4185),
-       zO = EO(11881);
-     const nO = new WeakMap,
-       dO = new WeakMap,
-       BO = new WeakMap,
-       HO = 1.9,
-       QO = "(orientation: portrait) and (max-width: 600px)";
- 
-     function hO(OO) {
-       VO(OO) && VO(OO)
-     }
- 
-     function VO(OO) {
-       var yO, EO, hO;
-       const VO = OO.documentElement,
- ... (60 more removed lines; see GitHub link above)
+     const kD = {
+       destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
+       destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
+       destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
+       destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
+       destroy_stage_4: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATklEQVQYlYWPsRHDQAzDQF/W4u8/lZEmn5PtwuwkETwqagCSyE97B3AwpEbNNH8A1lpn2wvwN824tqpp6yN2G+dRzaPDhLgPm56peXvzC7EqSTSAXQcxAAAAAElFTkSuQmCC",
+       destroy_stage_5: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATElEQVQYlW2PwREAMQgCIX1p/1Xd3idmNBN/iotowJJkG+2q2WkARwRD2LUkKTO/m44I7mWVyxDrxIsEvCqg7ZOhAyNx0d3Vrzc7+AM+lEvjLYgPSwAAAABJRU5ErkJggg==",
+       destroy_stage_6: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAT0lEQVQYlW2PyQ2AQAwDx9tXtv+qGD4ERQt+RY7lI2oAksiD5gBWH1WlGjUtTuIC2HtfHHi5qvJ0mRxt27nzqWZ1VhJnuU/Js8u77m/mFNyVEDqzHRw/iwAAAABJRU5ErkJggg==",
+       destroy_stage_7: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAJklEQVQYlWNgQAK2trb/GXABXJIsuCThYsiSMDZBq7AqoEw3Pp0AAAYX+aJ4oVQAAAAASUVORK5CYII=",
+       destroy_stage_8: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUUlEQVQYlV2PwQ3AMAwCoepazvDJXr1+apWEl40BYQHWh6pCAcACDLiq6DlFtySNMZ4kt6RcOiW5LdI2eZxzXmpBurPLVqjda60/Ob84uwB+AVXlTrnZ3+XVAAAAAElFTkSuQmCC",
+       destroy_stage_9: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUElEQVQYlW2OyQ3AMAgEhyhtQfF2X9m8IKvIvBDMHkgKSQGQmcJGUtBAZsr3hm6Aqnr4zUBOt4vfJh8gIuTPtdZFK1ztXUbtcXvvz/nU3F1eyBpW2eqlL9QAAAAASUVORK5CYII="
```

#### 31. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L393` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L269) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L393)

```diff
-   11884: (OO, yO, EO) => {
+   41490: (DD, JD, FD) => {
```

#### 32. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L398-L443` → after: `L276-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L276-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L276-L281) · [Before (L398-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L398-L443)

```diff
-     var kO = EO(58),
-       LO = EO(24),
-       zO = EO(11854),
-       nO = EO(4185),
-       dO = EO(11874),
-       BO = EO(5910),
-       HO = EO(1280),
-       QO = EO(11872),
-       hO = EO(11881),
-       VO = EO(11866);
-     const tO = 8,
-       gO = 10,
-       wO = 6.5;
- 
-     function bO(OO) {
-       var yO, EO, kO, LO;
- ... (30 more removed lines; see GitHub link above)
+     const kD = 2e3,
+       sD = "unavailable";
+     let UD = () => Promise.resolve().then((() => FD(2531))),
+       xD = null,
+       dD = null,
+       uD = pD();
```

#### 33. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L445-L494` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L283-L284) · [Before (L445-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L445-L494)

```diff
-     function UO(OO) {
-       var yO, EO, kO, LO;
-       let zO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yO => (0, QO.F)({
-         ...OO,
-         ...yO
-       });
-       if (OO.shopMoved) return {
-         overSlots: !0,
-         shift: (0, QO.O)({
-           start: OO.slotsLeft,
-           end: OO.slotsRight,
-           width: OO.width,
-           zoneRight: OO.zoneRight
-         }),
-         rise: null
-       };
- ... (34 more removed lines; see GitHub link above)
+     function pD() {
+       let DD = () => {};
```

#### 34. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L496-L498` → after: `L286-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L286-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L286-L291) · [Before (L496-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L496-L498)

```diff
-         overSlots: !1,
-         shift: 0,
-         rise: RO(OO, KO(OO, wO, bO, zO))
+         promise: new Promise((JD => {
+           DD = () => {
+             JD(null)
+           }
+         })),
+         resolve: DD
```

#### 35. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L502-L514` → after: `L295-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L295-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L295-L304) · [Before (L502-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L502-L514)

```diff
-     function RO(OO, yO) {
-       return null === yO ? null : Math.min(yO, Math.max(0, Math.floor(OO.rowTop - OO.height)))
-     }
- 
-     function KO(OO, yO, EO, kO) {
-       var LO;
-       const zO = yO.right - Math.max(OO.width, FO);
-       return cO(OO, yO, EO, kO, null !== (LO = OO.keyFaces) && void 0 !== LO ? LO : [], QO.f, (EO => ({
-         left: zO,
-         top: EO - Math.max(OO.height, FO),
-         right: yO.right,
-         bottom: EO
-       })))
+     function zD() {
+       if (null === xD) {
+         const DD = UD();
+         xD = DD, DD.then((JD => {
+           xD === DD && (dD = JD)
+         }), (() => {
+           xD === DD && (xD = null)
+         }))
+       }
+       return xD
```

#### 36. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L517-L526` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L307-L308) · [Before (L517-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L517-L526)

```diff
-     function cO(OO, yO, EO, kO, LO, zO, nO) {
-       return (0, QO.H)(EO, LO, (EO => nO(null === EO ? yO.besideBottom : OO.rowTop - EO)), (EO => {
-         var LO;
-         const nO = EO - zO;
-         return null !== (LO = kO({
-           ...yO,
-           besideBottom: nO,
-           judge: !0
-         })) && void 0 !== LO ? LO : Math.ceil(OO.rowTop - nO)
-       }))
+     function jD() {
+       zD().catch((() => {}))
```

#### 37. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L533-L597` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L311-L312) · [Before (L533-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L533-L597)

```diff
-     function vO(OO) {
-       let {
-         inGame: yO = !0
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       JO(OO) && JO(OO), (0, VO.e)(OO), (0, DO.d)(OO), yO && (0, hO.i)(OO), (0, QO.v)(OO), bO(OO)
-     }
- 
-     function JO(OO) {
-       var yO, EO, kO;
-       const LO = OO.documentElement.classList,
-         zO = (0, hO.j)(OO.documentElement, "shop");
-       if (!(0, QO.t)(LO) || zO && (null === (yO = OO.defaultView) || void 0 === yO || null === (EO = yO.matchMedia) || void 0 === EO || !EO.call(yO, HO.b).matches)) return !1;
-       const nO = OO.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         dO = null === nO || void 0 === nO ? void 0 : nO.parentElement,
-         BO = null === nO || void 0 === nO ? void 0 : nO.closest(".BottomMiddleElements"),
-         VO = null === BO || void 0 === BO ? void 0 : BO.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
- ... (49 more removed lines; see GitHub link above)
+     function tD() {
+       uD.resolve()
```

#### 38. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L600-L604` → after: `L315-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L315-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L315-L328) · [Before (L600-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L600-L604)

```diff
-     function pO(OO) {
-       return Array.from(OO.querySelectorAll(mO)).flatMap((OO => {
-         const yO = OO.firstElementChild ? (0, dO.e)(OO) : null;
-         return yO && yO.right > yO.left && yO.bottom > yO.top ? [yO] : []
-       }))
+     function eD(DD, JD, FD, kD) {
+       if (null === DD) return {
+         errorKind: JD,
+         fingerprint: sD,
+         dedupe: `${JD}|${kD}`
+       };
+       const {
+         fingerprint: UD
+       } = DD.clientErrorKey(JD, FD, kD);
+       return {
+         errorKind: JD,
+         fingerprint: UD,
+         dedupe: UD
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L608-L612` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L331-L332) · [Before (L608-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L608-L612)

```diff
-     function jO(OO) {
-       return Array.from(OO.querySelectorAll(mO)).flatMap((OO => {
-         const yO = OO.getBoundingClientRect();
-         return yO.width > 0 && yO.height > 0 ? [(0, zO.m)(yO)] : []
-       }))
+     function yD(DD, JD, FD, kD) {
+       return null === dD ? kD ? (jD(), eD(null, DD, JD, FD)) : null : eD(dD, DD, JD, FD)
```

#### 40. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L614-L671` → after: `L334-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L334-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L334-L347) · [Before (L614-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L614-L671)

```diff
- 
-     function sO(OO, yO, EO) {
-       (0, kO.useLayoutEffect)((() => {
-         var yO;
-         const kO = null === (yO = OO.current) || void 0 === yO ? void 0 : yO.closest(".BottomMiddleElements");
-         if (!kO || EO) return;
-         const zO = new ResizeObserver((() => {
-           gO(!1)
-         }));
-         let dO = "";
-         const HO = new MutationObserver((OO => {
-             const yO = (0, DO.e)(OO[0].target);
-             yO !== dO && (dO = yO, gO(!1))
-           })),
-           hO = () => {
-             zO.disconnect(), HO.disconnect();
- ... (42 more removed lines; see GitHub link above)
+     async function hD(DD, JD, FD) {
+       let sD;
+       const UD = new Promise((DD => {
+         sD = setTimeout((() => {
+           DD(null)
+         }), kD)
+       }));
+       try {
+         return eD(await Promise.race([zD(), UD, uD.promise]), DD, JD, FD)
+       } catch {
+         return eD(null, DD, JD, FD)
+       } finally {
+         clearTimeout(sD)
+       }
```

#### 41. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L674-L677` → after: `L350-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L350-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L350-L437) · [Before (L674-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L674-L677)

```diff
-   11886: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => bO,
-       e: () => wO
+   41482: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       BUILT_IN_ANIMATIONS_SITE: () => FJ,
+       CAMERA_DIRECTOR_SITE: () => uJ,
+       CORE_ERRORS_SITE: () => PD,
+       EVENT_OVERFLOW_SITE: () => JJ,
+       FIRST_VIEW_SITE: () => UJ,
+       GraphicsLostError: () => pF,
+       JOIN_SITE: () => OD,
+       LEAVE_SITE: () => QD,
+       MAIN_THREAD_SITE: () => xJ,
+       MODEL_FEED_SITE: () => XD,
+       MODEL_POOL_SITE: () => wD,
+       NON_FATAL_LOKI_REPORTS_PER_PAGE: () => tJ,
+       NON_FATAL_REPORTS_PER_SESSION: () => KJ,
+       PIXEL_N_CHANGE_MEASUREMENT: () => QF,
+ ... (72 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L679-L684` → after: `L439-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L439-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L439-L515) · [Before (L679-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L679-L684)

```diff
-     var kO = EO(11854),
-       LO = EO(11872),
-       zO = EO(11881),
-       nO = EO(11866),
-       dO = EO(6398);
-     const BO = 36;
+     var kD = FD(734),
+       sD = FD(123),
+       UD = FD(856),
+       xD = FD(1725),
+       dD = FD(1585),
+       uD = FD(2543),
+       pD = FD(905),
+       zD = FD(6702),
+       jD = FD(2537),
+       tD = FD(6474),
+       eD = FD(41490),
+       yD = FD(7543),
+       hD = FD(41492),
+       rD = FD(38170),
+       GD = FD(3352),
+       BD = FD(38162),
+ ... (61 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L687-L692` → after: `L518-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L518-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L518-L534) · [Before (L687-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L687-L692)

```diff
-       var nO, dO;
-       let BO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LO.d;
-       if (!yO) return {
-         x: 0,
-         y: 0
-       };
+       let {
+         backend: sD,
+         adPreload: UD,
+         coreRecycles: xD
+       } = FD;
+       const {
+         kind: uD,
+         code: pD,
+         site: zD,
+         fatal: tD,
+         details: eD
+       } = DD;
+       if (!tD)
+         if (null === kD || (0, jD.c)(kD.errorKind) || yJ.has(kD.dedupe)) {
+           if (eJ >= tJ) return;
+           eJ++
+ ... (1 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L694-L701` → after: `L536-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L536-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L536-L541) · [Before (L694-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L694-L701)

```diff
-         left: yO.left - BO,
-         top: yO.top - BO,
-         right: yO.right + BO,
-         bottom: yO.bottom + BO
-       };
-       if (!(0, kO.t)(OO, HO, 0)) return {
-         x: 0,
-         y: 0
+         ...eD,
+         kind: uD,
+         code: pD,
+         site: zD,
+         fatal: String(tD),
+         backend: sD
```

#### 45. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L703-L730` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L543) · [Before (L703-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L703-L730)

```diff
-       const QO = [{
-           x: 0,
-           y: HO.top - OO.bottom
-         }, {
-           x: 0,
-           y: HO.bottom - OO.top
-         }, {
-           x: HO.left - OO.right,
-           y: 0
-         }, {
-           x: HO.right - OO.left,
-           y: 0
-         }].sort(((OO, yO) => Math.abs(OO.x) + Math.abs(OO.y) - (Math.abs(yO.x) + Math.abs(yO.y)))),
-         hO = yO => ({
-           left: OO.left + yO.x,
-           top: OO.top + yO.y,
- ... (12 more removed lines; see GitHub link above)
+       UD && (yD.adPreload = "true"), xD > 0 && (yD.coreRecycles = String(xD)), null !== kD && (yD.errorKind = kD.errorKind, yD.fingerprint = kD.fingerprint), JD instanceof Error && "string" === typeof JD.stack && (yD.causeStack = JD.stack.slice(0, 2e3)), (0, dD.zB)(RJ(DD, JD), yD … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L733-L756` → after: `L547-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L547-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L547-L549) · [Before (L733-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L733-L756)

```diff
-     function QO(OO, yO, EO, zO) {
-       let nO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LO.d;
-       if (!yO || !(0, kO.t)(OO, {
-           left: yO.left - nO,
-           top: yO.top - nO,
-           right: yO.right + nO,
-           bottom: yO.bottom + nO
-         }, 0)) return {
-         x: 0,
-         y: 0
-       };
-       const dO = (0, LO.H)(Math.floor(yO.top - nO - OO.bottom), zO, (yO => ({
-         left: OO.left,
-         top: OO.top + yO,
-         right: OO.right,
-         bottom: OO.bottom + yO
- ... (8 more removed lines; see GitHub link above)
+     function BJ(DD) {
+       const JD = GJ;
+       return GJ = DD, JD
```

#### 47. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L758-L773` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L551) · [Before (L758-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L758-L773)

```diff
-     const hO = new WeakMap,
-       VO = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];
- 
-     function tO(OO, yO) {
-       var EO;
-       const kO = `${yO.x},${yO.y}`;
-       if ((null !== (EO = hO.get(OO)) && void 0 !== EO ? EO : "0,0") !== kO) {
-         hO.set(OO, kO);
-         for (const [EO, LO] of [
-             [VO[0], 0 === yO.x ? "" : `${yO.x}px`],
-             [VO[1], 0 === yO.y ? "" : `${yO.y}px`],
-             [VO[2], "0,0" === kO ? "" : "1"]
-           ]) "" === LO ? OO.style.removeProperty(EO) : OO.style.setProperty(EO, LO)
-       }
-     }
-     const gO = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");
+     let LJ = () => {};
```

#### 48. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L776-L780` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L554-L555) · [Before (L776-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L776-L780)

```diff
-       const {
-         classList: yO,
-         style: EO
-       } = OO, kO = yO.contains("Resting") || yO.contains("AutorunHome");
-       return [yO.contains("Resting"), kO, EO.display, EO.width, kO ? EO.transform : "" !== EO.transform].join("|")
+       const JD = LJ;
+       return LJ = DD, JD
```

#### 49. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L784-L889` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L562) · [Before (L784-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L784-L889)

```diff
-       var yO;
-       const EO = OO.documentElement.classList,
-         kO = OO.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         hO = null === kO || void 0 === kO ? void 0 : kO.closest(".BottomMiddleElements"),
-         VO = null !== hO && void 0 !== hO ? hO : OO.querySelector(".BottomMiddleElements"),
-         wO = OO.defaultView,
-         bO = (0, zO.j)(OO.documentElement, "shop"),
-         DO = (0, LO.t)(EO) && !bO;
-       if (!kO || !hO || !wO || !EO.contains("TouchHotbar") || bO || !DO && (!EO.contains("TouchHotbarKeysAbove") || !0 !== (null === (yO = wO.matchMedia) || void 0 === yO ? void 0 : yO.call(wO, nO.c).matches)) || "hidden" === getComputedStyle(kO).visibility) return void(VO && tO( … [truncated]
-         x: 0,
-         y: 0
-       }));
-       if (kO.closest(".InventoryOpen") || OO.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const UO = function(OO, yO) {
-         const EO = OO.querySelector(".JoystickZone .Joystick"),
-           kO = null === EO || void 0 === EO ? void 0 : EO.closest(".JoystickZone");
- ... (90 more removed lines; see GitHub link above)
+       fJ = DD
```

#### 50. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L907-L908` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L566) · [Before (L907-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L907-L908)

```diff
-       const yO = OO.getBoundingClientRect();
-       return yO.width > 0 && yO.height > 0 ? (0, zO.m)(yO) : null
+       nJ = DD
```

#### 51. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L912-L915` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L570) · [Before (L912-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L912-L915)

```diff
-       if (OO.classList.contains("TouchInventoryKey") && OO.classList.contains("Hidden")) return null;
-       const yO = OO.ownerDocument.documentElement.classList,
-         EO = OO.classList.contains("ShopKey") ? "HudHide-shop" : OO.classList.contains("BagKey") ? "HudHide-bag" : null;
-       return null !== EO && (yO.contains(EO) || yO.contains("HudHide-inventory")) ? null : QO(OO)
+       qJ = DD
```

#### 52. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L919-L931` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L614) · [Before (L919-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L919-L931)

```diff
-       const yO = QO(OO),
-         EO = OO.firstElementChild;
-       if (null === yO) return null;
-       const {
-         x: kO,
-         y: LO
-       } = (0, zO.e)(yO), nO = EO.offsetWidth / 2, dO = EO.offsetHeight / 2;
-       return {
-         left: kO - nO,
-         top: LO - dO,
-         right: kO + nO,
-         bottom: LO + dO
-       }
+       return TJ.has(DD) || bJ.has(DD)
```

#### 53. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L933` → after: `L616-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L616-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L616-L622) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L933)

```diff
-     const tO = `.TouchInventoryKey, .TouchSprintKey, ${nO.b}`;
+     let mJ = !1;
+     const KJ = 20,
+       EJ = new Map;
+     let YJ = 0,
+       MJ = 0;
+     const NJ = new Set,
+       aJ = new Set;
```

#### 54. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L936-L953` → after: `L625-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L625-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L625-L664) · [Before (L936-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L936-L953)

```diff
-       const EO = yO.map((yO => {
-         const EO = OO.ownerDocument.createElement("div");
-         return EO.className = `TouchSlotProbe TouchSlot${yO}`, {
-           slot: yO,
-           probe: EO
-         }
-       }));
-       OO.append(...EO.map((OO => {
-         let {
-           probe: yO
-         } = OO;
-         return yO
-       })));
-       try {
-         const kO = EO.map((OO => {
-           let {
- ... (2 more removed lines; see GitHub link above)
+       const FD = Object.assign(new Error(`${DD.code}: ${DD.message}`), {
+         name: "WasmClientCrash",
+         cause: null !== JD && void 0 !== JD ? JD : void 0
+       });
+       return JD instanceof Error && JD.stack && (FD.stack = JD.stack), FD
+     }
+ 
+     function HJ(DD) {
+       var JD, kD;
+       const {
+         kind: sD,
+         code: UD,
+         site: xD,
+         fatal: dD,
+         message: pD,
+         error: zD
+ ... (24 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L955-L983` → after: `L666-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L666-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L666-L695) · [Before (L955-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L955-L983)

```diff
-           return {
-             slot: yO,
-             face: QO(EO)
-           }
-         }));
-         if (kO.every((OO => {
-             let {
-               face: yO
-             } = OO;
-             return null === yO
-           }))) return null;
-         const LO = [...OO.querySelectorAll(":scope > .TouchKeyHit")].filter((OO => OO.classList.contains("BoostKey") || !yO.some((yO => OO.classList.contains(`TouchSlot${yO}`))))).map(VO),
-           nO = [...OO.ownerDocument.querySelectorAll(tO)].map(hO);
-         return function(OO, yO) {
-           const EO = [...yO],
-             kO = [],
- ... (13 more removed lines; see GitHub link above)
+           lJ((() => {
+             (jD ? console.error : console.warn)(`${vD} ${dD} ${pD} at ${zD}: ${tD}`, eD, null !== JD && void 0 !== JD ? JD : "")
+           }));
+           const yD = VJ[dD],
+             hD = null !== (UD = null !== (xD = ZJ[dD]) && void 0 !== xD ? xD : yD) && void 0 !== UD ? UD : null;
+           sD || null === hD || oJ((async () => {
+             const {
+               reportCappedWasmFailure: JD,
+               reportUncappedWasmFailure: kD,
+               reportWasmFailure: sD
+             } = await FD.e(278).then((() => FD(38157))), UD = TJ.has(dD) ? kD : void 0 === yD ? sD : JD, xD = function(DD) {
+               let {
+                 kind: JD,
+                 site: FD,
+                 fatal: kD,
+                 details: sD
+ ... (14 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L985-L990` → after: `L697-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L697-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L697-L706) · [Before (L985-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L985-L990)

```diff
-         }(kO, [...LO, ...nO].filter((OO => null !== OO)))
-       } finally {
-         for (const {
-             probe: OO
-           }
-           of EO) OO.remove()
+         }(eD, zD, jD, void 0 !== DD.countAs)), dD) {
+         var rD;
+         const JD = null !== (rD = DD.screen) && void 0 !== rD ? rD : {
+           text: (0, ND.g)(eD, !0),
+           reload: !0,
+           stillBlocked: null
+         };
+         lJ((() => {
+           LJ(JD)
+         }))
```

#### 57. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L994-L1016` → after: `L711-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L711-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L711-L717) · [Before (L994-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L994-L1016)

```diff
-     function wO(OO, yO) {
-       const [EO, zO] = (0, kO.useState)((() => (0, dO.l)(OO)));
-       return (0, kO.useLayoutEffect)((() => {
-         var EO;
-         const kO = yO.current;
-         if (!kO) return;
-         const BO = (0, dO.l)(OO),
-           QO = () => {
-             const OO = gO(kO, BO);
-             zO((yO => {
-               const EO = null !== OO && void 0 !== OO ? OO : yO.length === BO.length ? yO : BO;
-               return EO.join() === yO.join() ? yO : EO
-             }))
-           };
-         QO(), window.addEventListener("resize", QO);
-         const hO = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(QO);
- ... (7 more removed lines; see GitHub link above)
+     function oJ(DD) {
+       OJ("counts", (async () => {
+         const {
+           peekVisitSessionId: JD
+         } = await Promise.resolve().then((() => FD(1186)));
+         null !== JD() && (await DD(), mJ = !0)
+       }))
```

#### 58. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1043-L1047` → after: `L720-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L720-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L720-L723) · [Before (L1043-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1043-L1047)

```diff
-     function LO(OO) {
-       return {
-         x: (OO.left + OO.right) / 2,
-         y: (OO.top + OO.bottom) / 2
-       }
+     function gJ() {
+       Promise.all([Promise.resolve().then((() => FD(1186))), FD.e(278).then((() => FD(38157)))]).catch((DD => {
+         console.warn(`${vD} the counts' modules didn't load ahead`, DD)
+       }))
```

#### 59. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1051-L1055` → after: `L727-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L727-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/185.js#L727-L731) · [Before (L1051-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/185.js#L1051-L1055)

```diff
-       return 0 === OO.length ? null : OO.reduce(((OO, yO) => ({
-         left: Math.min(OO.left, yO.left),
-         top: Math.min(OO.top, yO.top),
-         right: Math.max(OO.right, yO.right),
-         bottom: Math.max(OO.bottom, yO.bottom)
+       NJ.has(DD.errorKind) || (NJ.add(DD.errorKind), oJ((async () => {
+         const {
+           reportClientError: JD
+         } = await Promise.resolve().then((() => FD(2522)));
+         JD(DD.errorKind, DD.error, DD.code, !0, void 0, DD.fields)
```
