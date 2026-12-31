# Changed — Bundle Modifications Report (Part 100 / 104)

- **Updated at**: `2027-01-01T00:49 JST`
- **Part**: `100 / 104` (**252** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 099](part-099.md) · [Part 101 →](part-101.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (1384 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 331. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9053-L9058` → after: `L18920-L18983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18920-L18983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L18920-L18983) · [Before (L9053-L9058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L9053-L9058)

```diff
- 
-           function Gm() {
-             try {
-               return sm()
-             } catch {
-               return null
+         }));
+       const OU = {
+           major: 4,
+           minor: 3,
+           patch: 6
+         },
+         Up = EU("$ZodType", ((UU, pU) => {
+           var aU;
+           UU ?? (UU = {}), UU._zod.def = pU, UU._zod.bag = UU._zod.bag || {}, UU._zod.version = OU;
+           const EU = [...UU._zod.def.checks ?? []];
+           UU._zod.traits.has("$ZodCheck") && EU.unshift(UU);
+           for (const cU of EU)
+             for (const pU of cU._zod.onattach) pU(UU);
+           if (0 === EU.length)(aU = UU._zod).deferred ?? (aU.deferred = []), UU._zod.deferred?.push((() => {
+             UU._zod.run = UU._zod.parse
+           }));
+ ... (48 more added lines; see GitHub link above)
```

#### 332. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9061-L9094` → after: `L18986-L19018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18986-L19018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L18986-L19018) · [Before (L9061-L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L9061-L9094)

```diff
- 
-           function fm() {
-             const mm = Ym.currentUrl.getSearchParam("trafficSource");
-             return Xm.K.includes(mm) ? mm : "other"
-           }
- 
-           function hm() {
-             const mm = Tm();
-             return !Em() && ("mobile" === mm || "tablet" === mm || "touchOnly" === (0, cm.c)() || Ym.currentUrl.hasSearchParam("mobile"))
-           }
- 
-           function Um() {
-             return Em() && (Im() || Ym.currentUrl.hasSearchParam("mobile"))
-           }
- 
-           function Nm() {
- ... (18 more removed lines; see GitHub link above)
+           MU(UU, "~standard", (() => ({
+             validate: pU => {
+               try {
+                 const aU = eU(UU, pU);
+                 return aU.success ? {
+                   value: aU.data
+                 } : {
+                   issues: aU.error?.issues
+                 }
+               } catch (aU) {
+                 return tU(UU, pU).then((UU => UU.success ? {
+                   value: UU.data
+                 } : {
+                   issues: UU.error?.issues
+                 }))
+               }
+ ... (17 more added lines; see GitHub link above)
```

#### 333. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9096-L9131` → after: `L19020-L19037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19020-L19037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19020-L19037) · [Before (L9096-L9131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L9096-L9131)

```diff
-           const pm = "bloxd" === Fm.siteUsed && "bloxd" === Fm.subsiteUsed && !Ym.currentUrl.hasSearchParam("portal"),
-             lm = pm && !Fm.isIframed,
-             Mm = {
-               useControllerSupport: !0,
-               useSocialFeatures: "coolmathgames" !== Fm.siteUsed,
-               useDiscord: "coolmathgames" !== Fm.siteUsed,
-               usePartnerLinks: pm,
-               useForceRotateForceFullscreenOverlay: "crazygames" !== Fm.siteUsed && "minijuegos" !== Fm.subsiteUsed && "coolmathgames" !== Fm.siteUsed && "msnPlay" !== Fm.siteUsed && "desktopMicrosoftStore" !== Fm.siteUsed && !(0, Fm.isDiscordClient)(),
-               useLogin: "coolmathgames" !== Fm.siteUsed && (0, Fm.isFirebaseEnabled)(),
-               useRecaptcha: !Om.g.recaptchaDisabled && !(0, Fm.isDiscordClient)(),
-               useTurnstile: !Om.g.turnstileDisabled && !(0, Fm.isDiscordClient)() && "mobileIos" !== Fm.siteUsed && !bm.c,
-               canChangeName: "coolmathgames" !== Fm.siteUsed,
-               canUseInviteLinks: ("bloxd" === Fm.siteUsed || "crazygames" === Fm.siteUsed) && !(0, Fm.isDiscordClient)(),
-               canUseFriendLinks: "bloxd" === Fm.siteUsed && "bloxd" === Fm.subsiteUsed && !(0, Fm.isDiscordClient)(),
-               canUsePartyLinks: ("bloxd" === Fm.siteUsed && "bloxd" === Fm.subsiteUsed || wm() || "crazygames" === Fm.siteUsed) && !(0, Fm.isDiscordClient)(),
-               canSeePlayerWrittenText: "coolmathgames" !== Fm.siteUsed,
- ... (20 more removed lines; see GitHub link above)
+         }));
+       const ap = EU("$ZodNumber", ((UU, pU) => {
+           Up.init(UU, pU), UU._zod.pattern = UU._zod.bag.pattern ?? JU, UU._zod.parse = (aU, EU) => {
+             if (pU.coerce) try {
+               aU.value = Number(aU.value)
+             } catch (dU) {}
+             const cU = aU.value;
+             if ("number" === typeof cU && !Number.isNaN(cU) && Number.isFinite(cU)) return aU;
+             const XU = "number" === typeof cU ? Number.isNaN(cU) ? "NaN" : Number.isFinite(cU) ? void 0 : "Infinity" : void 0;
+             return aU.issues.push({
+               expected: "number",
+               code: "invalid_type",
+               input: cU,
+               inst: UU,
+               ...XU ? {
+                 received: XU
+ ... (2 more added lines; see GitHub link above)
```

#### 334. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9133-L9135` → after: `L19039-L19051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19039-L19051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19039-L19051) · [Before (L9133-L9135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L9133-L9135)

```diff
- 
-           function zm() {
-             return "mobile" !== rm() && "arm" === ax() ? 2 : 1
+         })),
+         Ep = EU("$ZodBoolean", ((UU, pU) => {
+           Up.init(UU, pU), UU._zod.pattern = yU, UU._zod.parse = (aU, EU) => {
+             if (pU.coerce) try {
+               aU.value = Boolean(aU.value)
+             } catch (XU) {}
+             const cU = aU.value;
+             return "boolean" === typeof cU || aU.issues.push({
+               expected: "boolean",
+               code: "invalid_type",
+               input: cU,
+               inst: UU
+             }), aU
```

#### 335. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9137-L9142` → after: `L19053-L19152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19053-L19152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19053-L19152) · [Before (L9137-L9142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L9137-L9142)

```diff
-           let Lm = null;
- 
-           function Cm() {
-             if (Nm()) {
-               const mm = (0, Dm.u)();
-               return void 0 === mm ? "not_probed" : (0, Vm.c)(mm)
+         })),
+         cp = EU("$ZodUnknown", ((UU, pU) => {
+           Up.init(UU, pU), UU._zod.parse = UU => UU
+         })),
+         Xp = EU("$ZodNever", ((UU, pU) => {
+           Up.init(UU, pU), UU._zod.parse = (pU, aU) => (pU.issues.push({
+             expected: "never",
+             code: "invalid_type",
+             input: pU.value,
+             inst: UU
+           }), pU)
+         }));
+ 
+       function dp(UU, pU, aU) {
+         UU.issues.length && pU.issues.push(...FU(aU, UU.issues)), pU.value[aU] = UU.value
+       }
+ ... (84 more added lines; see GitHub link above)
```

#### 336. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9144-L9182` → after: `L19154-L19231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19154-L19231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19154-L19231) · [Before (L9144-L9182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L9144-L9182)

```diff
-             return Lm ??= (0, Vm.c)((0, Dm.y)()), Lm
-           }
- 
-           function Rm() {
-             return !0 === navigator.webdriver
-           }
- 
-           function Hm() {
-             return navigator.userAgent.includes("Windows NT 10")
-           }
- 
-           function mx() {
-             return "Blink" === Pm().getEngineName()
-           }
- 
-           function xx() {
- ... (23 more removed lines; see GitHub link above)
+           })
+         }
+         const EU = DU((() => hp(pU)));
+         MU(UU._zod, "propValues", (() => {
+           const UU = pU.shape,
+             aU = {};
+           for (const pU in UU) {
+             const EU = UU[pU]._zod;
+             if (EU.values) {
+               aU[pU] ?? (aU[pU] = new Set);
+               for (const UU of EU.values) aU[pU].add(UU)
+             }
+           }
+           return aU
+         }));
+         const cU = CU,
+ ... (62 more added lines; see GitHub link above)
```

#### 337. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9186-L9194` → after: `L19234-L19298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19234-L19298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19234-L19298) · [Before (L9186-L9194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L9186-L9194)

```diff
- 
-           function Ox(mm) {
-             let xm = mm;
-             const Qm = [...xm.matchAll(/\(([^)]+)\)/g)];
-             if (Qm.length > 0) {
-               xm = Qm[Qm.length - 1][1].trim()
-             }
-             xm = xm.toLowerCase();
-             const am = ["inc.", "open source technology center", "electronics co., ltd.", "/x.org", "technologies inc.", "corporation"];
+           return dU ? Promise.all(HU).then((pU => Ap(pU, cU, UU, XU))) : Ap(HU, cU, UU, XU)
+         }
+       }));
+       const Mp = EU("$ZodDiscriminatedUnion", ((UU, pU) => {
+         pU.inclusive = !1, np.init(UU, pU);
+         const aU = UU._zod.parse;
+         MU(UU._zod, "propValues", (() => {
+           const UU = {};
+           for (const aU of pU.options) {
+             const EU = aU._zod.propValues;
+             if (!EU || 0 === Object.keys(EU).length) throw new Error(`Invalid discriminated union option at index "${pU.options.indexOf(aU)}"`);
+             for (const [pU, aU] of Object.entries(EU)) {
+               UU[pU] || (UU[pU] = new Set);
+               for (const EU of aU) UU[pU].add(EU)
+             }
+           }
+ ... (49 more added lines; see GitHub link above)
```

#### 338. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9196-L9199` → after: `L19300-L19352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19300-L19352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19300-L19352) · [Before (L9196-L9199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L9196-L9199)

```diff
-               if (xm.endsWith(Xm)) {
-                 xm = xm.slice(0, -Xm.length).trimEnd();
-                 break
-               } return "imagination technologies" !== xm && "imagination" !== xm && "img-tec" !== xm || (xm = "powervr"), "nouveau" === xm && (xm = "nvidia"), "ati" !== xm && "ati technologies" !== xm || (xm = "amd"), "freedreno" === xm && (xm = "qualcomm"), "0x344c5250" === xm & … [truncated]
+               if ("string" === typeof UU || "number" === typeof UU || "symbol" === typeof UU) {
+                 HU.add("number" === typeof UU ? UU.toString() : UU);
+                 const dU = pU.valueType._zod.run({
+                   value: cU[UU],
+                   issues: []
+                 }, EU);
+                 dU instanceof Promise ? XU.push(dU.then((pU => {
+                   pU.issues.length && aU.issues.push(...FU(UU, pU.issues)), aU.value[UU] = pU.value
+                 }))) : (dU.issues.length && aU.issues.push(...FU(UU, dU.issues)), aU.value[UU] = dU.value)
+               } let sU;
+             for (const UU in cU) HU.has(UU) || (sU = sU ?? [], sU.push(UU));
+             sU && sU.length > 0 && aU.issues.push({
+               code: "unrecognized_keys",
+               input: cU,
+               inst: UU,
+               keys: sU
+ ... (37 more added lines; see GitHub link above)
```

#### 339. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9201-L9203` → after: `L19354-L19368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19354-L19368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19354-L19368) · [Before (L9201-L9203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L9201-L9203)

```diff
- 
-           function nx() {
-             return "gpu" in navigator
+           return XU.length ? Promise.all(XU).then((() => aU)) : aU
+         }
+       }));
+       const Vp = EU("$ZodEnum", ((UU, pU) => {
+           Up.init(UU, pU);
+           const aU = sU(pU.entries),
+             EU = new Set(aU);
+           UU._zod.values = EU, UU._zod.pattern = new RegExp(`^(${aU.filter((UU=>TU.has(typeof UU))).map((UU=>"string"===typeof UU?fU(UU):UU.toString())).join("|")})$`), UU._zod.parse = (pU, cU) => {
+             const XU = pU.value;
+             return EU.has(XU) || pU.issues.push({
+               code: "invalid_value",
+               values: aU,
+               input: XU,
+               inst: UU
+             }), pU
```

#### 340. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9205-L9264` → after: `L19370-L19445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19370-L19445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19370-L19445) · [Before (L9205-L9264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L9205-L9264)

```diff
-           let gx = null;
- 
-           function Yx() {
-             return gx ??= async function() {
-               const mm = navigator.gpu;
-               if (!mm) return "no_webgpu_api";
-               const xm = await (0, Km.M)(mm);
-               if ("string" === typeof xm) return xm;
-               const {
-                 adapter: Qm
-               } = xm, am = (0, Km.g)(Qm);
-               return ym.f.setItem(Km.W, am), (0, em.d)(am), ym.f.setItem(Km.V, (0, Km.y)(Qm)), "usable"
-             }().catch((mm => (console.error("WebGPU adapter request failed.", mm), "adapter_error"))).then((mm => ("usable" !== mm && (gx = null), mm))), gx
-           }
-           async function vx() {
-             return "usable" === await Yx()
- ... (44 more removed lines; see GitHub link above)
+         })),
+         bp = EU("$ZodLiteral", ((UU, pU) => {
+           if (Up.init(UU, pU), 0 === pU.values.length) throw new Error("Cannot create literal schema with no valid values");
+           const aU = new Set(pU.values);
+           UU._zod.values = aU, UU._zod.pattern = new RegExp(`^(${pU.values.map((UU=>"string"===typeof UU?fU(UU):UU?fU(UU.toString()):String(UU))).join("|")})$`), UU._zod.parse = (EU, cU) => {
+             const XU = EU.value;
+             return aU.has(XU) || EU.issues.push({
+               code: "invalid_value",
+               values: pU.values,
+               input: XU,
+               inst: UU
+             }), EU
+           }
+         })),
+         Cp = EU("$ZodTransform", ((UU, pU) => {
+           Up.init(UU, pU), UU._zod.parse = (aU, EU) => {
+ ... (60 more added lines; see GitHub link above)
```

#### 341. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9266-L9267` → after: `L19447-L19800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19447-L19800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19447-L19800) · [Before (L9266-L9267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L9266-L9267)

```diff
-               ex = Qm(906).shouldUseUkPrivacyPolicy;
-             im = yx(Fm.siteUsed) + "_" + yx(Fm.subsiteUsed) + "_" + (ex() ? "eu-gdpr" : "non-eu") + "_secure=" + window.isSecureContext
+               input: UU.value
+             }), UU.issues = []), UU)
+           }
+         })),
+         Rp = EU("$ZodPipe", ((UU, pU) => {
+           Up.init(UU, pU), MU(UU._zod, "values", (() => pU.in._zod.values)), MU(UU._zod, "optin", (() => pU.in._zod.optin)), MU(UU._zod, "optout", (() => pU.out._zod.optout)), MU(UU._zod, "propValues", (() => pU.in._zod.propValues)), UU._zod.parse = (UU, aU) => {
+             if ("backward" === aU.direction) {
+               const EU = pU.out._zod.run(UU, aU);
+               return EU instanceof Promise ? EU.then((UU => Fp(UU, pU.in, aU))) : Fp(EU, pU.in, aU)
+             }
+             const EU = pU.in._zod.run(UU, aU);
+             return EU instanceof Promise ? EU.then((UU => Fp(UU, pU.out, aU))) : Fp(EU, pU.out, aU)
+           }
+         }));
+ 
+       function Fp(UU, pU, aU) {
+ ... (338 more added lines; see GitHub link above)
```

#### 342. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9269-L9280` → after: `L19802-L21105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19802-L21105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L19802-L21105) · [Before (L9269-L9280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L9269-L9280)

```diff
-         }, , , , , , , function(mm) {
-           mm.exports = function(mm) {
-             var xm = {};
- 
-             function Qm(am) {
-               if (xm[am]) return xm[am].exports;
-               var Xm = xm[am] = {
-                 i: am,
-                 l: !1,
-                 exports: {}
-               };
-               return mm[am].call(Xm.exports, Xm, Xm.exports, Qm), Xm.l = !0, Xm.exports
+         })
+       }
+       const Ra = EU("ZodMiniCatch", ((UU, pU) => {
+         lp.init(UU, pU), ep.init(UU, pU)
+       }));
+ 
+       function Fa(UU, pU) {
+         return new Ra({
+           type: "catch",
+           innerType: UU,
+           catchValue: "function" === typeof pU ? pU : () => pU
+         })
+       }
+       const Pa = EU("ZodMiniPipe", ((UU, pU) => {
+         Rp.init(UU, pU), ep.init(UU, pU)
+       }));
+ ... (1288 more added lines; see GitHub link above)
```

#### 343. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9282-L9303` → after: `L21107-L21148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21107-L21148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L21107-L21148) · [Before (L9282-L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L9282-L9303)

```diff
-             return Qm.m = mm, Qm.c = xm, Qm.d = function(mm, xm, am) {
-               Qm.o(mm, xm) || Object.defineProperty(mm, xm, {
-                 enumerable: !0,
-                 get: am
-               })
-             }, Qm.r = function(mm) {
-               "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(mm, Symbol.toStringTag, {
-                 value: "Module"
-               }), Object.defineProperty(mm, "__esModule", {
-                 value: !0
-               })
-             }, Qm.t = function(mm, xm) {
-               if (1 & xm && (mm = Qm(mm)), 8 & xm) return mm;
-               if (4 & xm && "object" == typeof mm && mm && mm.__esModule) return mm;
-               var am = Object.create(null);
-               if (Qm.r(am), Object.defineProperty(am, "default", {
- ... (6 more removed lines; see GitHub link above)
+             return !EU && cU && (rU = cU), cU || !EU && rU
+           },
+           lU = function(UU, pU) {
+             if (WU(UU)) return UU.clone();
+             var aU = "object" == typeof pU ? pU : {};
+             return aU.date = UU, aU.args = arguments, new FU(aU)
+           },
+           RU = CU;
+         RU.l = qU, RU.i = WU, RU.w = function(UU, pU) {
+           return lU(UU, {
+             locale: pU.$L,
+             utc: pU.$u,
+             x: pU.$x,
+             $offset: pU.$offset
+           })
+         };
+ ... (26 more added lines; see GitHub link above)
```

#### 344. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9305-L9552` → after: `L21150-L21171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21150-L21171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L21150-L21171) · [Before (L9305-L9552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L9305-L9552)

```diff
-             }, Qm.n = function(mm) {
-               var xm = mm && mm.__esModule ? function() {
-                 return mm.default
-               } : function() {
-                 return mm
-               };
-               return Qm.d(xm, "a", xm), xm
-             }, Qm.o = function(mm, xm) {
-               return Object.prototype.hasOwnProperty.call(mm, xm)
-             }, Qm.p = "", Qm(Qm.s = 90)
-           }({
-             17: function(mm, xm, Qm) {
-               xm.__esModule = !0, xm.default = void 0;
-               var am = Qm(18),
-                 Xm = function() {
-                   function mm() {}
- ... (232 more removed lines; see GitHub link above)
+             }, bU.isValid = function() {
+               return !(this.$d.toString() === nU)
+             }, bU.isSame = function(UU, pU) {
+               var aU = lU(UU);
+               return this.startOf(pU) <= aU && aU <= this.endOf(pU)
+             }, bU.isAfter = function(UU, pU) {
+               return lU(UU) < this.startOf(pU)
+             }, bU.isBefore = function(UU, pU) {
+               return this.endOf(pU) < lU(UU)
+             }, bU.$g = function(UU, pU, aU) {
+               return RU.u(UU) ? this[pU] : this.set(aU, UU)
+             }, bU.unix = function() {
+               return Math.floor(this.valueOf() / 1e3)
+             }, bU.valueOf = function() {
+               return this.$d.getTime()
+             }, bU.startOf = function(UU, pU) {
+ ... (6 more added lines; see GitHub link above)
```

#### 345. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9554-L9753` → after: `L21173-L21174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21173-L21174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L21173-L21174) · [Before (L9554-L9753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L9554-L9753)

```diff
-                 Om = Qm(18);
- 
-               function nm(mm, xm) {
-                 for (var Qm = 0; Qm < xm.length; Qm++) {
-                   var am = xm[Qm];
-                   am.enumerable = am.enumerable || !1, am.configurable = !0, "value" in am && (am.writable = !0), Object.defineProperty(mm, am.key, am)
-                 }
-               }
-               var gm = function() {
-                 function mm() {}
-                 var xm, Qm, am;
-                 return mm.getParser = function(mm, xm) {
-                   if (void 0 === xm && (xm = !1), "string" != typeof mm) throw new Error("UserAgent should be a string");
-                   return new Xm.default(mm, xm)
-                 }, mm.parse = function(mm) {
-                   return new Xm.default(mm).getResult()
- ... (184 more removed lines; see GitHub link above)
+                 MU = function(UU, pU) {
+                   return RU.w(aU.toDate()[UU].apply(aU.toDate("s"), (EU ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(pU)), aU)
```

#### 346. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9755-L10153` → after: `L21176-L21247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21176-L21247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L21176-L21247) · [Before (L9755-L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L9755-L10153)

```diff
-                 Om = /version\/(\d+(\.?_?\d+)+)/i,
-                 nm = [{
-                   test: [/googlebot/i],
-                   describe: function(mm) {
-                     var xm = {
-                         name: "Googlebot"
-                       },
-                       Qm = Xm.default.getFirstMatch(/googlebot\/(\d+(\.\d+))/i, mm) || Xm.default.getFirstMatch(Om, mm);
-                     return Qm && (xm.version = Qm), xm
-                   }
-                 }, {
-                   test: [/opera/i],
-                   describe: function(mm) {
-                     var xm = {
-                         name: "Opera"
-                       },
- ... (383 more removed lines; see GitHub link above)
+                 KU = this.$W,
+                 VU = this.$M,
+                 bU = this.$D,
+                 CU = "set" + (this.$u ? "UTC" : "");
+               switch (DU) {
+                 case vU:
+                   return EU ? nU(1, 0) : nU(31, 11);
+                 case hU:
+                   return EU ? nU(1, VU) : nU(0, VU + 1);
+                 case sU:
+                   var rU = this.$locale().weekStart || 0,
+                     TU = (KU < rU ? KU + 7 : KU) - rU;
+                   return nU(EU ? bU - TU : bU + (6 - TU), VU);
+                 case HU:
+                 case AU:
+                   return MU(CU + "Hours", 0);
+ ... (56 more added lines; see GitHub link above)
```

#### 347. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10155-L10294` → after: `L21249-L21250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21249-L21250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L21249-L21250) · [Before (L10155-L10294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10155-L10294)

```diff
-                 Om = Qm(18),
-                 nm = [{
-                   test: [/Roku\/DVP/],
-                   describe: function(mm) {
-                     var xm = Xm.default.getFirstMatch(/Roku\/DVP-(\d+\.\d+)/i, mm);
-                     return {
-                       name: Om.OS_MAP.Roku,
-                       version: xm
-                     }
-                   }
-                 }, {
-                   test: [/windows phone/i],
-                   describe: function(mm) {
-                     var xm = Xm.default.getFirstMatch(/windows phone (?:os)?\s?(\d+(\.\d+)*)/i, mm);
-                     return {
-                       name: Om.OS_MAP.WindowsPhone,
- ... (124 more removed lines; see GitHub link above)
+                 AU = function(UU) {
+                   return RU.s(XU % 12 || 12, UU, "0")
```

#### 348. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10296-L10385` → after: `L21252-L21306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21252-L21306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L21252-L21306) · [Before (L10296-L10385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10296-L10385)

```diff
-                 Om = Qm(18),
-                 nm = [{
-                   test: [/googlebot/i],
-                   describe: function() {
-                     return {
-                       type: "bot",
-                       vendor: "Google"
-                     }
-                   }
-                 }, {
-                   test: [/huawei/i],
-                   describe: function(mm) {
-                     var xm = Xm.default.getFirstMatch(/(can-l01)/i, mm) && "Nova",
-                       Qm = {
-                         type: Om.PLATFORMS_MAP.mobile,
-                         vendor: "Huawei"
- ... (74 more removed lines; see GitHub link above)
+                 MU = DU || function(UU, pU, aU) {
+                   var EU = UU < 12 ? "AM" : "PM";
+                   return aU ? EU.toLowerCase() : EU
+                 };
+               return EU.replace(KU, (function(UU, EU) {
+                 return EU || function(UU) {
+                   switch (UU) {
+                     case "YY":
+                       return String(pU.$y).slice(-2);
+                     case "YYYY":
+                       return RU.s(pU.$y, 4, "0");
+                     case "M":
+                       return HU + 1;
+                     case "MM":
+                       return RU.s(HU + 1, 2, "0");
+                     case "MMM":
+ ... (39 more added lines; see GitHub link above)
```

#### 349. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10387-L10489` → after: `L21308-L21509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21308-L21509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L21308-L21509) · [Before (L10387-L10489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10387-L10489)

```diff
-                 }, {
-                   test: [/[^-]mobi/i],
-                   describe: function() {
-                     return {
-                       type: Om.PLATFORMS_MAP.mobile
-                     }
-                   }
-                 }, {
-                   test: function(mm) {
-                     return "blackberry" === mm.getBrowserName(!0)
-                   },
-                   describe: function() {
-                     return {
-                       type: Om.PLATFORMS_MAP.mobile,
-                       vendor: "BlackBerry"
-                     }
- ... (87 more removed lines; see GitHub link above)
+                   return null
+                 }(UU) || cU.replace(":", "")
+               }))
+             }, bU.utcOffset = function() {
+               return 15 * -Math.round(this.$d.getTimezoneOffset() / 15)
+             }, bU.diff = function(EU, AU, nU) {
+               var MU, KU = this,
+                 VU = RU.p(AU),
+                 bU = lU(EU),
+                 CU = (bU.utcOffset() - this.utcOffset()) * pU,
+                 rU = this - bU,
+                 TU = function() {
+                   return RU.m(KU, bU)
+                 };
+               switch (VU) {
+                 case vU:
+ ... (186 more added lines; see GitHub link above)
```

#### 350. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10491-L10619` → after: `L21511-L21549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21511-L21549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L21511-L21549) · [Before (L10491-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10491-L10619)

```diff
-             95: function(mm, xm, Qm) {
-               xm.__esModule = !0, xm.default = void 0;
-               var am, Xm = (am = Qm(17)) && am.__esModule ? am : {
-                   default: am
-                 },
-                 Om = Qm(18),
-                 nm = [{
-                   test: function(mm) {
-                     return "microsoft edge" === mm.getBrowserName(!0)
-                   },
-                   describe: function(mm) {
-                     if (/\sedg\//i.test(mm)) return {
-                       name: Om.ENGINE_MAP.Blink
-                     };
-                     var xm = Xm.default.getFirstMatch(/edge\/(\d+(\.?_?\d+)+)/i, mm);
-                     return {
- ... (113 more removed lines; see GitHub link above)
+             HU = function(pU, aU) {
+               for (var EU = dU(pU, aU), XU = [], HU = 0; HU < EU.length; HU += 1) {
+                 var sU = EU[HU],
+                   hU = sU.type,
+                   DU = sU.value,
+                   vU = UU[hU];
+                 vU >= 0 && (XU[vU] = parseInt(DU, 10))
+               }
+               var AU = XU[3],
+                 nU = 24 === AU ? 0 : AU,
+                 MU = XU[0] + "-" + XU[1] + "-" + XU[2] + " " + nU + ":" + XU[4] + ":" + XU[5] + ":000",
+                 KU = +pU;
+               return (cU.utc(MU).valueOf() - (KU -= KU % 1e3)) / 6e4
+             },
+             sU = EU.prototype;
+           sU.tz = function(UU, pU) {
+ ... (23 more added lines; see GitHub link above)
```

#### 351. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10621-L10628` → after: `L21551-L21768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21551-L21768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L21551-L21768) · [Before (L10621-L10628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10621-L10628)

```diff
-               const Om = Xm.toString(),
-                 nm = am.pathname + (Om ? `?${Om}` : "") + am.hash;
-               return this.mergedDestinations.size >= 500 && this.mergedDestinations.clear(), this.mergedDestinations.set(mm, nm), nm
-             }
-             getParsedUrl() {
-               const mm = window.location.href;
-               return null !== this.parsedUrl && mm === this.parsedHref || (this.parsedHref = mm, this.parsedUrl = new URL(mm), this.mergedDestinations.clear()), this.parsedUrl
-             }
+             return aU && aU.value
+           };
+           var hU = sU.startOf;
+           sU.startOf = function(UU, pU) {
+             if (!this.$x || !this.$x.$timezone) return hU.call(this, UU, pU);
+             var aU = cU(this.format("YYYY-MM-DD HH:mm:ss:SSS"), {
+               locale: this.$L
+             });
+             return hU.call(aU, UU, pU).tz(this.$x.$timezone, !0)
+           }, cU.tz = function(UU, pU, aU) {
+             var EU = aU && pU,
+               dU = aU || pU || XU,
+               sU = HU(+cU(), dU);
+             if ("string" != typeof UU) return cU(UU).tz(dU);
+             var hU = function(UU, pU, aU) {
+                 var EU = UU - 60 * pU * 1e3,
+ ... (202 more added lines; see GitHub link above)
```

#### 352. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10631-L10647` → after: `L23363-L23910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23363-L23910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L23363-L23910) · [Before (L10631-L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10631-L10647)

```diff
-             function cm(mm, xm) {
-               const Qm = Km();
-               return cm = function(xm, am) {
-                 let Xm = Qm[xm -= 388];
-                 if (void 0 === cm.IijTeA) {
-                   cm.TgIWQA = function(mm) {
-                     let xm = "",
-                       Qm = "";
-                     for (let am, Xm, Om = 0, nm = 0; Xm = mm.charAt(nm++); ~Xm && (am = Om % 4 ? 64 * am + Xm : Xm, Om++ % 4) ? xm += String.fromCharCode(255 & am >> (-2 * Om & 6)) : 0) Xm = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Xm);
-                     for (let am = 0, Xm = xm.length; am < Xm; am++) Qm += "%" + ("00" + xm.charCodeAt(am).toString(16)).slice(-2);
-                     return decodeURIComponent(Qm)
-                   }, mm = arguments, cm.IijTeA = !0
-                 }
-                 const Om = xm + Qm[0],
-                   nm = mm[Om];
-                 return nm ? Xm = nm : (Xm = cm.TgIWQA(Xm), mm[Om] = Xm), Xm
- ... (1 more removed lines; see GitHub link above)
+             const cU = pU instanceof RegExp ? `strings matching ${String(pU)}` : `values from ${pU.join(", ")}`;
+             this.fail(`${UU} must be a list of ${EU} to ${aU} distinct ${cU}`)
+           }
+         }
+         range(UU) {
+           const pU = this.fields[UU];
+           if (void 0 === pU) return;
+           const aU = UU => void 0 === UU || "number" === typeof UU && Number.isFinite(UU);
+           if (cU(pU) && Object.keys(pU).every((UU => "min" === UU || "max" === UU)) && aU(pU.min) && aU(pU.max) && !(pU.min > pU.max)) return hU({
+             min: pU.min,
+             max: pU.max
+           });
+           this.fail(`${UU} must be {min?, max?}, numbers with min no more than max`)
+         }
+         object(UU) {
+           var pU;
+ ... (532 more added lines; see GitHub link above)
```

#### 353. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10649-L10654` → after: `L23912-L23938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23912-L23938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L23912-L23938) · [Before (L10649-L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10649-L10654)

```diff
- 
-             function Km() {
-               const mm = ["mJbUrLPlDMO", "oxz4EK5sEq", "odrRuxfsENu", "nhLfCfzcAG", "mtC2ntm2ywnOCfLs", "nJeXndyZD3fxA3jr", "nZuZnty0z3Dzwuvs", "odmYmdLUq0PkBKO", "mtyXoti3n1z1ENziDG", "nhjOCvn2ta", "mtC4nZq5q0v2DvLI", "ntG1mZC1sfnOBMjh"];
-               return (Km = function() {
-                 return mm
-               })()
+           }
+           settle() {
+             this.conflicting = null;
+             const UU = this.page.stored();
+             return null === UU ? Promise.resolve() : this.keep(UU)
+           }
+           keep(UU) {
+             var pU, aU;
+             return null !== UU && UU.accountId === (null === (pU = this.conflicting) || void 0 === pU ? void 0 : pU.accountId) && (null === (aU = this.page.stored()) || void 0 === aU ? void 0 : aU.accountId) === UU.accountId && (this.conflicting = null), this.wanted = UU, this.ch … [truncated]
+           }
+           sync() {
+             return this.lastStore = this.lastStore.then((() => this.store())), this.lastStore
+           }
+           async store() {
+             const UU = this.wanted;
+             if (!(void 0 === UU || "known" !== this.state() || this.switchedOff && null !== UU)) {
+ ... (11 more added lines; see GitHub link above)
```

#### 354. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10656-L10699` → after: `L23940-L24078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23940-L24078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L23940-L24078) · [Before (L10656-L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10656-L10699)

```diff
-             window.addEventListener("message", (function(mm) {
-                 var xm, Qm;
-                 "string" === typeof(null === (xm = mm.data) || void 0 === xm ? void 0 : xm.type) && "updateSearchParam" === (null === (Qm = mm.data) || void 0 === Qm ? void 0 : Qm.type) && (console.log(`Adding search param ${mm.data.name} with value ${mm.data.value}`), Ym.setSear … [truncated]
-               })),
-               function(mm) {
-                 const xm = cm,
-                   Qm = mm();
-                 for (;;) try {
-                   if (183486 === parseInt(xm(393)) / 1 * (parseInt(xm(398)) / 2) + parseInt(xm(388)) / 3 * (-parseInt(xm(392)) / 4) + parseInt(xm(394)) / 5 + parseInt(xm(397)) / 6 * (parseInt(xm(390)) / 7) + parseInt(xm(399)) / 8 * (-parseInt(xm(396)) / 9) + parseInt(xm(395)) / 1 … [truncated]
-                   Qm.push(Qm.shift())
-                 } catch (am) {
-                   Qm.push(Qm.shift())
-                 }
-               }(Km), (() => {
-                 let mm = Object.prototype.__defineGetter__,
-                   xm = Object.prototype.__defineSetter__;
- ... (28 more removed lines; see GitHub link above)
+           }
+           holds(UU) {
+             const pU = this.held;
+             return void 0 === pU || null === UU || null === pU ? pU === UU : pU.token === UU.token && pU.fromRecovery === UU.fromRecovery && pU.accountId === UU.accountId
+           }
+           take(UU) {
+             this.read = !0, this.held = UU;
+             const pU = null === UU ? null : this.page.idOf(UU.token);
+             null !== UU && null === pU && console.warn("The app's guest token backup holds a token that doesn't decode, so the page starts a new guest");
+             const aU = null === UU || null === pU ? null : {
+                 ...UU,
+                 accountId: pU
+               },
+               EU = this.page.stored();
+             return null !== aU && (null !== EU && EU.accountId !== aU.accountId ? (this.conflicting = aU, console.warn("The app's guest token backup holds another account's token than the page's guest, which it keeps"), !1) : (sU.g.removeItem(DU), null === EU && (this.page.restor … [truncated]
+           }
+ ... (123 more added lines; see GitHub link above)
```

#### 355. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10701` → after: `L24080-L24307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24080-L24307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L24080-L24307) · [Before (L10701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10701)

```diff
-           function cm(mm, xm) {
+       function HU(UU, pU) {
+         return new Promise((aU => {
+           if (pU.aborted) return void aU();
+           const EU = () => {
+               cU.stop(), pU.removeEventListener("abort", EU), aU()
+             },
+             cU = new XU(UU, EU);
+           pU.addEventListener("abort", EU, {
+             once: !0
+           })
+         }))
+       }
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => HU,
+         h: () => cU,
+ ... (212 more added lines; see GitHub link above)
```

#### 356. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10703` → after: `L24309-L24311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24309-L24311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L24309-L24311) · [Before (L10703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10703)

```diff
-             return !(null === (Qm = (0, gm.b)(am.c, mm)) || void 0 === Qm || !Qm.showWorldsInsteadOfCustomLobbies) && (0, Xm.q)(xm)
+             null === (pU = TU) || void 0 === pU || pU.delete(UU), sU.delete(UU), queueMicrotask((() => {
+               0 === sU.size && null !== CU && (CU(), CU = null)
+             }))
```

#### 357. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10706-L10713` → after: `L24316-L24738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24316-L24738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L24316-L24738) · [Before (L10706-L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10706-L10713)

```diff
-           function Km(mm, xm, Qm) {
-             let am = mm;
-             am = cm(mm, xm) ? bm : Fm(mm);
-             let Xm = `/play/${encodeURIComponent(am)}`;
-             const Om = new URLSearchParams;
-             (0, Ym.F)(xm) || Om.set("lobby", xm), (0, Ym.F)(xm) || (0, Ym.F)(Qm) || Om.set("vm", Qm);
-             const nm = Om.toString();
-             return nm && (Xm += `?${nm}`), Xm
+       function BU() {
+         const [UU, pU] = (0, EU.useState)((() => ZU(uU)));
+         return (0, EU.useEffect)((() => {
+           const UU = () => {
+             pU((UU => {
+               const pU = ZU(uU);
+               return pU[0] === UU[0] && pU[1] === UU[1] ? UU : pU
+             }))
+           };
+           return bU ??= xU(FU), MU.add(UU), () => {
+             var pU;
+             (MU.delete(UU), 0 === MU.size) && (null === (pU = bU) || void 0 === pU || pU(), bU = null)
+           }
+         }), []), UU
+       }
+ 
+ ... (407 more added lines; see GitHub link above)
```

#### 358. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10715-L10721` → after: `L24740-L24950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24740-L24950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L24740-L24950) · [Before (L10715-L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10715-L10721)

```diff
-           const ym = "review";
- 
-           function em(mm, xm) {
-             const Qm = new URL(mm, Om.c);
-             Qm.searchParams.delete(ym);
-             const am = encodeURIComponent(xm).replaceAll("%2C", ",");
-             return `${Qm.pathname}${""===Qm.search?"?":`${Qm.search}&`}${ym}=${am}`
+         }
+         const XU = await pU.activityDiscordContextWithin(3e4);
+         return null === XU ? {
+           next: "joinByName"
+         } : {
+           next: "joinWithContext",
+           discordContext: XU
+         }
+       }
+ 
+       function nU(UU, pU) {
+         return null !== pU ? XU.n.lobbyNameOf(pU) : XU.k.lobbyNameOf(UU)
+       }
+ 
+       function MU(UU, pU) {
+         var aU, EU;
+ ... (195 more added lines; see GitHub link above)
```

#### 359. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10724-L10737` → after: `L24957-L24959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24957-L24959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L24957-L24959) · [Before (L10724-L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10724-L10737)

```diff
-           function Fm(mm) {
-             var xm, Qm;
-             const Xm = null === (xm = (0, gm.b)(am.c, mm)) || void 0 === xm ? void 0 : xm.urlGameName;
-             if (Xm) return Xm;
-             const Om = (0, nm.qb)(mm),
-               Ym = null === (Qm = (0, gm.b)(am.c, Om)) || void 0 === Qm ? void 0 : Qm.urlGameNameWithoutVariation;
-             return Ym ? `${Ym}${mm.slice(Om.length)}` : mm
-           }
-           const bm = "worlds",
-             Vm = [
-               ["99nights", "ninetyNineNights"],
-               [bm, "classic"]
-             ];
-           let Dm = null;
+       function kU() {
+         return yU(), xU
+       }
```

#### 360. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10739` → after: `L24961-L25090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24961-L25090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L24961-L25090) · [Before (L10739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10739)

```diff
-           function um(mm) {
+       function oU() {
+         if (null !== ZU && null !== xU) {
+           const UU = xU;
+           ZU = ZU.filter((pU => pU !== UU)), xU = null
+         }
+       }
+ 
+       function gU(UU, pU) {
+         const aU = rp(UU.snapshot),
+           EU = UU.visible ? UU.beatAt : pU,
+           {
+             pageAgeS: cU
+           } = UU.snapshot;
+         return {
+           at: EU,
+           client: UU.client,
+ ... (114 more added lines; see GitHub link above)
```

#### 361. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10741-L10788` → after: `L25092-L25129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25092-L25129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L25092-L25129) · [Before (L10741-L10788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10741-L10788)

```diff
-             const Qm = mm;
-             return (0, Xm.t)(Qm) ? Qm : null !== (xm = function() {
-               if (!Dm) {
-                 Dm = new Map(Vm.map((mm => {
-                   let [xm, Qm] = mm;
-                   return [xm.toLowerCase(), Qm]
-                 })));
-                 for (const mm of Object.keys(am.c)) Dm.set(mm.toLowerCase(), mm), Dm.set(Fm(mm).toLowerCase(), mm)
-               }
-               return Dm
-             }().get(mm.toLowerCase())) && void 0 !== xm ? xm : Qm
-           }
-         }, , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => gx,
-             d: () => ex,
- ... (32 more removed lines; see GitHub link above)
+             (null === (XU = cU.data) || void 0 === XU ? void 0 : XU.alive) === UU && (clearTimeout(EU), aU.close(), pU(!0))
+           }, aU.postMessage({
+             ask: UU
+           })
+         }))
+       }
+ 
+       function Kp() {
+         PU || (PU = !0, document.addEventListener("visibilitychange", bp), window.addEventListener("pagehide", (() => {
+           FU = !0, Vp()
+         })), window.addEventListener("pageshow", (UU => {
+           FU = !1, UU.persisted && null !== fU && (Fp(), bp())
+         })))
+       }
+ 
+       function Vp() {
+ ... (22 more added lines; see GitHub link above)
```

#### 362. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10790-L10801` → after: `L25131-L25847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25131-L25847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L25131-L25847) · [Before (L10790-L10801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10790-L10801)

```diff
-           var Dm = Qm(512),
-             um = Qm(515),
-             Pm = Qm(519),
-             tm = Qm(527),
-             Jm = Qm(529),
-             Am = Qm(533);
-           const Zm = {
-             type: "Lucky Block",
-             title: "game:luckyBedwars",
-             description: "Open lucky blocks, upgrade your gear and break enemy beds. Last team standing wins!",
-             smallPicture: "lucky_bedwars_thumbnail_small",
-             largePicture: "lucky_bedwars_thumbnail_large",
+         if (HU.j.setItem(DU, aU)) {
+           if (UU.appCopy) {
+             var EU;
+             UU.hiddenAt = aU.visible ? null : null !== (EU = UU.hiddenAt) && void 0 !== EU ? EU : aU.beatAt;
+             const cU = {
+               ...aU,
+               visit: pU,
+               hiddenAt: UU.hiddenAt
+             };
+             HU.g.setItem(AU, cU) || (UU.appCopy = !1, HU.g.removeItem(AU))
+           }
+         } else QU()
+       }
+ 
+       function Cp() {
+         return null === fU || "home" === fU.client ? null : rp(fp(fU))
+ ... (701 more added lines; see GitHub link above)
```

#### 363. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10804-L10845` → after: `L25850-L25854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25850-L25854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L25850-L25854) · [Before (L10804-L10845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10804-L10845)

```diff
-               type: "newMap",
-               dateAdded: new Date("2026-11-04T12:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-           };
-           var km = Qm(538),
-             om = Qm(542),
-             Sm = Qm(546),
-             Tm = Qm(552),
-             rm = Qm(559),
-             dm = Qm(561),
-             sm = Qm(565),
-             Gm = Qm(567),
-             fm = Qm(575),
- ... (26 more removed lines; see GitHub link above)
+               type: "popular"
+             }]
+           },
+           classic_creative: {
+             thumbnailUseLongRatio: !0,
```

#### 364. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10847-L10851` → after: `L25856-L26006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25856-L26006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L25856-L26006) · [Before (L10847-L10851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10847-L10851)

```diff
-               type: "updated",
-               dateAdded: new Date("2026-10-29T12:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: []
+               type: "popular"
+             }]
+           },
+           greenville: {
+             thumbnailUseLongRatio: !0
+           }
+         }
+       }
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => EU
+       });
+       const EU = {
+         title: "bloxd.io",
+         availableGameNamesWithVariation: {
+           topGameGroup: [
+ ... (135 more added lines; see GitHub link above)
```

#### 365. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L10853-L11547` → after: `L26008-L26146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26008-L26146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L26008-L26146) · [Before (L10853-L11547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L10853-L11547)

```diff
-           var xx = Qm(683),
-             Qx = Qm(687),
-             ax = Qm(692);
-           var Xx = Qm(701);
-           const Ox = ["classic_survival", "classic", "classic_creative", "classic_creativeFlat"],
-             nx = "game:sandbox",
-             gx = {
-               parkour: nm.d,
-               fishing: gm.e,
-               flagCapture: {
-                 type: "Duels",
-                 title: "Capture The Flag",
-                 description: "Get the flag and return it to your base. First to 3 wins!",
-                 smallPicture: "ctf_image-compressed",
-                 largePicture: "ctf_image-compressed",
-                 thumbnailUseLongRatio: !1,
- ... (679 more removed lines; see GitHub link above)
+         for (const EU of Object.values(UU.availableGameNamesWithVariation)) EU && aU(EU);
+         return pU
+       }
+ 
+       function cU(UU) {
+         var pU;
+         return [...EU(UU), ...null !== (pU = UU.openGamesOffHomePage) && void 0 !== pU ? pU : []]
+       }
+       aU.d(pU, {
+         e: () => EU,
+         f: () => cU
+       })
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => sU,
+         h: () => cU,
+ ... (123 more added lines; see GitHub link above)
```

#### 366. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11549-L11620` → after: `L26148-L26207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26148-L26207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L26148-L26207) · [Before (L11549-L11620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11549-L11620)

```diff
-             Yx = {
-               brainrotBedwars: {
-                 type: "Arena",
-                 title: "Brainrot BedWars",
-                 description: "Collect Brainrots, defend your bed and break enemy beds. Last team standing wins!",
-                 smallPicture: "brainrot_bedwars_thumbnail_small",
-                 largePicture: "brainrot_bedwars_thumbnail_large",
-                 urlGameNameWithoutVariation: "brainrot-bedwars",
-                 thumbnailUseLongRatio: !0,
-                 badges: [],
-                 useRejoinLastLobbyButton: !1,
-                 canCreateCustomLobbies: !1,
-                 disableActiveUserAnalytics: !0,
-                 canCreatePublicRequestedLobbyName: !1,
-                 additionalMetaTags: []
-               }
- ... (56 more removed lines; see GitHub link above)
+             prizeGoals: [{
+               board: "wins",
+               target: 3,
+               labelKey: "gameEvents:halloween2026WinsGoal"
+             }, {
+               board: "treats_collected",
+               target: 2e3,
+               labelKey: "gameEvents:halloween2026TreatsGoal"
+             }]
+           },
+           christmas2026: {
+             gameName: "secretSanta",
+             startsAt: new Date("2026-12-02T00:00:00Z"),
+             endsAt: EU,
+             titleKey: "gameEvents:christmas2026Title",
+             prizePack: "christmas2026",
+ ... (44 more added lines; see GitHub link above)
```

#### 367. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11623-L11626` → after: `L26399-L26401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26399-L26401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L26399-L26401) · [Before (L11623-L11626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11623-L11626)

```diff
-           function ex(mm) {
-             var xm, Qm;
-             return null === (xm = null === (Qm = yx(mm)) || void 0 === Qm ? void 0 : Qm.canCreateCustomLobbies) || void 0 === xm || xm
-           }
+       function vU(UU) {
+         (0, dU.c)(UU) && DU.close()
+       }
```

#### 368. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11628-L11640` → after: `L26403-L26405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26403-L26405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L26403-L26405) · [Before (L11628-L11640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11628-L11640)

```diff
-           function Fx(mm) {
-             var xm, Qm;
-             return null !== (xm = null === (Qm = yx(mm)) || void 0 === Qm ? void 0 : Qm.shaderPackPolicy) && void 0 !== xm ? xm : "strict"
-           }
-         }, , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => Xm,
-             e: () => nm,
-             f: () => Dm,
-             i: () => Om
-           });
-           var am = Qm(121);
-           const Xm = !1;
+       function AU() {
+         return (0, XU.o)(["menuStack"]).menuStack
+       }
```

#### 369. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11642-L11643` → after: `L26407-L26926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26407-L26926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L26407-L26926) · [Before (L11642-L11643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11642-L11643)

```diff
-           function Om() {
-             return !1
+       function nU(UU) {
+         const [pU, aU] = (0, cU.useState)((() => UU(DU.stack()))), EU = (0, cU.useRef)(pU);
+         return (0, cU.useEffect)((() => {
+           const pU = () => {
+               const pU = UU(DU.stack());
+               pU !== EU.current && (EU.current = pU, aU(pU))
+             },
+             cU = HU.n.subscribe("appManagerUpdated|menuStack", pU);
+           return pU(), () => {
+             HU.n.unsubscribe(cU)
+           }
+         }), [UU]), pU
+       }
+ 
+       function MU() {
+         return (0, sU.h)(AU())
+ ... (504 more added lines; see GitHub link above)
```

#### 370. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11645-L11650` → after: `L26928-L26940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26928-L26940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L26928-L26940) · [Before (L11645-L11650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11645-L11650)

```diff
- 
-           function nm() {
-             {
-               if ("undefined" === typeof window) return !1;
-               const mm = window.location.hostname;
-               return mm.includes("preprod") || mm.includes(am.e)
+           if (aU === Number.POSITIVE_INFINITY) return void UU.then(HU, sU);
+           const hU = new WU;
+           dU = XU.setTimeout.call(void 0, (() => {
+             if (EU) try {
+               HU(EU())
+             } catch (pU) {
+               sU(pU)
+             } else "function" === typeof UU.cancel && UU.cancel(), !1 === cU ? HU() : cU instanceof Error ? sU(cU) : (hU.message = cU ?? `Promise timed out after ${aU} milliseconds`, sU(hU))
+           }), aU), (async () => {
+             try {
+               HU(await UU)
+             } catch (pU) {
+               sU(pU)
```

#### 371. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11652-L11670` → after: `L26942-L26963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26942-L26963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L26942-L26963) · [Before (L11652-L11670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11652-L11670)

```diff
-           }
-           const gm = [8, 11, 15, 16, 17, 18, 19],
-             Ym = [];
-           for (let um = 0; um <= 30; um++) gm.includes(um) || Ym.push(10 * um);
-           const cm = Ym;
-           cm.filter((mm => 0 !== mm));
-           const Km = function(mm) {
-               if (void 0 === mm || "" === mm) return 0;
-               const xm = Number(mm);
-               if (!cm.includes(xm)) throw new Error(`Invalid port offset "${mm}". Must be one of: ${cm.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
-               return xm
-             }("0"),
-             ym = 4500;
- 
-           function em(mm, xm) {
-             const Qm = {};
- ... (3 more removed lines; see GitHub link above)
+           })()
+         })).finally((() => {
+           HU.clear()
+         }));
+         return HU.clear = () => {
+           XU.clearTimeout.call(void 0, dU), dU = void 0
+         }, HU
+       }
+ 
+       function PU(UU, pU, aU) {
+         let EU = 0,
+           cU = UU.length;
+         for (; cU > 0;) {
+           const XU = Math.trunc(cU / 2);
+           let dU = EU + XU;
+           aU(UU[dU], pU) <= 0 ? (EU = ++dU, cU -= XU + 1) : cU = XU
+ ... (6 more added lines; see GitHub link above)
```

#### 372. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11672-L11736` → after: `L26965-L27128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26965-L27128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L26965-L27128) · [Before (L11672-L11736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11672-L11736)

```diff
-               1: 6585,
-               2: 6586,
-               3: 6587
-             },
-             bm = {
-               1: 6585,
-               2: 6586,
-               3: 6587,
-               4: 6588,
-               5: 6589,
-               6: 6590,
-               7: 6591,
-               8: 6592,
-               9: 6593,
-               10: 6594,
-               11: 6595,
- ... (49 more removed lines; see GitHub link above)
+             priority: (pU = {
+               priority: 0,
+               ...pU
+             }).priority,
+             run: UU
+           };
+           if (this.size && this.#UU[this.size - 1].priority >= pU.priority) return void this.#UU.push(aU);
+           const EU = PU(this.#UU, aU, ((UU, pU) => pU.priority - UU.priority));
+           this.#UU.splice(EU, 0, aU)
+         }
+         dequeue() {
+           const UU = this.#UU.shift();
+           return UU?.run
+         }
+         filter(UU) {
+           return this.#UU.filter((pU => pU.priority === UU.priority)).map((UU => UU.run))
+ ... (148 more added lines; see GitHub link above)
```

#### 373. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11738-L11773` → after: `L27130-L27325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27130-L27325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L27130-L27325) · [Before (L11738-L11773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11738-L11773)

```diff
-           const Dm = function(mm) {
-             const xm = nm() ? Fm : bm;
-             return {
-               indexServerPort: ym + mm,
-               staticServerPort: ym + mm,
-               staticServerNginxPort: ym + mm - 1e3,
-               matchmakingServerPort: 6522 + mm,
-               matchmakingServerNginxPort: 5522 + mm,
-               socialServerPorts: em(xm, mm),
-               socialServerNginxPorts: em(Vm, mm),
-               localDynamoDbPort: 8e3 + mm
-             }
-           }(Km)
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => Om,
- ... (20 more removed lines; see GitHub link above)
+             this.on(UU, EU)
+           }))
+         }
+         get size() {
+           return this.#UU.size
+         }
+         sizeBy(UU) {
+           return this.#UU.filter(UU).length
+         }
+         get pending() {
+           return this.#DU
+         }
+         get isPaused() {
+           return this.#AU
+         }
+       }
+ ... (180 more added lines; see GitHub link above)
```

#### 374. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11775-L11778` → after: `L27327-L27353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27327-L27353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L27327-L27353) · [Before (L11775-L11778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11775-L11778)

```diff
- 
-           function nm(mm, xm) {
-             const Qm = Om();
-             for (const am in mm) xm(am) && (Qm[am] = mm[am]);
+           if (!0 !== await gU.NotificationProvider.showPromptPopup({
+               title: "accountDeletion:deleteNowTitle",
+               subtitle: "accountDeletion:deleteNowWarning",
+               textOpts: {
+                 title: {
+                   playerName: pU
+                 }
+               },
+               confirmText: "auth:deleteAccount",
+               cancelText: "general:cancel",
+               tone: "destructive",
+               typedConfirm: (0, pp.G)(OU.f.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
+                 playerName: pU
+               })
+             }).getResult()) continue;
+           const cU = await Wp("/index/account-deletion/delete-now", UU.restoreToken);
+ ... (11 more added lines; see GitHub link above)
```

#### 375. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11781-L11811` → after: `L27645-L27657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27645-L27657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L27645-L27657) · [Before (L11781-L11811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11781-L11811)

```diff
-           Qm.d(xm, {
-             b: () => Xm,
-             c: () => am,
-             d: () => Om,
-             f: () => nm
-           })
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => bm,
-             c: () => Om,
-             f: () => Pm,
-             g: () => cm,
-             i: () => gm,
-             j: () => nm,
-             l: () => um,
-             p: () => em,
- ... (15 more removed lines; see GitHub link above)
+         }
+         end(UU) {
+           null === this.startedAtMs || this.ended || (this.stop(), "signin_failed" === UU || this.reported || this.sends > 1 ? this.report(UU) : Math.random() < .01 && this.report("signin_answered_1in100"))
+         }
+         stop() {
+           var UU;
+           this.ended = !0, null === (UU = this.countdown) || void 0 === UU || UU.stop(), window.removeEventListener("pagehide", this.onPageHide, {
+             capture: !0
+           })
+         }
+         report(UU) {
+           this.reported = !0;
+           try {
```

#### 376. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11813-L11821` → after: `L27659-L27858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27659-L27858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L27659-L27858) · [Before (L11813-L11821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11813-L11821)

```diff
-             return null !== (xm = null === mm || void 0 === mm ? void 0 : mm.startsWith(am.e)) && void 0 !== xm && xm
-           }
- 
-           function ym(mm) {
-             return mm && Km(mm) && mm.split("|")[1] || null
-           }
- 
-           function em(mm) {
-             return ym((0, Xm.ob)(mm))
+             if (this.visit = null !== (pU = (0, Ma.x)()) && void 0 !== pU ? pU : this.visit, null === this.visit) return;
+             const aU = "signin_answered" === UU || "signin_answered_1in100" === UU,
+               EU = this.answering && !aU ? "last_unfinished" : this.last;
+             (0, Ha.reportClientAnalyticsEvent)({
+               type: "milestone",
+               milestone: "guest_sign_in_wait",
+               durationMs: (0, sa.d)(performance.now() - this.startedAtMs, Xa.Bb),
+               elementValue: `${UU}:${EU}:${Va(this.sends)}`,
+               ...(0, da.d)()
+             }, this.visit)
+           } catch (aU) {
+             console.warn("Failed to report the guest sign-in's wait:", aU)
+           }
+         }
+       };
+       var ra = aU(2430),
+ ... (184 more added lines; see GitHub link above)
```

#### 377. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11823-L11825` → after: `L27860-L27927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27860-L27927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L27860-L27927) · [Before (L11823-L11825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11823-L11825)

```diff
- 
-           function Fm(mm, xm) {
-             return xm && xm !== Om ? `${am.e}|${mm}|${xm}` : `${am.e}|${mm}`
+         }
+         logInLate(UU, pU) {
+           return this.logInSilently(UU, pU, {
+             showUpdating: !1,
+             shouldProceed: pU => {
+               const aU = !(0, Pa.l)() && Na(pU);
+               return aU || console.log(`Dropping a late ${UU} sign-in`), aU
+             }
+           })
+         }
+         offerSwitch(UU, pU, aU) {
+           lp.e.set({
+             gameAccountSwitchPrompt: {
+               userContextType: UU,
+               name: aU,
+               confirm: async () => {
+ ... (52 more added lines; see GitHub link above)
```

#### 378. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11827-L11829` → after: `L27929-L28060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27929-L28060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L27929-L28060) · [Before (L11827-L11829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11827-L11829)

```diff
- 
-           function bm(mm, xm) {
-             return `classic_${Fm(mm,xm)}`
+         }))
+       }
+       let ka = function(UU) {
+         return UU[UU.LOGIN = 0] = "LOGIN", UU[UU.LINK = 1] = "LINK", UU
+       }({});
+ 
+       function oa(UU) {
+         var pU;
+         return UU["3PSIDMC"] ? null === (pU = (0, EU.d)(UU["3PSIDMC"])) || void 0 === pU ? void 0 : pU.x : null
+       }
+       let ga = null;
+       async function ma(UU) {
+         const pU = aE.whenWanted(UU),
+           aU = UU.captchaPostLoginWait();
+         await Promise.race([pU, (0, NU.c)("recaptcha_at_join_v1", {
+           maxAgeMs: 3e4
+ ... (116 more added lines; see GitHub link above)
```

#### 379. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11831-L11833` → after: `L28062-L28074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28062-L28074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L28062-L28074) · [Before (L11831-L11833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11831-L11833)

```diff
- 
-           function Vm(mm) {
-             return bm(mm)
+           this.hadFreshCodeAtBoot = !(0, eU.f)(UU, Date.now()), this.hadAccountCodeAtBoot = (0, eU.c)(UU), Rp.c || (0, eU.l)() && (this.hadFreshCodeAtBoot || (0, jU.f)()) || uU.e.preload()
+         }
+         async getTrafficCode(UU, pU) {
+           var aU;
+           const EU = this.getCacheKey(UU);
+           let cU = null !== (aU = this.cache[EU]) && void 0 !== aU ? aU : null;
+           if (null === cU) {
+             const aU = UE.create(UU, pU);
+             cU = aU, this.cache[EU] = aU, aU.getTrafficCode().then((() => {
+               this.onCacheUpdated()
+             }), (() => {
+               this.cache[EU] === aU && delete this.cache[EU]
+             }))
```

#### 380. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11835-L11837` → after: `L28076-L28107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28076-L28107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L28076-L28107) · [Before (L11835-L11837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11835-L11837)

```diff
- 
-           function Dm(mm) {
-             return "string" === typeof mm && Ym.test(mm)
+           return await cU.doOneTimeCleanupIfStale((() => {
+             delete this.cache[EU], this.onCacheUpdated()
+           })), this.cache[EU] !== cU ? this.getTrafficCode(UU, "refetch") : await cU.getTrafficCode()
+         }
+         signalFor(UU, pU) {
+           const aU = this.getCacheKey(pU);
+           let EU = UU.get(aU);
+           return void 0 === EU && (EU = pE(), UU.set(aU, EU)), EU
+         }
+         whenWanted(UU) {
+           return this.signalFor(this.wanted, UU).promise
+         }
+         markWanted(UU) {
+           this.signalFor(this.wanted, UU).resolve()
+         }
+         isWanted(UU) {
+ ... (16 more added lines; see GitHub link above)
```

#### 381. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11839-L11845` → after: `L28109-L28824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28109-L28824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L28109-L28824) · [Before (L11839-L11845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11839-L11845)

```diff
- 
-           function um(mm) {
-             let xm = mm;
-             if (mm.startsWith("classic_")) {
-               const Qm = (0, Xm.ob)(mm);
-               if (!Qm) return null;
-               xm = Qm
+           BU.g.setItem(this.storageKey, JSON.stringify(UU))
+         }
+         async invalidate(UU) {
+           var pU;
+           const aU = this.getCacheKey(UU);
+           null !== (null !== (pU = this.cache[aU]) && void 0 !== pU ? pU : null) && (delete this.cache[aU], this.onCacheUpdated())
+         }
+       };
+       let EE = null;
+ 
+       function cE() {
+         var UU, pU;
+         return null !== (UU = null === (pU = EE) || void 0 === pU ? void 0 : pU[1]) && void 0 !== UU ? UU : null
+       }
+ 
+       function XE(UU) {
+ ... (700 more added lines; see GitHub link above)
```

#### 382. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11950-L11951` → after: `L28827-L29172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28827-L29172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L28827-L29172) · [Before (L11950-L11951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11950-L11951)

```diff
- 
-           function bm(mm) {
+         })
+       }
+       async function BE(UU, pU) {
+         const aU = await yU.bloxdSdkManager.firebase();
+         if (null === aU) throw new Error("Firebase SDK is not available.");
+         const EU = await (0, kU.d)(aU, UU, pU, (aU => {
+           const EU = "string" === typeof(null === aU || void 0 === aU ? void 0 : aU.code) && (null === aU || void 0 === aU ? void 0 : aU.code.startsWith("auth/"));
+           let cU, XU, dU = pU || !(0, Xp.isMobileApp)(),
+             HU = "failed",
+             sU = !0;
+           return EU ? "auth/popup-closed-by-user" === aU.code || "auth/cancelled-popup-request" === aU.code ? (dU = !1, cU = aU.code, HU = "sign_in_closed") : (cU = (0, aa.p)(aU.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === aU.code ? HU = "popup_blocke … [truncated]
+             forceSignOut: sU,
+             showPopup: dU,
+             failure: HU,
+             providerCode: XU
+           })
+ ... (330 more added lines; see GitHub link above)
```

#### 383. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11953-L11957` → after: `L29174-L29178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29174-L29178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L29174-L29178) · [Before (L11953-L11957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11953-L11957)

```diff
-             ! function(mm) {
-               mm[mm.M = 1e3] = "M", mm[mm.CM = 900] = "CM", mm[mm.D = 500] = "D", mm[mm.CD = 400] = "CD", mm[mm.C = 100] = "C", mm[mm.XC = 90] = "XC", mm[mm.L = 50] = "L", mm[mm.XL = 40] = "XL", mm[mm.X = 10] = "X", mm[mm.IX = 9] = "IX", mm[mm.V = 5] = "V", mm[mm.IV = 4] = "IV",  … [truncated]
-             }(xm || (xm = {}));
-             let Qm, am = "";
-             if (mm < 0) console.error("Bad number to convertNumberToRomanNumeral", mm);
+             if (cU === wE.json) nU = async () => {
+               var pU;
+               const aU = (0, Mp.i)(UU, await hU(), sU, EU);
+               return null === (pU = EU.onRequest) || void 0 === pU || pU.call(EU, aU), aU
+             };
```

#### 384. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11959-L11964` → after: `L29180-L29200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29180-L29200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L29180-L29200) · [Before (L11959-L11964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11959-L11964)

```diff
-               if (0 === mm) return "N";
-               if (!(mm > 3999)) {
-                 for (Qm in xm)
-                   if (isNaN(Number(Qm)))
-                     for (; mm >= Number(xm[Qm]);) am += Qm, mm -= Number(xm[Qm]);
-                 return am
+               const {
+                 encodeBinaryMessageWithMetricsCookies: pU
+               } = await aU.e(217).then((() => aU(11336))), EU = pU(await hU()).toString("base64");
+               nU = () => (0, Mp.e)(UU, EU, sU)
+             }
+             const MU = EU.retries > 0 ? await AU.send(nU) : await nU();
+             if (MU.ok) {
+               const UU = wE[XU];
+               return await MU[UU]()
+             }
+             if (401 === MU.status && vU) DU = !0, HU = null;
+             else {
+               if (420 === MU.status) {
+                 Up.e.schedule();
+                 const UU = (0, pp.G)(OU.f.get().getCurrentLanguageCode(), "general:updatedReloading");
+                 return new dU.c(MU.status, UU, UU, null)
+ ... (5 more added lines; see GitHub link above)
```

#### 385. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11969-L11971` → after: `L29239-L29588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29239-L29588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L29239-L29588) · [Before (L11969-L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11969-L11971)

```diff
- 
-           function Vm(mm) {
-             return (mm < 10 ? "0" : "") + mm
+           if (pU.constructor === RegExp) return pU.source === aU.source && pU.flags === aU.flags;
+           if (pU.valueOf !== Object.prototype.valueOf) return pU.valueOf() === aU.valueOf();
+           if (pU.toString !== Object.prototype.toString) return pU.toString() === aU.toString();
+           if ((EU = (XU = Object.keys(pU)).length) !== Object.keys(aU).length) return !1;
+           for (cU = EU; 0 !== cU--;)
+             if (!Object.prototype.hasOwnProperty.call(aU, XU[cU])) return !1;
+           for (cU = EU; 0 !== cU--;) {
+             var dU = XU[cU];
+             if (!UU(pU[dU], aU[dU])) return !1
+           }
+           return !0
+         }
+         return pU !== pU && aU !== aU
+       }
+     }, , , , , , , , UU => {
+       var pU = Object.prototype.hasOwnProperty,
+ ... (334 more added lines; see GitHub link above)
```

#### 386. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11973` → after: `L29590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L29590) · [Before (L11973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11973)

```diff
-           let Dm = !1;
+         }
```

#### 387. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11975-L11977` → after: `L29592-L29595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29592-L29595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L29592-L29595) · [Before (L11975-L11977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11975-L11977)

```diff
-           function um(mm) {
-             return mm.charAt(0).toUpperCase() + mm.slice(1).toLowerCase()
-           }
+         function DU() {
+           var UU;
+           null === (UU = HU) || void 0 === UU || UU.markStarted(), HU = null
+         }
```

#### 388. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11979-L11981` → after: `L29597-L29617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29597-L29617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L29597-L29617) · [Before (L11979-L11981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11979-L11981)

```diff
-           function Pm(mm) {
-             return mm.charAt(0).toUpperCase() + mm.slice(1)
-           }
+         function vU(UU) {
+           const pU = EU();
+           UU(), pU && !EU() ? XU() : !pU && EU() && cU()
+         }
+         return {
+           install: function(pU) {
+             let {
+               timers: aU,
+               listeners: HU,
+               isCalledFromRecaptcha: vU,
+               frames: AU,
+               isAppElement: nU
+             } = pU;
+             if (UU) return;
+             UU = !0;
+             const MU = aU.setInterval.bind(aU),
+ ... (5 more added lines; see GitHub link above)
```

#### 389. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11983-L11985` → after: `L29619-L29639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29619-L29639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L29619-L29639) · [Before (L11983-L11985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11983-L11985)

```diff
-           function tm(mm) {
-             return mm.split(" ").map(((mm, xm) => 0 === xm ? mm.toLowerCase() : um(mm))).join("")
-           }
+             function TU(UU) {
+               let pU = rU.get(UU);
+               return void 0 === pU && (pU = vU(), rU.set(UU, pU)), pU
+             }
+             aU.setInterval = function(UU, pU) {
+               for (var cU = arguments.length, XU = new Array(cU > 2 ? cU - 2 : 0), dU = 2; dU < cU; dU++) XU[dU - 2] = arguments[dU];
+               return "function" === typeof UU && vU() ? MU((() => {
+                 EU() || UU.apply(aU, XU)
+               }), pU) : MU(UU, pU, ...XU)
+             };
+             const fU = new Map;
+             aU.requestAnimationFrame = UU => {
+               if (!EU() || "function" !== typeof UU || !TU(UU)) return KU(UU);
+               const pU = KU((aU => {
+                 EU() ? fU.set(pU, UU) : UU(aU)
+               }));
+ ... (5 more added lines; see GitHub link above)
```

#### 390. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11987-L11989` → after: `L29641-L29643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29641-L29643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L29641-L29643) · [Before (L11987-L11989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11987-L11989)

```diff
-           function Jm(mm) {
-             return "object" === typeof mm && null !== mm && "translationKey" in mm && "string" === typeof mm.translationKey ? mm.translationKey : null
-           }
+             function qU(UU, pU) {
+               return ("function" === typeof pU || "object" === typeof pU && null !== pU) && hU.test(UU)
+             }
```

#### 391. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11991-L12008` → after: `L29645-L29647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29645-L29647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L29645-L29647) · [Before (L11991-L12008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L11991-L12008)

```diff
-           function Am(mm, xm) {
-             var Qm;
-             return null !== (Qm = Jm(xm)) && void 0 !== Qm ? Qm : `item:${tm(mm)}`
-           }
- 
-           function Zm(mm) {
-             return tm(function(mm) {
-               return mm.replace(/-/g, " ")
-             }(mm))
-           }
- 
-           function km(mm) {
-             return mm.split(" ").map((mm => mm.toLowerCase())).join("_")
-           }
- 
-           function om(mm) {
- ... (2 more removed lines; see GitHub link above)
+             function lU(UU, pU) {
+               if (qU(UU, pU)) return WU.get(pU)
+             }
```

#### 392. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12010-L12014` → after: `L29649-L29651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29649-L29651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L29649-L29651) · [Before (L12010-L12014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12010-L12014)

```diff
-           function Sm(mm) {
-             return {
-               str: mm,
-               style: {
-                 color: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tx.serverUiText
+             function RU(UU) {
+               return function(pU) {
+                 EU() || ("function" === typeof UU ? UU.call(this, pU) : UU.handleEvent(pU))
```

#### 393. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12017-L12071` → after: `L29654-L29662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29654-L29662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L29654-L29662) · [Before (L12017-L12071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12017-L12071)

```diff
-           }
- 
-           function Tm() {
-             return "cart-shopping"
-           }
-           Dm = Dm && !1;
-           const rm = ["Yellow", "White", "Red", "Purple", "Pink", "Orange", "Magenta", "Lime", "Light Gray", "Light Blue", "Green", "Gray", "Cyan", "Brown", "Blue", "Black"];
-           rm.map((mm => `${mm} Torch`));
- 
-           function dm(mm) {
-             var xm;
-             return "rock" === mm.heldToolType ? mm.harvestLevel > (null !== (xm = mm.heldToolLevel) && void 0 !== xm ? xm : 0) : "rock" === mm.blockHarvestType && 0 !== mm.blockHarvestLevel
-           }
-           const sm = ["Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", ...am.n.map((mm => `${mm} Spade`))],
-             Gm = ["Maple Wood Planks", "Aspen Wood Planks", "Plum Wood Planks", "Jungle Wood Planks", "Pine Wood Planks", "Cedar Wood Planks", "Palm Wood Planks", "Pear Wood Planks", "Cherry Wood Planks", "Spectral Wood Planks", "Mango Wood Planks"],
-             fm = ["Maple Log", "Aspen Log", "Plum Log", "Jungle Log", "Pine Log", "Cedar Log", "Palm Log", "Pear Log", "Cherry Log", "Spectral Log", "Mango Log"].concat(["Barkless Maple Log", "Barkless Aspen Log", "Barkless Plum Log", "Barkless Jungle Log", "Barkless Pine Log", " … [truncated]
- ... (39 more removed lines; see GitHub link above)
+             HU.addEventListener = function(UU, pU, aU) {
+               var EU;
+               let cU;
+               qU(UU, pU) && (cU = WU.get(pU), void 0 === cU && !nU(this) && TU(pU) && (cU = RU(pU), WU.set(pU, cU), PU())), bU.call(this, UU, null !== (EU = cU) && void 0 !== EU ? EU : pU, aU)
+             }, HU.removeEventListener = function(UU, pU, aU) {
+               var EU;
+               CU.call(this, UU, null !== (EU = lU(UU, pU)) && void 0 !== EU ? EU : pU, aU)
+             };
+             let FU = !1;
```

#### 394. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12073-L12082` → after: `L29664-L29669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29664-L29669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L29664-L29669) · [Before (L12073-L12082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12073-L12082)

```diff
-           function qm(mm) {
-             if (null === mm) return 0;
-             if ("" === mm.trim() || isNaN(mm)) return null;
-             for (let Qm = 0; Qm < mm.length; Qm++)
-               if ("Ee+-".includes(mm.at(Qm))) return null;
-             const xm = Number(mm);
-             return Number.isInteger(xm) && xm >= 0 && xm < 1e16 ? xm : null
-           }
-           const zm = 21,
-             Lm = /^[A-Za-z0-9_-]{21}$/;
+             function PU() {
+               DU(), EU() && !FU && (FU = !0, setTimeout((() => {
+                 FU = !1, EU() && AU.detach()
+               }), 0))
+             }
+             let IU = null;
```

#### 395. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12084-L12085` → after: `L29671-L29711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29671-L29711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L29671-L29711) · [Before (L12084-L12085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12084-L12085)

```diff
-           function Cm(mm) {
-             return !!mm && mm.length === zm && Lm.test(mm)
+             function ZU() {
+               null !== IU && (clearTimeout(IU), IU = null)
+             }
+             dU = () => {
+               ZU(), AU.reattach() && sU()
+             }, cU = () => {
+               ZU(), AU.detach()
+             }, XU = () => {
+               for (const UU of fU.keys()) KU((pU => {
+                 const aU = fU.get(UU);
+                 void 0 === aU || EU() || (fU.delete(UU), aU(pU))
+               }));
+               null === IU && (IU = setTimeout(dU, 3e3))
+             }
+           },
+           setQuiet: UU => {
+ ... (25 more added lines; see GitHub link above)
```

#### 396. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12087-L12092` → after: `L29713-L30487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29713-L30487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L29713-L30487) · [Before (L12087-L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12087-L12092)

```diff
-           const Rm = ["Today", "This week", "All Time"];
- 
-           function Hm(mm) {
-             let xm = 2166136261;
-             for (let Qm = 0; Qm < mm.length; Qm++) xm ^= mm.charCodeAt(Qm), xm = Math.imul(xm, 16777619);
-             return (xm >>> 0).toString(36)
+         }
+       }();
+       const KU = window.recaptchaQuieter;
+       let VU = null;
+ 
+       function bU() {
+         if (null === VU) {
+           const UU = document.getElementById("root");
+           KU.install({
+             timers: window,
+             listeners: EventTarget.prototype,
+             isCalledFromRecaptcha: nU,
+             frames: vU(document),
+             isAppElement: pU => null !== UU && pU instanceof Node && UU.contains(pU)
+           }), VU = new Promise(((UU, pU) => {
+             window.onRecaptchaLoaded = UU, (0, cU.d)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${MU}`, {}, !1).catch((UU => {
+ ... (759 more added lines; see GitHub link above)
```

#### 397. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12094-L12095` → after: `L30489-L30726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30489-L30726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L30489-L30726) · [Before (L12094-L12095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12094-L12095)

```diff
- 
-           function mx(mm) {
+           return this.MA.isPreprod ? cU.f.discordPreprodId : cU.f.discordProductionId
+         }
+         getDiscordEmojiId() {
+           return hU ? "1329514793236955187" : "1329515631804022864"
+         }
+       }({
+         isPreprod: (0, sU.e)(),
+         client: {
+           throughDiscordProxy: (0, DU.isThroughDiscordProxy)()
+         },
+         urls: {
+           productionIndexUrl: () => window.location.origin
+         }
+       })
+     }, , , , (UU, pU, aU) => {
+       aU.d(pU, {
+ ... (222 more added lines; see GitHub link above)
```

#### 398. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12097-L12101` → after: `L30728-L31199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30728-L31199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L30728-L31199) · [Before (L12097-L12101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12097-L12101)

```diff
-             return function(mm) {
-               return "object" === typeof mm && null !== mm && !Array.isArray(mm) && "content" in mm
-             }(mm) ? {
-               content: mm.content,
-               showBackground: null === (xm = mm.showBackground) || void 0 === xm || xm
+             null === (aU = pU) || void 0 === aU || aU.addFrame(UU)
+           },
+           EU = UU => {
+             var aU;
+             null === (aU = pU) || void 0 === aU || aU.addTask(UU)
+           },
+           cU = WU.e ? (0, fU.g)("long-animation-frame", aU) : null,
+           XU = null === cU ? null : (0, fU.g)("longtask", EU);
+         return null !== cU && (pU = new PU(UU, null !== XU)), (dU, HU) => {
+           var sU;
+           const hU = performance.now(),
+             DU = lU;
+           null === (sU = pU) || void 0 === sU || sU.end(hU), setTimeout((() => {
+             var sU, vU;
+             null === cU || void 0 === cU || cU.takeRecords().forEach(aU), null === cU || void 0 === cU || cU.disconnect(), null === XU || void 0 === XU || XU.takeRecords().forEach(EU), null === XU || void 0 === XU || XU.disconnect(), (0, MU.r)({
+               trigger: dU,
+ ... (456 more added lines; see GitHub link above)
```

#### 399. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12103-L12104` → after: `L31201-L31202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31201-L31202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L31201-L31202) · [Before (L12103-L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12103-L12104)

```diff
-               content: null !== mm && void 0 !== mm ? mm : "",
-               showBackground: !0
+               value: UU,
+               found: !1
```

#### 400. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12106-L12140` → after: `L31204-L31231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31204-L31231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L31204-L31231) · [Before (L12106-L12140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12106-L12140)

```diff
-           }
- 
-           function xx(mm) {
-             return 0 === mm.length
-           }
- 
-           function Qx(mm) {
-             return mm.length > 0 ? mm[(xm = mm, Math.floor(Math.random() * xm.length))] : void 0;
-             var xm
-           }
- 
-           function ax(mm) {
-             return Kx.fastATan2(mm[0], mm[2])
-           }
- 
-           function Xx(mm) {
- ... (19 more removed lines; see GitHub link above)
+           },
+           {
+             value: XU,
+             found: dU
+           } = cU(pU);
+         if (!dU) return console.error(`Missing translation key: ${pU}`), [pU];
+         const HU = /\{{([A-Za-z0-9]+)}}/gm,
+           sU = /\$t\(([^$()]+)\)/gm,
+           hU = /^\$duration\((\d{1,15})\)$/,
+           DU = aU => (0, MU.bb)(qU(UU, pU), Number(aU)),
+           AU = UU => {
+             let pU, EU = UU;
+             for (; null !== (pU = HU.exec(UU));) {
+               var XU;
+               const UU = pU[1],
+                 dU = String(null !== (XU = null === aU || void 0 === aU ? void 0 : aU[UU]) && void 0 !== XU ? XU : ""),
+ ... (12 more added lines; see GitHub link above)
```

#### 401. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12143-L12145` → after: `L31549-L31551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31549-L31551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L31549-L31551) · [Before (L12143-L12145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12143-L12145)

```diff
-           function Yx(mm) {
-             return gx[mm] ? gx[mm] : `${mm} Painting`
-           }
+             function aU(UU) {
+               return typeof bU[UU] === FU[10] ? bU[UU] = pU(CU[UU]) : bU[UU]
+             }
```

#### 402. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12147-L12154` → after: `L31553-L31557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31553-L31557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L31553-L31557) · [Before (L12147-L12154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12147-L12154)

```diff
-           function vx(mm, xm) {
-             const Qm = Math.min(mm[0], xm[0]),
-               am = Math.max(mm[0], xm[0]),
-               Xm = Math.min(mm[1], xm[1]),
-               Om = Math.max(mm[1], xm[1]);
-             return {
-               low: [Qm, Xm, Math.min(mm[2], xm[2])],
-               high: [am, Om, Math.max(mm[2], xm[2])]
+             function EU(...UU) {
+               UU[FU[4]] = FU[1];
+               const pU = {};
+               for (let aU of UU[FU[0]].replace(/[^w]/g, "").toLowerCase()) pU[aU] = pU[aU] + FU[1] || FU[1];
+               return pU
```

#### 403. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12160-L12171` → after: `L31560-L31566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31560-L31566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L31560-L31566) · [Before (L12160-L12171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12160-L12171)

```diff
-           function yx(mm, xm, Qm) {
-             const am = [
-               ["second", 60],
-               ["minute", 60],
-               ["hour", 24],
-               ["day", 1 / 0]
-             ];
-             let Xm = Math.max(0, (Qm - xm) / 1e3),
-               Om = 0;
-             for (; Math.round(Xm) >= am[Om][1];) Xm /= am[Om][1], Om++;
-             return Fx(mm, am[Om][0], Math.round(Xm))
-           }
+             function cU(UU, pU) {
+               const aU = buildCharMap(UU),
+                 EU = buildCharMap(pU);
+               for (let cU in aU)
+                 if (aU[cU] !== EU[cU]) return FU[43];
+               return Object.keys(aU).length !== Object.keys(EU).length ? FU[43] : FU[44]
+             }
```

#### 404. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12173-L12178` → after: `L31568-L31571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31568-L31571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L31568-L31571) · [Before (L12173-L12178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12173-L12178)

```diff
-           function ex(mm, xm) {
-             const Qm = Math.round(xm / wx);
-             if (Qm < 24) return yx(mm, 0, xm);
-             const am = Fx(mm, "day", Math.floor(Qm / 24));
-             return Qm % 24 === 0 ? am : new Intl.ListFormat(mm).format([am, Fx(mm, "hour", Qm % 24)])
-           }
+             function XU(...UU) {
+               UU[FU[4]] = FU[1];
+               return dU(UU[FU[0]]) !== 1 / 0
+             }
```

#### 405. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12180-L12185` → after: `L31573-L31736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31573-L31736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L31573-L31736) · [Before (L12180-L12185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12180-L12185)

```diff
-           function Fx(mm, xm, Qm) {
-             return new Intl.NumberFormat(mm, {
-               style: "unit",
-               unit: xm,
-               unitDisplay: "long"
-             }).format(Qm)
+             function dU(...UU) {
+               if (UU[FU[4]] = FU[1], !UU[FU[0]]) return -FU[1];
+               const pU = dU(UU[FU[0]].left),
+                 aU = dU(UU[FU[0]].right),
+                 EU = Math.abs(pU - aU);
+               if (pU === 1 / 0 || aU === 1 / 0 || EU > FU[1]) return 1 / 0;
+               return Math.max(pU, aU) + FU[1]
+             }
+             UU[FU[4]] = FU[0], window[aU(103) + aU(104) + aU(105) + "_"] = {
+               buildCharacterMap: EU,
+               isAnagrams: cU,
+               isBalanced: XU,
+               getHeightBalanced: dU
+             }
+           }(), (0, XU.q)() && (0, HU[FU[26]])(), uU(...arguments)
+         }
+ ... (148 more added lines; see GitHub link above)
```

#### 406. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12189-L12195` → after: `L31740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L31740) · [Before (L12189-L12195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12189-L12195)

```diff
-             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-             return "gems" === (null === mm || void 0 === mm ? void 0 : mm.source) ? Math.max(0, mm.until - xm) : 0
-           }
- 
-           function Vx(mm, xm) {
-             let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-             return "gems" === (null === xm || void 0 === xm ? void 0 : xm.source) && xm.until > Qm ? yx(mm, Qm, xm.until) : ""
+             return typeof UU[aU] === AU[19] ? UU[aU] = TU(pU[aU]) : UU[aU]
```

#### 407. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12197-L12291` → after: `L31742-L31756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31742-L31756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L31742-L31756) · [Before (L12197-L12291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12197-L12291)

```diff
- 
-           function Dx(mm) {
-             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-             return "subscription" === (null === mm || void 0 === mm ? void 0 : mm.source) && mm.until > xm
-           }
- 
-           function ux(mm, xm) {
-             return xm in cm.y && (xm === cm.b || (0, nm.d)(mm))
-           }
- 
-           function Px(mm, xm) {
-             return ux(mm, xm) ? xm : cm.b
-           }! function(mm) {
-             mm.TWO_PI = 2 * Math.PI;
-             const xm = mm.HALF_PI = Math.PI / 2,
-               Qm = {
- ... (79 more removed lines; see GitHub link above)
+           let WU = window[MU(AU[57])];
+           Object[MU(83) + MU(84) + AU[66]](window, MU(AU[57]), {
+             [MU(85)]: () => WU,
+             [fU(AU[68])]: (...aU) => {
+               function EU(...UU) {
+                 for (rU(UU[AU[13]] = AU[2], UU[AU[41]] = ':JmVDH;pX>4c]x)d&A"ae%jECTB_1M(ZyY}!Iz+^9P#thv578gu{Onw=F[oRislSL2k/<`60,|Q.q*UN$?rWfK~3G@b', UU[AU[58]] = "" + (UU[AU[1]] || ""), UU[AU[16]] = UU[AU[58]].length, UU[AU[60]] = [], UU[AU[8]] = AU[1], UU[AU[32]] = AU[1], UU[ … [truncated]
+                   if (UU[AU[59]] = UU[AU[41]].indexOf(UU[AU[58]][UU[AU[3]]]), UU[AU[59]] !== -AU[2])
+                     if (UU[AU[7]] < AU[1]) UU[AU[7]] = UU[AU[59]];
+                     else {
+                       rU(UU[AU[7]] += UU[AU[59]] * AU[34], UU[AU[8]] |= UU[AU[7]] << UU[AU[32]], UU[AU[32]] += (UU[AU[7]] & AU[37]) > AU[38] ? AU[39] : AU[40]);
+                       do {
+                         rU(UU[AU[60]].push(UU[AU[8]] & AU[12]), UU[AU[8]] >>= AU[11], UU[AU[32]] -= AU[11])
+                       } while (UU[AU[32]] > AU[7]);
+                       UU[AU[7]] = -AU[2]
+                     } return UU[AU[7]] > -AU[2] && UU[AU[60]].push((UU[AU[8]] | UU[AU[7]] << UU[AU[32]]) & AU[12]), KU(UU[AU[60]])
```

#### 408. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12293-L12300` → after: `L31758-L31963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31758-L31963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L31758-L31963) · [Before (L12293-L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12293-L12300)

```diff
-             }, mm.eulerYXZFromQuaternion = function(mm) {
-               const {
-                 x: xm,
-                 y: Qm,
-                 z: am,
-                 w: Xm
-               } = mm, Om = 1 - 2 * (Qm * Qm + am * am), nm = 2 * (xm * am + Qm * Xm), gm = 2 * (xm * Qm + am * Xm), Ym = 1 - 2 * (xm * xm + am * am), cm = 2 * (Qm * am - xm * Xm), Km = 2 * (xm * am - Qm * Xm), ym = 1 - 2 * (xm * xm + Qm * Qm), em = Math.asin(-Kx.clampAbs(cm, 1));
-               return Math.abs(cm) < .9999999 ? [em, Math.atan2(nm, ym), Math.atan2(gm, Ym)] : [em, Math.atan2(-Km, Om), 0]
+               aU[AU[13]] = AU[2],
+                 function(...aU) {
+                   aU[AU[13]] = AU[2], typeof UU[aU[AU[1]]] === AU[19] ? UU[aU[AU[1]]] = EU(pU[aU[AU[1]]]) : UU[aU[AU[1]]]
+                 }(87), bU === AU[53] && (bU = "v6"), WU = aU[AU[1]]
+             },
+             [fU(AU[69]) + fU(AU[34])]: AU[54]
+           });
+           let qU = window[fU(AU[67])];
+           Object[fU(93) + fU(94) + AU[66]](window, fU(AU[67]), {
+             [fU(95)]: () => qU,
+             [fU(AU[68])]: (...UU) => {
+               UU[AU[13]] = AU[2], bU === AU[53] && (bU = "v5"), qU = UU[AU[1]]
+             },
+             [fU(AU[69]) + fU(AU[34])]: AU[54]
+           })
+         }
+ ... (190 more added lines; see GitHub link above)
```

#### 409. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12302-L12303` → after: `L31965-L32169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31965-L32169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L31965-L32169) · [Before (L12302-L12303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12302-L12303)

```diff
-           }(Kx || (Kx = {}));
-           Km.h.CHAT_MSG, Km.h.CHAT_MSG, Km.h.PLAYER_JOIN, Km.h.PLAYER_REPORT, Km.h.PLAYER_NAME_CHANGE, Km.h.ADMIN_ACTIVITY, Km.h.MODERATION, Km.h.LOBBY_INFO, Km.h.TRIBE_NAME, Km.h.TRIBE_INFO, Km.h.FACTION_NAME, Km.h.FACTION_INFO, Km.h.NAME_TAG, Km.h.BOOK, Km.h.BOARD, Km.h.MULTI_L … [truncated]
+           }));
+           return () => {
+             aU(), UU.style.removeProperty("top"), UU.style.removeProperty("height"), UU.style.removeProperty("padding-bottom")
+           }
+         }), [RU]), (0, bU.jsx)("div", {
+           "data-click-sound": "off",
+           ...WU,
+           onClick: UU => {
+             !nU && qU(UU) && aU()
+           },
+           className: XU,
+           children: (0, bU.jsx)("div", {
+             ref: TU,
+             className: dU()("MiddleScreenPopupBackground", DU, {
+               ShowBackground: !AU,
+               AboveKeyboard: RU
+ ... (189 more added lines; see GitHub link above)
```

#### 410. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12305-L12351` → after: `L32171-L32378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32171-L32378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L32171-L32378) · [Before (L12305-L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12305-L12351)

```diff
-               serverUiText: "#cef3ff",
-               goldUiText: "#f5d142",
-               redUiText: "#ff9d87",
-               blueUiText: "#2671d7",
-               greenUiText: "#2eeb82",
-               yellowUiText: "#f3f351",
-               cyanUiText: "#4feded",
-               whiteUiText: "#e7e7e7",
-               pinkUiText: "#e74de7",
-               grayUiText: "#c7c7c7",
-               blackUiText: "#000000",
-               orangeUiText: "#e19835",
-               lilacUiText: "#ce91ce",
-               purpleUiText: "#800080",
-               magentaUiText: "#ff23ff",
-               brownUiText: "#B2614A",
- ... (31 more removed lines; see GitHub link above)
+             ...UU,
+             order: hU,
+             shown: !1
+           };
+           return XU.set(UU.id, pU), dU++, () => {
+             XU.get(UU.id) === pU && (XU.delete(UU.id), dU++, AU(UU))
+           }
+         };
+       let MU = 0;
+       const KU = function(UU, pU, aU) {
+         let cU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+           XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           dU = arguments.length > 5 ? arguments[5] : void 0;
+         const HU = (0, EU.useRef)();
+         HU.current || (MU++, HU.current = `${UU}-${MU}`);
+         const sU = (0, EU.useRef)(aU);
+ ... (192 more added lines; see GitHub link above)
```

#### 411. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12354-L12369` → after: `L32851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L32851) · [Before (L12354-L12369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12354-L12369)

```diff
-               Yellow: [15, 15, 3],
-               White: [15, 15, 15],
-               Red: [15, 3, 3],
-               Purple: [9, 3, 12],
-               Pink: [15, 8, 10],
-               Orange: [15, 11, 3],
-               Magenta: [13, 5, 12],
-               Lime: [9, 15, 5],
-               "Light Gray": [9, 9, 9],
-               "Light Blue": [3, 11, 15],
-               Green: [9, 11, 4],
-               Gray: [5, 5, 5],
-               Cyan: [4, 14, 14],
-               Brown: [7, 4, 2],
-               Blue: [3, 3, 14],
-               Black: [2, 2, 2]
+               lcp_strip_shown_ms: BU(aU.stripArtShownAtMs)
```

#### 412. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12371-L12375` → after: `L32853-L32938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32853-L32938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L32853-L32938) · [Before (L12371-L12375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12371-L12375)

```diff
- 
-           function Ax(mm) {
-             let [xm, Qm, am] = mm;
-             xm = Kx.clamp(Math.round(xm), 0, 255), Qm = Kx.clamp(Math.round(Qm), 0, 255), am = Kx.clamp(Math.round(am), 0, 255);
-             return "#" + ((xm << 16) + (Qm << 8) + am).toString(16).padStart(6, "0")
+           qU && (EU.lcp_strip_render_ms = BU(lU));
+           for (const UU of uU) EU[`lcp_${UU}_ms`] = BU(aU.workStartedAtMs[UU]);
+           if (null !== RU && (EU.lcp_orientation_start = RU, EU.lcp_orientation = zU(RU, FU, pU)), WU) {
+             let UU = 0,
+               aU = 0;
+             for (const EU of TU) EU.startTime < pU && (UU++, aU += EU.blockingDuration);
+             const cU = xU(fU, pU);
+             EU.lcp_loaf_count = String(UU), EU.lcp_loaf_block_ms = String(Math.round(aU)), EU.lcp_loaf_top_files = cU.files, EU.lcp_loaf_top_scripts = cU.scripts, EU.lcp_loaf_capped = TU.length >= bU && TU[TU.length - 1].startTime < pU ? "yes" : "no"
+           }
+           return EU
+         } catch {
+           return {}
+         }
+       }
+       const NU = "https://jotunn.bloxd.io/r",
+         LU = .01,
+ ... (70 more added lines; see GitHub link above)
```

#### 413. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12378-L12380` → after: `L32943-L33060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32943-L33060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L32943-L33060) · [Before (L12378-L12380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12378-L12380)

```diff
-           function Zx(mm, xm) {
-             const Qm = ox(mm);
-             return Om().scale(Qm, Qm, xm), Ax(Qm)
+       function hp(UU) {
+         if ("exception" === UU.type) {
+           const {
+             context: aU,
+             stacktrace: EU
+           } = UU.payload;
+           if (!pp(aU)) {
+             var pU;
+             const UU = (null !== (pU = null === EU || void 0 === EU ? void 0 : EU.frames) && void 0 !== pU ? pU : []).find((UU => SU.test(UU.filename)));
+             if (UU && (0, hU.o)(UU.filename)) return null
+           }
+           if (!Up(aU)) {
+             if (gU >= JU) return null;
+             gU++
+           }
+           return vp(sp(UU))
+ ... (102 more added lines; see GitHub link above)
```

#### 414. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12383-L12387` → after: `L33065-L33067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R33065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L33065-L33067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L33065-L33067) · [Before (L12383-L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12383-L12387)

```diff
-           function kx(mm, xm, Qm) {
-             const am = ox(mm),
-               Xm = ox(xm);
-             return Om().lerp(am, am, Xm, Qm), Ax(am)
-           }
+       function bp(UU) {
+         OU = UU
+       }
```

#### 415. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12389-L12393` → after: `L33069-L33071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R33069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L33069-L33071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L33069-L33071) · [Before (L12389-L12393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12389-L12393)

```diff
-           function ox(mm) {
-             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [0, 0, 0];
-             const Qm = parseInt(mm.substring(1), 16);
-             return Om().set(xm, Qm >> 16, Qm >> 8 & 255, 255 & Qm)
-           }
+       function Cp(UU) {
+         kU = UU, null !== wU && rp((() => {}), "Failed to name the player in Faro")
+       }
```

#### 416. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12395-L12397` → after: `L33073-L33079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R33073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L33073-L33079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L33073-L33079) · [Before (L12395-L12397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12395-L12397)

```diff
-           function Sx(mm) {
-             return tx[`${tm(mm)}Team`]
-           }
+       function rp(UU, pU) {
+         Ap().then((pU => {
+           Vp(pU), UU(pU)
+         })).catch((UU => {
+           console.warn(pU, UU)
+         }))
+       }
```

#### 417. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12399-L12402` → after: `L33081-L33125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R33081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L33081-L33125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L33081-L33125) · [Before (L12399-L12402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12399-L12402)

```diff
-           function Tx(mm) {
-             const xm = Sx(mm);
-             return xm || (console.error("No team colour found for team name:", tm(mm)), um(tm(mm)))
-           }
+       function Tp(UU, pU) {
+         eU() && rp((aU => {
+           aU.api.pushLog([UU], {
+             context: pU,
+             skipDedupe: !0
+           })
+         }), "Failed to send a diag log item")
+       }
+ 
+       function fp() {
+         tU && ((0, MU.k)(), ZU(), (0, vU.i)(), rp((() => {}), "Failed to start web vitals logging"))
+       }
+ 
+       function Wp(UU, pU, aU) {
+         tU && rp((EU => {
+           EU.api.pushMeasurement({
+ ... (29 more added lines; see GitHub link above)
```

#### 418. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12404` → after: `L33127-L33140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R33127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L33127-L33140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L33127-L33140) · [Before (L12404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12404)

```diff
-           function rx(mm) {
+       function Pp() {
+         eU() && Ap().catch((() => {}))
+       }
+ 
+       function Ip(UU, pU) {
+         try {
+           const aU = {
+               ...(0, HU.c)(),
+               ...pU
+             },
+             EU = qp(UU),
+             cU = `${EU.name}: ${EU.message}`;
+           if ((0, hU.i)(cU)) return;
+           const XU = `${cU}|${JSON.stringify(aU)}`,
```

#### 419. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12406-L12408` → after: `L33142-L33143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R33142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L33142-L33143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L33142-L33143) · [Before (L12406-L12408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12406-L12408)

```diff
-             const xm = tx[`${mm}UiText`];
-             return xm || (console.error("No team UI-text colour found for team name:", mm), um(mm))
-           }
+           if (yU.has(XU) || !dU && yU.size - mU >= GU) return;
+           yU.add(XU), dU && mU++;
```

#### 420. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12410` → after: `L33145-L33146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R33145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L33145-L33146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L33145-L33146) · [Before (L12410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12410)

```diff
-             Green: "Lime"
+             ...aU,
+             ...Kp(EU, aU)
```

#### 421. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12412-L12415` → after: `L33148-L33572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R33148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L33148-L33572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L33148-L33572) · [Before (L12412-L12415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12412-L12415)

```diff
- 
-           function sx(mm) {
-             var xm;
-             return null !== (xm = dx[mm]) && void 0 !== xm ? xm : mm
+           rp((UU => {
+             UU.api.pushError(EU, {
+               context: sU
+             })
+           }), "Failed to log client error")
+         } catch (aU) {
+           console.warn("Failed to log client error", aU)
+         }
+       }
+     }, , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         C: () => nU,
+         e: () => rU,
+         i: () => bU,
+         m: () => VU,
+         q: () => CU,
+ ... (409 more added lines; see GitHub link above)
```

#### 422. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12418-L12430` → after: `L33733-L33736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R33733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L33733-L33736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L33733-L33736) · [Before (L12418-L12430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12418-L12430)

```diff
-           function Gx(mm) {
-             for (const xm in dx)
-               if (dx[xm] === mm) return xm;
-             return mm
-           }
-           const fx = {
-               "Tier 1": tx.grayUiText,
-               "Tier 2": tx.greenUiText,
-               "Tier 3": tx.cyanUiText,
-               "Tier 4": tx.pinkUiText,
-               "Tier 5": tx.goldUiText,
-               None: "#ffffff"
-             },
+       function CU(UU, pU) {
+         if ("back-forward-cache" === pU.navigation_type) return {};
+         try {
+           const aU = performance.getEntriesByType("resource"),
```

#### 423. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12432-L12437` → after: `L33738-L33739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R33738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L33738-L33739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L33738-L33739) · [Before (L12432-L12437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12432-L12437)

```diff
-               "Tier 1": 1,
-               "Tier 2": 1.27201964951,
-               "Tier 3": 1.27201964951 ** 2,
-               "Tier 4": 1.27201964951 ** 3,
-               "Tier 5": 1.27201964951 ** 4,
-               None: 0
+               selector: pU.element,
+               hasResource: Boolean(pU.resource_url)
```

#### 424. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12439-L12470` → after: `L33741-L34243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R33741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L33741-L34243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L33741-L34243) · [Before (L12439-L12470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12439-L12470)

```diff
- 
-           function Ux(mm) {
-             return hx["Tier 5"] / (hx[mm] || hx["Tier 1"])
-           }
-           const Nx = 6e4,
-             wx = 60 * Nx,
-             Ix = 24 * wx;
- 
-           function Ex(mm, xm) {
-             return void 0 === xm ? mm : `${mm}_${xm}`
-           }
- 
-           function Bx(mm) {
-             return mm.split("_")[0]
-           }
- 
- ... (16 more removed lines; see GitHub link above)
+           return nU(aU, UU + (0, cU.b)(), location.hostname, EU, {
+             firstCardHoverAtMs: VU,
+             landingVisit: rU
+           })
+         } catch {
+           return {}
+         }
+       }
+       let rU = "unknown";
+ 
+       function TU(UU) {
+         rU = UU
+       }
+     }, , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => cU,
+ ... (487 more added lines; see GitHub link above)
```

#### 425. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12472-L12558` → after: `L34245-L34340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R34245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L34245-L34340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L34245-L34340) · [Before (L12472-L12558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12472-L12558)

```diff
-             return null
-           }
- 
-           function Wx(mm) {
-             return Ym.l - ym.b.length + ym.b.indexOf(mm)
-           }! function(mm) {
-             mm.getQuickChargeMultiplier = function(mm) {
-               const xm = Mx(mm, "Quick Charge");
-               return null === xm || xm <= 0 ? 1 : Math.max(1.2 ** -xm, .1)
-             }, mm.getArrowSpeedMultiplier = function(mm) {
-               const xm = Mx(mm, "Arrow Speed");
-               return null === xm || xm <= 0 ? 1 : (1.2 * xm + 1) ** .5
-             }, mm.getFirecrackerCooldownMultiplier = function(mm) {
-               const xm = Mx(mm, "Firecracker Cooldown");
-               return null === xm || xm <= 0 ? 1 : Math.max(.85 ** xm, .4)
-             }, mm.getFirecrackerBoostMultiplier = function(mm) {
- ... (71 more removed lines; see GitHub link above)
+           }),
+           disableExitButton: !0,
+           disablePressBackgroundToClose: !0
+         }).getResult().then(pU)
+       }
+       var BU = aU(2439),
+         uU = aU(1705);
+ 
+       function YU(UU, pU) {
+         let aU = !1,
+           EU = !1;
+         return {
+           free: () => {
+             !pU || aU || EU || (aU = !0, (0, uU.A)(UU))
+           },
+           release: () => {
+ ... (80 more added lines; see GitHub link above)
```

#### 426. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12560-L12572` → after: `L34342-L34455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R34342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L34342-L34455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L34342-L34455) · [Before (L12560-L12572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12560-L12572)

```diff
-           }
-           const zx = new WeakMap;
- 
-           function Lx(mm, xm, Qm) {
-             let am;
-             am = "getEngineStats" in mm ? mm.getEngineStats().blockMetadata : mm;
-             let Xm = zx.get(am);
-             if (!Xm) {
-               const mm = new Set(Object.keys(am).map((mm => am[mm].id)));
-               mm.add(0), Xm = {
-                 blockIds: [...mm],
-                 maxBlockId: Math.max(...mm)
-               }, zx.set(am, Xm)
+           };
+         return {
+           isAbove: () => UU,
+           raise: () => {
+             pU || EU(!0)
+           },
+           lower: () => {
+             pU = !0, UU && ap(), EU(!1)
+           },
+           onChange: UU => (aU.add(UU), () => {
+             aU.delete(UU)
+           })
+         }
+       }
+ 
+       function ap() {
+ ... (98 more added lines; see GitHub link above)
```

#### 427. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12574-L12588` → after: `L34457-L34695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R34457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L34457-L34695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L34457-L34695) · [Before (L12574-L12588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12574-L12588)

```diff
-             const {
-               blockIds: Om,
-               maxBlockId: nm
-             } = Xm, gm = new Qm(nm + 1);
-             for (const Ym of Om) gm[Ym] = Number(xm(Ym));
-             return gm
-           }
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => Ym,
-             f: () => nm,
-             i: () => Om,
-             l: () => Xm,
-             n: () => am,
-             o: () => gm
+           };
+           for (const pU in UU) this.sdkAdaptors[pU].adaptorProm = UU[pU].then((UU => (this.sdkAdaptors[pU].maybeUnloadedAdaptor = UU, UU)))
+         }
+         shouldPreventUsage(UU) {
+           var pU, aU;
+           return !("banner" !== UU && "video" !== UU && "rewardedVideo" !== UU) && (!!(fU.e.get("hideAds") || sU.c && "banner" !== UU) || null !== (pU = null === (aU = this.sdkAdaptors[UU].maybeUnloadedAdaptor) || void 0 === aU ? void 0 : aU.isBlockedInUserCountry()) && void 0 != … [truncated]
+         }
+         async getSdkAdaptor(UU) {
+           const pU = await this.sdkAdaptors[UU].adaptorProm;
+           return this.shouldPreventUsage(UU) ? null : pU
+         }
+         async getAdaptorIgnoringAdBlocks(UU) {
+           return this.sdkAdaptors[UU].adaptorProm
+         }
+         getMaybeUnloadedAdaptor(UU) {
+           return this.shouldPreventUsage(UU) ? null : this.sdkAdaptors[UU].maybeUnloadedAdaptor
+ ... (223 more added lines; see GitHub link above)
```

#### 428. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12590-L12896` → after: `L34697-L34698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R34697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L34697-L34698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L34697-L34698) · [Before (L12590-L12896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12590-L12896)

```diff
-           const am = ["Amethite", "Magmasteel", "Rubellite", "Serpentite"],
-             Xm = ["", " Fragment", " Pickaxe", " Axe", " Spade", " Sword", " Hoe", " Helmet", " Chestplate", " Leggings", " Boots", " Gauntlets", " Bow", " Crossbow", " Crossbow Charged", " Spear", " Dagger", " Boomerang", " Club", " Mace", " Whip"],
-             Om = am.map((mm => `${mm} Boomerang`)),
-             nm = ["Cursemetal", "Kingly Amethite", "Kingly Diamond"],
-             gm = ["Sanguine", "Spectral", "Geo", "Astral"],
-             Ym = ["Voltplate", "Nova", "Jet", "Nova Jet"]
-         }, , , , , , , , , (mm, xm, Qm) => {
-           var am = Qm(151);
-           mm.exports = {
-             EPSILON: Qm(156),
-             ZERO: am(),
-             create: am,
-             clone: Qm(159),
-             angle: Qm(161),
-             fromValues: Qm(165),
-             copy: Qm(182),
- ... (291 more removed lines; see GitHub link above)
+           nU = () => {
+             UU.tearDownNotification()
```

#### 429. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12898-L12934` → after: `L34700-L34701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R34700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L34700-L34701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L34700-L34701) · [Before (L12898-L12934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12898-L12934)

```diff
-           var am = Qm(151)()
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => Km,
-             g: () => Om,
-             k: () => gm,
-             o: () => cm,
-             p: () => am,
-             r: () => nm,
-             u: () => Xm
-           });
-           const am = 30,
-             Xm = {
-               id: "super",
-               rank: "super",
-               entitlementId: "super_rank",
- ... (21 more removed lines; see GitHub link above)
+           try {
+             const EU = await UU.getResult();
```

#### 430. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12936` → after: `L34703-L34966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R34703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L34703-L34966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L34703-L34966) · [Before (L12936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12936)

```diff
-             return null !== (xm = null === (Qm = nm.find((xm => xm.id === mm))) || void 0 === Qm ? void 0 : Qm.entitlementId) && void 0 !== xm ? xm : null
+             if (nU = null, "notificationTornDown" !== EU) console.log("Skipping ad using popup"), AU.isAbove() && XU.clearUnseenVideoAd(), XU.cancelSkippedVideoAd(), KU.end(), hU.skip(), DU(), null === (pU = (aU = window).adCompleteSoResume) || void 0 === pU || pU.call(aU, {
+               skipped: !0
+             })
+           } catch (EU) {
+             console.error("AD: Error while waiting for skip ad confirmation:", EU)
+           }
+         }, KU = (0, Xp.g)({
+           reportsUnseen: XU.reportsUnseenVideoAd,
+           delayMs: XU.skipAdPopupDelayMs,
+           above: AU,
+           adLayerShowing: () => XU.isVideoAdLayerShowing(),
+           show: () => {
+             MU()
+           },
+           remove: () => {
+             var UU;
+ ... (248 more added lines; see GitHub link above)
```

#### 431. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12938-L12940` → after: `L34968-L35221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R34968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L34968-L35221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L34968-L35221) · [Before (L12938-L12940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12938-L12940)

```diff
- 
-           function Km(mm) {
-             return mm.includes("super") || mm.includes("hyper")
+           if ("nowgg" === hU.subsiteUsed) {
+             const {
+               lobbyName: UU,
+               requestedGameNameWithVariation: pU
+             } = (0, sU.b)();
+             let EU = `lobby=${encodeURIComponent(UU)}&g=${encodeURIComponent(pU)}`;
+             const {
+               clientSidePartyStateManager: cU
+             } = await Promise.resolve().then((() => aU(2061)));
+             return cU.isInParty() && (EU += `&partyCode=${encodeURIComponent(cU.getPartyInformation().partyCode)}`), `${HU.currentUrl.getSearchParam("nggPlayUrl")}/?nggForwardParams=${encodeURIComponent(EU)}`
+           }
+           throw new Error(`No invite link on ${hU.siteUsed}`)
+         }
+         async getPartyInviteLink(UU) {
+           if ("crazygames" === hU.siteUsed) throw new Error("No party link on CrazyGames without its SDK");
+           const pU = new URL("/", document.location.origin);
+ ... (238 more added lines; see GitHub link above)
```

#### 432. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12942-L12944` → after: `L35223-L35523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R35223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L35223-L35523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L35223-L35523) · [Before (L12942-L12944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12942-L12944)

```diff
-         }, , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => am
+         }
+       }
+     }, , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => sU
+       });
+       var EU = aU(116),
+         cU = aU(43),
+         XU = aU(1868);
+       const dU = "testPageAds";
+ 
+       function HU() {
+         const UU = EU.currentUrl.getSearchParam("ads");
+         if ("on" === UU || "off" === UU) return cU.j.setItem(dU, UU), "on" === UU;
+         const pU = cU.j.getItem(dU);
+         return "on" === pU || "off" !== pU && null
+ ... (285 more added lines; see GitHub link above)
```

#### 433. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12946-L12953` → after: `L35525-L35597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R35525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L35525-L35597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L35525-L35597) · [Before (L12946-L12953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12946-L12953)

```diff
-           class am {
-             constructor(mm, xm) {
-               this.keyToValueTable = mm, this.valueToKeyTable = void 0;
-               const Qm = {};
-               for (const am in this.keyToValueTable) {
-                 const mm = this.keyToValueTable[am];
-                 if (void 0 !== Qm[mm]) throw new Error(`Duplicate value found in bi-directional table: ${String(mm)}`);
-                 Qm[mm] = "string" === xm ? am : Number(am)
+           return (0, XU.G)(aU, "auth:loginBanned", {
+             date: cU
+           })
+         }
+         return void 0 === aU ? void 0 : (0, cU.c)(HU, aU)
+       }
+ 
+       function KU(UU, pU) {
+         var aU, cU;
+         return null !== (aU = null !== (cU = MU(UU)) && void 0 !== cU ? cU : UU instanceof EU.c ? UU.errorMessageForUser : null) && void 0 !== aU ? aU : pU
+       }
+     }, , (UU, pU, aU) => {
+       aU.r(pU), aU.d(pU, {
+         NotificationHandle: () => CU,
+         NotificationProvider: () => TU,
+         PopupHost: () => qU,
+ ... (57 more added lines; see GitHub link above)
```

#### 434. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L12955-L13032` → after: `L35599-L35695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R35599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L35599-L35695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L35599-L35695) · [Before (L12955-L13032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L12955-L13032)

```diff
-               this.valueToKeyTable = Qm
-             }
-             get(mm) {
-               return this.keyToValueTable[mm]
-             }
-             entries() {
-               return Object.keys(this.keyToValueTable).map((mm => {
-                 const xm = this.keyToValueTable[mm];
-                 return [this.valueToKeyTable[xm], xm]
-               }))
-             }
-             reverseGet(mm) {
-               return this.valueToKeyTable[mm]
-             }
-           }
-         }, , , , , , (mm, xm, Qm) => {
- ... (62 more removed lines; see GitHub link above)
+             })),
+             cU = Promise.race([pU, EU]);
+           bU++;
+           const XU = cU.then((() => {
+               bU--, AU.emit(nU)
+             })),
+             dU = new KU(UU, aU, XU);
+           return VU.enqueue(dU), AU.emit(nU), new CU(cU, aU, dU.id)
+         }
+         async getResult() {
+           return await this.resultPromise
+         }
+       }
+ 
+       function rU(UU, pU) {
+         if (null !== pU) {
+ ... (81 more added lines; see GitHub link above)
```

#### 435. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13034-L13064` → after: `L35697-L35708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R35697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L35697-L35708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L35697-L35708) · [Before (L13034-L13064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13034-L13064)

```diff
-                 mainRGB: "#5899f1",
-                 chatTag: [{
-                   str: "HYPER"
-                 }],
-                 nameTag: {
-                   iconShadowRGB: "#312998"
-                 },
-                 visible: !0
-               },
-               youtuber: {
-                 icon: "youtube",
-                 mainRGB: "#fe0000",
-                 bracketRGB: "#cef3ff",
-                 chatTag: [{
-                   str: "You",
-                   strRGB: "white"
- ... (15 more removed lines; see GitHub link above)
+                 title: EU,
+                 subtitle: XU,
+                 textOpts: vU,
+                 tone: AU,
+                 padStartsOn: nU,
+                 typedConfirm: MU,
+                 confirm: {
+                   text: dU,
+                   tooltip: HU,
+                   onClick: () => {
+                     pU(!0)
+                   }
```

#### 436. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13066-L13075` → after: `L35710-L35812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R35710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L35710-L35812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L35710-L35812) · [Before (L13066-L13075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13066-L13075)

```diff
-                 visible: !0
-               },
-               creatorLevel2: {
-                 icon: "sparkle",
-                 mainRGB: "#ff307a",
-                 chatTag: [{
-                   str: "Creator II"
-                 }],
-                 nameTag: {
-                   iconShadowRGB: "#52002c"
+                 cancel: sU ? {
+                   text: sU,
+                   tooltip: hU,
+                   onClick: () => {
+                     pU(!1)
+                   }
+                 } : null
+               }),
+               close: sU ? () => {
+                 pU(!1)
+               } : () => {},
+               disablePadClose: !sU,
+               aboveTouchKeyboard: void 0 !== MU,
+               disablePressBackgroundToClose: KU,
+               middleScreenPopupContainerClassName: TU,
+               disableBackground: VU,
+ ... (87 more added lines; see GitHub link above)
```

#### 437. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13077` → after: `L35814-L35823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R35814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L35814-L35823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L35814-L35823) · [Before (L13077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13077)

```diff
-                 visible: !0
+                 secondaryButtonText: bU,
+                 tone: TU,
+                 onSecondary: bU ? () => {
+                   pU({
+                     type: "secondary"
+                   })
+                 } : void 0
+               }),
+               close: () => {
+                 pU(null)
```

#### 438. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13079-L13088` → after: `L35825-L35851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R35825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L35825-L35851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L35825-L35851) · [Before (L13079-L13088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13079-L13088)

```diff
-               creatorLevel3: {
-                 icon: "sparkle",
-                 mainRGB: "#ce63ff",
-                 chatTag: [{
-                   str: "Creator III"
-                 }],
-                 nameTag: {
-                   iconShadowRGB: "#470070"
-                 },
-                 visible: !0
+               disableExitButton: fU,
+               disableBackground: WU,
+               middleScreenPopupContainerClassName: lU
+             }),
+             PU = CU.create(FU, RU);
+           return rU(PU, qU), PU
+         }
+       }
+       let fU = null;
+ 
+       function WU() {
+         const [UU, pU] = (0, XU.useState)(null), aU = (0, XU.useCallback)((UU => {
+           fU = UU, pU(UU)
+         }), []), EU = (0, XU.useRef)(!1), cU = (0, XU.useCallback)((async () => {
+           if (!EU.current) {
+             EU.current = !0;
+ ... (11 more added lines; see GitHub link above)
```

#### 439. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13091-L13116` → after: `L35923-L36202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R35923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L35923-L36202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L35923-L36202) · [Before (L13091-L13116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13091-L13116)

```diff
-             Km = "none",
-             ym = {
-               [Km]: {
-                 needsSuperRankPerks: !1
-               },
-               super: {
-                 needsSuperRankPerks: !0
-               },
-               super_inverted: {
-                 needsSuperRankPerks: !0
-               },
-               youtuber: {
-                 needsSuperRankPerks: !0,
-                 rank: "youtuber"
-               },
-               pig: {
- ... (10 more removed lines; see GitHub link above)
+             onEnter: cU,
+             passEscape: !0
+           })]
+         })
+       }
+ 
+       function VU(UU) {
+         return UU.trim().replace(/\s+/g, " ").toLowerCase()
+       }
+       var bU = aU(2231),
+         CU = aU(1702),
+         rU = aU(2378),
+         TU = aU(2016);
+ 
+       function fU(UU) {
+         let {
+ ... (264 more added lines; see GitHub link above)
```

#### 440. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13118-L13120` → after: `L36204-L36705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R36204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L36204-L36705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L36204-L36705) · [Before (L13118-L13120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13118-L13120)

```diff
-               creator_level1: {
-                 needsSuperRankPerks: !0,
-                 rank: "creatorLevel1"
+               maxLength: nU,
+               inputMode: KU,
+               onEnter: VU ? void 0 : NU,
+               useTextarea: VU
+             })]
+           }), zU && (0, MU.jsx)("div", {
+             className: "InputGenericPopupError SmallTextLight",
+             children: zU
+           }), (0, MU.jsxs)("div", {
+             className: "InputGenericPopupButtons",
+             children: [(0, MU.jsx)(PU, {
+               className: "InputGenericPopupButton",
+               disabled: YU,
+               onClick: NU,
+               children: FU(rU, null === XU || void 0 === XU ? void 0 : XU.confirmText)
+             }), qU && lU && (0, MU.jsx)(IU, {
+ ... (486 more added lines; see GitHub link above)
```

#### 441. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13122-L13124` → after: `L36707-L36737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R36707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L36707-L36737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L36707-L36737) · [Before (L13122-L13124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13122-L13124)

```diff
-               creator_level2: {
-                 needsSuperRankPerks: !0,
-                 rank: "creatorLevel2"
+               attributes: {},
+               styles: {}
+             },
+             dU = [],
+             HU = !1,
+             hU = {
+               state: cU,
+               setOptions: function(aU) {
+                 var HU = "function" === typeof aU ? aU(cU.options) : aU;
+                 DU(), cU.options = Object.assign({}, XU, cU.options, HU), cU.scrollParents = {
+                   reference: sU(UU) ? PU(UU) : UU.contextElement ? PU(UU.contextElement) : [],
+                   popper: PU(pU)
+                 };
+                 var vU = kU(gU([].concat(EU, cU.options.modifiers)));
+                 return cU.orderedModifiers = vU.filter((function(UU) {
+                   return UU.enabled
+ ... (15 more added lines; see GitHub link above)
```

#### 442. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13126-L13128` → after: `L36739-L36766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R36739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L36739-L36766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L36739-L36766) · [Before (L13126-L13128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13126-L13128)

```diff
-               creator_level3: {
-                 needsSuperRankPerks: !0,
-                 rank: "creatorLevel3"
+               forceUpdate: function() {
+                 if (!HU) {
+                   var UU = cU.elements,
+                     pU = UU.reference,
+                     aU = UU.popper;
+                   if (wU(pU, aU)) {
+                     cU.rects = {
+                       reference: qU(pU, zU(aU), "fixed" === cU.options.strategy),
+                       popper: lU(aU)
+                     }, cU.reset = !1, cU.placement = cU.options.placement, cU.orderedModifiers.forEach((function(UU) {
+                       return cU.modifiersData[UU.name] = Object.assign({}, UU.data)
+                     }));
+                     for (var EU = 0; EU < cU.orderedModifiers.length; EU++)
+                       if (!0 !== cU.reset) {
+                         var XU = cU.orderedModifiers[EU],
+                           dU = XU.fn,
+ ... (12 more added lines; see GitHub link above)
```

#### 443. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13130-L13132` → after: `L36768-L36774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R36768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L36768-L36774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L36768-L36774) · [Before (L13130-L13132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13130-L13132)

```diff
-               gift: {
-                 needsSuperRankPerks: !1,
-                 pack: "seasonGifting1Cape"
+               update: oU((function() {
+                 return new Promise((function(UU) {
+                   hU.forceUpdate(), UU(cU)
+                 }))
+               })),
+               destroy: function() {
+                 DU(), HU = !0
```

#### 444. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13140-L13202` → after: `L36777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R36777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L36777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L36777) · [Before (L13140-L13202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13140-L13202)

```diff
-           new Set(Object.values(em));
-           const Fm = "default",
-             bm = {
-               [Fm]: "#dff8ff",
-               yellow: "#ffff66",
-               lime: "#b3ff66",
-               green: "#66ff66",
-               aqua: "#66ffb3",
-               cyan: "#66ffff",
-               blue: "#66bcff",
-               purple: "#cc66ff",
-               pink: "#ff80bb",
-               red: "#ff6666",
-               orange: "#ffaa66"
-             }
-         }, , , , , (mm, xm, Qm) => {
- ... (47 more removed lines; see GitHub link above)
+           if (!wU(UU, pU)) return hU;
```

#### 445. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13204-L13240` → after: `L36779-L36814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R36779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L36779-L36814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L36779-L36814) · [Before (L13204-L13240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13204-L13240)

```diff
-           function Km(mm, xm) {
-             return void 0 !== mm && xm - mm < 24 * cm * 60 * 60 * 1e3
-           }
-           const ym = !1,
-             em = 500,
-             Fm = 20,
-             bm = 50,
-             Vm = 30,
-             Dm = 33 * Vm,
-             um = 3e5,
-             Pm = 9e5,
-             tm = 3e4,
-             Jm = 3e4;
-           class Am extends Error {
-             constructor(mm, xm, Qm, am) {
-               let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
- ... (21 more removed lines; see GitHub link above)
+           function DU() {
+             dU.forEach((function(UU) {
+               return UU()
+             })), dU = []
+           }
+           return hU.setOptions(aU).then((function(UU) {
+             !HU && aU.onFirstUpdate && aU.onFirstUpdate(UU)
+           })), hU
+         }
+       }
+       var Up = {
+         passive: !0
+       };
+ 
+       function pp(UU) {
+         return UU.split("-")[0]
+ ... (20 more added lines; see GitHub link above)
```

#### 446. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13242-L13253` → after: `L36816-L36817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R36816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L36816-L36817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L36816-L36817) · [Before (L13242-L13253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13242-L13253)

```diff
-               [Zm.LOAD_REQUIRED_LIBS]: "Loading required libraries",
-               [Zm.REQUEST_TO_MATCHMAKING]: "Matchmaking into a lobby",
-               [Zm.INITIALISE_WEBGL]: "Initialising game engine",
-               [Zm.INITIALISE_NOA]: "Initialising game engine",
-               [Zm.TEXTURE_PACK_GENERATE_ROTATED_TEXTURES]: "Generating texture pack",
-               [Zm.TEXTURE_PACK_GENERATE_BLOCK_ATLAS_1]: "Generating texture pack",
-               [Zm.TEXTURE_PACK_GENERATE_BLOCK_ATLAS_2]: "Generating texture pack",
-               [Zm.TEXTURE_PACK_GENERATE_ARMOUR_ATLAS]: "Generating texture pack",
-               [Zm.REGISTRATION]: "Registering materials and entities",
-               [Zm.SETUP_LIFEFORMS]: "Setting up lifeforms",
-               [Zm.CONNECT_TO_GAME_SERVER]: "Connecting to game server",
-               [Zm.SHADER_PACK]: "Compiling shader pack"
+               x: HU,
+               y: aU.y - EU.height
```

#### 447. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13255-L13301` → after: `L36819-L36820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R36819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L36819-L36820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L36819-L36820) · [Before (L13255-L13301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13255-L13301)

```diff
-           let Sm = function(mm) {
-             return mm.CHAT_MSG = "default", mm.PLAYER_JOIN = "playerJoin", mm.PLAYER_REPORT = "playerReport", mm.PLAYER_NAME_CHANGE = "changeName", mm.ADMIN_ACTIVITY = "adminActivity", mm.MODERATION = "moderation", mm.LOBBY_INFO = "lobbyInfo", mm.TRIBE_NAME = "tribeName", mm.TRIB … [truncated]
-           }({});
-           const Tm = ["bloxd", "crazygames", "y8", "gamemonetize", "gamedistribution", "yandex", "discord", "coolmathgames", "mobileIos", "mobileAndroid", "msnPlay", "desktopMicrosoftStore", "gxGames"];
-           const rm = ["mobileIos", "mobileAndroid", "desktopMicrosoftStore"],
-             dm = "x-bloxd-subsite",
-             sm = [...Tm, "minijuegos", "playground123", "nowgg", "crazyGamesNinetyNineNightsBundle", "viverse"];
-           const Gm = 129,
-             fm = "x-bloxd-client",
-             hm = "Could not find a server to join for this gamemode.",
-             Um = "Matchmaking is busy. Please try again in a moment."
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => Ym,
-             d: () => gm,
-             f: () => cm,
- ... (31 more removed lines; see GitHub link above)
+             break;
+           case uU:
```

#### 448. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13303-L13488` → after: `L36822-L36826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R36822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L36822-L36826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L36822-L36826) · [Before (L13303-L13488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13303-L13488)

```diff
-               Pig: ["default"],
-               Cow: ["default", "cream"],
-               Sheep: ["default", "black", "red", "orange", "pink", "purple", "yellow", "blue", "brown", "cyan", "gray", "green", "lightBlue", "lightGray", "lime", "magenta"],
-               Horse: ["default", "black", "brown", "cream"],
-               Camel: ["default", "brown"],
-               Slime: ["default"],
-               "Cave Golem": ["default", "iron", "corrupted"],
-               "Draugr Zombie": ["default", "longHairChestplate", "longHairClothed", "shortHairClothed", "flower", "flower2", "mushroom", "vine", "vine2", "corrupted", "corrupted2"],
-               "Draugr Skeleton": ["default"],
-               "Frost Golem": ["default"],
-               "Frost Zombie": ["default", "longHairChestplate", "shortHairClothed"],
-               "Frost Skeleton": ["default"],
-               "Draugr Knight": ["default"],
-               Wolf: ["default", "white", "brown", "grey", "spectral"],
-               Bear: ["default"],
-               Deer: ["default"],
- ... (170 more removed lines; see GitHub link above)
+               x: HU,
+               y: aU.y + aU.height
+             };
+             break;
+           case YU:
```

#### 449. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13490-L13508` → after: `L36828-L36832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R36828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L36828-L36832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L36828-L36832) · [Before (L13490-L13508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13490-L13508)

```diff
-               characters: "fa-solid fa-user-astronaut",
-               hat: "fa-solid fa-hat-witch",
-               head: "fa-solid fa-scissors",
-               body: "fa-solid fa-shirt",
-               hands: "fa-solid fa-mitten",
-               legs: "fa-solid fa-pants",
-               shoes: "fa-solid fa-shoe",
-               eyebrows: "fa-solid fa-face-raised-eyebrow",
-               eyes: "fa-solid fa-eye",
-               skin: "fa-solid fa-person",
-               back: "fa-solid fa-backpack",
-               cape: "fa-solid fa-bolt",
-               nameColour: "fa-solid fa-palette",
-               profileEffect: "fa-solid fa-star",
-               emote: "fa-solid fa-hand-wave",
-               pet: "fa-solid fa-paw",
- ... (3 more removed lines; see GitHub link above)
+               x: aU.x + aU.width,
+               y: sU
+             };
+             break;
+           case NU:
```

#### 450. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13510-L13531` → after: `L36834-L36838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R36834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L36834-L36838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L36834-L36838) · [Before (L13510-L13531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13510-L13531)

```diff
-               characters: "general:characters",
-               hat: "general:hat",
-               head: "general:hair",
-               body: "general:body",
-               hands: "general:hands",
-               legs: "general:legs",
-               shoes: "general:shoes",
-               eyebrows: "general:eyebrows",
-               eyes: "general:eyes",
-               skin: "general:skin",
-               back: "general:backCosmetic",
-               cape: "general:cape",
-               nameColour: "general:name",
-               profileEffect: "general:profileEffect",
-               emote: "general:emotes",
-               pet: "general:pet",
- ... (6 more removed lines; see GitHub link above)
+               x: aU.x - EU.width,
+               y: sU
+             };
+             break;
+           default:
```

#### 451. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13533-L13556` → after: `L36840-L37217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R36840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L36840-L37217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L36840-L37217) · [Before (L13533-L13556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13533-L13556)

```diff
-               newMap: [{
-                 translationKey: "homePage:newMapBadge"
-               }],
-               newMaps: [{
-                 translationKey: "homePage:newMapsBadge"
-               }],
-               popular: [{
-                 translationKey: "homePage:popularBadge"
-               }],
-               updated: [{
-                 translationKey: "homePage:updatedBadge"
-               }],
-               new: [{
-                 translationKey: "homePage:newBadge"
-               }],
-               limitedTimeGame: [{
- ... (8 more removed lines; see GitHub link above)
+               x: aU.x,
+               y: aU.y
+             }
+         }
+         var hU = XU ? Ep(XU) : null;
+         if (null != hU) {
+           var DU = "y" === hU ? "height" : "width";
+           switch (dU) {
+             case SU:
+               pU[hU] = pU[hU] - (aU[DU] / 2 - EU[DU] / 2);
+               break;
+             case iU:
+               pU[hU] = pU[hU] + (aU[DU] / 2 - EU[DU] / 2)
+           }
+         }
+         return pU
+ ... (362 more added lines; see GitHub link above)
```

#### 452. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13558-L13562` → after: `L37219-L37683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R37219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L37219-L37683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L37219-L37683) · [Before (L13558-L13562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13558-L13562)

```diff
- 
-           function ym(mm) {
-             return "custom" === mm.type ? mm.text : "event" === mm.type ? [{
-               translationKey: "homePage:eventBadge"
-             }] : Km[mm.type]
+           if (RU) {
+             if (XU) {
+               var GU, iU = "y" === WU ? BU : NU,
+                 jU = "y" === WU ? uU : YU,
+                 eU = "y" === WU ? "height" : "width",
+                 QU = RU[WU],
+                 tU = QU + CU[iU],
+                 JU = QU - CU[jU],
+                 yU = KU ? -PU[eU] / 2 : 0,
+                 kU = TU === SU ? FU[eU] : PU[eU],
+                 oU = TU === SU ? -PU[eU] : -FU[eU],
+                 gU = pU.elements.arrow,
+                 mU = KU && gU ? lU(gU) : {
+                   width: 0,
+                   height: 0
+                 },
+ ... (449 more added lines; see GitHub link above)
```

#### 453. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13564-L13570` → after: `L37685-L37784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R37685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L37685-L37784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L37685-L37784) · [Before (L13564-L13570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13564-L13570)

```diff
-           const em = ["Minigames", "Puzzle", "Escape", "Parkour", "Cool Parkour", "Two Player Parkour", "Clutch Parkour", "Challenging Parkour", "Progressive Parkour", "Themed Parkour", "Obby", "Tower", "Roleplay", "Arena", "Duels", "Shooting", "Survival", "Simulator", "Tycoon",  … [truncated]
-             Fm = ["minigames", "pvp", "moddedSurvival", "simulator", "parkourObby", "pve", "horror", "roleplay", "other"],
-             bm = ["customGames", "minigames", "pvp", "moddedSurvival", "newCustomGames", "updatedCustomGames", "simulator", "parkourObby", "pve", "horror", "roleplay", "other", "boostedGames"],
-             Vm = 7;
- 
-           function Dm(mm) {
-             return "customGames" === mm ? 2 : 1
+       }
+       var kp = ["styles", "attributes"],
+         op = {
+           getBoundingClientRect: yp()
+         },
+         gp = {
+           closeOnOutsideClick: !0,
+           closeOnTriggerHidden: !1,
+           defaultVisible: !1,
+           delayHide: 0,
+           delayShow: 0,
+           followCursor: !1,
+           interactive: !1,
+           mutationObserverOptions: {
+             attributes: !0,
+             childList: !0,
+ ... (84 more added lines; see GitHub link above)
```

#### 454. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13572-L13574` → after: `L37786-L37804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R37786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L37786-L37804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L37786-L37804) · [Before (L13572-L13574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13572-L13574)

```diff
- 
-           function um(mm, xm) {
-             return xm * Dm(mm)
+         }), [FU, IU]), XU.useEffect((function() {
+           if (null != AU && PU("click")) return AU.addEventListener("click", xU),
+             function() {
+               return AU.removeEventListener("click", xU)
+             }
+         }), [AU, PU, xU]), XU.useEffect((function() {
+           if (null != AU && PU("double-click")) return AU.addEventListener("dblclick", xU),
+             function() {
+               return AU.removeEventListener("dblclick", xU)
+             }
+         }), [AU, PU, xU]), XU.useEffect((function() {
+           if (null != AU && PU("right-click")) {
+             var UU = function(UU) {
+               UU.preventDefault(), xU()
+             };
+             return AU.addEventListener("contextmenu", UU),
+ ... (3 more added lines; see GitHub link above)
```

#### 455. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13578` → after: `L37832-L37834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R37832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L37832-L37834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L37832-L37834) · [Before (L13578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13578)

```diff
-             return "boostedGames" === mm
+             var pU = UU.clientX,
+               aU = UU.clientY;
+             op.getBoundingClientRect = yp(pU, aU), null == RU || RU()
```

#### 456. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13580-L13587` → after: `L37836-L37842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R37836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L37836-L37842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L37836-L37842) · [Before (L13580-L13587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13580-L13587)

```diff
- 
-           function tm(mm) {
-             if ("customGames" === mm) return "Top Custom Games";
-             if ("newCustomGames" === mm) return "New Games";
-             if ("updatedCustomGames" === mm) return "Updated Games";
-             if ("boostedGames" === mm) return "Boosted Games";
-             const xm = om[mm];
-             return xm.endsWith("games") ? xm : `${xm} Games`
+         }), [sU.followCursor, AU, RU]), XU.useEffect((function() {
+           if (null != KU && null != RU && null != sU.mutationObserverOptions) {
+             var UU = new MutationObserver(RU);
+             return UU.observe(KU, sU.mutationObserverOptions),
+               function() {
+                 return UU.disconnect()
+               }
```

#### 457. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13589-L13602` → after: `L37844-L37905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R37844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L37844-L37905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L37844-L37905) · [Before (L13589-L13602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13589-L13602)

```diff
-           const Jm = ["top_custom_game_row_1_from_end", "top_custom_game_row_end"];
-           const Am = {
-             top_custom_game_row_1_from_end: {
-               categoryGroup: "customGames",
-               positionFromEnd: 1
-             },
-             top_custom_game_row_end: {
-               categoryGroup: "customGames",
-               positionFromEnd: 0
-             }
-           };
- 
-           function Zm(mm) {
-             return Jm.filter((xm => Am[xm].categoryGroup === mm)).sort(((mm, xm) => Am[xm].positionFromEnd - Am[mm].positionFromEnd))
+         }), [sU.mutationObserverOptions, KU, RU]);
+         return (0, cU.e)({
+           getArrowProps: function(UU) {
+             return void 0 === UU && (UU = {}), (0, cU.e)({}, UU, qU.arrow, {
+               style: (0, cU.e)({}, UU.style, WU.arrow),
+               "data-popper-arrow": !0
+             })
+           },
+           getTooltipProps: function(UU) {
+             return void 0 === UU && (UU = {}), (0, cU.e)({}, UU, {
+               style: (0, cU.e)({}, UU.style, WU.popper)
+             }, qU.popper, {
+               "data-popper-interactive": sU.interactive
+             })
+           },
+           setTooltipRef: VU,
+ ... (46 more added lines; see GitHub link above)
```

#### 458. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13604-L13610` → after: `L37907-L37913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R37907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L37907-L37913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L37907-L37913) · [Before (L13604-L13610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13604-L13610)

```diff
- 
-           function km(mm, xm) {
-             const {
-               categoryGroup: Qm,
-               positionFromEnd: am
-             } = Am[mm];
-             return um(Qm, xm) - 1 - am
+           if (aU && UU instanceof Map && dU instanceof Map) {
+             if (UU.size !== dU.size) return !1;
+             for (DU = UU.entries(); !(sU = DU.next()).done;)
+               if (!dU.has(sU.value[0])) return !1;
+             for (DU = UU.entries(); !(sU = DU.next()).done;)
+               if (!XU(sU.value[1], dU.get(sU.value[0]))) return !1;
+             return !0
```

#### 459. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13612-L13629` → after: `L37915-L37919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R37915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L37915-L37919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L37915-L37919) · [Before (L13612-L13629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13612-L13629)

```diff
-           const om = {
-               parkourObby: "Parkour Obby",
-               roleplay: "Roleplay",
-               pvp: "PvP",
-               simulator: "Simulator",
-               pve: "PvE",
-               minigames: "Minigames",
-               horror: "Horror",
-               moddedSurvival: "Modded Survival",
-               other: "Other"
-             },
-             Sm = {
-               Survival: "Modded Survival"
-             };
- 
-           function Tm(mm) {
- ... (2 more removed lines; see GitHub link above)
+           if (EU && UU instanceof Set && dU instanceof Set) {
+             if (UU.size !== dU.size) return !1;
+             for (DU = UU.entries(); !(sU = DU.next()).done;)
+               if (!dU.has(sU.value[0])) return !1;
+             return !0
```

#### 460. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13631-L13637` → after: `L37921-L37925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R37921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L37921-L37925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L37921-L37925) · [Before (L13631-L13637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13631-L13637)

```diff
- 
-           function rm(mm) {
-             const xm = mm.trim().toLowerCase();
-             return xm ? em.filter((mm => {
-               const Qm = Tm(mm).toLowerCase();
-               return mm.toLowerCase().includes(xm) || Qm.includes(xm)
-             })) : []
+           if (cU && ArrayBuffer.isView(UU) && ArrayBuffer.isView(dU)) {
+             if ((HU = UU.length) != dU.length) return !1;
+             for (sU = HU; 0 !== sU--;)
+               if (UU[sU] !== dU[sU]) return !1;
+             return !0
```

#### 461. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13640-L13648` → after: `L37985-L38358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R37985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L37985-L38358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L37985-L38358) · [Before (L13640-L13648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13640-L13648)

```diff
-               parkourObby: ["Puzzle", "Escape", "Parkour", "Cool Parkour", "Obby", "Tower", "Two Player Parkour", "Clutch Parkour", "Challenging Parkour", "Progressive Parkour", "Themed Parkour"],
-               roleplay: ["Roleplay"],
-               pvp: ["Arena", "Duels", "Shooting"],
-               simulator: ["Simulator", "Tycoon", "Clicker"],
-               pve: ["Building", "Lucky Block", "PvE", "Adventure"],
-               minigames: ["Minigames"],
-               horror: ["Horror"],
-               moddedSurvival: ["Survival"],
-               other: ["Cool Build", "Other", "Racing", "Driving", "Holiday"]
+             FontAwesomeIcon: aU.FontAwesomeIcon
+           };
+           return nU = EU, MU = void 0, (0, DU.l)(), EU
+         }));
+         return UU.catch((UU => {
+           console.warn("Failed to load the icon renderer", UU), (0, hU.bC)(UU), (0, DU.c)("renderer", (() => {
+             MU = void 0
+           }))
+         })), MU = UU, UU
+       }
+ 
+       function VU() {
+         return nU
+       }
+ 
+       function bU(UU) {
+ ... (358 more added lines; see GitHub link above)
```

#### 462. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13650-L13665` → after: `L38360-L38701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R38360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L38360-L38701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L38360-L38701) · [Before (L13650-L13665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13650-L13665)

```diff
-             sm = {};
-           for (const Ax of Fm)
-             for (const mm of dm[Ax]) sm[mm] = Ax;
- 
-           function Gm(mm) {
-             return sm[mm]
-           }
-           let fm = function(mm) {
-             return mm[mm.SETTINGS = 0] = "SETTINGS", mm[mm.CUSTOMISATION = 1] = "CUSTOMISATION", mm[mm.SHOP = 2] = "SHOP", mm[mm.LOBBY_LEADERBOARD = 3] = "LOBBY_LEADERBOARD", mm[mm.COSMETIC_SHOP = 4] = "COSMETIC_SHOP", mm[mm.SOCIAL = 5] = "SOCIAL", mm[mm.SEASON_PASS = 6] = "SEASO … [truncated]
-           }({});
-           const hm = "achievements";
- 
-           function Um(mm) {
-             var xm;
-             return (0, am.h)(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.color) && void 0 !== xm ? xm : null === mm || void 0 === mm ? void 0 : mm.colour)
-           }
+             connected: aU
+           }), aU && UU.isTrusted && ((0, XU.e)(UU.gamepad) ? VU() : (0, HU.c)(UU.gamepad))
+         },
+         CU = () => {
+           var UU;
+           const pU = null !== (UU = nU) && void 0 !== UU ? UU : [];
+           return nU = null, window.removeEventListener("gamepadconnected", bU), window.removeEventListener("gamepaddisconnected", bU), pU
+         };
+       cU.featureFlags.useControllerSupport && "undefined" !== typeof window && (window.addEventListener("gamepadconnected", bU), window.addEventListener("gamepaddisconnected", bU));
+       const rU = () => {
+           if (!cU.featureFlags.useControllerSupport || "function" !== typeof navigator.getGamepads) return;
+           let UU = [];
+           try {
+             UU = navigator.getGamepads()
+           } catch {
+             return
+ ... (326 more added lines; see GitHub link above)
```

#### 463. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13667-L13668` → after: `L38703-L38704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R38703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L38703-L38704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L38703-L38704) · [Before (L13667-L13668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13667-L13668)

```diff
-           function Nm(mm) {
-             return "object" === typeof mm && "type" in mm && "ProgressBar" === mm.type
+           function sU() {
+             clearTimeout(HU), window.removeEventListener("resize", nU), TU() && DU.off("change", vU)
```

#### 464. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13671-L13672` → after: `L38707-L38708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R38707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L38707-L38708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L38707-L38708) · [Before (L13671-L13672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13671-L13672)

```diff
-           function wm(mm) {
-             return "object" === typeof mm && "type" in mm && "StyledKeyBinding" === mm.type
+           function vU() {
+             DU.isFullscreen || (sU(), aU || (null === XU ? hU.g.removeItem(cU) : hU.g.setItem(cU, XU), AU()))
```

#### 465. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13676-L13677` → after: `L38711-L38713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R38711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L38711-L38713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L38711-L38713) · [Before (L13676-L13677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13676-L13677)

```diff
-           function Em(mm) {
-             const xm = [];
+           function AU() {
+             aU = !0, clearTimeout(dU), clearTimeout(EU);
+             const UU = performance.now();
```

#### 466. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13679-L13682` → after: `L38715-L38718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R38715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L38715-L38718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L38715-L38718) · [Before (L13679-L13682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13679-L13682)

```diff
-             for (const am of mm.matchAll(Im)) am.index > Qm && xm.push(mm.slice(Qm, am.index)), xm.push({
-               icon: am[1]
-             }), Qm = am.index + am[0].length;
-             return Qm < mm.length && xm.push(mm.slice(Qm)), xm
+             const XU = aU => {
+               cU++, cU >= GU && aU - UU >= LU || cU >= SU ? setTimeout(pU, 0) : requestAnimationFrame(XU)
+             };
+             requestAnimationFrame(XU)
```

#### 467. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13685-L13697` → after: `L38721-L38806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R38721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L38721-L38806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L38721-L38806) · [Before (L13685-L13697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13685-L13697)

```diff
-           function Bm(mm) {
-             return mm.replace(/(\s*)\[\[([^[\]]+)\]\]/g, ((xm, Qm, am, Xm) => {
-               const Om = mm.slice(0, Xm);
-               return [am, `${am}s`, `${am}es`].some((mm => Om.endsWith(mm))) ? "" : Qm + am
-             }))
-           }
-           const pm = {
-               creative: "Creative",
-               survival: "Survival",
-               peaceful: "Peaceful",
-               survivaladventure: "Survival Adventure",
-               peacefuladventure: "Peaceful Adventure",
-               spectator: "Spectator"
+           function nU() {
+             clearTimeout(EU);
+             const {
+               innerWidth: UU,
+               innerHeight: pU,
+               screen: dU
+             } = window;
+             if (UU <= pU || dU.width <= dU.height) return;
+             const HU = `${UU}x${pU}`,
+               sU = Math.abs(pU - dU.height) <= 1;
+             sU && DU.isFullscreen && hU.g.setItem(cU, HU), aU || (HU === XU || sU && Math.abs(UU - dU.width) <= 1 ? AU() : null === XU && (EU = window.setTimeout(AU, 700)))
+           }
+           window.addEventListener("resize", nU), UU.then((UU => {
+             UU ? (DU.on("change", vU), nU()) : (sU(), AU())
+           }))
+         }))
+ ... (70 more added lines; see GitHub link above)
```

#### 468. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13699-L13705` → after: `L38808-L38818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R38808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L38808-L38818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L38808-L38818) · [Before (L13699-L13705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13699-L13705)

```diff
-             lm = {
-               creative: "/textures/games/classic_creative/bloxd_creative_thumbnail_small.jpg",
-               survival: "/textures/games/classic_survival/bloxd_survival_thumbnail_small.jpg",
-               peaceful: "/textures/games/classic/bloxd_peaceful_thumbnail_small.jpg",
-               survivaladventure: "/textures/games/classic_survival/bloxd_survival_thumbnail_small.jpg",
-               peacefuladventure: "/textures/games/classic/bloxd_peaceful_thumbnail_small.jpg",
-               spectator: "/textures/games/classic_creative/bloxd_creative_thumbnail_small.jpg"
+             exit: function() {
+               return new Promise(function(UU, aU) {
+                 if (this.isFullscreen) {
+                   var cU = function() {
+                     this.off("change", cU), UU()
+                   }.bind(this);
+                   this.on("change", cU);
+                   var XU = pU[EU.exitFullscreen]();
+                   XU instanceof Promise && XU.then(cU).catch(aU)
+                 } else UU()
+               }.bind(this))
```

#### 469. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13707-L13710` → after: `L38820-L38821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R38820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L38820-L38821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L38820-L38821) · [Before (L13707-L13710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13707-L13710)

```diff
-             Mm = {
-               global: "Per Variation",
-               perLobby: "Per Lobby",
-               none: "None"
+             toggle: function(UU, pU) {
+               return this.isFullscreen ? this.exit() : this.request(UU, pU)
```

#### 470. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13712-L13717` → after: `L38823-L38824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R38823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L38823-L38824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L38823-L38824) · [Before (L13712-L13717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13712-L13717)

```diff
-             im = {
-               default: "Default",
-               flat: "Flat",
-               twoDimensions: "One Block Wide",
-               skyGrid: "Sky Grid",
-               customSchematic: "Custom Schematic"
+             onchange: function(UU) {
+               this.on("change", UU)
```

#### 471. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13720-L13751` → after: `L39123-L39145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R39123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L39123-L39145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L39123-L39145) · [Before (L13720-L13751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13720-L13751)

```diff
-               default: "/textures/games/classic/mapTypes/default.jpg",
-               flat: "/textures/games/classic/mapTypes/flat.jpg",
-               twoDimensions: "/textures/games/classic/mapTypes/2d.jpg",
-               skyGrid: "/textures/games/classic/mapTypes/skygrid.jpg",
-               customSchematic: "/textures/games/classic/mapTypes/customSchematic.jpg"
-             },
-             jm = ["bloxdk12.com", "bloxd.com", "bloxd.dev", "doodlecube.io", "bloxdhop.io", "eviltower.io", "playbloxd.com", "buildminecreate.com", "buildhub.work", "buildhub.club", "skillhub.vip", "classcraft.space", "classcraft.site", "collabspace.space", "creativebuilding.site … [truncated]
-           let qm = function(mm) {
-             return mm.BLOXD_IO = "bloxd.io", mm.BLOXD_COM = "bloxd.com", mm.BLOXD_HOP_IO = "bloxdhop.io", mm.BLOXD_K12_COM = "bloxdk12.com", mm.DOODLE_CUBE_IO = "doodlecube.io", mm.EVIL_TOWER_IO = "eviltower.io", mm.PLAY_BLOXD_COM = "playbloxd.com", mm
-           }({});
-           const zm = 7,
-             Lm = 50;
- 
-           function Cm(mm) {
-             return mm.flatMap((mm => "customGame" === mm.type ? [mm.preview] : []))
-           }
- ... (16 more removed lines; see GitHub link above)
+               interactive: !0,
+               "data-pad-default-focus": WU || void 0,
+               "data-pad-ignore": qU || void 0,
+               "data-pad-back": lU || void 0,
+               "data-pad-key": RU,
+               "data-pad-destructive": FU || void 0,
+               "data-pad-mouse-only": PU || void 0,
+               "data-pad-tab": void 0 === IU ? void 0 : "",
+               "data-pad-selected": IU ? "true" : void 0,
+               "aria-label": xU,
+               "aria-pressed": zU,
+               "aria-expanded": BU,
+               title: uU,
+               "data-click-sound": YU,
+               ...(0, vU.getAnalyticsClickAttributes)(ZU, EU || XU),
+               className: KU("NewButton", aU, {
+ ... (7 more added lines; see GitHub link above)
```

#### 472. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13753-L13755` → after: `L39147-L39152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R39147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L39147-L39152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L39147-L39152) · [Before (L13753-L13755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13753-L13755)

```diff
-               appStore: {
-                 color: "#000000",
-                 icon: "apple"
+               onClick: GU ? HU : void 0,
+               onPointerDown: GU ? UU => {
+                 null === iU || void 0 === iU || iU.onPointerDown(UU), null === sU || void 0 === sU || sU(UU)
+               } : void 0,
+               onPointerUp: UU => {
+                 null === iU || void 0 === iU || iU.onPointerUp(UU), null === hU || void 0 === hU || hU(UU)
```

#### 473. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13757-L13760` → after: `L39154-L39221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R39154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L39154-L39221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L39154-L39221) · [Before (L13757-L13760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13757-L13760)

```diff
-               googlePlay: {
-                 color: "#01875F",
-                 icon: "google-play"
-               }
+               onPointerEnter: AU,
+               onPointerLeave: VU,
+               ref: pU,
+               children: (0, MU.jsxs)(MU.Fragment, {
+                 children: [(0, MU.jsx)("div", {
+                   className: "ButtonClip"
+                 }), (0, MU.jsx)("div", {
+                   className: "ButtonBody",
+                   children: TU
+                 }), XU && (0, MU.jsx)("div", {
+                   className: "ButtonLoadingOverlay",
+                   children: (0, MU.jsx)(dU.c, {})
+                 })]
+               })
+             };
+           return SU ? (0, MU.jsx)(cU.e, {
+ ... (52 more added lines; see GitHub link above)
```

#### 474. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13762-L13790` → after: `L39223-L39244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R39223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L39223-L39244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L39223-L39244) · [Before (L13762-L13790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13762-L13790)

```diff
-             vx = [{
-               name: "Discord",
-               handle: "discord.gg/playbloxd",
-               url: "https://discord.gg/playbloxd",
-               ...Yx.discord,
-               achLink: "discord_visit"
-             }, {
-               name: "YouTube",
-               handle: "@playbloxd",
-               url: "https://www.youtube.com/@playbloxd",
-               color: "#FF0033",
-               icon: "youtube",
-               achLink: "youtube_visit"
-             }, {
-               name: "TikTok",
-               handle: "@playbloxd",
- ... (13 more removed lines; see GitHub link above)
+             children: aU
+           });
+           const xU = TU && !XU ? hU.e : null,
+             zU = fU && !XU ? (0, DU.f)(AU, fU) : null;
+           return (0, MU.jsx)("div", {
+             ...CU({
+               disabled: XU,
+               stopPropagation: RU,
+               focusOnClick: PU
+             }),
+             "data-pad-key": WU,
+             "data-pad-destructive": qU || void 0,
+             "data-pad-secondary": lU,
+             "data-camera-keeper": FU ? "" : void 0,
+             "data-click-sound": IU,
+             "aria-pressed": HU,
+ ... (6 more added lines; see GitHub link above)
```

#### 475. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13792-L13819` → after: `L39246-L39247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R39246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L39246-L39247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L39246-L39247) · [Before (L13792-L13819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13792-L13819)

```diff
-             Kx = "127335251";
- 
-           function yx(mm, xm, Qm) {
-             const am = new URL(cx[mm]);
-             return "googlePlay" === mm ? am.searchParams.set("referrer", new URLSearchParams({
-               utm_source: "bloxd.io",
-               utm_medium: xm,
-               utm_campaign: `${Qm}.${xm}`
-             }).toString()) : (am.searchParams.set("pt", Kx), am.searchParams.set("ct", xm), am.searchParams.set("mt", "8")), am.toString()
-           }
- 
-           function ex(mm, xm) {
-             return {
-               id: "app_link.open",
-               value: `${mm}:${xm}`
-             }
- ... (12 more removed lines; see GitHub link above)
+             onPointerUp: UU => {
+               null === xU || void 0 === xU || xU.onPointerUp(UU), null === zU || void 0 === zU || zU.onPointerUp(UU)
```

#### 476. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13821-L13833` → after: `L39249-L39561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R39249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L39249-L39561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L39249-L39561) · [Before (L13821-L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13821-L13833)

```diff
-             googlePlay: {
-               name: "Google Play",
-               handle: "Bloxd.io for Android"
-             }
-           };
- 
-           function Vx(mm, xm, Qm) {
-             return {
-               ...bx[mm],
-               url: yx(mm, xm, Qm),
-               ...Yx[mm],
-               click: ex(xm, mm),
-               store: mm
+             className: ZU,
+             onClick: UU => {
+               RU && UU.stopPropagation(), XU || AU(UU)
+             },
+             ref: pU,
+             children: aU
+           })
+         }));
+ 
+       function zU(UU) {
+         return (0, EU.forwardRef)(((pU, aU) => (0, MU.jsx)(xU, {
+           ...pU,
+           className: KU(UU, pU.className),
+           ref: aU
+         })))
+       }
+ ... (297 more added lines; see GitHub link above)
```

#### 477. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13835-L13854` → after: `L39563-L40158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R39563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L39563-L40158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L39563-L40158) · [Before (L13835-L13854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13835-L13854)

```diff
-           }
- 
-           function Dx(mm, xm) {
-             return [Vx("appStore", mm, xm), Vx("googlePlay", mm, xm), {
-               name: "Microsoft Store",
-               handle: "Bloxd.io for Windows",
-               url: "https://apps.microsoft.com/detail/9P0RJ8FFRG7H",
-               color: "#0078D4",
-               icon: "windows",
-               click: ex(mm, "microsoftStore")
-             }]
-           }
-           const ux = {
-               next: "sbgSpectateNext",
-               flyFree: "sbgSpectateFlyFree",
-               watch: "sbgSpectateWatch",
- ... (4 more removed lines; see GitHub link above)
+             return (0, hU.jsxs)("div", {
+               className: "LogoLoaderProgressBar",
+               children: [aU >= 0 && aU < 1 && (0, hU.jsx)("div", {
+                 className: "LogoLoaderProgressBarText",
+                 children: (0, hU.jsxs)("span", {
+                   className: "LogoLoaderProgressBarPercent",
+                   children: [Math.round(100 * aU), "%"]
+                 })
+               }), UU]
+             })
+           })(), vU && AU && dU.featureFlags.useChristmasTheme && (0, hU.jsx)(HU.d, {
+             name: "hat-santa",
+             kit: "duotone",
+             className: "LoaderSantaHat"
+           })]
+         })
+ ... (580 more added lines; see GitHub link above)
```

#### 478. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L13856-L14006` → after: `L40160-L40252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R40160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L40160-L40252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L40160-L40252) · [Before (L13856-L14006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L13856-L14006)

```diff
-             Px = 24,
-             tx = 500;
- 
-           function Jx(mm, xm, Qm) {
-             if (0 === mm.length) return null;
-             const am = null === xm ? -1 : mm.indexOf(xm);
-             return -1 === am ? 1 === Qm ? mm[0] : mm[mm.length - 1] : mm[(am + Qm + mm.length) % mm.length]
-           }
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => Om,
-             h: () => nm
-           });
-           const am = new RegExp("^(?:[\\s#.,%/+]|[\\w-]+(?![\\w(-])|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color-mix|color|light-dark)\\([\\w\\s#.,%/+-]*\\))*$", "i"),
-             Xm = 200;
- 
- ... (135 more removed lines; see GitHub link above)
+             cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+           if (!cU) return this.sendSocialApiRequest(UU, pU, aU, EU);
+           const XU = this.socialApiRequestCache[cU],
+             dU = this.hashSocialApiRequest(UU, aU);
+           if (XU.has(dU)) return XU.get(dU);
+           const HU = this.inFlightCachedRequests.get(dU);
+           if ((null === HU || void 0 === HU ? void 0 : HU.userContext) === pU && performance.now() - HU.sentAt < 1e4) return HU.request;
+           const sU = () => {
+               var UU;
+               return (null === (UU = this.inFlightCachedRequests.get(dU)) || void 0 === UU ? void 0 : UU.request) === hU
+             },
+             hU = this.sendSocialApiRequest(UU, pU, aU, EU).then((UU => (sU() && XU.set(dU, UU), UU))).finally((() => {
+               sU() && this.inFlightCachedRequests.delete(dU)
+             }));
+           return this.inFlightCachedRequests.set(dU, {
+             userContext: pU,
+ ... (77 more added lines; see GitHub link above)
```

#### 479. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14008-L14036` → after: `L40254-L40276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R40254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L40254-L40276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L40254-L40276) · [Before (L14008-L14036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14008-L14036)

```diff
-             type: "Shooting",
-             title: "game:cubeWarfare",
-             description: "game:cubeWarfareDescription",
-             smallPicture: "bloxd_warfare_thumbnail_small_gun",
-             largePicture: "bloxd_warfare_thumbnail_large_gun",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-05-06T12:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             listedVariations: ["shooting_tdm", "shooting_ffa"],
-             variationThumbnailUseBigRatio: !0,
-             customLobbyCustomSchematicLimit: 10,
-             firebaseConfig: {
- ... (13 more removed lines; see GitHub link above)
+             ffSection: pU,
+             ffValue: aU
+           };
+           return this.makeSocialApiRequest("/social/set-friends-feed-privacy", UU, EU, {
+             retries: 0
+           })
+         }
+         async setSocialLink(UU, pU, aU) {
+           return this.makeSocialApiRequest("/social/set-social-link", UU, {
+             platform: pU,
+             handle: aU
+           }, {
+             retries: 0
+           })
+         }
+         async clearSocialLink(UU, pU) {
+ ... (7 more added lines; see GitHub link above)
```

#### 480. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14038-L14053` → after: `L40278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R40278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L40278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L40278) · [Before (L14038-L14053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14038-L14053)

```diff
-             type: "Tower",
-             title: "game:evilTower",
-             description: "game:evilTowerDescription",
-             smallPicture: "bloxd_eviltower_thumbnail_small",
-             largePicture: "bloxd_eviltower_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             firebaseConfig: {
-               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-               projectId: "bloxd-ee1aa",
-               storageBucket: "bloxd-ee1aa.appspot.com",
-               messagingSenderId: "758847442742",
-               appId: "1:758847442742:web:8db3066ad00bd376f02d97",
-               measurementId: "G-JQKEJ7MNWN"
+               events: pU
```

#### 481. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14055` → after: `L40280-L40592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R40280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L40280-L40592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L40280-L40592) · [Before (L14055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14055)

```diff
-             shaderPackPolicy: "allow"
+             cU = {
+               retries: 0,
+               keepalive: aU,
+               pageUnloading: bU.c
+             };
+           return this.makeSocialApiRequest("/social/analytics/report-events", UU, EU, cU)
+         }
+         async getStudioAiGameServer(UU, pU) {
+           return this.makeSocialApiRequest("/social/studio-ai-game-server", UU, {}, {
+             retries: 0,
+             signal: pU
+           })
+         }
+         async setDirectMessagesOff(UU, pU) {
+           return this.makeSocialApiRequest("/social/set-direct-messages-off", UU, {
+             off: pU
+ ... (297 more added lines; see GitHub link above)
```

#### 482. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14057-L14060` → after: `L40594-L40608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R40594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L40594-L40608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L40594-L40608) · [Before (L14057-L14060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14057-L14060)

```diff
-         }, , , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => am
-           });
+         }
+         async favouriteLobby(UU, pU) {
+           return this.makeSocialApiRequest("/social/favourite-lobby", UU, {
+             lobbyName: pU
+           })
+         }
+         async unfavouriteLobby(UU, pU) {
+           return this.makeSocialApiRequest("/social/unfavourite-lobby", UU, {
+             lobbyName: pU
+           })
+         }
+         async matchmakePlayer(UU, pU, aU, EU) {
+           let cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+             XU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+           UU.markTrafficCodeWanted();
```

#### 483. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14062-L14088` → after: `L40610-L40655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R40610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L40610-L40655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L40610-L40655) · [Before (L14062-L14088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14062-L14088)

```diff
-             type: "Survival",
-             title: "game:oneBlock",
-             description: "game:oneBlockDescription",
-             smallPicture: "bloxd_oneblock_thumbnail_small_1",
-             largePicture: "bloxd_oneblock_thumbnail_large_1",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-06-23T11:00:00Z")
-             }, {
-               type: "popular"
-             }],
-             useRejoinLastLobbyButton: !0,
-             additionalMetaTags: [],
-             firebaseConfig: {
-               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
- ... (11 more removed lines; see GitHub link above)
+             gameNameWithVariation: aU,
+             languages: EU,
+             inputClass: (0, TU.e)()
+           };
+           return XU && (dU.review = !0), (0, DU.I)(pU) || (dU.lobbyNameOrDiscordContext = "string" !== typeof pU ? pU.getSerialisableParams() : pU), vU.clientSidePartyStateManager.isInParty() && (vU.clientSidePartyStateManager.isThisClientLeader() ? dU.partyCode = vU.clientSidePa … [truncated]
+             retries: cU ? 0 : 3,
+             minTimeout: 2e3
+           })
+         }
+         async getGame(UU, pU) {
+           let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+           const EU = this.gameCacheGeneration,
+             cU = performance.now(),
+             XU = await this.makeSocialApiRequest("/social/get-game", UU, {
+               schematicId: pU
+             }, void 0, aU ? void 0 : "getGame").catch(this.markTakenDownOnRefusal);
+ ... (30 more added lines; see GitHub link above)
```

#### 484. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14090-L14102` → after: `L40657-L40672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R40657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L40657-L40672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L40657-L40672) · [Before (L14090-L14102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14090-L14102)

```diff
-             type: "Adventure",
-             title: "Skyblock",
-             description: "game:skyblockDescription",
-             smallPicture: "skyblock_thumbnail_small",
-             largePicture: "skyblock_thumbnail_large",
-             canCreateCustomLobbies: !1,
-             thumbnailUseLongRatio: !1,
-             useRejoinLastLobbyButton: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: Qm(510).f
-             }],
-             additionalMetaTags: []
+             noUpdateTTL: !0
+           };
+           this.socialApiRequestCache.getGame.set(this.hashSocialApiRequest("/social/get-game", {
+             schematicId: UU.schematicId
+           }), UU, cU), UU.urlId && this.socialApiRequestCache.getGame.set(this.hashSocialApiRequest("/social/get-game", {
+             urlId: UU.urlId
+           }), UU, cU)
+         }
+         async getGamesByAnalyticsIds(UU, pU) {
+           for (const cU of pU) this.pendingGameAnalyticsIds.add(cU);
+           null === this.pendingGamesByAnalyticsIdsRequest && (this.pendingGamesByAnalyticsIdsRequest = this.sendBatchedGamesByAnalyticsIdsRequest(UU));
+           const aU = await this.pendingGamesByAnalyticsIdsRequest,
+             EU = {};
+           for (const cU of pU) {
+             const UU = aU[cU];
+             void 0 !== UU && (EU[cU] = UU)
```

#### 485. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14104-L14107` → after: `L40674-L40695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R40674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L40674-L40695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L40674-L40695) · [Before (L14104-L14107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14104-L14107)

```diff
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => am,
-             f: () => Xm
+           return EU
+         }
+         async sendBatchedGamesByAnalyticsIdsRequest(UU) {
+           await new Promise((UU => {
+             setTimeout(UU, 50)
+           }));
+           const pU = Array.from(this.pendingGameAnalyticsIds).sort();
+           this.pendingGameAnalyticsIds.clear(), this.pendingGamesByAnalyticsIdsRequest = null;
+           const aU = [];
+           for (let EU = 0; EU < pU.length; EU += sU.ac) {
+             const cU = pU.slice(EU, EU + sU.ac);
+             aU.push(this.makeSocialApiRequest("/social/get-games-by-analytics-ids", UU, {
+               gameAnalyticsIds: cU
+             }, void 0, "getGamesByAnalyticsIds"))
+           }
+           return Object.assign({}, ...await Promise.all(aU))
+ ... (6 more added lines; see GitHub link above)
```

#### 486. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14109-L14114` → after: `L40697-L40709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R40697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L40697-L40709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L40697-L40709) · [Before (L14109-L14114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14109-L14114)

```diff
-           const am = new Date("2026-10-16T14:00:00Z"),
-             Xm = new Date("2026-11-02T14:00:00Z");
-           new Date("2026-11-06T15:00:00Z")
-         }, , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => am
+           return this.forgetGame(pU.schematicId), cU
+         }
+         forgetGame(UU) {
+           this.gameCacheGeneration++, this.dropCachedGame(UU)
+         }
+         dropCachedGame(UU) {
+           const pU = this.hashSocialApiRequest("/social/get-game", {
+               schematicId: UU
+             }),
+             aU = this.socialApiRequestCache.getGame.get(pU),
+             EU = new Set((0, KU.d)(UU));
+           null !== aU && void 0 !== aU && aU.urlId && EU.add(aU.urlId), this.invalidateCachedRequest("getGame", "/social/get-game", {
+             schematicId: UU
```

#### 487. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14116-L14146` → after: `L40711-L40712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R40711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L40711-L40712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L40711-L40712) · [Before (L14116-L14146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14116-L14146)

```diff
-           const am = {
-             type: "Arena",
-             title: "game:skyWars",
-             description: "game:skyWarsDescription",
-             smallPicture: "bloxd_skywars_thumbnail_small",
-             largePicture: "bloxd_skywars_thumbnail_large",
-             videoPreview: "bloxd_skywars_preview_video",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "newMap",
-               dateAdded: new Date("2026-02-04T12:00:00Z")
-             }, {
-               type: "updated",
-               dateAdded: new Date("2025-10-21T12:30:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
- ... (15 more removed lines; see GitHub link above)
+           for (const XU of EU) this.invalidateCachedRequest("getGame", "/social/get-game", {
+             urlId: XU
```

#### 488. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14148-L14178` → after: `L40714-L41320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R40714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L40714-L41320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L40714-L41320) · [Before (L14148-L14178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14148-L14178)

```diff
-           const am = {
-             type: "Building",
-             title: "game:plots",
-             description: "game:plotsDescription",
-             smallPicture: "bloxd_plots_thumbnail_small_1",
-             largePicture: "bloxd_plots_thumbnail_large_1",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !0,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19",
-             shaderPackPolicy: "allow"
-           }
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => am
- ... (15 more removed lines; see GitHub link above)
+           const cU = this.hashSocialApiRequest("/social/get-game", {}).slice(0, -2);
+           for (const XU of this.inFlightCachedRequests.keys()) XU.startsWith(cU) && this.inFlightCachedRequests.delete(XU)
+         }
+         async getPublishedGamePreviews(UU, pU) {
+           const aU = await this.makeSocialApiRequest("/social/get-published-game-previews", UU, pU, void 0, "getPublishedGamePreviews");
+           return {
+             ...aU,
+             results: this.withoutTakenDownGames(aU.results)
+           }
+         }
+         async getTopPublishedGamePreviews(UU, pU, aU, EU, cU) {
+           const XU = await this.makeSocialApiRequest("/social/get-top-published-game-previews", UU, {
+             schematicIdsToExclude: pU,
+             firstPartyGameNames: aU,
+             gamesPerRow: EU,
+             listedCustomGamePlaces: cU,
+ ... (591 more added lines; see GitHub link above)
```

#### 489. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14180-L14220` → after: `L41322-L41585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R41322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L41322-L41585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L41322-L41585) · [Before (L14180-L14220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14180-L14220)

```diff
-         }, , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => am
-           });
-           const am = {
-             type: "Arena",
-             title: "game:rocketSpleef",
-             description: "Fire rockets and be the last one standing",
-             smallPicture: "bloxd_rocketspleef_thumbnail_small_1",
-             largePicture: "bloxd_rocketspleef_thumbnail_large_1",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             customLobbyCustomSchematicLimit: 10,
-             firebaseConfig: {
- ... (25 more removed lines; see GitHub link above)
+         })
+       }));
+ 
+       function lU(UU) {
+         let {
+           to: pU,
+           replace: aU = !1
+         } = UU;
+         return (0, rU.jsx)(EU.c, {
+           to: IU(pU),
+           replace: aU
+         })
+       }
+ 
+       function RU() {
+         TU(PU())
+ ... (248 more added lines; see GitHub link above)
```

#### 490. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14222-L14238` → after: `L41587-L41627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R41587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L41587-L41627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L41587-L41627) · [Before (L14222-L14238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14222-L14238)

```diff
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => am
-           });
-           const am = {
-             type: "Lucky Block",
-             title: "game:luckyBattlegrounds",
-             description: "game:luckyBattlegroundsDescription",
-             smallPicture: "bloxd_luckybattlegrounds_thumbnail_small_2",
-             largePicture: "bloxd_luckybattlegrounds_thumbnail_large_2",
-             videoPreview: "bloxd_luckybattlegrounds_preview_video",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             urlGameNameWithoutVariation: "luckyblockbattle",
-             additionalMetaTags: [],
- ... (1 more removed lines; see GitHub link above)
+           let rU = (0, cU.q)(MU, {
+               relative: sU
+             }),
+             fU = TU(MU, {
+               replace: DU,
+               state: vU,
+               target: nU,
+               preventScrollReset: KU,
+               relative: sU
+             });
+           return EU.createElement("a", dU({}, bU, {
+             href: aU || rU,
+             onClick: CU || hU ? XU : function(UU) {
+               XU && XU(UU), UU.defaultPrevented || fU(UU)
+             },
+             ref: pU,
+ ... (25 more added lines; see GitHub link above)
```

#### 491. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14240-L14242` → after: `L41629-L41831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R41629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L41629-L41831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L41629-L41831) · [Before (L14240-L14242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14240-L14242)

```diff
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => am
+         }), [AU, vU, nU, dU, HU, aU, UU, sU, DU])
+       }
+ 
+       function fU(UU) {
+         let pU = EU.useRef(DU(UU)),
+           aU = EU.useRef(!1),
+           XU = (0, cU.u)(),
+           dU = EU.useMemo((() => vU(XU.search, aU.current ? null : pU.current)), [XU.search]),
+           HU = (0, cU.v)(),
+           sU = EU.useCallback(((UU, pU) => {
+             const EU = DU("function" === typeof UU ? UU(dU) : UU);
+             aU.current = !0, HU("?" + EU, pU)
+           }), [HU, dU]);
+         return [dU, sU]
+       }(function(UU) {
+         UU.UseScrollRestoration = "useScrollRestoration", UU.UseSubmitImpl = "useSubmitImpl", UU.UseFetcher = "useFetcher"
+ ... (187 more added lines; see GitHub link above)
```

#### 492. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14244-L14266` → after: `L41833-L42336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R41833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L41833-L42336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L41833-L42336) · [Before (L14244-L14266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14244-L14266)

```diff
-           const am = {
-             type: "Minigames",
-             title: "game:doodleCube",
-             description: "game:doodleCubeDescription",
-             smallPicture: "bloxd_doodle_thumbnail_small",
-             largePicture: "bloxd_doodle_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             listedVariations: ["doodle_solo", "doodle_duo"],
-             variationThumbnailUseBigRatio: !0,
-             firebaseConfig: {
-               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-               projectId: "bloxd-ee1aa",
-               storageBucket: "bloxd-ee1aa.appspot.com",
- ... (7 more removed lines; see GitHub link above)
+         let qU = uU(TU && TU.map((UU => Object.assign({}, UU, {
+           params: Object.assign({}, hU, UU.params),
+           pathname: (0, cU.v)([DU, aU.encodeLocation ? aU.encodeLocation(UU.pathname).pathname : UU.pathname]),
+           pathnameBase: "/" === UU.pathnameBase ? DU : (0, cU.v)([DU, aU.encodeLocation ? aU.encodeLocation(UU.pathnameBase).pathname : UU.pathnameBase])
+         }))), HU, EU || void 0);
+         return pU && qU ? XU.createElement(bU.Provider, {
+           value: {
+             location: dU({
+               pathname: "/",
+               search: "",
+               hash: "",
+               state: null,
+               key: "default"
+             }, vU),
+             navigationType: cU.f.Pop
+           }
+ ... (488 more added lines; see GitHub link above)
```

#### 493. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14268-L14359` → after: `L42338-L42607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R42338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L42338-L42607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L42338-L42607) · [Before (L14268-L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14268-L14359)

```diff
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => am
-           });
-           const am = {
-             type: "Roleplay",
-             title: "game:greenville",
-             description: "game:greenvilleDescription",
-             smallPicture: "bloxd_greenville_thumbnail_small_1",
-             largePicture: "bloxd_greenville_thumbnail_large_1",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-11-27T16:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
- ... (76 more removed lines; see GitHub link above)
+           return EU({}, UU, {
+             id: dU,
+             children: UU.children ? KU(UU.children, XU, aU) : void 0
+           })
+         }))
+       }
+ 
+       function VU(UU, pU, aU) {
+         void 0 === aU && (aU = "/");
+         let EU = YU(("string" === typeof pU ? vU(pU) : pU).pathname || "/", aU);
+         if (null == EU) return null;
+         let cU = bU(UU);
+         rU(cU);
+         let XU = null;
+         for (let dU = 0; null == XU && dU < cU.length; ++dU) XU = ZU(cU[dU], BU(EU));
+         return XU
+ ... (254 more added lines; see GitHub link above)
```

#### 494. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14361-L14389` → after: `L42609-L42777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R42609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L42609-L42777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L42609-L42777) · [Before (L14361-L14389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14361-L14389)

```diff
-         }, , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => am,
-             f: () => Xm
-           });
-           const am = 40,
-             Xm = {
-               type: "Survival",
-               title: "game:sandbox",
-               description: "",
-               smallPicture: "bloxd_peaceful_thumbnail_small",
-               thumbnailUseLongRatio: !1,
-               badges: [],
-               useRejoinLastLobbyButton: !0,
-               additionalMetaTags: [],
-               variationThumbnailUseBigRatio: !0,
- ... (13 more removed lines; see GitHub link above)
+           return pU
+         }
+         get done() {
+           return 0 === this.pendingKeysSet.size
+         }
+         get unwrappedData() {
+           return HU(null !== this.data && this.done, "Can only unwrap data on initialized and settled deferreds"), Object.entries(this.data).reduce(((UU, pU) => {
+             let [aU, EU] = pU;
+             return Object.assign(UU, {
+               [aU]: gU(EU)
+             })
+           }), {})
+         }
+         get pendingKeys() {
+           return Array.from(this.pendingKeysSet)
+         }
+ ... (153 more added lines; see GitHub link above)
```

#### 495. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14391-L14405` → after: `L42779-L42795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R42779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L42779-L42795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L42779-L42795) · [Before (L14391-L14405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14391-L14405)

```diff
-           const am = {
-             type: "Minigames",
-             title: "game:infection",
-             description: "game:infectionDescription",
-             smallPicture: "bloxd_infection_thumbnail_small",
-             largePicture: "bloxd_infection_thumbnail_large",
-             videoPreview: "bloxd_infection_preview_video",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "newMap",
-               dateAdded: new Date("2026-12-16T15:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+           var sU, hU;
+           CU = new AbortController;
+           let DU, vU, AU = Tp(UU.history, cU, CU.signal, XU && XU.submission);
+           if (XU && XU.pendingError) vU = {
+             [Rp(HU).route.id]: XU.pendingError
+           };
+           else if (XU && XU.submission && Lp(XU.submission.formMethod)) {
+             let UU = await jU(AU, cU, XU.submission, HU, {
+               replace: XU.replace
+             });
+             if (UU.shortCircuited) return;
+             DU = UU.pendingActionData, vU = UU.pendingActionError, dU = EU({
+               state: "loading",
+               location: cU
+             }, XU.submission), AU = new Request(AU.url, {
+               signal: AU.signal
+ ... (1 more added lines; see GitHub link above)
```

#### 496. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14407-L14409` → after: `L42797-L42817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R42797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L42797-L42817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L42797-L42817) · [Before (L14407-L14409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14407-L14409)

```diff
-         }, , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => am
+           let {
+             shortCircuited: nU,
+             loaderData: MU,
+             errors: KU
+           } = await eU(AU, cU, HU, dU, XU && XU.submission, XU && XU.replace, DU, vU);
+           nU || (CU = null, SU(cU, EU({
+             matches: HU
+           }, DU ? {
+             actionData: DU
+           } : {}, {
+             loaderData: MU,
+             errors: KU
+           })))
+         }
+         async function jU(UU, pU, aU, XU, dU) {
+           let HU;
+ ... (5 more added lines; see GitHub link above)
```

#### 497. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14411-L14421` → after: `L42819-L42839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R42819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L42819-L42839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L42819-L42839) · [Before (L14411-L14421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14411-L14421)

```diff
-           const am = {
-             type: "Shooting",
-             title: "game:paintball",
-             description: "Paint the town red... or whatever colour you'd like!",
-             smallPicture: "bloxd_painball_thumbnail_small_1",
-             largePicture: "bloxd_painball_thumbnail_large_1",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+           let sU = ep(XU, pU);
+           if (sU.route.action) {
+             if (HU = await rp("action", UU, sU, XU, bU.basename), UU.signal.aborted) return {
+               shortCircuited: !0
+             }
+           } else HU = {
+             type: nU.error,
+             error: Pp(405, {
+               method: UU.method,
+               pathname: pU.pathname,
+               routeId: sU.route.id
+             })
+           };
+           if (Bp(HU)) {
+             let UU;
+             return UU = dU && null != dU.replace ? dU.replace : HU.location === TU.location.pathname + TU.location.search, await yU(TU, HU, {
+ ... (5 more added lines; see GitHub link above)
```

#### 498. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14423-L14425` → after: `L42841-L42851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R42841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L42841-L42851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L42841-L42851) · [Before (L14423-L14425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14423-L14425)

```diff
-         }, , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => am
+           if (zp(HU)) {
+             let UU = Rp(XU, sU.route.id);
+             return !0 !== (dU && dU.replace) && (fU = cU.Push), {
+               pendingActionData: {},
+               pendingActionError: {
+                 [UU.route.id]: HU.error
+               }
+             }
+           }
+           if (xp(HU)) throw Pp(400, {
+             type: "defer-action"
```

#### 499. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14427-L14449` → after: `L42853-L42954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R42853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L42853-L42954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L42853-L42954) · [Before (L14427-L14449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14427-L14449)

```diff
-           const am = {
-             type: "Minigames",
-             title: "Natural Disaster",
-             description: "Be the last player standing in the apocalypse!",
-             largePicture: "bloxd_naturaldisasters_thumbnail_large",
-             smallPicture: "bloxd_naturaldisasters_thumbnail_small",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2025-09-12T09:00:00Z")
-             }, {
-               type: "newMap",
-               dateAdded: new Date("2025-09-12T09:00:00Z")
-             }],
-             countdownInformation: {
-               type: "releaseCountdown",
- ... (7 more removed lines; see GitHub link above)
+           return {
+             pendingActionData: {
+               [sU.route.id]: HU.data
+             }
+           }
+         }
+         async function eU(pU, aU, cU, XU, dU, HU, sU, hU) {
+           let DU = XU;
+           if (!DU) {
+             DU = EU({
+               state: "loading",
+               location: aU,
+               formMethod: void 0,
+               formAction: void 0,
+               formEncType: void 0,
+               formData: void 0
+ ... (86 more added lines; see GitHub link above)
```

#### 500. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14451-L14453` → after: `L42956-L42964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R42956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L42956-L42964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L42956-L42964) · [Before (L14451-L14453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14451-L14453)

```diff
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => am
+           let DU = TU.fetchers.get(aU),
+             vU = EU({
+               state: "submitting"
+             }, hU, {
+               data: DU && DU.data,
+               " _hasFetcherDoneAnything ": !0
+             });
+           TU.fetchers.set(aU, vU), GU({
+             fetchers: new Map(TU.fetchers)
```

#### 501. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14455-L14467` → after: `L42966-L42983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R42966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L42966-L42983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L42966-L42983) · [Before (L14455-L14467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14455-L14467)

```diff
-           const am = {
-             type: "Horror",
-             title: "game:ninetyNineNightsEscapeTheForest",
-             description: "game:ninetyNineNightsDescription",
-             smallPicture: "bloxd_99_nights_thumbnail_small_v4",
-             largePicture: "bloxd_99_nights_thumbnail_large_v4",
-             videoPreview: "bloxd_99_nights_preview_video_2",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             urlGameNameWithoutVariation: "escape-the-forest",
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+           let AU = new AbortController,
+             nU = Tp(UU.history, XU, AU.signal, hU);
+           PU.set(aU, AU);
+           let MU = await rp("action", nU, dU, sU, bU.basename);
+           if (nU.signal.aborted) return void(PU.get(aU) === AU && PU.delete(aU));
+           if (Bp(MU)) {
+             PU.delete(aU), zU.add(aU);
+             let UU = EU({
+               state: "loading"
+             }, hU, {
+               data: void 0,
+               " _hasFetcherDoneAnything ": !0
+             });
+             return TU.fetchers.set(aU, UU), GU({
+               fetchers: new Map(TU.fetchers)
+             }), yU(TU, MU, {
+ ... (2 more added lines; see GitHub link above)
```

#### 502. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14469-L14471` → after: `L42985-L42987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R42985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L42985-L42987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L42985-L42987) · [Before (L14469-L14471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14469-L14471)

```diff
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => am
+           if (zp(MU)) return void gU(aU, cU, MU.error);
+           if (xp(MU)) throw Pp(400, {
+             type: "defer-action"
```

#### 503. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14473-L14731` → after: `L42989-L42999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R42989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L42989-L42999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L42989-L42999) · [Before (L14473-L14731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14473-L14731)

```diff
-           const am = {
-             type: "PvE",
-             title: "Last Stand",
-             description: "Hold out for as long as possible against endless waves!",
-             smallPicture: "LastStandThumbnail1",
-             largePicture: "LastStandThumbnailLarge1",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2025-07-29T11:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-           }
-         }, , , , , , , , , (mm, xm, Qm) => {
- ... (243 more removed lines; see GitHub link above)
+           let KU = TU.navigation.location || TU.location,
+             rU = Tp(UU.history, KU, AU.signal),
+             WU = "idle" !== TU.navigation.state ? VU(pU, TU.navigation.location, UU.basename) : TU.matches;
+           HU(WU, "Didn't find any matches after fetcher action");
+           let qU = ++IU;
+           xU.set(aU, qU);
+           let YU = EU({
+             state: "loading",
+             data: MU.data
+           }, hU, {
+             " _hasFetcherDoneAnything ": !0
```

#### 504. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14733-L14818` → after: `L43001-L43019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R43001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L43001-L43019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L43001-L43019) · [Before (L14733-L14818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14733-L14818)

```diff
-           const am = {
-             type: "Simulator",
-             title: "Football",
-             description: "Two teams battle it out on the pitch!",
-             smallPicture: "bloxd_goalRush_thumbnail_small",
-             largePicture: "bloxd_goalRush_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             useRejoinLastLobbyButton: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-04-27T13:00:00Z")
-             }],
-             additionalMetaTags: []
-           }
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
- ... (70 more removed lines; see GitHub link above)
+           TU.fetchers.set(aU, YU);
+           let [NU, LU] = Kp(UU.history, TU, WU, hU, KU, lU, RU, FU, {
+             [dU.route.id]: MU.data
+           }, void 0, BU);
+           LU.filter((UU => UU.key !== aU)).forEach((UU => {
+             let pU = UU.key,
+               aU = TU.fetchers.get(pU),
+               EU = {
+                 state: "loading",
+                 data: aU && aU.data,
+                 formMethod: void 0,
+                 formAction: void 0,
+                 formEncType: void 0,
+                 formData: void 0,
+                 " _hasFetcherDoneAnything ": !0
+               };
+ ... (3 more added lines; see GitHub link above)
```

#### 505. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14820-L14833` → after: `L43021-L43069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R43021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L43021-L43069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L43021-L43069) · [Before (L14820-L14833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14820-L14833)

```diff
-           const am = {
-             type: "Simulator",
-             title: "Eat To Grow",
-             description: "Eat blocks and players to become the biggest in the lobby!",
-             smallPicture: "eat_to_grow_thumbnail_small",
-             largePicture: "eat_to_grow_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: []
-           }
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => am
+           let {
+             results: iU,
+             loaderResults: jU,
+             fetcherResults: eU
+           } = await kU(TU.matches, WU, NU, LU, rU);
+           if (AU.signal.aborted) return;
+           xU.delete(aU), PU.delete(aU), LU.forEach((UU => PU.delete(UU.key)));
+           let QU = Ip(iU);
+           if (QU) return yU(TU, QU);
+           let {
+             loaderData: tU,
+             errors: JU
+           } = qp(TU, TU.matches, NU, jU, void 0, LU, eU, uU), mU = {
+             state: "idle",
+             data: MU.data,
+             formMethod: void 0,
+ ... (33 more added lines; see GitHub link above)
```

#### 506. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14835-L14845` → after: `L43071-L43084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R43071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L43071-L43084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L43071-L43084) · [Before (L14835-L14845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14835-L14845)

```diff
-           const am = {
-             type: "Horror",
-             title: "Backrooms",
-             description: "Delve into the endless yellow halls together and see how far you can get! You are not alone.",
-             smallPicture: "bloxd_backrooms_thumbnail_small",
-             largePicture: "bloxd_backrooms_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             urlGameNameWithoutVariation: "backrooms",
-             additionalMetaTags: []
+           let vU = new AbortController,
+             AU = Tp(UU.history, cU, vU.signal);
+           PU.set(pU, vU);
+           let nU = await rp("loader", AU, XU, dU, bU.basename);
+           if (xp(nU) && (nU = await Sp(nU, AU.signal, !0) || nU), PU.get(pU) === vU && PU.delete(pU), AU.signal.aborted) return;
+           if (Bp(nU)) return void await yU(TU, nU);
+           if (zp(nU)) {
+             let UU = Rp(TU.matches, aU);
+             return TU.fetchers.delete(pU), void GU({
+               fetchers: new Map(TU.fetchers),
+               errors: {
+                 [UU.route.id]: nU.error
+               }
+             })
```

#### 507. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14847-L14886` → after: `L43086-L43118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R43086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L43086-L43118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L43086-L43118) · [Before (L14847-L14886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14847-L14886)

```diff
-         }, , , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => nm
-           });
-           var am = Qm(123),
-             Xm = Qm(118),
-             Om = Qm(705);
-           const nm = {
-             localGameName: null,
-             devOnlyGameNames: ["testGym", "schematicTester"],
-             allowDuplicateIds: !1,
-             useLocalDatabase: !1,
-             useBillingSandbox: !1,
-             useBillingTestProjects: !1,
-             useFakeAppStores: !1,
-             greenlightChecksEnabled: !0,
- ... (24 more removed lines; see GitHub link above)
+           HU(!xp(nU), "Unhandled fetcher deferred data");
+           let MU = {
+             state: "idle",
+             data: nU.data,
+             formMethod: void 0,
+             formAction: void 0,
+             formEncType: void 0,
+             formData: void 0,
+             " _hasFetcherDoneAnything ": !0
+           };
+           TU.fetchers.set(pU, MU), GU({
+             fetchers: new Map(TU.fetchers)
+           })
+         }
+         async function yU(pU, aU, XU) {
+           var dU;
+ ... (17 more added lines; see GitHub link above)
```

#### 508. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14888-L14984` → after: `L43120-L43162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R43120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L43120-L43162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L43120-L43162) · [Before (L14888-L14984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14888-L14984)

```diff
-               const mm = Qm(708);
-               for (const xm of mm.keys()) return mm(xm).localConfigValues
-             }
-           }()), {
-             NODE_ENV: "production",
-             PUBLIC_URL: "",
-             WDS_SOCKET_HOST: void 0,
-             WDS_SOCKET_PATH: void 0,
-             WDS_SOCKET_PORT: void 0,
-             FAST_REFRESH: !0,
-             REACT_APP_DEV_URLS: "false"
-           }.REACT_APP_BLOXD_LOCAL_DOMAIN && (nm.localDomain = {
-             NODE_ENV: "production",
-             PUBLIC_URL: "",
-             WDS_SOCKET_HOST: void 0,
-             WDS_SOCKET_PATH: void 0,
- ... (81 more removed lines; see GitHub link above)
+               formMethod: MU,
+               formAction: KU,
+               formEncType: VU,
+               formData: bU
+             } = pU.navigation;
+           !sU && MU && KU && bU && VU && (sU = {
+             formMethod: MU,
+             formAction: KU,
+             formEncType: VU,
+             formData: bU
+           }), cp.has(aU.status) && sU && Lp(sU.formMethod) ? await iU(nU, AU, {
+             submission: EU({}, sU, {
+               formAction: aU.location
+             }),
+             preventScrollReset: WU
+           }) : await iU(nU, AU, {
+ ... (27 more added lines; see GitHub link above)
```

#### 509. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14986-L14997` → after: `L43164-L43273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R43164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L43164-L43273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L43164-L43273) · [Before (L14986-L14997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14986-L14997)

```diff
-           function km(mm) {
-             if ("string" === typeof mm) {
-               mm = (mm = (mm = mm.replace(/\|/g, "")).replace(/ /g, "")).replace(/\u2800/g, "");
-               const Xm = (0, nm.cd)(mm);
-               if (null !== Xm) {
-                 var xm, Qm, am;
-                 "-" === mm.charAt(0) && (mm = mm.substring(1));
-                 const Om = (null !== (xm = null === (Qm = mm.match(/^0+\d/)) || void 0 === Qm || null === (am = Qm[0]) || void 0 === am ? void 0 : am.length) && void 0 !== xm ? xm : 1) - 1;
-                 mm = `${"0".repeat(Om)}${Xm}`
-               }
-               return mm.toLowerCase()
-             }
+         function gU(UU, pU, aU) {
+           let EU = Rp(TU.matches, pU);
+           mU(UU), GU({
+             errors: {
+               [EU.route.id]: aU
+             },
+             fetchers: new Map(TU.fetchers)
+           })
+         }
+ 
+         function mU(UU) {
+           PU.has(UU) && wU(UU), BU.delete(UU), xU.delete(UU), zU.delete(UU), TU.fetchers.delete(UU)
+         }
+ 
+         function wU(UU) {
+           let pU = PU.get(UU);
+ ... (94 more added lines; see GitHub link above)
```

#### 510. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L14999-L15012` → after: `L43275-L43276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R43275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L43275-L43276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L43275-L43276) · [Before (L14999-L15012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L14999-L15012)

```diff
-           }
- 
-           function om(mm) {
-             const xm = [],
-               Qm = mm.baseOptions.name;
-             var am;
-             "string" === typeof Qm && (!Pm(Qm) || "" === Qm.trim() || km(Qm) !== Qm || tm(Qm) || (am = Qm, Jm.has(km(am)))) && xm.push("Lobby name is not valid");
-             const Xm = mm.baseOptions.gameNameWithVariation;
-             var nm;
-             if (Sm(Xm) || xm.push("Game name is not valid"), (0, Om.d)(Xm) || xm.push("This game does not support creating custom lobbies"), mm.listedOptions.emojis && (nm = mm.listedOptions.emojis, /^[\p{Emoji}]{1,3}$/u.test(nm) || xm.push("You can only choose up to 3 emojis")), … [truncated]
-               const Qm = mm.worldOptions.voidDeathHeight,
-                 am = mm.worldOptions.worldBorder;
-               mm.worldOptions.voidDeathHeight && (Qm < Km.G || Qm > Km.C) && xm.push(`Void Death Height must be between ${Km.G} and ${Km.C}`), mm.worldOptions.worldBorder && (am < Km.H || am > Km.E) && xm.push(`World Border must be between ${Km.H} and ${Km.E}`), mm.worldOptions.w … [truncated]
-             }
+           },
+           get routes() {
```

#### 511. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15014-L15026` → after: `L43278-L43321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R43278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L43278-L43321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L43278-L43321) · [Before (L15014-L15026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15014-L15026)

```diff
-           }
- 
-           function Sm(mm) {
-             return mm !== am.k && (void 0 !== (0, bm.b)(Om.c, mm) || (0, gm.g)(mm))
-           }
- 
-           function Tm(mm) {
-             let xm;
-             try {
-               const Qm = /^[a-z]+:\/\//i.test(mm) ? mm : `https://${mm}`;
-               xm = new URL(Qm).hostname
-             } catch {
-               return null
+           },
+           initialize: function() {
+             return aU = UU.history.listen((pU => {
+               let {
+                 action: aU,
+                 location: EU,
+                 delta: cU
+               } = pU;
+               if (LU) return void(LU = !1);
+               NU(0 === YU.size || null != cU, "You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushStat … [truncated]
+               let XU = vp({
+                 currentLocation: TU.location,
+                 nextLocation: EU,
+                 historyAction: aU
+               });
+               return XU && null != cU ? (LU = !0, UU.history.go(-1 * cU), void Ep(XU, {
+ ... (28 more added lines; see GitHub link above)
```

#### 512. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15028-L15037` → after: `L43323-L43324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R43323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L43323-L43324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L43323-L43324) · [Before (L15028-L15037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15028-L15037)

```diff
-             const Qm = xm.split(".");
-             if (3 !== Qm.length) return null;
-             const [am, Xm, Om] = Qm;
-             if (!/^[A-Za-z0-9-]+$/.test(am)) return null;
-             const nm = Object.values(em.h).find((mm => mm === `${Xm}.${Om}`));
-             return void 0 === nm ? null : {
-               subDomain: am,
-               domain: Xm,
-               topLevelDomain: Om,
-               bloxdDomain: nm
+             return () => {
+               dU = null, DU = null, sU = null
```

#### 513. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15039-L15058` → after: `L43326-L43364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R43326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L43326-L43364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L43326-L43364) · [Before (L15039-L15058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15039-L15058)

```diff
-           }
-           const rm = 3,
-             dm = 20,
-             sm = 100;
- 
-           function Gm(mm, xm) {
-             return mm.length < rm ? {
-               translationKey: "worldBuilder:nameTooShort",
-               params: {
-                 min: String(rm)
-               }
-             } : mm.length > dm ? {
-               translationKey: "worldBuilder:nameTooLong",
-               params: {
-                 max: String(dm)
-               }
- ... (4 more removed lines; see GitHub link above)
+           },
+           navigate: async function pU(aU, XU) {
+             if ("number" === typeof aU) return void UU.history.go(aU);
+             let {
+               path: dU,
+               submission: HU,
+               error: sU
+             } = np(aU, XU), DU = TU.location, vU = hU(TU.location, dU, XU && XU.state);
+             vU = EU({}, vU, UU.history.encodeLocation(vU));
+             let AU = XU && null != XU.replace ? XU.replace : void 0,
+               nU = cU.Push;
+             !0 === AU ? nU = cU.Replace : !1 === AU || null != HU && Lp(HU.formMethod) && HU.formAction === TU.location.pathname + TU.location.search && (nU = cU.Replace);
+             let MU = XU && "preventScrollReset" in XU ? !0 === XU.preventScrollReset : void 0,
+               KU = vp({
+                 currentLocation: DU,
+                 nextLocation: vU,
+ ... (23 more added lines; see GitHub link above)
```

#### 514. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15060-L15076` → after: `L43366-L43542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R43366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L43366-L43542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L43366-L43542) · [Before (L15060-L15076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15060-L15076)

```diff
-             } : null
-           }
-           const fm = new Set(["null", "boolean", "int", "long", "float", "double", "bytes", "string"]);
- 
-           function hm(mm, xm) {
-             function Qm(xm) {
-               if (xm) {
-                 if (Array.isArray(xm))
-                   for (const mm of xm) Qm(mm);
-                 if (xm.name && !fm.has(xm.type) && mm.add(xm.name), xm.type)
-                   if ("object" === typeof xm.type) Qm(xm.type);
-                   else {
-                     if ("string" !== typeof xm.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof xm.type}. schema.type: ${xm.type}`);
-                     if ("record" === xm.type && xm.fields)
-                       for (const am of xm.fields) am.name && mm.add(am.name), am.type && Qm(am);
-                     "array" === xm.type && xm.items && Qm(xm.items), "map" === xm.type && xm.values && Qm(xm.values)
- ... (1 more removed lines; see GitHub link above)
+             })
+           },
+           fetch: function(aU, EU, cU, XU) {
+             if (Dp) throw new Error("router.fetch() was called during the server render, but it shouldn't be. You are likely calling a useFetcher() method in the body of your component. Try moving it to a useEffect or a callback.");
+             PU.has(aU) && wU(aU);
+             let dU = VU(pU, cU, UU.basename);
+             if (!dU) return void gU(aU, EU, Pp(404, {
+               pathname: cU
+             }));
+             let {
+               path: HU,
+               submission: sU
+             } = np(cU, XU, !0), hU = ep(dU, HU);
+             WU = !0 === (XU && XU.preventScrollReset), sU && Lp(sU.formMethod) ? tU(aU, EU, HU, hU, dU, sU) : (BU.set(aU, {
+               routeId: EU,
+               path: HU,
+ ... (161 more added lines; see GitHub link above)
```

#### 515. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15078-L15139` → after: `L43544-L43548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R43544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L43544-L43548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L43544-L43548) · [Before (L15078-L15139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15078-L15139)

```diff
-             }
-             for (const am of Object.values(xm)) Qm(am)
-           }
- 
-           function Um(mm) {
-             return mm.replace(/\u2591/g, "")
-           }
- 
-           function Nm(mm, xm) {
-             let Qm = xm;
-             for (const am of mm) Qm = Math.max(Qm, am);
-             return Qm
-           }
- 
-           function wm(mm) {
-             return ArrayBuffer.isView(mm) && !(mm instanceof DataView)
- ... (46 more removed lines; see GitHub link above)
+             } else {
+               let XU = jU(UU, iU(EU.slice(0, EU.indexOf(aU) + 1)).map((UU => UU.pathnameBase)), new URL(pU.url).pathname);
+               if (HU(DU(XU), "Unable to resolve redirect location: " + UU), cU) {
+                 let UU = XU.pathname;
+                 XU.pathname = "/" === UU ? cU : eU([cU, UU])
```

#### 516. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15141-L15203` → after: `L43550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R43550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L43550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L43550) · [Before (L15141-L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15141-L15203)

```diff
-             }]
-           }
- 
-           function Qx(mm) {
-             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-             return mm > 999999 ? `${(mm/1e6).toFixed(xm)}m` : mm > 999 ? `${(mm/1e3).toFixed(xm)}k` : mm.toString()
-           }
-           mx(pm = {}, lm = ["mAWeRdj`,?YzA/;v1t5:si,XD`!", "WT[3n4J)A?wAHIGNb94+l4Jwjj2Ub(7N&QM{DG8&P?sYj)", "kJK[Ji5h@I=wwvK7=g=sbdc&Y?X$qv]", '3EH^_L?s3l2$l7Rh"9SX>3#qdIK4FN9vEeR2PP$z', "9y|:?G&^yn#AN5AgkE:}$Jb&xnR`y:*w$>", "Ll,@^d$T;", "Qfse4I;jm.U", "z*D2tgq~}FDV1{_(1M;+=A!C_ … [truncated]
-             mx(mm[Cm[13]] = Cm[1], mm[Cm[17]] = [function() {
-               return globalThis
-             }, function() {
-               return global
-             }, function() {
-               return window
-             }, function() {
-               return new Function("return this")()
- ... (47 more removed lines; see GitHub link above)
+               UU = DU(XU)
```

#### 517. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15205-L15213` → after: `L43552-L43557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R43552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L43552-L43557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L43552-L43557) · [Before (L15205-L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15205-L15213)

```diff
-             static from(mm) {
-               switch (mm.type) {
-                 case Xm.DM:
-                   return new nm(mm);
-                 case Xm.GUILD:
-                   return new gm(mm);
-                 default:
-                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(mm)}`)
-               }
+             if (XU) throw vU.headers.set("Location", UU), vU;
+             return {
+               type: nU.redirect,
+               status: sU,
+               location: UU,
+               revalidate: null !== vU.headers.get("X-Remix-Revalidate")
```

#### 518. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15216-L15231` → after: `L43560-L43758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R43560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L43560-L43758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L43560-L43758) · [Before (L15216-L15231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15216-L15231)

```diff
-           Om.MIN_SNOWFLAKE_LENGTH = 16;
-           class nm extends Om {
-             constructor(mm) {
-               super(mm.type), this.channelId = void 0, this.channelName = void 0, this.channelId = mm.channelId, this.channelName = mm.channelName
-             }
-             static lobbyNameIsDm(mm) {
-               return Om.isLobbyName(nm.DM_LOBBY_NAME_PREFIX, mm)
-             }
-             static lobbyNameOf(mm) {
-               return Om.getLobbyName(nm.DM_LOBBY_NAME_PREFIX, mm)
-             }
-             getLobbyName() {
-               return nm.lobbyNameOf(this.channelId)
-             }
-             getLobbyPlayingString() {
-               return this.channelName
+           if (dU) throw {
+             type: hU || nU.data,
+             response: vU
+           };
+           let AU = vU.headers.get("Content-Type");
+           return UU = AU && /\bapplication\/json\b/.test(AU) ? await vU.json() : await vU.text(), hU === nU.error ? {
+             type: hU,
+             error: new mU(sU, vU.statusText, UU),
+             headers: vU.headers
+           } : {
+             type: nU.data,
+             data: UU,
+             statusCode: vU.status,
+             headers: vU.headers
+           }
+         }
+ ... (183 more added lines; see GitHub link above)
```

#### 519. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15233-L15237` → after: `L43760-L44232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R43760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L43760-L44232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L43760-L44232) · [Before (L15233-L15237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15233-L15237)

```diff
-             getSerialisableParams() {
-               return {
-                 type: Xm.DM,
-                 channelId: this.channelId,
-                 channelName: this.channelName
+           } catch (EU) {
+             return {
+               type: nU.error,
+               error: EU
+             }
+           }
+           return {
+             type: nU.data,
+             data: UU.deferredData.data
+           }
+         }
+       }
+ 
+       function ip(UU) {
+         return new URLSearchParams(UU).getAll("index").some((UU => "" === UU))
+       }
+ ... (457 more added lines; see GitHub link above)
```

#### 520. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15241-L15262` → after: `L44506-L44605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R44506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L44506-L44605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L44506-L44605) · [Before (L15241-L15262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15241-L15262)

```diff
-           nm.DM_LOBBY_NAME_PREFIX = "discord-dm";
-           class gm extends Om {
-             constructor(mm) {
-               super(mm.type), this.guildId = void 0, this.guildName = void 0, this.guildId = mm.guildId, this.guildName = mm.guildName
-             }
-             static lobbyNameIsGuild(mm) {
-               return Om.isLobbyName(gm.GUILD_LOBBY_NAME_PREFIX, mm)
-             }
-             static lobbyNameOf(mm) {
-               return Om.getLobbyName(gm.GUILD_LOBBY_NAME_PREFIX, mm)
-             }
-             getLobbyName() {
-               return gm.lobbyNameOf(this.guildId)
-             }
-             getLobbyPlayingString() {
-               return `Discord Server: ${this.guildName}`
- ... (6 more removed lines; see GitHub link above)
+         }, {
+           pattern: new RegExp(`^${NU.h}/?$`),
+           resolve: () => ({
+             ...Wp("Bloxd Gift Card: Give SuperGems", NU.h),
+             ...GU(eU)
+           })
+         }, {
+           pattern: new RegExp(`^${NU.l}/?$`),
+           resolve: () => ({
+             ...Wp("Redeem a Bloxd Gift Card", NU.l),
+             description: "Redeem a Bloxd gift card code: log in at bloxd.io and the SuperGems go straight to your account.",
+             robots: "index,follow"
+           })
+         }, {
+           pattern: /^\/privacy-policy\/?$/,
+           resolve: () => Wp("Privacy Policy", "/privacy-policy")
+ ... (84 more added lines; see GitHub link above)
```

#### 521. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15265-L15322` → after: `L44608-L44823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R44608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L44608-L44823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L44608-L44823) · [Before (L15265-L15322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15265-L15322)

```diff
-           }
-           gm.GUILD_LOBBY_NAME_PREFIX = "discord-guild";
-           const Ym = {
-             [am.e.LOCAL]: "http://localhost:3000/auth-callback/discord",
-             [am.e.PREPROD]: "https://preprod.bloxd.io/auth-callback/discord",
-             [am.e.PRODUCTION]: "https://bloxd.io/auth-callback/discord"
-           }
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => nm,
-             f: () => Fm,
-             h: () => Km,
-             l: () => gm,
-             o: () => Ym,
-             p: () => cm,
-             r: () => Xm,
- ... (42 more removed lines; see GitHub link above)
+           })();
+         return {
+           ...Wp(EU, (0, DU.i)(UU, pU)),
+           description: cU,
+           robots: "index,follow"
+         }
+       }
+ 
+       function Wp(UU, pU) {
+         return {
+           title: JU(UU),
+           shareTitle: yU(UU),
+           canonicalUrl: `${VU.c}${pU}`
+         }
+       }
+ 
+ ... (200 more added lines; see GitHub link above)
```

#### 522. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15324-L15328` → after: `L44825-L45112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R44825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L44825-L45112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L44825-L45112) · [Before (L15324-L15328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15324-L15328)

```diff
-             let Om;
-             try {
-               Om = decodeURIComponent(Qm)
-             } catch {
-               return null
+           })
+         }
+         return pU
+       }
+     }, , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => DU,
+         i: () => hU,
+         m: () => vU,
+         q: () => dU
+       });
+       var EU = aU(2116),
+         cU = aU(2132),
+         XU = aU(419);
+       const dU = "/store";
+ 
+ ... (272 more added lines; see GitHub link above)
```

#### 523. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15369-L15374` → after: `L45115-L45156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R45115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L45115-L45156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L45115-L45156) · [Before (L15369-L15374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15369-L15374)

```diff
-           let gm = function(mm) {
-             return mm[mm.TouchDownLong = 0] = "TouchDownLong", mm[mm.TouchShort = 1] = "TouchShort", mm[mm.DownFirePrimary = 2] = "DownFirePrimary", mm[mm.UpFirePrimary = 3] = "UpFirePrimary", mm[mm.DownFireSecondary = 4] = "DownFireSecondary", mm[mm.UpFireSecondary = 5] = "UpFir … [truncated]
-           }({});
-           const Ym = {
-               team: "team",
-               teamDisplay: "teamDisplay"
+         },
+         superRank: {
+           clientSelectable: !0,
+           ugcSelectable: !1,
+           purchasable: !1,
+           grantableByGame: !1,
+           displayName: "HyperRank",
+           tier: "epic"
+         },
+         y2k: {
+           clientSelectable: !1,
+           ugcSelectable: !1,
+           purchasable: !0,
+           grantableByGame: !1,
+           displayName: "Y2K",
+           tier: "rare",
+ ... (26 more added lines; see GitHub link above)
```

#### 524. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15376-L15473` → after: `L45158-L45260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R45158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L45158-L45260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L45158-L45260) · [Before (L15376-L15473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15376-L15473)

```diff
-             cm = ["skin", "hat", "head", "eyebrows", "eyes", "back", "body", "legs", "shoes", "cape", "nameColour", "profileEffect", "emote", "pet", "aura", "hands", "walk"],
-             Km = ["skin", "eyes", "eyebrows", "head", "hat"],
-             ym = 6,
-             em = ["development", "npc", "default", "superRank", "y2k", "spring", "astro", "highSociety", "bee", "medieval", "halloween2026", "christmas2026", "y2kAlice", "y2kRoy", "y2kEla", "y2kTilly", "springHarry", "springGnome", "springPoppy", "springDaisy", "astroZara", "astr … [truncated]
- 
-           function Fm(mm) {
-             return em.includes(mm)
-           }
-           const bm = "index.js",
-             Vm = "index.ts",
-             Dm = 10,
-             um = 1e6,
-             Pm = -1e5,
-             tm = -100,
-             Jm = ["Spawn Block (Yellow)", "Spawn Block (White)", "Spawn Block (Red)", "Spawn Block (Purple)", "Spawn Block (Pink)", "Spawn Block (Orange)", "Spawn Block (Magenta)", "Spawn Block (Lime)", "Spawn Block (Light Gray)", "Spawn Block (Light Blue)", "Spawn Block (Green)" … [truncated]
-         }, , , , , , , , , (mm, xm, Qm) => {
- ... (82 more removed lines; see GitHub link above)
+             head: {
+               showSwatchSelector: !0,
+               colours: [{
+                 rbg: [34, 35, 35],
+                 order: 5
+               }, {
+                 rbg: [80, 48, 44],
+                 order: 1
+               }, {
+                 rbg: [214, 165, 89],
+                 order: 2
+               }, {
+                 rbg: [197, 103, 44],
+                 order: 3
+               }, {
+                 rbg: [241, 228, 202],
+ ... (87 more added lines; see GitHub link above)
```

#### 525. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15475-L15478` → after: `L45262-L45443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R45262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L45262-L45443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L45262-L45443) · [Before (L15475-L15478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15475-L15478)

```diff
- 
-           function km(mm) {
-             const xm = Object.keys(Xm.f.socialServerPorts).map((mm => Number(mm)));
-             return xm[(0, am.b)(mm, 0, xm.length)]
+         },
+         spring: {
+           clientSelectable: !1,
+           ugcSelectable: !1,
+           purchasable: !0,
+           grantableByGame: !1,
+           displayName: "Spring",
+           tier: "rare",
+           price: 1e3,
+           colourGroups: {
+             hat: {
+               showSwatchSelector: !0,
+               colours: [{
+                 rbg: [75, 78, 83],
+                 order: 6
+               }, {
+ ... (166 more added lines; see GitHub link above)
```

#### 526. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15480-L15483` → after: `L45445-L45536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R45445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L45445-L45536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L45445-L45536) · [Before (L15480-L15483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15480-L15483)

```diff
- 
-           function om(mm) {
-             const xm = (0, Fm.g)(`social${mm}`);
-             return null !== xm ? xm : (0, Xm.i)() ? `http://${(0,em.l)()}:${Xm.f.socialServerPorts[mm]}` : (0, Xm.e)() ? `https://social${mm}.preprod.bloxd.io` : `https://social${mm}.bloxd.io`
+         },
+         astro: {
+           clientSelectable: !1,
+           ugcSelectable: !1,
+           purchasable: !0,
+           grantableByGame: !1,
+           displayName: "Astro",
+           tier: "epic",
+           price: 1500,
+           colourGroups: {
+             alienSkins: {
+               showSwatchSelector: !0,
+               colours: [{
+                 rbg: [45, 55, 80],
+                 order: 3
+               }, {
+ ... (76 more added lines; see GitHub link above)
```

#### 527. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15485-L15487` → after: `L45538-L45641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R45538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L45538-L45641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L45538-L45641) · [Before (L15485-L15487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15485-L15487)

```diff
- 
-           function Sm(mm) {
-             return `social_updates_${mm}`
+         },
+         highSociety: {
+           clientSelectable: !1,
+           ugcSelectable: !1,
+           purchasable: !0,
+           grantableByGame: !1,
+           displayName: "High Society",
+           tier: "rare",
+           price: 1e3,
+           colourGroups: {
+             monocle: {
+               showSwatchSelector: !0,
+               colours: [{
+                 rbg: [232, 205, 115],
+                 order: 0
+               }, {
+ ... (88 more added lines; see GitHub link above)
```

#### 528. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15489-L15498` → after: `L45643-L45699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R45643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L45643-L45699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L45643-L45699) · [Before (L15489-L15498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15489-L15498)

```diff
-           const Tm = 1,
-             rm = 2,
-             dm = 3,
-             sm = 4,
-             Gm = 5,
-             fm = 1e4,
-             hm = 4100;
- 
-           function Um(mm) {
-             return mm.replace(/[^0-9a-zA-Z]/g, "").toUpperCase()
+         },
+         bee: {
+           clientSelectable: !1,
+           ugcSelectable: !1,
+           purchasable: !0,
+           grantableByGame: !1,
+           displayName: "Bee",
+           tier: "epic",
+           price: 1500,
+           colourGroups: {
+             bee: {
+               showSwatchSelector: !1,
+               colours: [{
+                 rbg: [255, 188, 78],
+                 order: 0
+               }]
+ ... (41 more added lines; see GitHub link above)
```

#### 529. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15500-L15508` → after: `L45701-L45789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R45701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L45701-L45789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L45701-L45789) · [Before (L15500-L15508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15500-L15508)

```diff
- 
-           function Nm(mm, xm) {
-             switch (mm.kind) {
-               case "play":
-                 return "play" === xm.kind && mm.gameNameWithVariation === xm.gameNameWithVariation && mm.lobbyName === xm.lobbyName;
-               case "makeWorld":
-                 return "makeWorld" === xm.kind && mm.gameNameWithVariation === xm.gameNameWithVariation;
-               case "makeCustomGame":
-                 return "makeCustomGame" === xm.kind
+         },
+         medieval: {
+           clientSelectable: !1,
+           ugcSelectable: !1,
+           purchasable: !0,
+           grantableByGame: !1,
+           displayName: "Medieval",
+           tier: "legendary",
+           price: 2750,
+           colourGroups: {
+             knight: {
+               showSwatchSelector: !0,
+               colours: [{
+                 rbg: [16, 93, 162],
+                 order: 1
+               }, {
+ ... (73 more added lines; see GitHub link above)
```

#### 530. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15511-L15519` → after: `L45792-L47196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R45792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L45792-L47196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L45792-L47196) · [Before (L15511-L15519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15511-L15519)

```diff
-           const wm = 3,
-             Im = 6,
-             Em = "partyCode",
-             Bm = "qr",
-             pm = new RegExp(`[?&]${Em}=([0-9a-zA-Z]+)`);
- 
-           function lm(mm) {
-             const xm = Um(mm);
-             return xm.length >= wm && xm.length <= Im ? xm : null
+         },
+         halloween2026: {
+           clientSelectable: !1,
+           ugcSelectable: !1,
+           purchasable: !1,
+           grantableByGame: !0,
+           displayName: "Halloween 2026",
+           tier: "rare"
+         },
+         christmas2026: {
+           clientSelectable: !1,
+           ugcSelectable: !1,
+           purchasable: !1,
+           grantableByGame: !0,
+           displayName: "Christmas Jumper",
+           tier: "rare"
+ ... (1389 more added lines; see GitHub link above)
```

#### 531. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15521-L15522` → after: `L47198-L47992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R47198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L47198-L47992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L47198-L47992) · [Before (L15521-L15522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15521-L15522)

```diff
- 
-           function Mm(mm) {
+         }];
+       Math.max(...vU.map((UU => UU.tierCount))), new Set(vU.flatMap((UU => {
+         let {
+           gifting: pU
+         } = UU;
+         return pU ? [...pU.tiers.map((UU => {
+           let {
+             pack: pU
+           } = UU;
+           return pU
+         })), ...pU.topPacks.map((UU => {
+           let {
+             pack: pU
+           } = UU;
+           return pU
+         }))] : []
+ ... (779 more added lines; see GitHub link above)
```

#### 532. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15524` → after: `L47994-L48207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R47994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L47994-L48207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L47994-L48207) · [Before (L15524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15524)

```diff
-             return lm(null !== (xm = null === (Qm = pm.exec(mm)) || void 0 === Qm ? void 0 : Qm[1]) && void 0 !== xm ? xm : mm)
+             let {
+               tag: EU,
+               attributes: cU
+             } = UU;
+             const dU = `${EU}:${null!==(pU=null!==(aU=cU.name)&&void 0!==aU?aU:cU.property)&&void 0!==pU?pU:cU.rel}`;
+             return "link" === EU ? (0, XU.jsx)("link", {
+               ...cU
+             }, dU) : (0, XU.jsx)("meta", {
+               ...cU
+             }, dU)
+           })), pU.jsonLd && (0, XU.jsx)("script", {
+             type: "application/ld+json",
+             children: (0, cU.M)(pU.jsonLd)
+           })]
+         })
+       }
+ ... (198 more added lines; see GitHub link above)
```

#### 533. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15526-L15530` → after: `L48209-L48268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R48209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L48209-L48268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L48209-L48268) · [Before (L15526-L15530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15526-L15530)

```diff
- 
-           function im(mm) {
-             var xm;
-             const Qm = null === (xm = /^#\s*([0-9a-zA-Z]+)$/.exec(mm.trim())) || void 0 === xm ? void 0 : xm[1];
-             return void 0 === Qm ? null : lm(Qm)
+         },
+         JU = UU => {
+           let {
+             metaTags: pU,
+             linkTags: aU,
+             scriptTags: EU,
+             encode: cU
+           } = UU;
+           const XU = uU(pU, nU),
+             dU = uU(aU, vU),
+             HU = uU(EU, AU);
+           return {
+             priorityMethods: {
+               toComponent: () => [...QU("meta", XU.priority), ...QU("link", dU.priority), ...QU("script", HU.priority)],
+               toString: () => `${tU("meta",XU.priority,cU)} ${tU("link",dU.priority,cU)} ${tU("script",HU.priority,cU)}`
+             },
+ ... (44 more added lines; see GitHub link above)
```

#### 534. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15532-L15558` → after: `L48270-L48289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R48270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L48270-L48289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L48270-L48289) · [Before (L15532-L15558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15532-L15558)

```diff
- 
-           function Wm(mm) {
-             var xm;
-             const Qm = null === (xm = pm.exec(mm)) || void 0 === xm ? void 0 : xm[1];
-             return void 0 === Qm ? null : lm(Qm)
-           }
-           const jm = "socialBar:profanePartyCode",
-             qm = "socialBar:invitedPartyEnded";
- 
-           function zm(mm) {
-             const xm = [];
-             if ((0, Om.F)(mm)) return xm.push("Party Code is empty"), xm;
-             mm.length < wm && xm.push("Party Code is too short, must be at least 3 digits long"), mm.length > Im && xm.push("Party Code is too long, must be at most 6 digits long"), mm.match(/^[0-9A-Z]+$/) || xm.push("Party Code must only contain uppercase alphanumeric characters … [truncated]
-             const Qm = Number.parseInt(mm[0], 36);
-             return Object.keys(Xm.f.socialServerPorts).includes(String(Qm)) || xm.push("First digit of Party Code must be valid Social Server index"), 0 === xm.length && ym(mm) && xm.push(jm), xm
-           }
- ... (11 more removed lines; see GitHub link above)
+         },
+         kU = [],
+         oU = !("undefined" === typeof window || !window.document || !window.document.createElement),
+         gU = class {
+           instances = [];
+           canUseDOM = oU;
+           context;
+           value = {
+             setHelmet: UU => {
+               this.context.helmet = UU
+             },
+             helmetInstances: {
+               get: () => this.canUseDOM ? kU : this.instances,
+               add: UU => {
+                 (this.canUseDOM ? kU : this.instances).push(UU)
+               },
+ ... (4 more added lines; see GitHub link above)
```

#### 535. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15560-L15626` → after: `L48291-L48305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R48291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L48291-L48305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L48291-L48305) · [Before (L15560-L15626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15560-L15626)

```diff
-             throw new Error(`Every Party Code with prefix ${nm} is profane`)
-           }
-         }, , , , , , , (mm, xm, Qm) => {
-           function am(mm, xm, Qm) {
-             if (xm === Qm) return xm;
-             let am = 0,
-               Xm = 0;
-             if (mm.length > 0)
-               for (; Xm < mm.length;) am = (am << 5) - am + mm.charCodeAt(Xm++) | 0;
-             return Math.abs(am) % (Qm - xm) + xm
-           }
-           Qm.d(xm, {
-             b: () => am
-           })
-         }, , , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
- ... (51 more removed lines; see GitHub link above)
+           };
+           constructor(UU, pU) {
+             this.context = UU, this.canUseDOM = pU || !1, pU || (UU.helmet = yU({
+               baseTag: [],
+               bodyAttributes: {},
+               encodeSpecialCharacters: !0,
+               htmlAttributes: {},
+               linkTags: [],
+               metaTags: [],
+               noscriptTags: [],
+               scriptTags: [],
+               styleTags: [],
+               title: "",
+               titleAttributes: {}
+             }))
```

#### 536. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15628-L15654` → after: `L48307-L48406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R48307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L48307-L48406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L48307-L48406) · [Before (L15628-L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15628-L15654)

```diff
- 
-           function bm(mm) {
-             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : am.d.localDomain,
-               Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : em();
-             const Xm = mm.lastIndexOf(":"),
-               Om = Xm > mm.lastIndexOf("]") ? mm.slice(0, Xm) : mm;
-             return Km(Om) ? `${Fm(xm,Qm)}${mm.slice(Om.length)}` : mm
-           }
-           const Vm = String.raw`(?:25[0-5]|2[0-4]\d|1?\d?\d)`;
-           String.raw`(?:10(?:\.${Vm}){3}|172\.(?:1[6-9]|2\d|3[01])(?:\.${Vm}){2}|192\.168(?:\.${Vm}){2})`
-         }, , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => Xm,
-             g: () => Om
-           });
-           const am = "/_svc";
- ... (11 more removed lines; see GitHub link above)
+         },
+         mU = EU.createContext({}),
+         wU = class UU extends EU.Component {
+           static canUseDOM = oU;
+           helmetData;
+           constructor(pU) {
+             super(pU), this.helmetData = new gU(this.props.context || {}, UU.canUseDOM)
+           }
+           render() {
+             return EU.createElement(mU.Provider, {
+               value: this.helmetData.value
+             }, this.props.children)
+           }
+         },
+         OU = (UU, pU) => {
+           const aU = document.head || document.querySelector("head"),
+ ... (84 more added lines; see GitHub link above)
```

#### 537. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15656-L15661` → after: `L48408-L48409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R48408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L48408-L48409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L48408-L48409) · [Before (L15656-L15661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15656-L15661)

```diff
- 
-           function Om(mm) {
-             let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             const Qm = Xm();
-             if (null === Qm) return null;
-             return `${xm?Qm.replace(/^http/,"ws"):Qm}${am}/${mm}`
+           componentDidUpdate() {
+             this.emitChange()
```

#### 538. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15663-L15693` → after: `L48411-L48415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R48411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L48411-L48415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L48411-L48415) · [Before (L15663-L15693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15663-L15693)

```diff
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => Vm
-           });
-           var am = "undefined" !== typeof window ? window : {
-               screen: {},
-               navigator: {}
-             },
-             Xm = (am.matchMedia || function() {
-               return {
-                 matches: !1
-               }
-             }).bind(am),
-             Om = {
-               get passive() {
-                 return !0
- ... (15 more removed lines; see GitHub link above)
+           componentWillUnmount() {
+             const {
+               helmetInstances: UU
+             } = this.props.context;
+             UU.remove(this), this.emitChange()
```

#### 539. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15695-L15719` → after: `L48417-L48443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R48417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L48417-L48443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L48417-L48443) · [Before (L15695-L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15695-L15719)

```diff
-         }, , , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             C: () => ym,
-             G: () => Fm,
-             I: () => nm,
-             M: () => Om.p,
-             Q: () => Am,
-             U: () => tm,
-             V: () => Pm,
-             W: () => um,
-             Y: () => Zm,
-             Z: () => Jm,
-             c: () => gm,
-             g: () => Ym,
-             k: () => Km,
-             o: () => Vm,
- ... (9 more removed lines; see GitHub link above)
+           emitChange() {
+             const {
+               helmetInstances: UU,
+               setHelmet: pU
+             } = this.props.context;
+             let aU = null;
+             const EU = (cU = UU.get().map((UU => {
+               const pU = {
+                 ...UU.props
+               };
+               return delete pU.context, pU
+             })), {
+               baseTag: IU(["href"], cU),
+               bodyAttributes: PU("bodyAttributes", cU),
+               defer: lU(cU, rU),
+               encode: lU(cU, TU),
+ ... (11 more added lines; see GitHub link above)
```

#### 540. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15721` → after: `L48445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R48445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L48445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L48445) · [Before (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15721)

```diff
-             return null !== (mm = navigator.gpu) && void 0 !== mm ? mm : null
+             wU.canUseDOM ? cp(EU) : yU && (aU = yU(EU)), pU(aU)
```

#### 541. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15723-L15727` → after: `L48447-L48481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R48447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L48447-L48481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L48447-L48481) · [Before (L15723-L15727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15723-L15727)

```diff
-           async function gm(mm, xm) {
-             try {
-               return mm ? await (0, Om.l)(mm) : null
-             } catch (Qm) {
-               return console.error(`Couldn't get a WebGPU adapter to ${xm}.`, Qm), null
+           init() {
+             if (this.rendered) return;
+             this.rendered = !0;
+             const {
+               helmetInstances: UU
+             } = this.props.context;
+             UU.add(this), this.emitChange()
+           }
+           render() {
+             return this.init(), null
+           }
+         },
+         dp = class extends EU.Component {
+           static defaultProps = {
+             defer: !0,
+             encodeSpecialCharacters: !0,
+ ... (19 more added lines; see GitHub link above)
```

#### 542. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15730-L15733` → after: `L48484-L48491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R48484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L48484-L48491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L48484-L48491) · [Before (L15730-L15733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15730-L15733)

```diff
- 
-           function Ym(mm) {
-             var xm;
-             return !1 === (null === (xm = mm.features) || void 0 === xm ? void 0 : xm.has("shader-f16")) && cm(mm)
+           flattenArrayTypeChildren(UU, pU, aU, EU) {
+             return {
+               ...pU,
+               [UU.type]: [...pU[UU.type] || [], {
+                 ...aU,
+                 ...this.mapNestedChildrenToProps(UU, EU)
+               }]
+             }
```

#### 543. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15735-L15740` → after: `L48493-L48519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R48493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L48493-L48519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L48493-L48519) · [Before (L15735-L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15735-L15740)

```diff
- 
-           function cm(mm) {
-             var xm;
-             if ("intel" !== (null === (xm = mm.info) || void 0 === xm ? void 0 : xm.vendor) || "gen-9" !== mm.info.architecture) return !1;
-             const Qm = Xm().getParser(navigator.userAgent);
-             return "windows" === Qm.getOSName(!0) && "Blink" === Qm.getEngineName()
+           mapObjectTypeChildren(UU, pU, aU, EU) {
+             switch (UU.type) {
+               case "title":
+                 return {
+                   ...pU, [UU.type]: EU, titleAttributes: {
+                     ...aU
+                   }
+                 };
+               case "body":
+                 return {
+                   ...pU, bodyAttributes: {
+                     ...aU
+                   }
+                 };
+               case "html":
+                 return {
+ ... (11 more added lines; see GitHub link above)
```

#### 544. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15742-L15744` → after: `L48521-L48530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R48521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L48521-L48530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L48521-L48530) · [Before (L15742-L15744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15742-L15744)

```diff
- 
-           function Km(mm, xm) {
-             return "chrome_os" === xm && "intel" === mm.vendor && "gen-11" === mm.architecture
+           mapArrayTypeChildrenToProps(UU, pU) {
+             let aU = {
+               ...pU
+             };
+             return Object.keys(UU).forEach((pU => {
+               aU = {
+                 ...aU,
+                 [pU]: UU[pU]
+               }
+             })), aU
```

#### 545. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15746-L15749` → after: `L48532-L48533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R48532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L48532-L48533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L48532-L48533) · [Before (L15746-L15749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15746-L15749)

```diff
- 
-           function ym(mm) {
-             var xm, Qm;
-             return em(mm, "gen-12lp", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (xm = null === (Qm = globalThis.navigator) || void 0 === Qm ? void 0 : Qm.userAgent) && void 0 !== xm ? xm : "")
+           warnOnInvalidChildren(UU, pU) {
+             return HU()(MU.some((pU => UU.type === pU)), "function" === typeof UU.type ? "You may be attempting to nest <Helmet> components within each other, which is not allowed. Refer to our API for more information." : `Only elements types ${MU.join(", ")} are allowed. Helmet … [truncated]
```

#### 546. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15751-L15753` → after: `L48535-L48560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R48535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L48535-L48560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L48535-L48560) · [Before (L15751-L15753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15751-L15753)

```diff
- 
-           function em(mm, xm, Qm) {
-             return "intel" === mm.vendor && mm.architecture === xm && Qm.includes("Windows")
+           mapChildrenToProps(UU, pU) {
+             let aU = {};
+             return EU.Children.forEach(UU, (UU => {
+               if (!UU || !UU.props) return;
+               const {
+                 children: EU,
+                 ...cU
+               } = UU.props, XU = Object.keys(cU).reduce(((UU, pU) => (UU[VU[pU] || pU] = cU[pU], UU)), {});
+               let {
+                 type: dU
+               } = UU;
+               switch ("symbol" === typeof dU ? dU = dU.toString() : this.warnOnInvalidChildren(UU, EU), dU) {
+                 case "Symbol(react.fragment)":
+                   pU = this.mapChildrenToProps(EU, pU);
+                   break;
+                 case "link":
+ ... (10 more added lines; see GitHub link above)
```

#### 547. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15755-L15758` → after: `L48562-L48582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R48562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L48562-L48582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L48562-L48582) · [Before (L15755-L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15755-L15758)

```diff
- 
-           function Fm(mm) {
-             var xm, Qm;
-             return em(mm, "gen-9", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (xm = null === (Qm = globalThis.navigator) || void 0 === Qm ? void 0 : Qm.userAgent) && void 0 !== xm ? xm : "")
+           render() {
+             const {
+               children: UU,
+               ...pU
+             } = this.props;
+             let aU = {
+                 ...pU
+               },
+               {
+                 helmetData: cU
+               } = pU;
+             if (UU && (aU = this.mapChildrenToProps(UU, aU)), cU && !(cU instanceof gU)) {
+               cU = new gU(cU.context, !0), delete aU.helmetData
+             }
+             return cU ? EU.createElement(Xp, {
+               ...aU,
+ ... (5 more added lines; see GitHub link above)
```

#### 548. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15760-L15764` → after: `L48584-L48645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R48584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L48584-L48645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L48584-L48645) · [Before (L15760-L15764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15760-L15764)

```diff
- 
-           function bm(mm) {
-             var xm, Qm;
-             let am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (xm = null === (Qm = globalThis.navigator) || void 0 === Qm ? void 0 : Qm.userAgent) && void 0 !== xm ? xm : "";
-             return "qualcomm" === mm.vendor && !am.includes("Windows")
+         }
+     }, , , , , UU => {
+       UU.exports = function(UU, pU, aU, EU, cU, XU, dU, HU) {
+         if (!UU) {
+           var sU;
+           if (void 0 === pU) sU = new Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");
+           else {
+             var hU = [aU, EU, cU, XU, dU, HU],
+               DU = 0;
+             (sU = new Error(pU.replace(/%s/g, (function() {
+               return hU[DU++]
+             })))).name = "Invariant Violation"
+           }
+           throw sU.framesToPop = 1, sU
+         }
+       }
+ ... (46 more added lines; see GitHub link above)
```

#### 549. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15767-L15768` → after: `L48650-L48653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R48650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L48650-L48653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L48650-L48653) · [Before (L15767-L15768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15767-L15768)

```diff
-           function Vm(mm, xm) {
-             return "android" === xm && !mm.vendor && !mm.architecture
+         function DU() {
+           if (null !== sU && aU) {
+             const UU = sU;
+             return (0, EU.f)().then((() => UU))
```

#### 550. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15770-L15771` → after: `L48655-L49167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R48655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L48655-L49167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L48655-L49167) · [Before (L15770-L15771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15770-L15771)

```diff
- 
-           function Dm(mm) {
+           const UU = hU(!1);
+           return HU ? UU.catch((() => hU(!1))) : UU
+         }
+         let vU = function UU() {
+           return (0, cU.lazy)((() => {
+             const pU = DU();
+             return pU.catch((() => {
+               vU = UU()
+             })), pU
+           }))
+         }();
+         return {
+           Page: function(UU) {
+             let {
+               fallback: EU = pU
+             } = UU;
+ ... (497 more added lines; see GitHub link above)
```

#### 551. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15773-L15788` → after: `L49169-L49232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R49169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L49169-L49232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L49169-L49232) · [Before (L15773-L15788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15773-L15788)

```diff
-             let am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (xm = null === (Qm = globalThis.navigator) || void 0 === Qm ? void 0 : Qm.userAgent) && void 0 !== xm ? xm : "";
-             return "qualcomm" === mm.vendor && "adreno-7xx" === mm.architecture && am.includes("Windows")
-           }
-           const um = "webGpuOldIntelDriver",
-             Pm = "webGpuIntelGen9",
-             tm = "webGpuGpuClassWebGl",
-             Jm = "webGpuWasmArmWebGl",
-             Am = "webGlHoldbackSpared",
-             Zm = "webGpuRestoreLost"
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => nm,
-             e: () => Om,
-             i: () => gm,
-             l: () => cm,
-             p: () => Xm
+             const cU = null !== (aU = UU.serverLastOnline) && void 0 !== aU ? aU : UU.lastOnline,
+               XU = null !== (EU = pU.serverLastOnline) && void 0 !== EU ? EU : pU.lastOnline;
+             if (cU && XU) {
+               if (cU !== XU) return XU - cU
+             } else {
+               if (cU) return -1;
+               if (XU) return 1
+             }
+           }
+           return UU.isError && !pU.isError ? -1 : !UU.isError && pU.isError ? 1 : PU(UU, pU)
+         }))
+       }
+ 
+       function xU(UU) {
+         return UU.filter((UU => "offline" !== UU.location.status))
+       }
+ ... (48 more added lines; see GitHub link above)
```

#### 552. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15790-L15791` → after: `L49234-L49278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R49234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L49234-L49278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L49234-L49278) · [Before (L15790-L15791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15790-L15791)

```diff
-           var am = Qm(785);
-           async function Xm(mm) {
+           this.pruneRecentPresenceUpdates(pU);
+           const EU = new Set(this.socialState.friends.map((UU => UU.name))),
+             cU = aU.every((UU => EU.has(UU.name)));
+           this.setSocialState({
+             ...this.socialState,
+             friends: ZU(RU(this.socialState.friends, aU)),
+             sameNetwork: FU(this.socialState.sameNetwork, aU)
+           }), WU.emit("friendsObserved", this.socialState.friends, this.connectionChangedAt < this.lastAppliedFetchStartedAt), cU || this.refreshSoon(50 + 250 * Math.random(), 5e3)
+         }
+         pruneRecentPresenceUpdates(UU) {
+           for (const [pU, {
+               receivedAt: aU
+             }] of this.recentPresenceUpdates) {
+             if (this.recentPresenceUpdates.size <= 200 && UU - aU <= 6e4) break;
+             this.recentPresenceUpdates.delete(pU)
+           }
+ ... (29 more added lines; see GitHub link above)
```

#### 553. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15793-L15797` → after: `L49280-L49290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R49280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L49280-L49290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L49280-L49290) · [Before (L15793-L15797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15793-L15797)

```diff
-               seed: xm = !0,
-               compatibility: Qm
-             } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-             const Xm = await mm.requestAdapter({
-               powerPreference: am.b
+               accountId: DU,
+               response: vU
+             } = UU;
+             if (pU !== this.refreshVersion) return;
+             DU !== this.fetchedAccountId && (this.fetchedAccountId = DU, this.lastAppliedFetchStartedAt = 0, WU.emit("accountChanged")), hU.e.set({
+               hideSocialLocationFrom: vU.hideSocialLocationFrom,
+               replayChatObjectedAtMs: null !== (EU = vU.replayChatObjectedAtMs) && void 0 !== EU ? EU : null,
+               blockNonFriends: null !== (cU = vU.blockNonFriends) && void 0 !== cU && cU,
+               directMessagesOff: vU.directMessagesOff,
+               hasConversations: null !== (XU = vU.hasConversations) && void 0 !== XU && XU,
+               accountTooNewToDirectMessage: vU.accountTooNewToDirectMessage
```

#### 554. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15799-L15823` → after: `L49292-L49399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R49292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L49292-L49399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L49292-L49399) · [Before (L15799-L15823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15799-L15823)

```diff
-             let cm = Xm;
-             if (null === Xm && void 0 !== Qm) {
-               const xm = await mm.requestAdapter({
-                 powerPreference: am.b,
-                 featureLevel: "compatibility"
-               });
-               if (null !== xm) {
-                 if (await Om(xm), !Qm(xm)) return Ym(xm) || gm(xm) ? "no_adapter" : "compatibility_held";
-                 cm = xm
-               }
-             }
-             if (!cm) return "no_adapter";
-             if (await Om(cm), Ym(cm)) return "software_adapter";
-             const Km = cm !== Xm;
-             if (xm) {
-               const {
- ... (9 more removed lines; see GitHub link above)
+             const AU = Date.now(),
+               nU = vU.friends.map((UU => {
+                 return aU = AU, (pU = UU).lastOnline && void 0 !== pU.lastOnlineAgoMs ? {
+                   ...pU,
+                   lastOnline: aU - pU.lastOnlineAgoMs,
+                   serverLastOnline: pU.lastOnline
+                 } : pU;
+                 var pU, aU
+               })),
+               MU = [];
+             for (const [pU, {
+                 update: hU,
+                 receivedAt: VU
+               }] of this.recentPresenceUpdates) VU < aU ? this.recentPresenceUpdates.delete(pU) : MU.push(hU);
+             const KU = this.lastAppliedFetchStartedAt > 0 && this.connectionChangedAt < this.lastAppliedFetchStartedAt && aU - this.lastAppliedFetchStartedAt <= 25e3;
+             this.lastAppliedFetchStartedAt = aU, this.setSocialState({
+ ... (92 more added lines; see GitHub link above)
```

#### 555. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15825-L15826` → after: `L49401-L49404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R49401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L49401-L49404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L49401-L49404) · [Before (L15825-L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15825-L15826)

```diff
-           async function Om(mm) {
-             void 0 === mm.info && void 0 !== mm.requestAdapterInfo && (mm.info = await mm.requestAdapterInfo())
+         }
+         addStateListener(UU) {
+           return WU.addListener("socialStateUpdated", UU), () => {
+             WU.removeListener("socialStateUpdated", UU)
```

#### 556. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15828-L15833` → after: `L49406-L49414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R49406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L49406-L49414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L49406-L49414) · [Before (L15828-L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15828-L15833)

```diff
- 
-           function nm(mm) {
-             var xm, Qm, am, Xm;
-             return {
-               vendor: null !== (xm = null === (Qm = mm.info) || void 0 === Qm ? void 0 : Qm.vendor) && void 0 !== xm ? xm : "",
-               architecture: null !== (am = null === (Xm = mm.info) || void 0 === Xm ? void 0 : Xm.architecture) && void 0 !== am ? am : ""
+         }
+         localiseInvites(UU) {
+           const pU = Date.now(),
+             aU = [],
+             EU = new Set;
+           for (const {
+               sentAgoMs: cU,
+               expiresInMs: XU,
+               ...dU
```

#### 557. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15836-L15839` → after: `L49628-L49730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R49628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L49628-L49730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L49628-L49730) · [Before (L15836-L15839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15836-L15839)

```diff
- 
-           function gm(mm) {
-             var xm, Qm, am, Xm;
-             return /swiftshader/i.test(`${null!==(xm=null===(Qm=mm.info)||void 0===Qm?void 0:Qm.vendor)&&void 0!==xm?xm:""} ${null!==(am=null===(Xm=mm.info)||void 0===Xm?void 0:Xm.architecture)&&void 0!==am?am:""}`)
+         }
+         hideDirectMessagesFrom(UU) {
+           this.hideWhere((pU => "directMessage" === pU.kind && XU(pU.conversation, UU)))
+         }
+         hideFriendRequests() {
+           this.hideWhere((UU => "friendRequests" === UU.kind || "notification" === UU.kind && "friendRequest" === UU.notification.payload.kind))
+         }
+         showInGamePrompt(UU) {
+           this.add({
+             key: "inGamePrompt" + this.nextMessageKey++,
+             kind: "inGamePrompt",
+             prompt: UU
+           })
+         }
+         showGamePublished(UU, pU) {
+           this.add({
+ ... (87 more added lines; see GitHub link above)
```

#### 558. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15841-L15844` → after: `L49732-L49797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R49732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L49732-L49797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L49732-L49797) · [Before (L15841-L15844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15841-L15844)

```diff
- 
-           function Ym(mm) {
-             var xm, Qm, am;
-             return null !== (xm = null !== (Qm = null === (am = mm.info) || void 0 === am ? void 0 : am.isFallbackAdapter) && void 0 !== Qm ? Qm : mm.isFallbackAdapter) && void 0 !== xm && xm
+         }
+         getShownForMs(UU) {
+           const pU = this.firstShownAt.get(UU);
+           return void 0 === pU ? 0 : Date.now() - pU
+         }
+         noteActionShown(UU, pU) {
+           this.actionsShown.set(UU, {
+             actionId: pU,
+             shownAt: Date.now()
+           })
+         }
+         getActionShownForMs(UU, pU) {
+           const aU = this.actionsShown.get(UU);
+           return (null === aU || void 0 === aU ? void 0 : aU.actionId) === pU ? Date.now() - aU.shownAt : 0
+         }
+         hide(UU) {
+ ... (50 more added lines; see GitHub link above)
```

#### 559. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15846` → after: `L49799-L50278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R49799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L49799-L50278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L49799-L50278) · [Before (L15846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15846)

```diff
-           async function cm(mm) {
+         }
+         forgetTimer(UU) {
+           var pU;
+           clearTimeout(null === (pU = this.runningTimers.get(UU)) || void 0 === pU ? void 0 : pU.timeoutId), this.runningTimers.delete(UU), this.remainingMs.delete(UU), this.firstShownAt.delete(UU)
+         }
+         setToasts(UU) {
+           this.toasts = UU;
+           for (const pU of this.listeners) pU()
+         }
+       }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => hU,
+         f: () => dU,
+         g: () => sU,
+         j: () => HU,
+ ... (464 more added lines; see GitHub link above)
```

#### 560. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15848-L15937` → after: `L50280-L50352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R50280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L50280-L50352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L50280-L50352) · [Before (L15848-L15937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15848-L15937)

```diff
-             return "string" === typeof xm ? null : xm.adapter
-           }
-         }, , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             C: () => Zm,
-             E: () => um,
-             F: () => Dm,
-             b: () => om,
-             d: () => km,
-             f: () => Am,
-             i: () => Jm,
-             m: () => Pm,
-             p: () => cm,
-             s: () => ym,
-             u: () => Km,
-             v: () => tm,
- ... (74 more removed lines; see GitHub link above)
+             return vU() && uU(UU, sU), pU
+           } catch (AU) {
+             throw pU(AU) ? Math.max(performance.now() - hU, Date.now() - DU) > lU ? XU = !1 : vU() && xU() && (BU(UU, sU, hU), dU ||= "first" === sU) : vU() && uU(UU, sU), AU
+           }
+         }
+       }
+ 
+       function BU(UU, pU, aU) {
+         PU = performance.now();
+         const EU = YU(UU);
+         "retry" === pU ? EU.retryFailed++ : "resumed" === pU ? EU.resumedFailed++ : (EU.failed++, EU.failMsMax = Math.max(EU.failMsMax, Math.round(PU - aU)), EU.offline += rU(aU) ? 1 : 0), AU()
+       }
+ 
+       function uU(UU, pU) {
+         xU() && (IU = performance.now(), "retry" === pU ? YU(UU).recovered++ : "resumed" === pU && YU(UU).resumedRecovered++, 0 !== RU.size && (AU(), ZU || (ZU = !0, setTimeout((() => {
+           ZU = !1, IU > PU && NU("recovered")
+ ... (57 more added lines; see GitHub link above)
```

#### 561. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15939-L15940` → after: `L50354-L50467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R50354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L50354-L50467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L50354-L50467) · [Before (L15939-L15940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15939-L15940)

```diff
- 
-           function Pm() {
+         }
+         fields() {
+           if (null === this.described) return {
+             laterReads: "0"
+           };
+           const {
+             path: UU,
+             startedAt: pU,
+             sameHost: aU,
+             outcome: EU,
+             settledAt: cU
+           } = this.described;
+           return {
+             laterReads: String(this.started),
+             laterReadsAnswered: String(this.answered),
+             laterPath: UU,
+ ... (98 more added lines; see GitHub link above)
```

#### 562. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15942-L15975` → after: `L50469-L50589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R50469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L50469-L50589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L50469-L50589) · [Before (L15942-L15975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15942-L15975)

```diff
-             return Xm && null !== (mm = am) && void 0 !== mm && mm.renderer ? am : em
-           }
- 
-           function tm() {
-             return em
-           }
- 
-           function Jm() {
-             return Fm
-           }
- 
-           function Am() {
-             return bm
-           }
- 
-           function Zm(mm) {
- ... (18 more removed lines; see GitHub link above)
+             return {
+               path: UU,
+               attempt: aU,
+               outcome: sU,
+               visibleMs: String(Math.round(EU.elapsedMs())),
+               wallMs: String(Math.round(performance.now() - XU)),
+               onLine: String(null === (pU = globalThis.navigator) || void 0 === pU ? void 0 : pU.onLine),
+               ...HU.fields()
+             }
+           },
+           laterReads: HU,
+           sent: !1
+         };
+         let DU = !1;
+         const vU = () => {
+             DU || (DU = !0, hp++, null === Hp && (Hp = hU, vp()))
+ ... (105 more added lines; see GitHub link above)
```

#### 563. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15979-L16005` → after: `L50592-L50790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R50592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L50592-L50790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L50592-L50790) · [Before (L15979-L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L15979-L16005)

```diff
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             A: () => um,
-             E: () => Zm,
-             d: () => Dm,
-             h: () => em,
-             k: () => om,
-             l: () => km,
-             n: () => Jm,
-             o: () => Tm,
-             r: () => tm,
-             u: () => Pm,
-             v: () => Fm,
-             x: () => Sm
-           });
-           var am = Qm(814),
- ... (11 more removed lines; see GitHub link above)
+         }
+         const sU = await bp(pU, jU, EU());
+         if (null !== sU.sharedRead) return aU("resumed", sU.sharedRead);
+         if (!sU.back || Mp() || !Kp()) throw dU;
+         return console.warn(`${UU} got no answer while the browser was offline, retrying now it's back:`, dU), aU("resumed")
+       }
+     }, , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => HU,
+         f: () => XU,
+         g: () => dU
+       });
+       var EU = aU(455);
+       const cU = 2e4;
+ 
+       function XU(UU) {
+ ... (183 more added lines; see GitHub link above)
```

#### 564. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16007-L16009` → after: `L50792-L51603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R50792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L50792-L51603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L50792-L51603) · [Before (L16007-L16009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16007-L16009)

```diff
- 
-           function Fm() {
-             return ym
+         },
+         hU = UU => {
+           if (!XU(UU)) return;
+           const pU = !UU.cancelBubble;
+           UU.stopPropagation(), pU && sU(UU)
+         },
+         DU = (UU, pU) => {
+           const aU = pU;
+           let EU = HU.get(UU);
+           return EU || (EU = new Set, HU.set(UU, EU)), EU.add(aU), document.addEventListener(UU, pU), () => {
+             EU.delete(aU), document.removeEventListener(UU, pU)
+           }
+         },
+         vU = UU => {
+           const pU = new PointerEvent("pointerdown", {
+             bubbles: !0
+ ... (796 more added lines; see GitHub link above)
```

#### 565. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16012-L16022` → after: `L51606-L51658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R51606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L51606-L51658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L51606-L51658) · [Before (L16012-L16022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16012-L16022)

```diff
-           const Vm = [];
- 
-           function Dm(mm) {
-             mm && !tm() && Om.f.setItem(nm, !0), um()
-           }
- 
-           function um() {
-             if (!bm) {
-               bm = !0;
-               for (const xm of Vm.splice(0)) try {
-                 xm()
+           const vU = () => {
+               HU = !0, void 0 !== dU && this.heldResources.get(dU) === aU && this.heldResources.delete(dU)
+             },
+             AU = {
+               progress: () => {
+                 HU || this.options.send(sU({
+                   kind: "progress",
+                   id: aU
+                 }))
+               },
+               ...void 0 === pU ? {} : {
+                 origin: pU
+               }
+             };
+           new Promise((UU => {
+             UU(cU(XU.params, AU))
+ ... (37 more added lines; see GitHub link above)
```

#### 566. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16024` → after: `L51660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R51660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L51660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L51660) · [Before (L16024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16024)

```diff
-                 console.error("Old Intel verdict listener failed", mm)
+                 console.error(`App bridge: a ${UU} listener threw:`, dU)
```

#### 567. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16028-L16034` → after: `L51871-L52058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R51871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L51871-L52058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L51871-L52058) · [Before (L16028-L16034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16028-L16034)

```diff
- 
-           function Pm(mm) {
-             bm ? mm() : Vm.push(mm)
-           }
- 
-           function tm() {
-             return !0 === Om.f.getItem(nm)
+         },
+         NU = {
+           "ads.showBanner": "renderBanner",
+           "ads.hideBanner": "clearBanner",
+           "device.setOrientation": "setOrientation"
+         };
+ 
+       function LU(UU) {
+         return {
+           name: UU,
+           payload: EU.d.events[UU].payload
+         }
+       }
+       const GU = new Map([
+         ["notchSize", LU("device.safeArea")],
+         ["notificationPermission", LU("notifications.permission")],
+ ... (172 more added lines; see GitHub link above)
```

#### 568. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16036-L16039` → after: `L52060-L52061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R52060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L52060-L52061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L52060-L52061) · [Before (L16036-L16039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16036-L16039)

```diff
- 
-           function Jm() {
-             const mm = Om.f.getItem(gm);
-             return am.n.includes(mm) ? mm : null
+           get appHello() {
+             return this.bridge.appHello
```

#### 569. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16041-L16044` → after: `L52063-L52064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R52063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L52063-L52064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L52063-L52064) · [Before (L16041-L16044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16041-L16044)

```diff
- 
-           function Am() {
-             const mm = Om.f.getItem(cm);
-             return "number" === typeof mm && Number.isFinite(mm) ? mm : 0
+           get ready() {
+             return this.bridge.ready
```

#### 570. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16046-L16050` → after: `L52066-L52067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R52066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L52066-L52067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L52066-L52067) · [Before (L16046-L16050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16046-L16050)

```diff
- 
-           function Zm(mm, xm) {
-             Om.f.setItem(gm, mm), Om.f.setItem(Ym, !xm);
-             const Qm = "error" === mm || "timeout" === mm;
-             Om.f.setItem(cm, Qm ? Am() + 1 : 0)
+           apply(UU, pU) {
+             this.switchedOff = (0, bU.o)(UU, pU)
```

#### 571. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16052-L16054` → after: `L52069-L52070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R52069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L52069-L52070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L52069-L52070) · [Before (L16052-L16054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16052-L16054)

```diff
- 
-           function km() {
-             return !0 === Om.f.getItem(Ym)
+           isSwitchedOff(UU) {
+             return this.switchedOff.has(UU)
```

#### 572. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16056-L16061` → after: `L52072-L52073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R52072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L52072-L52073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L52072-L52073) · [Before (L16056-L16061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16056-L16061)

```diff
- 
-           function om() {
-             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xm.e.old_intel_webgpu_v1,
-               xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jm(),
-               Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Am();
-             return "old_intel_webgpu" !== mm ? "webgl2" : "pass" === xm ? "passed" : "misdraw" === xm || Qm >= Km ? "failed" : "check"
+           supports(UU, pU) {
+             return !this.switchedOff.has(UU) && this.bridge.supports(UU, pU)
```

#### 573. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16063-L16067` → after: `L52075-L52077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R52075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L52075-L52077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L52075-L52077) · [Before (L16063-L16067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16063-L16067)

```diff
- 
-           function Sm() {
-             const mm = Jm(),
-               xm = om(void 0, mm);
-             return null === mm || "passed" !== xm && "failed" !== xm || em(mm), xm
+           request(UU, pU) {
+             const aU = (0, nU.k)(UU);
+             return this.switchedOff.has(aU) && !rU(UU, pU) ? Promise.reject(new DU.e("unsupported", `${aU} is switched off in this app version`)) : this.bridge.request(UU, pU)
```

#### 574. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16069-L16097` → after: `L52079-L52080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R52079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L52079-L52080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L52079-L52080) · [Before (L16069-L16097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16069-L16097)

```diff
- 
-           function Tm(mm) {
-             return "webgl2" === mm ? "old_intel_driver" : "failed" === mm ? "old_intel_selftest" : null
-           }
-         }, , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => gm,
-             h: () => em,
-             k: () => Ym,
-             n: () => ym
-           });
-           var am = Qm(802),
-             Xm = Qm(32),
-             Om = Qm(811);
- 
-           function nm(mm) {
- ... (13 more removed lines; see GitHub link above)
+           emit(UU, pU) {
+             this.switchedOff.has((0, nU.k)(UU)) || this.bridge.emit(UU, pU)
```

#### 575. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16099-L16110` → after: `L52082-L52083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R52082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L52082-L52083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L52082-L52083) · [Before (L16099-L16110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16099-L16110)

```diff
-           const gm = function() {
-             const mm = {};
-             for (const xm in Om.Gb) mm[xm] = nm(xm);
-             return mm
-           }();
- 
-           function Ym(mm) {
-             const xm = Om.Gb[mm].bucketWeights;
-             return Object.entries(xm).some((mm => {
-               let [xm, Qm] = mm;
-               return "control" !== xm && Qm > 0
-             }))
+           on(UU, pU) {
+             return this.bridge.on(UU, pU)
```

#### 576. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16112-L16115` → after: `L52085-L52086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R52085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L52085-L52086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L52085-L52086) · [Before (L16112-L16115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16112-L16115)

```diff
-           const cm = new Set;
- 
-           function Km(mm) {
-             return `ab_exposed_${mm}`
+           handle(UU, pU) {
+             this.bridge.handle(UU, pU)
```

#### 577. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16117-L16119` → after: `L52088-L52091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R52088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L52088-L52091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L52088-L52091) · [Before (L16117-L16119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16117-L16119)

```diff
- 
-           function ym(mm) {
-             cm.has(mm) || (cm.add(mm), Xm.f.setItem(Km(mm), !0))
+         }(JU),
+         kU = null !== yU && void 0 !== yU ? yU : new class {
+           constructor() {
+             this.appHello = null, this.ready = Promise.resolve()
```

#### 578. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16121-L16123` → after: `L52093-L52094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R52093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L52093-L52094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L52093-L52094) · [Before (L16121-L16123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16121-L16123)

```diff
- 
-           function em(mm) {
-             return cm.has(mm) || !0 === Xm.f.getItem(Km(mm))
+           supports() {
+             return !1
```

#### 579. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16125-L16132` → after: `L52096-L53217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R52096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L52096-L53217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L52096-L53217) · [Before (L16125-L16132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16125-L16132)

```diff
-         }, , , , (mm, xm, Qm) => {
-           function am(mm, xm, Qm) {
-             let am = 0;
-             for (const Om in mm) am += mm[Om];
-             let Xm = 0;
-             for (const Om in mm)
-               if (Xm += mm[Om], mm[Om] > 0 && xm <= Xm / am) return Om;
-             throw new Error(`Failed to determine A/B testing bucket: test key=${Qm} user percentile=${xm} bucket weights=${JSON.stringify(mm)}`)
+           request() {
+             return Promise.reject(new DU.e("notInApp", "Not in the mobile app"))
+           }
+           emit() {}
+           on() {
+             return () => {}
+           }
+           handle() {}
+         };
+       window.onMessageFromRN = UU => {
+         let pU;
+         try {
+           pU = JSON.parse(UU)
+         } catch (cU) {
+           return void console.warn("App bridge: dropped a message that isn't JSON:", cU)
+         }
+ ... (1106 more added lines; see GitHub link above)
```

#### 580. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16134-L16135` → after: `L53219-L54265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R53219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L53219-L54265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L53219-L54265) · [Before (L16134-L16135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16134-L16135)

```diff
-           Qm.d(xm, {
-             b: () => am
+           if ("hidden" === document.visibilityState) {
+             const UU = () => {
+               "visible" === document.visibilityState && (document.removeEventListener("visibilitychange", UU), this.reloadOutsideGame())
+             };
+             document.addEventListener("visibilitychange", UU), this.stopShownWait = () => {
+               document.removeEventListener("visibilitychange", UU)
+             }
+           } else this.waitForTurn()
+         }
+         reloadIfScheduled() {
+           this.isScheduled && this.reload()
+         }
+         get isReloading() {
+           return this.hasReloaded || this.wasRefused && (0, dU.t)()
+         }
+         reload() {
+ ... (1031 more added lines; see GitHub link above)
```

#### 581. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16137-L16180` → after: `L54267-L55352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R54267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L54267-L55352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L54267-L55352) · [Before (L16137-L16180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16137-L16180)

```diff
-         }, , , , , , , , , (mm, xm, Qm) => {
-           function am(mm) {
-             return mm in Mm
-           }
-           Qm.d(xm, {
-             A: () => Im,
-             Db: () => cm,
-             E: () => pm,
-             G: () => bm,
-             Gb: () => Mm,
-             H: () => dm,
-             I: () => em,
-             K: () => Zm,
-             Kb: () => am,
-             L: () => om,
-             M: () => Fm,
- ... (28 more removed lines; see GitHub link above)
+         }), {
+           once: !0
+         })
+       }
+       let rp = 0,
+         Tp = null,
+         fp = hU.e;
+ 
+       function Wp(UU) {
+         if (!fp) return;
+         rp++;
+         const pU = () => {
+           rp--
+         };
+         if (UU.then(pU, pU), null === Tp) {
+           const UU = performance.now();
+ ... (1070 more added lines; see GitHub link above)
```

#### 582. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16182-L16856` → after: `L55354-L56100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R55354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L55354-L56100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L55354-L56100) · [Before (L16182-L16856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/main.js#L16182-L16856)

```diff
-           const Xm = "firefox_exempt",
-             Om = "unexposed",
-             nm = "not_new_device",
-             gm = new Set,
-             Ym = "not_old_intel",
-             cm = "not_win_old_chromium",
-             Km = "not_loss_light",
-             ym = "not_vega",
-             em = "not_iphone_lowmem",
-             Fm = "not_ios_mid_frames",
-             bm = "not_ios_bloxd_web",
-             Vm = "not_ipad_safari_bloxd",
-             Dm = "not_party_home",
-             um = "not_ios15_app",
-             Pm = "not_ios_webkit15",
-             tm = "not_ios_model_workers",
- ... (659 more removed lines; see GitHub link above)
+           bU = !0 === await UU.getResult()
+         }
+         return {
+           accessToken: HU,
+           preferDiscordName: bU
+         }
+       }
+       async function fU(UU, pU) {
+         const aU = await hU.bloxdSdkManager.discordActivity();
+         await aU.authenticate(UU).catch((pU => {
+           if (!(0, sU.j)(pU) || !aU.isAuthenticatedWith(UU)) throw (0, vU.b)(pU), new rU.LoginFailError(XU.c.DISCORD, "auth:discordLoginFailedRetry", {
+             showPopup: !0
+           })
+         })), aU.setCachedAccessToken(UU), aU.setGuilds(pU);
+         const {
+           guildId: EU
+ ... (731 more added lines; see GitHub link above)
```
