# Changed — Bundle Modifications Report (Part 019 / 088)

- **Updated at**: `2026-12-23T00:39 JST`
- **Part**: `19 / 88` (**317** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/135.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/135.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13)

#### 18. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L265-L266` → after: `L4468-L4499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4468-L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4468-L4499) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/135.js#L265-L266)

```diff
-     function PE(EE) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(EE)}`
+     function dk(kk, mk, Gk) {
+       return function(kk) {
+         return void 0 !== kk && "function" !== typeof kk
+       }(Gk) ? function(kk, mk, Gk) {
+         const Qk = mk.flags.replace(/[gy]/g, ""),
+           hk = new RegExp(`[^${Gk}](?:${mk.source})`, `${Qk}g`),
+           ck = [],
+           xk = Gk => {
+             const Qk = Gk.index + Gk[0].length;
+             return ("" === Gk[0] ? Mk(kk, mk, Qk) : Qk) - 1
+           },
+           Hk = new RegExp(`(?:${mk.source})`, `${Qk}y`).exec(kk);
+         if (Hk) {
+           if (ck.push(Hk), !mk.global) return ck;
+           hk.lastIndex = xk(Hk)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L271-L273` → after: `L4502-L4506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4502-L4506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4502-L4506) · [Before (L271-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/135.js#L271-L273)

```diff
-     function TE(EE) {
-       var mE;
-       return EE === oE || null !== (mE = null === EE || void 0 === EE ? void 0 : EE.startsWith(JE)) && void 0 !== mE && mE
+     function Zk(kk, mk, Gk, Qk) {
+       let hk = "",
+         ck = 0;
+       for (const xk of dk(kk, mk, Gk)) hk += kk.slice(ck, xk.index) + Qk(xk), ck = xk.index + xk[0].length;
+       return hk + kk.slice(ck)
```

#### 20. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L276-L277` → after: `L4509-L4513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4509-L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4509-L4513) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/135.js#L276-L277)

```diff
-     function yE(EE, mE) {
-       return `shaderPacks/${EE}/${mE}.json`
+     function jk(kk, mk, Gk) {
+       const Qk = [];
+       let hk = 0;
+       for (const ck of dk(kk, mk, Gk)) Qk.push(kk.slice(hk, ck.index)), hk = ck.index + ck[0].length;
+       return [...Qk, kk.slice(hk)]
```

#### 21. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L280-L281` → after: `L4516-L4518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4516-L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4516-L4518) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/135.js#L280-L281)

```diff
-     function bE(EE, mE, XE, uE) {
-       return null === mE.renderId ? HE(EE, mE.baselineVersion, XE, uE) : `${EE}/${function(EE,mE,XE,uE){return`shaderPacks/${EE}/${mE}/${XE}-${uE}.webp`}(mE.packId,mE.renderId,XE,uE)}`
+     function Mk(kk, mk, Gk) {
+       var Qk;
+       return Gk + (mk.unicode && (null !== (Qk = kk.codePointAt(Gk)) && void 0 !== Qk ? Qk : 0) > 65535 ? 2 : 1)
```

#### 22. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L283-L285` → after: `L4520-L4524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4520-L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4520-L4524) · [Before (L283-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/135.js#L283-L285)

```diff
- 
-     function HE(EE, mE, XE, uE) {
-       return `${EE}/${function(EE,mE,XE){return`shaderPacks/baseline/${EE}/${mE}-${XE}.webp`}(mE,XE,uE)}`
+   },
+   54705: kk => {
+     function mk(kk) {
+       var mk = new Error("Cannot find module '" + kk + "'");
+       throw mk.code = "MODULE_NOT_FOUND", mk
```

#### 23. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L287` → after: `L4526-L4535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4526-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/135.js#L4526-L4535) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/135.js#L287)

```diff
-   }
+     mk.keys = () => [], mk.resolve = mk, mk.id = 54705, kk.exports = mk
+   },
+   54657: () => {},
+   54697: () => {},
+   54681: () => {},
+   54713: () => {},
+   54694: () => {},
+   54688: () => {},
+   54676: () => {},
+   54699: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 1. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [136, 192];
+ export const ids = [136];
```

#### 2. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L4)

```diff
-   43482: (EE, mE, XE) => {
+   10299: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L6-L9) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L6-L7)

```diff
-       b: () => LE,
-       installListedShaderPack: () => cE
+       d: () => Mk,
+       e: () => nk,
+       g: () => jk,
+       k: () => ek
```

#### 4. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L9-L22` → after: `L11-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L11-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L11-L139) · [Before (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L9-L22)

```diff
-     var uE = XE(7934),
-       OE = XE(5769),
-       pE = XE(1547),
-       lE = XE(10098),
-       UE = XE(5766),
-       DE = XE(5758),
-       qE = XE(5801),
-       CE = XE(10127),
-       IE = XE(10115);
-     async function cE(EE) {
-       const mE = await (0, lE.loadPageShaderPackCompiler)();
-       if (null === mE) return {
-         kind: "failed",
-         reason: "compiler"
+     var Qk = Gk(68),
+       hk = Gk(7872),
+       ck = Gk(1958),
+       xk = Gk(7863),
+       Hk = Gk(10306),
+       Jk = Gk(1355);
+     const dk = "shaderPackListingView",
+       Zk = "shaderPackListingFilterOpen";
+ 
+     function jk() {
+       var kk;
+       const [mk, Gk] = (0, Hk.c)(dk, hk.Q[0]);
+       return [null !== (kk = hk.Q.find((kk => kk === mk))) && void 0 !== kk ? kk : hk.Q[0], Gk]
+     }
+ 
+     function Mk() {
+ ... (113 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L24-L40` → after: `L141-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L141-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L141-L259) · [Before (L24-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L24-L40)

```diff
-       const XE = await LE(EE, mE);
-       return "failed" === XE.kind ? XE : await (0, CE.saveShaderPack)(XE.stored, mE) ? ((0, DE.i)(), (0, qE.noteShaderPackPresetV2Changed)(), XE) : {
-         kind: "failed",
-         reason: "save"
-       }
-     }
-     async function LE(EE, mE) {
-       const XE = await async function(EE) {
-         let {
-           packId: mE,
-           sourceHash: XE
-         } = EE;
-         try {
-           const EE = await fetch(`${pE.clientSideServerUrls.s3Url}/${(0,uE.N)(mE,XE)}`, {
-             headers: {
-               Accept: "application/json"
- ... (1 more removed lines; see GitHub link above)
+ 
+     function gk(kk, mk) {
+       return kk.withFeatures.includes(mk) ? "with" : kk.withoutFeatures.includes(mk) ? "without" : null
+     }
+ 
+     function lk(kk) {
+       return null === kk ? "with" : "with" === kk ? "without" : null
+     }
+ 
+     function pk(kk) {
+       return "with" === kk ? "only" : null === kk ? "include" : void 0
+     }
+ 
+     function qk(kk, mk) {
+       const Gk = gk(kk, mk),
+         Qk = kk => kk.filter((kk => kk !== mk));
+ ... (103 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L42-L82` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L261-L264) · [Before (L42-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L42-L82)

```diff
-           if (!EE.ok) return console.error(`Failed to download shader pack ${mE} (${EE.status})`), null;
-           const OE = await EE.json();
-           return "object" !== typeof OE || null === OE ? (console.error(`Shader pack ${mE}'s source isn't an object`), null) : OE
-         } catch (OE) {
-           return console.error(`Failed to download shader pack ${mE}`, OE), null
-         }
-       }(EE);
-       if (null === XE) return {
-         kind: "failed",
-         reason: "download"
-       };
-       const {
-         apiVersion: lE,
-         keepCircleShadows: DE
-       } = XE;
-       if (!(0, UE.f)(lE)) return {
- ... (25 more removed lines; see GitHub link above)
+         ck.push({
+           tone: "info",
+           text: Hk,
+           detail: null
```

#### 7. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L87` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L282) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L87)

```diff
-   53946: (EE, mE, XE) => {
+   10306: (kk, mk, Gk) => {
```

#### 8. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L89` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L284) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L89)

```diff
-       followListingUpdates: () => ME
+       c: () => ck
```

#### 9. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L91-L182` → after: `L286-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L286-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L286-L294) · [Before (L91-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L91-L182)

```diff
-     var uE = XE(170),
-       OE = XE(25),
-       pE = XE(2032),
-       lE = XE(1448),
-       UE = XE(10098),
-       DE = XE(5766),
-       qE = XE(5758),
-       CE = XE(43482),
-       IE = XE(10127),
-       cE = XE(5777);
-     const LE = ["apiVersion", "invalid", "errors"];
-     async function ME(EE, mE) {
-       const XE = await lE.userContextManager.getCurrentUserContext(),
-         ME = await pE.b.getShaderPackVersions(XE, [mE.packId]),
-         eE = function(EE, mE, XE) {
-           var uE;
- ... (76 more removed lines; see GitHub link above)
+     var Qk = Gk(68),
+       hk = Gk(39);
+ 
+     function ck(kk, mk) {
+       var Gk;
+       const [ck, xk] = (0, Qk.useState)(null !== (Gk = hk.j.getItem(kk)) && void 0 !== Gk ? Gk : mk);
+       return [ck, mk => {
+         hk.j.setItem(kk, mk), xk(mk)
+       }]
```

#### 10. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L185` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L297) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L185)

```diff
-   10115: (EE, mE, XE) => {
+   7872: (kk, mk, Gk) => {
```

#### 11. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L187-L295` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L299) · [Before (L187-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L187-L295)

```diff
-       e: () => CE,
-       i: () => LE,
-       m: () => IE
-     });
-     var uE = XE(5741),
-       OE = XE(10120),
-       pE = XE(10127),
-       lE = XE(5810),
-       UE = XE(803);
-     const DE = 100,
-       qE = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function CE(EE) {
-       var mE;
-       const XE = null !== (mE = EE.warnings) && void 0 !== mE ? mE : [],
-         uE = EE.errors.length > 0 && 0 === EE.moreErrors && EE.errors.every((EE => null !== EE.file && qE.some((mE => EE.message.includes(mE))) && XE.some((mE => mE.file === EE.file && mE.line === EE.line))));
- ... (93 more removed lines; see GitHub link above)
+       A: () => hk,
```

#### 12. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L298-L299` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L302-L303) · [Before (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L298-L299)

```diff
-       J: () => CE,
-       N: () => yE,
+       K: () => Hk,
+       O: () => xk,
```

#### 13. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L301-L302` → after: `L305-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L305-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L305-L309) · [Before (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L301-L302)

```diff
-       R: () => qE,
-       c: () => eE,
+       S: () => Mk,
+       T: () => Zk,
+       X: () => Ck,
+       Y: () => jk,
+       _: () => dk,
```

#### 14. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L309` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L314) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L309)

```diff
-       n: () => DE,
+       o: () => qk,
```

#### 15. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L311-L313` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L316-L317) · [Before (L311-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L311-L313)

```diff
-       u: () => bE,
-       w: () => pE,
-       z: () => UE
+       s: () => Pk,
+       w: () => Jk
```

#### 16. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L361` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L365) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L361)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(EE)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
```

#### 17. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L372` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L376) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L372)

```diff
-       return `shaderPacks/${EE}/${mE}.json`
+       return `shaderPacks/${kk}/${mk}.json`
```

#### 18. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L376` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L380) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L376)

```diff
-       return null === mE.renderId ? HE(EE, mE.baselineVersion, XE, uE) : `${EE}/${function(EE,mE,XE,uE){return`shaderPacks/${EE}/${mE}/${XE}-${uE}.webp`}(mE.packId,mE.renderId,XE,uE)}`
+       return null === mk.renderId ? Pk(kk, mk.baselineVersion, Gk, Qk) : `${kk}/${function(kk,mk,Gk,Qk){return`shaderPacks/${kk}/${mk}/${Gk}-${Qk}.webp`}(mk.packId,mk.renderId,Gk,Qk)}`
```

#### 19. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L380` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/136.js#L384) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/136.js#L380)

```diff
-       return `${EE}/${function(EE,mE,XE){return`shaderPacks/baseline/${EE}/${mE}-${XE}.webp`}(mE,XE,uE)}`
+       return `${kk}/${function(kk,mk,Gk){return`shaderPacks/baseline/${kk}/${mk}-${Gk}.webp`}(mk,Gk,Qk)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 1. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [137];
+ export const ids = [137, 201];
```

#### 2. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L11` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L4-L6) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L4-L11)

```diff
-   7944: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => ME,
-       d: () => cE,
-       h: () => qE,
-       l: () => LE,
-       o: () => CE,
-       s: () => IE
+   44565: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       ShaderPackCategory: () => jm
```

#### 3. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L13-L16` → after: `L8-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L8-L48) · [Before (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L13-L16)

```diff
-     var uE = XE(86),
-       OE = XE(2032),
-       pE = XE(4778),
-       lE = XE(1441);
+     var Qk = Gk(68),
+       hk = Gk(1913),
+       ck = Gk(1424),
+       xk = Gk(110),
+       Hk = Gk(10349),
+       Jk = Gk(990),
+       dk = Gk(5865),
+       Zk = Gk(10383),
+       jk = Gk(10378),
+       Mk = Gk(10389),
+       nk = Gk(10381),
+       ek = Gk(5844),
+       Xk = Gk(5869),
+       Uk = Gk(7863),
+       gk = Gk(10393),
+       lk = Gk(10414),
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L18` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L50-L52) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L18)

```diff
-         kind: "loading"
+       none: {
+         title: "shaderPack:choiceNone",
+         subtitle: "shaderPack:noneSubtitle"
```

#### 5. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L20-L26` → after: `L54-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L54-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L54-L68) · [Before (L20-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L20-L26)

```diff
-       DE = "own";
-     const qE = new class {
-       constructor() {
-         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
-       }
-       getState() {
-         return this.states
+       low: {
+         title: "shaderPack:choiceLow",
+         subtitle: "shaderPack:lowSubtitle"
+       },
+       high: {
+         title: "shaderPack:choiceHigh",
+         subtitle: "shaderPack:highSubtitle"
+       },
+       ultra: {
+         title: "shaderPack:choiceUltra",
+         subtitle: "shaderPack:ultraSubtitle"
+       },
+       custom: {
+         title: "shaderPack:choiceCustom",
+         subtitle: "shaderPack:customSubtitle"
```

#### 6. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L28-L30` → after: `L70-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L70-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L70-L98) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L28-L30)

```diff
-       subscribe(EE) {
-         return this.listeners.add(EE), () => {
-           this.listeners.delete(EE)
+     };
+ 
+     function uk(kk) {
+       let {
+         value: mk,
+         onChange: Gk,
+         busy: Qk,
+         presetsDisabled: hk,
+         lowOffered: ck = !1,
+         onlyNone: xk,
+         ownPackName: Hk,
+         t: Jk
+       } = kk;
+       const dk = Pk.map((kk => {
+         const mk = Sk[kk];
+         return {
+ ... (13 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L33-L73` → after: `L139-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L139-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L139-L157) · [Before (L33-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L33-L73)

```diff
-       load(EE, mE, XE) {
-         EE !== this.userContext && (this.userContext = EE, this.states = new Map, this.fetching.clear(), this.generations.clear());
-         const uE = this.states.get(mE);
-         if (this.fetching.has(mE) || "loaded" === (null === uE || void 0 === uE ? void 0 : uE.kind) && !XE) return;
-         this.fetching.add(mE), "loaded" !== (null === uE || void 0 === uE ? void 0 : uE.kind) && this.set(mE, UE);
-         const pE = mE === DE ? {} : {
-             dbId: mE
-           },
-           lE = this.generations.get(mE),
-           qE = XE => {
-             var uE;
-             EE === this.userContext && (this.fetching.delete(mE), lE === this.generations.get(mE) && ("loaded" !== XE.kind && "loaded" === (null === (uE = this.states.get(mE)) || void 0 === uE ? void 0 : uE.kind) || this.set(mE, XE)))
-           };
-         OE.b.makeSocialApiRequest("/social/creator-monetisation/status", EE, pE, {
-           retries: 2
-         }).then((EE => {
- ... (25 more removed lines; see GitHub link above)
+     }
+ 
+     function Vk(kk) {
+       const mk = Wk(),
+         Gk = (0, wk.useNavigatePreserveSearch)(),
+         hk = (0, Qk.useRef)(!1);
+       return Qk => {
+         if ("newTab" !== kk) return "inPlace" === kk ? (mk(), void Gk(Qk)) : void(hk.current || (hk.current = !0, async function() {
+           const kk = "shaderPackListing:leaveGameToBrowse";
+           return Yk.gameBridge.latest("connectedGame").replay ? (0, Bk.b)(kk) : (0, Bk.f)(kk)
+         }().then((kk => {
+           kk && (mk({
+             returnPath: "/",
+             leavesGame: !0
+           }), Gk(Qk))
+         })).finally((() => {
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L75` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L159) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L75)

```diff
-     };
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L80-L81` → after: `L163-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L163-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L163-L304) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L80-L81)

```diff
-         refresh: XE = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         to: mk,
+         className: Gk,
+         children: Qk
+       } = kk;
+       const hk = Nk(),
+         ck = Wk(),
+         xk = Vk(hk);
+       return "leaveGame" === hk ? (0, vk.jsx)("a", {
+         className: Gk,
+         role: "link",
+         tabIndex: 0,
+         "data-pad-focusable": !0,
+         onClick: () => {
+           xk(mk)
+         },
+         onKeyDown: kk => {
+ ... (126 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L83-L85` → after: `L306-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L306-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L306-L358) · [Before (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L83-L85)

```diff
-         userContext: OE,
-         isUserContextUpdating: CE
-       } = (0, lE.d)(), IE = null !== EE && void 0 !== EE ? EE : DE, cE = (0, pE.e)(qE);
+         name: dk,
+         author: Zk,
+         description: jk
+       } = mk.manifest;
+       return (0, vk.jsxs)("div", {
+         className: yk()("SettingBox ShaderPackSummary", {
+           KeptAside: Gk
+         }),
+         children: [(0, vk.jsxs)("div", {
+           className: "ShaderPackSummaryHeader",
+           children: [(0, vk.jsxs)("div", {
+             children: [(0, vk.jsx)("div", {
+               className: "ShaderPackName",
+               children: dk
+             }), Zk && (0, vk.jsx)("div", {
+               className: "ShaderPackAuthor",
+ ... (37 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L87-L88` → after: `L360-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L360-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L360-L364) · [Before (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L87-L88)

```diff
-         CE || qE.load(OE, IE, XE)
-       }), [OE, CE, IE, XE]), null !== (mE = cE.get(IE)) && void 0 !== mE ? mE : UE
+         function mk() {
+           Gk(kk())
+         }
+         return mk(), (0, Xk.subscribeShaderPackPresetV2)(mk)
+       }), [kk]), mk
```

#### 12. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L91-L93` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L367-L368) · [Before (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L91-L93)

```diff
-     function IE(EE, mE) {
-       const XE = CE();
-       return mE || !EE ? mE : "loaded" === XE.kind ? null !== XE.status.tab : null
+     function Zm(kk) {
+       return null !== kk && void 0 === kk.preset ? kk : null
```

#### 13. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L95-L97` → after: `L370-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L370-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L370-L399) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L95-L97)

```diff
-     const cE = new class {
-       constructor() {
-         this.prefetched = null
+ 
+     function jm(kk) {
+       var mk;
+       let {
+         setApplySettingsCallback: Gk
+       } = kk;
+       const {
+         t: pk
+       } = (0, ck.F)(), qk = Vk(Nk()), [Ck, Rk] = (0, Qk.useState)(null), Pk = dm(Xk.shaderPackPresetV2ShowsLow) && null === Ck, Ik = dm(Xk.shaderPackPresetV2OffersLow), Sk = (0, Qk.useRef)(!1);
+       (0, Qk.useEffect)((() => {
+         Pk && (Sk.current = !0)
+       }), [Pk]);
+       const [ak, wk] = (0, Qk.useState)(null), [Ek, Yk] = (0, Qk.useState)(null), [Ok, Kk] = (0, Qk.useState)(null), [bk] = (0, Qk.useState)(Jk.m), [tk, Bk] = (0, Qk.useState)(!1), [Wk, Ak] = (0, Qk.useState)(!0), [yk, Fk] = (0, Qk.useState)(!1), fk = (0, cm.d)(), [rk, sk] = (0,  … [truncated]
+         loading: km,
+         error: mm,
+         setError: jm,
+ ... (14 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L99-L106` → after: `L401-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L401-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L401-L445) · [Before (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L99-L106)

```diff
-       prefetch(EE) {
-         const mE = {
-           userContext: EE,
-           response: this.fetch(EE)
-         };
-         this.prefetched = mE;
-         const XE = () => {
-           this.prefetched === mE && (this.prefetched = null)
+       async function em(kk, mk) {
+         Ak(!0), sk(kk), jm(null);
+         try {
+           await mk()
+         } catch (Gk) {
+           console.error("Failed to change the shader pack", Gk), jm(pk("shaderPack:unexpectedError"))
+         } finally {
+           Ak(!1), sk(null)
+         }
+       }(0, Qk.useEffect)((() => {
+         let kk = !1;
+         return async function() {
+           const mk = (0, xk.hasUsableWebGpuAdapter)(),
+             [Gk, Qk] = await Promise.all([(0, Mk.g)(), (0, Zk.loadOwnShaderPack)()]);
+           if (kk) return;
+           Rk(Gk), wk(Qk), Fk(!0), Ak(!1);
+ ... (29 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L108-L123` → after: `L447-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L447-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L447-L569) · [Before (L108-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L108-L123)

```diff
-         return mE.response.then((EE => {
-           "ok" !== EE.outcome && XE()
-         }), XE), XE
-       }
-       load(EE) {
-         const mE = this.prefetched;
-         return this.prefetched = null, (null === mE || void 0 === mE ? void 0 : mE.userContext) === EE ? mE.response : this.fetch(EE)
-       }
-       fetch(EE) {
-         const mE = OE.b.makeSocialApiRequest("/social/creator-monetisation/agreement", EE, {}, {
-           retries: 2
-         });
-         return mE.catch((EE => {
-           console.error("Failed to load the creator agreement", EE)
-         })), mE
-       }
+       return (0, vk.jsxs)("div", {
+         className: "ShaderPackCategory SettingsMenuRightInner",
+         children: [(0, vk.jsx)("div", {
+           className: "ShaderPackIntro",
+           children: pk("shaderPack:intro")
+         }), (0, vk.jsx)(uk, {
+           value: Xm,
+           onChange: function(kk) {
+             const mk = Lk(Ck, Pk);
+             kk !== mk && ("custom" === kk && null === ak || (0, hm.reportAnalyticsClick)({
+               id: Jm[kk],
+               value: mk
+             }), "custom" !== kk ? function(kk) {
+               if ("low" === kk && Ik) return em("low", (async () => {
+                 if (!await (0, Zk.switchShaderPack)(null, Ek)) return void jm(pk("shaderPack:saveFailed"));
+                 (0, Xk.noteShaderPackPresetV2BackToArm)();
+ ... (107 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L126-L129` → after: `L572-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L572-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L572-L602) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L126-L129)

```diff
-     function LE(EE, mE) {
-       var XE;
-       return EE("creatorMonetise:creatorTitle", {
-         name: null !== (XE = mE.name) && void 0 !== XE ? XE : mE.dbId
+     function Hk(kk) {
+       let {
+         diagnostics: mk,
+         more: Gk = 0,
+         t: Qk
+       } = kk;
+       return (0, ck.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [mk.map(((kk, mk) => {
+           const Gk = (0, hk.e)(kk),
+             Hk = function(kk, mk) {
+               const Gk = (0, hk.c)(null !== kk && void 0 !== kk ? kk : []);
+               if (0 === Gk.length) return null;
+               return Gk.map((kk => kk.map((kk => mk(xk[kk]))).join(", "))).join("; ")
+             }(kk.variants, Qk);
+           return (0, ck.jsxs)("li", {
+ ... (15 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L132-L136` → after: `L605-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L605-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L605-L622) · [Before (L132-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L132-L136)

```diff
-     async function ME(EE, mE) {
-       return await OE.b.makeSocialApiRequest("/social/creator-monetisation/accept", EE, {
-         agreementVersion: mE
-       }, {
-         retries: 1
+ 
+     function Jk(kk) {
+       let {
+         className: mk,
+         label: Gk,
+         diagnostics: hk,
+         t: xk
+       } = kk;
+       return 0 === hk.length ? null : (0, ck.jsxs)(ck.Fragment, {
+         children: [(0, ck.jsxs)("div", {
+           className: mk,
+           children: [(0, ck.jsx)(Qk.c, {
+             name: "triangle-exclamation"
+           }), " ", xk(Gk)]
+         }), (0, ck.jsx)(Hk, {
+           diagnostics: hk,
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L140-L142` → after: `L626-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L626-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L626-L629) · [Before (L140-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L140-L142)

```diff
-   7942: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       default: () => hE
+   10337: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => Xk,
+       c: () => Uk
```

#### 19. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L144-L158` → after: `L631-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L631-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L631-L642) · [Before (L144-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L144-L158)

```diff
-     var uE = XE(2059),
-       OE = XE(86),
-       pE = XE(1530),
-       lE = XE(1441),
-       UE = XE(1433),
-       DE = XE(2870),
-       qE = XE(2050),
-       CE = XE(2001),
-       IE = XE(1425),
-       cE = XE(1394),
-       LE = XE(1991),
-       ME = XE(5348),
-       eE = XE(2071),
-       AE = XE(1897),
-       PE = XE(1412);
+     var Qk = Gk(68),
+       hk = Gk(1291),
+       ck = Gk.n(hk),
+       xk = Gk(7991),
+       Hk = Gk(1922),
+       Jk = Gk(1807),
+       dk = Gk(1424),
+       Zk = Gk(10343),
+       jk = Gk(6154),
+       Mk = Gk(8048),
+       nk = Gk(8064),
+       ek = Gk(1322);
```

#### 20. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L162-L167` → after: `L646-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L646-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L646-L649) · [Before (L162-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L162-L167)

```diff
-         tab: mE,
-         icon: XE,
-         active: uE,
-         rainbow: OE = !1,
-         className: pE,
-         children: lE
+         busy: mk,
+         disabled: Gk,
+         onFiles: Qk,
+         footer: hk
```

#### 21. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L169-L180` → after: `L651-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L651-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L651-L749) · [Before (L169-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L169-L180)

```diff
-       const UE = (0, qE.useNavigatePreserveSearch)(),
-         DE = OE ? LE.M : LE.V;
-       return (0, PE.jsxs)(DE, {
-         className: pE,
-         active: uE,
-         href: eE.y[mE],
-         onClick: () => {
-           UE(eE.y[mE])
-         },
-         children: [(0, PE.jsx)(AE.d, {
-           name: XE
-         }), lE]
+       const {
+         t: Zk
+       } = (0, dk.F)(), {
+         getRootProps: jk,
+         getInputProps: Mk,
+         isDragActive: Xk,
+         open: Uk
+       } = (0, xk.d)({
+         onDrop: Qk,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: Gk
+       });
+       return (0, ek.jsxs)("div", {
+         ...jk({
+ ... (83 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L190-L191` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L755) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L190-L191)

```diff
-         active: XE,
-         isPortrait: uE
+         className: mk
```

#### 23. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L195-L211` → after: `L759-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L759-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L759-L773) · [Before (L195-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L195-L211)

```diff
-       } = (0, pE.F)(), lE = (0, yE.o)(), UE = "loaded" === lE.kind ? lE.status : null, DE = null !== (mE = null === UE || void 0 === UE ? void 0 : UE.tab) && void 0 !== mE ? mE : null;
-       if (null === DE && !0 !== (null === UE || void 0 === UE ? void 0 : UE.viewerIsDeveloper)) return null;
-       const qE = "monetiseOnboarding" === DE;
-       return (0, PE.jsxs)(oE, {
-         tab: "monetise",
-         icon: "sparkle",
-         active: XE,
-         rainbow: qE,
-         className: TE()({
-           StudioMonetiseTab: qE
-         }),
-         children: [qE && (0, PE.jsx)("span", {
-           className: TE()("StudioMonetiseTabLabel", {
-             StudioMonetiseTabLabelShimmer: !XE
-           }),
-           children: OE("creatorMonetise:tab")
- ... (1 more removed lines; see GitHub link above)
+       } = (0, ck.F)(), Mk = Gk("shaderPackListing:bloxdhubHelp", {
+         site: Jk,
+         docs: dk
+       }).split(Zk);
+       return (0, Hk.jsx)("p", {
+         className: mk,
+         children: Mk.map(((kk, mk) => kk === Jk ? (0, Hk.jsx)(jk, {
+           href: hk.h,
+           text: hk.e
+         }, mk) : kk === dk ? (0, Hk.jsx)(jk, {
+           href: xk.d,
+           text: Gk("shaderPackListing:docsLinkText")
+         }, mk) : (0, Hk.jsx)(Qk.Fragment, {
+           children: kk
+         }, mk)))
```

#### 24. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L214-L226` → after: `L776-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L776-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L776-L827) · [Before (L214-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L214-L226)

```diff
-     const HE = [{
-       id: "myGames",
-       icon: "joystick",
-       title: "studio:myGames"
-     }, {
-       id: "leaderboard",
-       icon: "trophy",
-       title: "studio:leaderboard"
-     }, {
-       id: "docs",
-       icon: "file-lines",
-       title: "general:docs"
-     }];
+   },
+   7863: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       $: () => dk,
+       B: () => Xk,
+       D: () => lk,
+       E: () => vk,
+       G: () => jk,
+       K: () => uk,
+       O: () => Uk,
+       S: () => bk,
+       V: () => Ok,
+       W: () => xk,
+       _: () => Kk,
+       d: () => Jk,
+       db: () => Hk,
+ ... (36 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L230-L233` → after: `L948-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L948-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L948-L1025) · [Before (L230-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L230-L233)

```diff
-         t: EE
-       } = (0, pE.F)(), mE = (0, qE.useNavigatePreserveSearch)(), XE = (0, uE.w)(), {
-         isUserContextUpdating: AE
-       } = (0, lE.d)(), JE = (0, DE.k)("studio"), TE = (0, UE.s)(), yE = (hE = XE.pathname).startsWith(eE.u) ? null : hE.startsWith(eE.y.docs) ? "docs" : hE.startsWith(eE.y.leaderboard) ? "leaderboard" : hE.startsWith(eE.y.monetise) ? "monetise" : "myGames";
+         pending: xk
+       } = kk;
+       if (null === kk.brokenError || xk && !xk.error || ck.push({
+           tone: "warning",
+           text: hk("shaderPackListing:ownerBroken"),
+           detail: kk.brokenError
+         }), null !== xk && void 0 !== xk && xk.error) ck.push({
+         tone: "warning",
+         text: hk(mk ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
+         detail: (0, Qk.o)(xk.error) ? null : xk.error
+       });
+       else if (xk) {
+         const kk = null === xk.renderNotBefore ? 0 : xk.renderNotBefore - Gk,
+           Qk = String(Math.ceil(kk / 6e4)),
+           Hk = hk(mk ? kk > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : kk > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
+             minutes: Qk
+ ... (62 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L235-L243` → after: `L1027-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1027-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L1027-L1056) · [Before (L235-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L235-L243)

```diff
-       const jE = function(EE) {
-         return EE.startsWith(eE.u) ? {
-           title: "studio:backToStudio",
-           icon: "arrow-left",
-           to: eE.y.myGames
-         } : {
-           title: "studio:leaveStudio",
-           icon: "left-from-bracket",
-           to: "/"
+       const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
+         Qk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && dk.some((mk => kk.message.includes(mk))) && Gk.some((mk => mk.file === kk.file && mk.line === kk.line))));
+       return Qk ? {
+         forWarnings: Qk,
+         errors: Gk,
+         warnings: []
+       } : {
+         forWarnings: Qk,
+         errors: kk.errors,
+         warnings: Gk
+       }
+     }
+ 
+     function jk(kk, mk, Gk) {
+       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hk.v)();
+       return Mk(kk, kk.JN(mk, (0, xk.shaderPackTextures)()), Gk, Qk)
+ ... (14 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L245-L294` → after: `L1058-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1058-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/137.js#L1058-L1206) · [Before (L245-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/137.js#L245-L294)

```diff
-       }(XE.pathname);
-       return (0, OE.useEffect)((() => {
-         cE.f.close({
-           gameState: "studio"
-         })
-       }), []), (0, PE.jsxs)("div", {
-         className: "StudioLayout AnimFadeIn",
-         children: [JE && (0, PE.jsx)("aside", {
-           className: "StudioLayoutLeft",
-           children: (0, PE.jsx)(ME.d, {})
-         }), (0, PE.jsxs)("div", {
-           className: "StudioLayoutRight",
-           children: [(0, PE.jsxs)("div", {
-             className: "StudioTop",
-             children: [(0, PE.jsx)(IE.d, {
-               show: !0,
- ... (34 more removed lines; see GitHub link above)
+       }(ck);
+       if (!xk) return null;
+       let Jk = !1;
+       xk.lost.then((() => {
+         Jk = !0
+       }));
+       try {
+         const Gk = await Promise.all(mk.validationModules.map((mk => async function(kk, mk, Gk) {
+           mk.pushErrorScope("validation");
+           const Qk = mk.createShaderModule({
+               code: Gk.code
+             }),
+             hk = mk.popErrorScope(),
+             {
+               messages: ck
+             } = await Qk.getCompilationInfo(),
+ ... (133 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/138.js#L4-L6)

```diff
-   9649: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       default: () => rE
+   43920: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => nk,
+       installListedShaderPack: () => Mk
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8-L30` → after: `L9-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L9-L55) · [Before (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/138.js#L8-L30)

```diff
-     XE(7955);
-     var uE = XE(86),
-       OE = XE(2059),
-       pE = XE(1530),
-       lE = XE(2001),
-       UE = XE(1441),
-       DE = XE(9657),
-       qE = XE(7944),
-       CE = XE(9664),
-       IE = (XE(9659), XE(9674)),
-       cE = XE(1897),
-       LE = XE(2050),
-       ME = XE(1607),
-       eE = XE(2071),
-       AE = XE(9678),
-       PE = XE(9668),
- ... (7 more removed lines; see GitHub link above)
+     var Qk = Gk(7872),
+       hk = Gk(8058),
+       ck = Gk(1439),
+       xk = Gk(10349),
+       Hk = Gk(8050),
+       Jk = Gk(5865),
+       dk = Gk(5869),
+       Zk = Gk(10383),
+       jk = Gk(10378);
+     async function Mk(kk) {
+       const mk = await (0, xk.loadPageShaderPackCompiler)();
+       if (null === mk) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const Gk = await nk(kk, mk);
+ ... (31 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L32-L85` → after: `L57-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L57-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L57-L82) · [Before (L32-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/138.js#L32-L85)

```diff
-       const {
-         t: XE
-       } = (0, pE.F)();
-       return (0, JE.jsxs)(ME.e, {
-         level: 2,
-         surface: "panel",
-         className: "StudioMonetiseSection StudioMonetiseNoGames",
-         children: [(0, JE.jsx)(cE.d, {
-           name: "gamepad"
-         }), (0, JE.jsx)("p", {
-           children: XE(mE ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
-         }), mE && (0, JE.jsxs)(LE.LinkPreserveSearch, {
-           className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
-           to: eE.y.myGames,
-           children: [XE("creatorMonetise:noGamesLink"), (0, JE.jsx)(cE.d, {
-             name: "arrow-right"
- ... (38 more removed lines; see GitHub link above)
+       if (!(0, Hk.i)(xk)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const dk = (0, hk.v)(Gk.files);
+       if ("string" === typeof dk) return console.error(`A listed shader pack breaks the pack rules: ${dk}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const Mk = await (0, jk.i)(mk, dk);
+       if (!1 === (null === Mk || void 0 === Mk ? void 0 : Mk.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const nk = {
+         manifest: (0, Qk.r)(kk, {
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L87-L185` → after: `L84-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L84-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L84-L179) · [Before (L87-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/138.js#L87-L185)

```diff
-       })
-     }
- 
-     function HE(EE) {
-       let {
-         owner: mE,
-         justAccepted: XE,
-         state: uE
-       } = EE;
-       const {
-         t: OE
-       } = (0, pE.F)(), UE = null === mE, DE = "loaded" === uE.status ? uE.data : null, CE = null === DE ? 0 : (0, PE.d)(DE);
-       return (0, JE.jsxs)(JE.Fragment, {
-         children: [(0, JE.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, JE.jsx)("h1", {
- ... (83 more removed lines; see GitHub link above)
+       }
+     }
+   },
+   54542: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       followListingUpdates: () => ek
+     });
+     var Qk = Gk(151),
+       hk = Gk(19),
+       ck = Gk(1958),
+       xk = Gk(1362),
+       Hk = Gk(10349),
+       Jk = Gk(8050),
+       dk = Gk(5865),
+       Zk = Gk(43920),
+       jk = Gk(10383),
+ ... (80 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L187-L618` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L181-L182) · [Before (L187-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/138.js#L187-L618)

```diff
-       }), [DE, cE]);
-       return (0, JE.jsxs)(BE.i, {
-         close: mE,
-         className: "CreatorAgreementPopup",
-         title: "creatorMonetise:agreementTitle",
-         padStartsOn: "content",
-         confirm: {
-           text: bE ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
-           disabled: !bE || AE,
-           loading: AE,
-           onClick: () => {
-             "ok" === (null === CE || void 0 === CE ? void 0 : CE.outcome) && (PE(!0), TE(null), (0, qE.c)(DE, CE.agreement.version).then((EE => {
-               "accepted" === EE.outcome ? (XE(), mE()) : "refused" === EE.outcome ? (TE({
-                 kind: "refused",
-                 version: CE.agreement.version
-               }), PE(!1), hE()) : (TE({
- ... (416 more removed lines; see GitHub link above)
+       }(kk, mk, Xk, gk);
+       return void 0 === lk || (await (0, jk.replaceShaderPack)(kk, lk, gk) ? (null !== lk && lk.files === kk.files || (0, dk.d)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, Mk.g)( … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L621` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L185) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/138.js#L621)

```diff
-   7944: (EE, mE, XE) => {
+   10378: (kk, mk, Gk) => {
```

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L624` → after: `L188-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L188-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L188-L307) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/138.js#L624)

```diff
-       d: () => cE,
+       g: () => nk,
+       i: () => jk
+     });
+     var Qk = Gk(5878),
+       hk = Gk(10381),
+       ck = Gk(10383),
+       xk = Gk(10371),
+       Hk = Gk(787);
+     const Jk = 100,
+       dk = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function Zk(kk) {
+       var mk;
+       const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
+         Qk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && dk.some((mk => kk.message.includes(mk))) && Gk.some((mk => mk.file === kk.file && mk.line === kk.line))));
+       return Qk ? {
+ ... (104 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L628` → after: `L311-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L311-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L311-L313) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/138.js#L628)

```diff
-       s: () => IE
+       r: () => ek,
+       s: () => Pk,
+       w: () => Jk
```

#### 9. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L630-L633` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L315) · [Before (L630-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/138.js#L630-L633)

```diff
-     var uE = XE(86),
-       OE = XE(2032),
-       pE = XE(4778),
-       lE = XE(1441);
+     const Qk = ["forest", "desert", "water", "night", "cave"];
```

#### 10. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L635` → after: `L317-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L317-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L317-L328) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/138.js#L635)

```diff
-         kind: "loading"
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
```

#### 11. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L637-L692` → after: `L330-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L330-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L330-L364) · [Before (L637-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/138.js#L637-L692)

```diff
-       DE = "own";
-     const qE = new class {
-       constructor() {
-         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
-       }
-       getState() {
-         return this.states
-       }
-       subscribe(EE) {
-         return this.listeners.add(EE), () => {
-           this.listeners.delete(EE)
-         }
-       }
-       load(EE, mE, XE) {
-         EE !== this.userContext && (this.userContext = EE, this.states = new Map, this.fetching.clear(), this.generations.clear());
-         const uE = this.states.get(mE);
- ... (40 more removed lines; see GitHub link above)
+       ck = ["popular", "updated", "newest"],
+       xk = 3,
+       Hk = 32,
+       Jk = 300;
+ 
+     function dk(kk, mk) {
+       return kk.slice(0, mk).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const Zk = 64,
+       jk = 512,
+       Mk = 18e5;
+ 
+     function nk(kk) {
+       const mk = kk,
+         Gk = null === mk || void 0 === mk ? void 0 : mk.files;
+       return "number" === typeof(null === mk || void 0 === mk ? void 0 : mk.apiVersion) && "string" === typeof mk.name && (null === mk.author || "string" === typeof mk.author) && (void 0 === mk.keepCircleShadows || "boolean" === typeof mk.keepCircleShadows) && "object" === typeof … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L696-L705` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L368) · [Before (L696-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/138.js#L696-L705)

```diff
-       let {
-         refresh: XE = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: OE,
-         isUserContextUpdating: CE
-       } = (0, lE.d)(), IE = null !== EE && void 0 !== EE ? EE : DE, cE = (0, pE.e)(qE);
-       return (0, uE.useEffect)((() => {
-         CE || qE.load(OE, IE, XE)
-       }), [OE, CE, IE, XE]), null !== (mE = cE.get(IE)) && void 0 !== mE ? mE : UE
+       return kk === lk || null !== (mk = null === kk || void 0 === kk ? void 0 : kk.startsWith(pk)) && void 0 !== mk && mk
```

#### 13. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L709-L763` → after: `L372-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L372-L373) · [Before (L709-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/138.js#L709-L763)

```diff
-       const XE = CE();
-       return mE || !EE ? mE : "loaded" === XE.kind ? null !== XE.status.tab : null
-     }
-     const cE = new class {
-       constructor() {
-         this.prefetched = null
-       }
-       prefetch(EE) {
-         const mE = {
-           userContext: EE,
-           response: this.fetch(EE)
-         };
-         this.prefetched = mE;
-         const XE = () => {
-           this.prefetched === mE && (this.prefetched = null)
-         };
- ... (39 more removed lines; see GitHub link above)
+       return `shaderPacks/${kk}/${mk}.json`
+     }
```

#### 14. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L766-L795` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L376) · [Before (L766-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/138.js#L766-L795)

```diff
-       let {
-         keepOnReload: pE
-       } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-       const [lE, UE] = (0, uE.useState)({
-         status: "loading"
-       });
-       (0, uE.useEffect)((() => {
-         if (!XE) return;
-         let mE = !1;
-         return UE((EE => "loaded" === EE.status && !0 === (null === pE || void 0 === pE ? void 0 : pE(EE.data)) ? EE : {
-           status: "loading"
-         })), EE().then((EE => {
-           mE || UE({
-             status: "loaded",
-             data: EE
-           })
- ... (14 more removed lines; see GitHub link above)
+       return null === mk.renderId ? Pk(kk, mk.baselineVersion, Gk, Qk) : `${kk}/${function(kk,mk,Gk,Qk){return`shaderPacks/${kk}/${mk}/${Gk}-${Qk}.webp`}(mk.packId,mk.renderId,Gk,Qk)}`
```

#### 15. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L799-L842` → after: `L380-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L380-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/138.js#L380-L382) · [Before (L799-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/138.js#L799-L842)

```diff
-       return OE(EE, mE, XE, uE)[0]
-     }
- 
-     function lE() {
-       for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
-       return mE.some((EE => "error" === EE.status)) ? "error" : mE.some((EE => "loading" === EE.status)) ? "loading" : "ready"
-     }
-   },
-   8017: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => DE
-     });
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(7071),
- ... (28 more removed lines; see GitHub link above)
+       return `${kk}/${function(kk,mk,Gk){return`shaderPacks/baseline/${kk}/${mk}-${Gk}.webp`}(mk,Gk,Qk)}`
+     }
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/139.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/139.js#L4)

```diff
-   7961: (EE, mE, XE) => {
+   54538: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/139.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/139.js#L6)

```diff
-       c: () => cE
+       startHarnessShaderPack: () => jk
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L8-L44` → after: `L8-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L8-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/139.js#L8-L87) · [Before (L8-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/139.js#L8-L44)

```diff
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(1897),
-       lE = XE(2001),
-       UE = XE(5207),
-       DE = XE(848),
-       qE = XE(5154),
-       CE = XE(6553),
-       IE = XE(1412);
- 
-     function cE(EE) {
-       let {
-         game: mE
-       } = EE;
-       const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         uE = (0, qE.e)(mE, XE),
- ... (21 more removed lines; see GitHub link above)
+     var Qk = Gk(7872),
+       hk = Gk(8058),
+       ck = Gk(5892),
+       xk = Gk(10349),
+       Hk = Gk(8050),
+       Jk = Gk(42072),
+       dk = Gk(10371),
+       Zk = Gk(10378);
+     async function jk(kk, mk) {
+       const {
+         stored: Gk,
+         info: jk
+       } = await async function(kk, mk) {
+         const Gk = await async function(kk) {
+           const mk = await fetch(kk);
+           if (!mk.ok) throw new Error(`Couldn't fetch the shader pack at ${kk}: HTTP ${mk.status}`);
+ ... (64 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L47-L49` → after: `L90-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L90-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/139.js#L90-L94) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/139.js#L47-L49)

```diff
-   7948: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       default: () => jE
+   10378: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Zk,
+       g: () => nk,
+       i: () => jk
```

#### 5. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L51-L116` → after: `L96-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L96-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/139.js#L96-L181) · [Before (L51-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/139.js#L51-L116)

```diff
-     XE(7955);
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(452),
-       UE = XE(1362),
-       DE = XE(441),
-       qE = XE(1530),
-       CE = XE(1441),
-       IE = XE(2032),
-       cE = XE(7961),
-       LE = XE(1991),
-       ME = XE(7970),
-       eE = XE(2001),
-       AE = XE(2050),
-       PE = XE(3063),
- ... (50 more removed lines; see GitHub link above)
+     var Qk = Gk(5878),
+       hk = Gk(10381),
+       ck = Gk(10383),
+       xk = Gk(10371),
+       Hk = Gk(787);
+     const Jk = 100,
+       dk = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function Zk(kk) {
+       var mk;
+       const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
+         Qk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && dk.some((mk => kk.message.includes(mk))) && Gk.some((mk => mk.file === kk.file && mk.line === kk.line))));
+       return Qk ? {
+         forWarnings: Qk,
+         errors: Gk,
+         warnings: []
+ ... (70 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L118-L232` → after: `L183-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L183-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/139.js#L183-L195) · [Before (L118-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/139.js#L118-L232)

```diff
-         })]
-       })
-     }
- 
-     function jE() {
-       const {
-         t: EE
-       } = (0, qE.F)(), mE = (0, AE.useNavigatePreserveSearch)(), {
-         userContext: XE,
-         isUserContextUpdating: OE
-       } = (0, CE.d)(), {
-         isCreating: JE,
-         create: TE
-       } = (0, PE.i)(), [jE, zE] = (0, uE.useState)(null), [QE, SE] = (0, uE.useState)(null), [iE, sE] = (0, uE.useState)(!1);
-       (0, uE.useEffect)((() => {
-         OE || (sE(!1), IE.b.getPublishedGamePreviews(XE, {
- ... (99 more removed lines; see GitHub link above)
+         };
+       return await (0, ck.replaceShaderPack)(kk, jk, mk) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jk
+     }
+ 
+     function ek(kk, mk, Gk) {
+       return {
+         headerVersion: (0, ck.pageShaderPackValidationVersion)(kk),
+         ok: 0 === mk.length,
+         errors: mk.slice(0, Jk),
+         moreErrors: Math.max(0, mk.length - Jk),
+         offInStrict: Gk.offInStrict,
+         warnings: Gk.warnings
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L235` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/139.js#L198) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/139.js#L235)

```diff
-   7977: (EE, mE, XE) => {
+   7872: (kk, mk, Gk) => {
```

#### 8. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L237-L238` → after: `L200-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L200-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/139.js#L200-L218) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/139.js#L237-L238)

```diff
-       b: () => lE,
-       e: () => pE
+       A: () => hk,
+       E: () => Rk,
+       H: () => ck,
+       K: () => Hk,
+       O: () => xk,
+       Q: () => Qk,
+       S: () => Mk,
+       T: () => Zk,
+       X: () => Ck,
+       Y: () => jk,
+       _: () => dk,
+       e: () => Xk,
+       f: () => gk,
+       h: () => Uk,
+       l: () => nk,
+       o: () => qk,
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L240-L304` → after: `L220-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L220-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/139.js#L220-L287) · [Before (L240-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/139.js#L240-L304)

```diff
-     var uE = XE(2071),
-       OE = XE(1412);
- 
-     function pE(EE) {
-       let {
-         thumbnail: mE,
-         name: XE
-       } = EE;
-       return (0, OE.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, OE.jsx)("div", {
-           className: "StudioTableThumbnail",
-           children: mE
-         }), (0, OE.jsx)("span", {
-           className: "StudioTableGameName",
-           children: XE
- ... (49 more removed lines; see GitHub link above)
+     const Qk = ["forest", "desert", "water", "night", "cave"];
+     const hk = {
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
+       },
+       ck = ["popular", "updated", "newest"],
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/140.js#L4)

```diff
-   7961: (EE, mE, XE) => {
+   7884: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L6` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L6-L14) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/140.js#L6)

```diff
-       c: () => cE
+       b: () => lk,
+       e: () => ek,
+       h: () => Xk,
+       j: () => Zk,
+       k: () => gk,
+       n: () => nk,
+       o: () => Uk,
+       r: () => jk,
+       v: () => Mk
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L8-L16` → after: `L16-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L16-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L16-L79) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/140.js#L8-L16)

```diff
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(1897),
-       lE = XE(2001),
-       UE = XE(5207),
-       DE = XE(848),
-       qE = XE(5154),
-       CE = XE(6553),
-       IE = XE(1412);
+     var Qk = Gk(68),
+       hk = Gk(7888),
+       ck = Gk(1958),
+       xk = Gk(4786),
+       Hk = Gk(1355);
+     const Jk = {
+         kind: "loading"
+       },
+       dk = "own";
+     const Zk = new class {
+       constructor() {
+         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
+       }
+       getState() {
+         return this.states
+       }
+ ... (48 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L20-L43` → after: `L84-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L84-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L84-L162) · [Before (L20-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/140.js#L20-L43)

```diff
-         game: mE
-       } = EE;
-       const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         uE = (0, qE.e)(mE, XE),
-         cE = (0, UE.g)(uE),
-         LE = void 0 !== cE.blurhash;
-       return (0, IE.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [cE.isLoading && !LE && (0, IE.jsx)(lE.b, {
-           loaderType: "Secondary"
-         }), !cE.failed && (null !== cE.src || LE) && (0, IE.jsx)("div", {
-           className: OE()("SchematicImage", CE.k, {
-             SchematicImageFadeIn: cE.fadeIn && !LE
-           }),
-           style: (0, CE.g)(cE),
-           children: (0, IE.jsx)(CE.d, {
- ... (8 more removed lines; see GitHub link above)
+         refresh: Gk = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: hk,
+         isUserContextUpdating: ck
+       } = (0, Hk.b)(), jk = null !== kk && void 0 !== kk ? kk : dk, Mk = (0, xk.e)(Zk);
+       return (0, Qk.useEffect)((() => {
+         ck || Zk.load(hk, jk, Gk)
+       }), [hk, ck, jk, Gk]), null !== (mk = Mk.get(jk)) && void 0 !== mk ? mk : Jk
+     }
+ 
+     function Mk(kk, mk) {
+       const Gk = jk();
+       return mk || !kk ? mk : "loaded" === Gk.kind ? null !== Gk.status.tab : null
+     }
+     const nk = hk.e ? {
+ ... (63 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L47` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L166) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/140.js#L47)

```diff
-   9645: (EE, mE, XE) => {
+   7879: (kk, mk, Gk) => {
```

#### 6. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L51-L95` → after: `L170-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L170-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L170-L184) · [Before (L51-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/140.js#L51-L95)

```diff
-     XE(7955);
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(452),
-       UE = XE(1362),
-       DE = XE(441),
-       qE = XE(1353),
-       CE = XE(1530),
-       IE = XE(2032),
-       cE = XE(6577),
-       LE = XE(1441),
-       ME = XE(7961),
-       eE = XE(4915),
-       AE = XE(1991),
-       PE = XE(7062),
- ... (29 more removed lines; see GitHub link above)
+     var Qk = Gk(1991),
+       hk = Gk(68),
+       ck = Gk(1424),
+       xk = Gk(1355),
+       Hk = Gk(1347),
+       Jk = Gk(2863),
+       dk = Gk(1976),
+       Zk = Gk(1922),
+       jk = Gk(1339),
+       Mk = Gk(1298),
+       nk = Gk(1913),
+       ek = Gk(5403),
+       Xk = Gk(2005),
+       Uk = Gk(1807),
+       gk = Gk(1322);
```

#### 7. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L99` → after: `L188-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L188-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L188-L193) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/140.js#L99)

```diff
-         position: mE
+         tab: mk,
+         icon: Gk,
+         active: Qk,
+         rainbow: hk = !1,
+         className: ck,
+         children: xk
```

#### 8. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L101-L110` → after: `L195-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L195-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L195-L205) · [Before (L101-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/140.js#L101-L110)

```diff
-       const XE = hE.c[mE];
-       return (0, zE.jsxs)("td", {
-         className: pE()("StudioLeaderboardPosition", {
-           StudioLeaderboardTopPosition: void 0 !== XE,
-           [`StudioLeaderboardTopPosition${mE}`]: void 0 !== XE
-         }),
-         children: [void 0 !== XE && (0, zE.jsx)("img", {
-           className: "StudioLeaderboardPositionItem",
-           src: XE,
-           alt: ""
+       const Hk = (0, dk.useNavigatePreserveSearch)(),
+         Jk = hk ? nk.P : nk.ab;
+       return (0, gk.jsxs)(Jk, {
+         className: ck,
+         active: Qk,
+         href: Xk.u[mk],
+         onClick: () => {
+           Hk(Xk.u[mk])
+         },
+         children: [(0, gk.jsx)(Uk.c, {
+           name: Gk
```

#### 9. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L117` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L216-L217) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/140.js#L117)

```diff
-         discoverability: mE
+         active: Gk,
+         isPortrait: Qk
```

#### 10. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L120-L143` → after: `L220-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L220-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L220-L252) · [Before (L120-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/140.js#L120-L143)

```diff
-         playsPerDay: XE,
-         avgPlaytimeMinutes: OE,
-         retention: pE
-       } = null === mE ? fE : (0, cE.h)(mE);
-       return (0, zE.jsxs)(uE.Fragment, {
-         children: [(0, zE.jsx)("td", {
-           children: null !== XE ? (0, cE.b)(XE) : "-"
-         }), (0, zE.jsx)("td", {
-           children: null !== OE ? (0, cE.e)(OE) : "-"
-         }), (0, zE.jsx)("td", {
-           children: null !== pE ? (0, cE.f)(pE) : "-"
-         })]
-       })
-     }
- 
-     function WE(EE) {
- ... (8 more removed lines; see GitHub link above)
+         t: hk
+       } = (0, ck.F)(), xk = (0, Ck.r)(), Hk = "loaded" === xk.kind ? xk.status : null, Jk = null !== (mk = null === Hk || void 0 === Hk ? void 0 : Hk.tab) && void 0 !== mk ? mk : null;
+       if (null === Jk && !0 !== (null === Hk || void 0 === Hk ? void 0 : Hk.viewerIsDeveloper)) return null;
+       const dk = "monetiseOnboarding" === Jk;
+       return (0, gk.jsxs)(lk, {
+         tab: "monetise",
+         icon: "sparkle",
+         active: Gk,
+         rainbow: dk,
+         className: qk()({
+           StudioMonetiseTab: dk
+         }),
+         children: [dk && (0, gk.jsx)("span", {
+           className: qk()("StudioMonetiseTabLabel", {
+             StudioMonetiseTabLabelShimmer: !Gk
+           }),
+ ... (17 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L149-L150` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L257) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/140.js#L149-L150)

```diff
-       } = (0, CE.F)(), OE = (0, TE.useNavigatePreserveSearch)(), {
-         userContext: pE,
+       } = (0, ck.F)(), mk = (0, dk.useNavigatePreserveSearch)(), Gk = (0, Qk.n)(), {
```

#### 12. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L152` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L259) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/140.js#L152)

```diff
-       } = (0, LE.d)(), fE = (0, bE.r)(), [xE, NE] = (0, yE.l)(), FE = (wE = xE.get(iE), QE.some((EE => EE.scope === wE)) ? wE : RE);
+       } = (0, xk.b)(), pk = (0, Jk.g)("studio"), qk = (0, Hk.t)(), Ck = (Lk = Gk.pathname).startsWith(Xk.q) ? null : Lk.startsWith(Xk.u.docs) ? "docs" : Lk.startsWith(Xk.u.leaderboard) ? "leaderboard" : Lk.startsWith(Xk.u.monetise) ? "monetise" : "myGames";
```

#### 13. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L155-L258` → after: `L262-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L262-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L262-L280) · [Before (L155-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/140.js#L155-L258)

```diff
-           return lE.kb.includes(EE) ? EE : null
-         }(xE.get(sE)),
-         vE = (0, yE.e)(xE.get(yE.b)),
-         [nE, VE] = (0, uE.useState)(null),
-         [YE, kE] = (0, uE.useState)(!1);
- 
-       function rE(EE) {
-         NE((mE => {
-           (0, yE.f)(mE, iE, EE.scope === RE ? null : EE.scope), (0, yE.f)(mE, sE, EE.category), (0, yE.i)(mE, EE.page)
-         }))
-       }
-       const ZE = !hE && pE.playerHasRank("developer"),
-         dE = ZE && "allGames" === FE,
-         aE = ZE && "dormantGames" === FE;
-       (0, uE.useEffect)((() => {
-         if (hE) return;
- ... (88 more removed lines; see GitHub link above)
+         return kk.startsWith(Xk.q) ? {
+           title: "studio:backToStudio",
+           icon: "arrow-left",
+           to: Xk.u.myGames
+         } : {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
+         }
+       }(Gk.pathname);
+       return (0, hk.useEffect)((() => {
+         Mk.f.close({
+           gameState: "studio"
+         })
+       }), []), (0, gk.jsxs)("div", {
+         className: "StudioLayout AnimFadeIn",
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L260-L268` → after: `L282-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L282-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L282-L317) · [Before (L260-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/140.js#L260-L268)

```diff
-           className: "StudioLeaderboardBanner",
-           children: [!aE && (0, zE.jsx)("div", {
-             children: XE("studio:leaderboardBanner")
-           }), aE && (0, zE.jsx)("div", {
-             children: XE("studio:leaderboardDormantBanner")
-           }), (0, zE.jsx)("div", {
-             children: XE("studio:leaderboardMetricsBanner", {
-               days: BE
-             })
+           className: "StudioLayoutRight",
+           children: [(0, gk.jsxs)("div", {
+             className: "StudioTop",
+             children: [(0, gk.jsx)(jk.e, {
+               show: !0,
+               socialBarIsDocked: pk
+             }), (0, gk.jsxs)("nav", {
+               className: "StudioNav",
+               children: [(0, gk.jsx)(nk.b, {
+                 icon: ik.icon,
+                 onClick: () => {
+                   mk(ik.to)
+                 },
+                 children: kk(ik.title)
+               }), (0, gk.jsxs)("div", {
+                 className: "StudioNavTabs",
+ ... (20 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L398-L444` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L323) · [Before (L398-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/140.js#L398-L444)

```diff
-   7977: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => lE,
-       e: () => pE
-     });
-     var uE = XE(2071),
-       OE = XE(1412);
- 
-     function pE(EE) {
-       let {
-         thumbnail: mE,
-         name: XE
-       } = EE;
-       return (0, OE.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, OE.jsx)("div", {
- ... (31 more removed lines; see GitHub link above)
+   7888: (kk, mk, Gk) => {
```

#### 16. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L448-L485` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/140.js#L327) · [Before (L448-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/140.js#L448-L485)

```diff
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(1412);
- 
-     function UE(EE) {
-       let {
-         columns: mE,
-         rows: XE,
-         getRowKey: OE,
-         renderRow: UE,
-         className: DE
-       } = EE;
-       return (0, lE.jsxs)("table", {
-         className: pE()("Table", DE),
-         children: [(0, lE.jsx)("thead", {
- ... (22 more removed lines; see GitHub link above)
+     const Qk = !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4-L541` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L4) · [Before (L4-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L4-L541)

```diff
-   8052: (EE, mE, XE) => {
-     var uE = XE(8061);
- 
-     function OE() {}
- 
-     function pE() {}
-     pE.resetWarningCache = OE, EE.exports = function() {
-       function EE(EE, mE, XE, OE, pE, lE) {
-         if (lE !== uE) {
-           var UE = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw UE.name = "Invariant Violation", UE
-         }
-       }
- 
-       function mE() {
-         return EE
- ... (522 more removed lines; see GitHub link above)
+   7909: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L574-L690` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L8) · [Before (L574-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L574-L690)

```diff
-     var uE = XE(86),
-       OE = XE(1850),
-       pE = XE(1530),
-       lE = XE(2001),
-       UE = XE(6525),
-       DE = XE(7992),
-       qE = XE(1607),
-       CE = XE(1640),
-       IE = XE(1412);
- 
-     function cE(EE) {
-       let {
-         loading: mE,
-         schematics: XE,
-         onSchematicPicked: uE,
-         selectedSchematicIdList: OE = [],
- ... (101 more removed lines; see GitHub link above)
+     var Qk = Gk(1291),
```

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L692-L698` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L10-L16) · [Before (L692-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L692-L698)

```diff
-       pE = XE(1897),
-       lE = XE(2001),
-       UE = XE(5207),
-       DE = XE(848),
-       qE = XE(5154),
-       CE = XE(6553),
-       IE = XE(1412);
+       ck = Gk(1807),
+       xk = Gk(1922),
+       Hk = Gk(5240),
+       Jk = Gk(822),
+       dk = Gk(5189),
+       Zk = Gk(6507),
+       jk = Gk(1322);
```

#### 4. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L705-L706` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L23-L24) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L705-L706)

```diff
-         uE = (0, qE.e)(mE, XE),
-         cE = (0, UE.g)(uE),
+         Qk = (0, dk.c)(mk, Gk),
+         Mk = (0, Hk.e)(Qk),
```

#### 5. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L713` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L31) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L713)

```diff
-           className: OE()("SchematicImage", CE.k, {
+           className: hk()("SchematicImage", Zk.f, {
```

#### 6. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L716-L717` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L34-L35) · [Before (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L716-L717)

```diff
-           style: (0, CE.g)(cE),
-           children: (0, IE.jsx)(CE.d, {
+           style: (0, Zk.d)(Mk),
+           children: (0, jk.jsx)(Zk.b, {
```

#### 7. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L722` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L40) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L722)

```diff
-           children: (0, IE.jsx)(pE.d, {
+           children: (0, jk.jsx)(ck.c, {
```

#### 8. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L729-L731` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L47-L49) · [Before (L729-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L729-L731)

```diff
-   8082: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => AE
+   7895: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       default: () => ik
```

#### 9. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L733-L734` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L51-L53) · [Before (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L733-L734)

```diff
-     var uE = XE(86),
-       OE = XE(1392),
+     Gk(7901);
+     var Qk = Gk(68),
+       hk = Gk(1291),
```

#### 10. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L736-L745` → after: `L55-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L55-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L55-L72) · [Before (L736-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L736-L745)

```diff
-       lE = XE(8038),
-       UE = XE(2001),
-       DE = XE(1530),
-       qE = XE(6188),
-       CE = XE(6346),
-       IE = XE(1897),
-       cE = XE(6197),
-       LE = XE(8089),
-       ME = XE(8091),
-       eE = XE(1412);
+       xk = Gk(439),
+       Hk = Gk(1266),
+       Jk = Gk(434),
+       dk = Gk(1424),
+       Zk = Gk(1355),
+       jk = Gk(1958),
+       Mk = Gk(7909),
+       nk = Gk(1913),
+       ek = Gk(7918),
+       Xk = Gk(1922),
+       Uk = Gk(1976),
+       gk = Gk(3064),
+       lk = Gk(1807),
+       pk = Gk(1263),
+       qk = Gk(4475),
+       Ck = Gk(7921),
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L747-L754` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L74) · [Before (L747-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L747-L754)

```diff
-     function AE(EE) {
-       let {
-         folderName: mE,
-         onTexturePackUpdated: OE,
-         disabled: AE = !1,
-         maxFileSizeMb: PE,
-         packOwner: oE
-       } = EE;
+     function Lk() {
```

#### 12. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L757-L768` → after: `L77-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L77-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L77-L116) · [Before (L757-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L757-L768)

```diff
-       } = (0, DE.F)(), [TE, yE] = (0, uE.useState)(!1), [bE, HE] = (0, uE.useState)(null), [hE, jE] = (0, uE.useState)(null), zE = (0, uE.useRef)(null);
-       async function QE(EE) {
-         yE(!0);
-         try {
-           const mE = await (0, qE.m)(EE);
-           if ("customGame" === oE && (0, CE.i)(mE)) return void HE(JE(CE.b));
-           if (void 0 !== PE) {
-             const EE = JSON.stringify(mE).length / 1048576;
-             if (EE > PE) return void HE(JE("customTexturePack:packTooBig", {
-               size: EE.toFixed(1),
-               max: PE
-             }))
+       } = (0, dk.F)(), mk = (0, Uk.useNavigatePreserveSearch)(), Gk = (0, qk.q)(), hk = (0, Qk.useMemo)((() => [...pk.d].sort(((mk, Qk) => {
+         var hk, ck;
+         const xk = (null !== (hk = (0, qk.c)(Qk, Gk)) && void 0 !== hk ? hk : 0) - (null !== (ck = (0, qk.c)(mk, Gk)) && void 0 !== ck ? ck : 0);
+         return 0 !== xk ? xk : (0, Rk.n)(mk, kk).localeCompare((0, Rk.n)(Qk, kk))
+       }))), [Gk, kk]);
+       return (0, Pk.jsxs)(Pk.Fragment, {
+         children: [(0, Pk.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, Pk.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: kk("studio:firstPartyGames")
+           })
+         }), (0, Pk.jsx)(ek.c, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L770-L795` → after: `L118-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L118-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L118-L122) · [Before (L770-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L770-L795)

```diff
-           HE(null), jE(null), OE(mE), zE.current = mE,
-             function(EE, mE) {
-               const uE = EE.modelOverrides;
-               uE && XE.e(292).then((() => XE(39104))).then((XE => {
-                 let {
-                   packDisplayName: OE,
-                   refusedPackModels: pE,
-                   packModelSummary: lE
-                 } = XE;
-                 const UE = OE(EE.metaData);
-                 mE(lE(UE, pE(UE, uE, !1)))
-               })).catch((EE => {
-                 console.error("Checking the texture pack's models failed:", EE)
-               }))
-             }(mE, (EE => {
-               zE.current === mE && jE(EE)
- ... (10 more removed lines; see GitHub link above)
+         })]
+       })
+     }
+ 
+     function ik() {
```

#### 14. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L797-L807` → after: `L124-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L124-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L124-L159) · [Before (L797-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L797-L807)

```diff
-         getRootProps: SE,
-         getInputProps: iE,
-         isDragActive: sE,
-         open: RE
-       } = (0, lE.d)({
-         onDrop: QE,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: AE
-       });
+         t: kk
+       } = (0, dk.F)(), mk = (0, Uk.useNavigatePreserveSearch)(), {
+         userContext: Gk,
+         isUserContextUpdating: hk
+       } = (0, Zk.b)(), {
+         isCreating: pk,
+         create: qk
+       } = (0, gk.i)(), [ik, Ik] = (0, Qk.useState)(null), [Tk, vk] = (0, Qk.useState)(null), [Sk, uk] = (0, Qk.useState)(!1);
+       (0, Qk.useEffect)((() => {
+         hk || (uk(!1), jk.b.getPublishedGamePreviews(Gk, {
+           searchQuery: null,
+           pageNumber: 1,
+           pageSize: 50,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !0,
+           onlyApprovedGames: !1,
+ ... (20 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L809` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L161) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L809)

```diff
-         className: "CustomTexturePackContainer",
+         className: "StudioPage StudioGameList",
```

#### 16. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L811-L816` → after: `L163-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L163-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L163-L172) · [Before (L811-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L811-L816)

```diff
-           className: "CustomTextureWarning",
-           children: [JE("settingsMenu:customTextureWarning"), ".", (0, eE.jsx)("br", {}), JE("settingsMenu:viewDocumentation"), ":", " ", (0, eE.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
+           className: "StudioPageHeader",
+           children: [(0, Pk.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: kk("studio:myGames")
+           }), (0, Pk.jsxs)(nk.k, {
+             onClick: qk,
+             loading: pk,
+             children: [(0, Pk.jsx)(lk.c, {
+               name: "plus"
+             }), " ", kk("homePage:createCustomGame")]
```

#### 17. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L822-L833` → after: `L175-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L175-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L175-L228) · [Before (L822-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L822-L833)

```diff
-           className: "CustomTextureError",
-           children: hE
-         }), (0, eE.jsxs)("div", {
-           ...SE({
-             className: pE()("CustomTextureFolderUpload", {
-               ActiveDrag: sE,
-               Disabled: AE
-             })
-           }),
-           children: [(0, eE.jsx)("input", {
-             ...iE({
-               webkitdirectory: "true"
+           className: "StudioPageLoader AnimFadeIn",
+           children: (0, Pk.jsx)(Xk.b, {})
+         }), Sk && (0, Pk.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: kk("studio:failedToLoadGames")
+         }), wk && (0, Pk.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: kk("studio:noGamesYet")
+         }), !ak && !Sk && !wk && (0, Pk.jsx)(ek.c, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: kk("general:game")
+           }, {
+             key: "status",
+             header: kk("general:status")
+ ... (38 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L835-L865` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L230-L231) · [Before (L835-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L835-L865)

```diff
-           }), TE && (0, eE.jsx)("div", {
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, eE.jsx)(UE.b, {})
-           }), !TE && !sE && mE && (0, eE.jsxs)(eE.Fragment, {
-             children: [(0, eE.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon Active",
-               children: (0, eE.jsx)(IE.d, {
-                 name: "folder-image"
-               })
-             }), (0, eE.jsx)("div", {
-               className: "CustomTextureFolderUploadInstructions Active",
-               children: mE
-             })]
-           }), !TE && (sE || !mE) && (0, eE.jsxs)(eE.Fragment, {
-             children: [(0, eE.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon",
- ... (15 more removed lines; see GitHub link above)
+           }
+         }), Ek && (0, Pk.jsx)(Lk, {})]
```

#### 19. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L869` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L235) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L869)

```diff
-   8091: (EE, mE, XE) => {
+   7921: (kk, mk, Gk) => {
```

#### 20. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L871-L872` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L237-L238) · [Before (L871-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L871-L872)

```diff
-       d: () => CE,
-       h: () => qE
+       b: () => Zk,
+       e: () => dk
```

#### 21. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L874-L883` → after: `L240-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L240-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L240-L244) · [Before (L874-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L874-L883)

```diff
-     var uE = XE(86),
-       OE = XE(1991),
-       pE = XE(1530),
-       lE = XE(129),
-       UE = XE(6125),
-       DE = XE(1412);
- 
-     function qE() {
-       return !(0, lE.isMobile)()
-     }
+     var Qk = Gk(434),
+       hk = Gk(1424),
+       ck = Gk(1770),
+       xk = Gk(2005),
+       Hk = Gk(1322);
```

#### 22. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L887-L889` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L248) · [Before (L887-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L887-L889)

```diff
-         disabled: mE,
-         openFolderPicker: XE,
-         onFiles: lE
+         ccu: mk
```

#### 23. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L893-L985` → after: `L252-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L252-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L252-L262) · [Before (L893-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L893-L985)

```diff
-       } = (0, pE.F)(), IE = (0, uE.useRef)(null);
-       return (0, DE.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, DE.jsx)("input", {
-           ref: IE,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(EE) {
-             const mE = Array.from(EE.target.files);
-             EE.target.value = "", lE(mE)
-           }
-         }), qE() && (0, DE.jsx)(OE.f, {
-           disabled: mE,
-           onClick: XE,
- ... (77 more removed lines; see GitHub link above)
+       } = (0, hk.F)(), xk = Gk("studio:liveCcu", {
+         players: (0, Qk.x)(mk)
+       });
+       return (0, Hk.jsx)(ck.h, {
+         tooltipInner: xk,
+         hoverOnly: !0,
+         children: (0, Hk.jsx)("span", {
+           className: "StudioTableThumbnailCcu SmallTextBold",
+           role: "img",
+           "aria-label": xk,
+           children: (0, Qk.x)(mk)
```

#### 24. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L992-L995` → after: `L269-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L269-L271) · [Before (L992-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L992-L995)

```diff
-         id: mE,
-         isSelected: XE,
-         setSelected: lE,
-         disabled: CE = !1
+         thumbnail: mk,
+         name: Gk,
+         ccu: Qk = null
```

#### 25. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L997-L1029` → after: `L273-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L273-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L273-L281) · [Before (L997-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L997-L1029)

```diff
-       const [IE, cE] = (0, pE.useState)(!0), [LE, eE] = (0, pE.useState)(""), [AE, PE] = (0, pE.useState)(""), [oE, JE] = (0, pE.useState)(""), TE = (0, pE.useRef)({});
-       return (0, pE.useEffect)((() => {
-         (0, uE.k)(mE).then((EE => {
-           var mE;
-           EE && (TE.current = EE, cE(!1), eE(TE.current.metaData.name), PE(TE.current.metaData.author), JE(null !== (mE = TE.current.metaData.previewImage) && void 0 !== mE ? mE : ""))
-         })).catch((EE => {
-           console.warn(`Failed to fetch texture pack ${mE}`, EE)
-         }))
-       }), [mE]), (0, ME.jsxs)(DE.e, {
-         level: 3,
-         "data-pad-focusable": !0,
-         "aria-disabled": CE || void 0,
-         className: UE()("TexturePack", {
-           Selected: XE,
-           Custom: mE === OE.q.CUSTOM,
-           Disabled: CE
- ... (17 more removed lines; see GitHub link above)
+       return (0, Hk.jsxs)("div", {
+         className: "StudioTableGameCell",
+         children: [(0, Hk.jsxs)("div", {
+           className: "StudioTableThumbnail",
+           children: [mk, null !== Qk && (0, Hk.jsx)(Jk, {
+             ccu: Qk
+           })]
+         }), (0, Hk.jsx)("span", {
+           className: "StudioTableGameName",
```

#### 26. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1068-L1088` → after: `L288-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L288-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L288-L295) · [Before (L1068-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L1068-L1088)

```diff
-       const mE = OE.map((mE => new Set(EE.map(mE)))),
-         XE = mE.reduce(((EE, mE) => EE * mE.size), 1),
-         uE = mE.every(((EE, mE) => 1 === EE.size || EE.size === qE[mE]));
-       if (XE === EE.length && uE) return [OE.filter(((EE, XE) => 1 === mE[XE].size)).map((mE => mE(EE[0])))];
-       let pE = null;
-       for (let lE = 0; lE < OE.length; lE++) {
-         if (1 === mE[lE].size) continue;
-         const XE = IE(EE, OE[lE]).flatMap(CE);
-         (null === pE || XE.length < pE.length) && (pE = XE)
-       }
-       return pE
-     }
- 
-     function IE(EE, mE) {
-       const XE = new Map;
-       for (const OE of EE) {
- ... (5 more removed lines; see GitHub link above)
+       let {
+         game: mk
+       } = kk;
+       return (0, Hk.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, xk.k)(mk),
+         alt: ""
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1091` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L298) · [Before (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L1091)

```diff
-   38315: (EE, mE, XE) => {
+   7918: (kk, mk, Gk) => {
```

#### 28. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1093-L1094` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L300) · [Before (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L1093-L1094)

```diff
-       c: () => CE,
-       e: () => IE
+       c: () => Hk
```

#### 29. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1096-L1097` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L302-L303) · [Before (L1096-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L1096-L1097)

```diff
-     var uE = XE(1607),
-       OE = (XE(86), XE(1392)),
+     var Qk = Gk(68),
+       hk = Gk(1291),
```

#### 30. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1099-L1102` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L305) · [Before (L1099-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L1099-L1102)

```diff
-       lE = XE(7094),
-       UE = XE(452),
-       DE = XE(1530),
-       qE = XE(1412);
+       xk = Gk(1322);
```

#### 31. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1106-L1109` → after: `L309-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L309-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L309-L314) · [Before (L1106-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L1106-L1109)

```diff
-         value: mE,
-         onChange: XE,
-         showAll: OE,
-         disabled: CE = !1
+         columns: mk,
+         rows: Gk,
+         getRowKey: hk,
+         renderRow: Hk,
+         className: Jk,
+         style: dk
```

#### 32. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1111-L1137` → after: `L316-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L316-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L316-L328) · [Before (L1111-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L1111-L1137)

```diff
-       const {
-         t: IE
-       } = (0, DE.F)();
-       return (0, qE.jsxs)("div", {
-         className: pE()("BloxdForm GamemodeForm", {
-           BasicOptions: !OE
-         }),
-         children: [(0, qE.jsx)("div", {
-           className: "SectionTitle",
-           children: IE("classic:defaultGamemode")
-         }), (0, qE.jsx)(uE.e, {
-           level: 2,
-           className: "SectionBody",
-           children: lE.A.map((EE => OE || (0, lE.r)(EE) ? (0, qE.jsx)("button", {
-             type: "button",
-             className: pE()("WorldGamemode", {
- ... (11 more removed lines; see GitHub link above)
+       return (0, xk.jsxs)("table", {
+         className: ck()("Table", Jk),
+         style: dk,
+         children: [(0, xk.jsx)("thead", {
+           children: (0, xk.jsx)("tr", {
+             children: mk.map((kk => (0, xk.jsx)("th", {
+               children: kk.header
+             }, kk.key)))
+           })
+         }), (0, xk.jsx)("tbody", {
+           children: Gk.map(((kk, mk) => (0, xk.jsx)(Qk.Fragment, {
+             children: Hk(kk, mk)
+           }, hk(kk))))
```

#### 33. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1237` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/141.js#L333) · [Before (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/141.js#L1237)

```diff
-   38304: () => {}
+   7901: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/142.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/142.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0)

#### 1. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4-L54` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L4) · [Before (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L4-L54)

```diff
-   8052: (EE, mE, XE) => {
-     var uE = XE(8061);
- 
-     function OE() {}
- 
-     function pE() {}
-     pE.resetWarningCache = OE, EE.exports = function() {
-       function EE(EE, mE, XE, OE, pE, lE) {
-         if (lE !== uE) {
-           var UE = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw UE.name = "Invariant Violation", UE
-         }
-       }
- 
-       function mE() {
-         return EE
- ... (35 more removed lines; see GitHub link above)
+   7909: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L59-L175` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L8) · [Before (L59-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L59-L175)

```diff
-     var uE = XE(86),
-       OE = XE(1850),
-       pE = XE(1530),
-       lE = XE(2001),
-       UE = XE(6525),
-       DE = XE(7992),
-       qE = XE(1607),
-       CE = XE(1640),
-       IE = XE(1412);
- 
-     function cE(EE) {
-       let {
-         loading: mE,
-         schematics: XE,
-         onSchematicPicked: uE,
-         selectedSchematicIdList: OE = [],
- ... (101 more removed lines; see GitHub link above)
+     var Qk = Gk(1291),
```

#### 3. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L177-L183` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L10-L16) · [Before (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L177-L183)

```diff
-       pE = XE(1897),
-       lE = XE(2001),
-       UE = XE(5207),
-       DE = XE(848),
-       qE = XE(5154),
-       CE = XE(6553),
-       IE = XE(1412);
+       ck = Gk(1807),
+       xk = Gk(1922),
+       Hk = Gk(5240),
+       Jk = Gk(822),
+       dk = Gk(5189),
+       Zk = Gk(6507),
+       jk = Gk(1322);
```

#### 4. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L190-L191` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L23-L24) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L190-L191)

```diff
-         uE = (0, qE.e)(mE, XE),
-         cE = (0, UE.g)(uE),
+         Qk = (0, dk.c)(mk, Gk),
+         Mk = (0, Hk.e)(Qk),
```

#### 5. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L198` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L31) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L198)

```diff
-           className: OE()("SchematicImage", CE.k, {
+           className: hk()("SchematicImage", Zk.f, {
```

#### 6. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L201-L202` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L34-L35) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L201-L202)

```diff
-           style: (0, CE.g)(cE),
-           children: (0, IE.jsx)(CE.d, {
+           style: (0, Zk.d)(Mk),
+           children: (0, jk.jsx)(Zk.b, {
```

#### 7. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L207` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L40) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L207)

```diff
-           children: (0, IE.jsx)(pE.d, {
+           children: (0, jk.jsx)(ck.c, {
```

#### 8. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L214-L216` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L47-L49) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L214-L216)

```diff
-   8082: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => AE
+   9668: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       default: () => tk
```

#### 9. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L218-L219` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L51-L53) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L218-L219)

```diff
-     var uE = XE(86),
-       OE = XE(1392),
+     Gk(7901);
+     var Qk = Gk(68),
+       hk = Gk(1291),
```

#### 10. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L221-L230` → after: `L55-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L55-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L55-L97) · [Before (L221-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L221-L230)

```diff
-       lE = XE(8038),
-       UE = XE(2001),
-       DE = XE(1530),
-       qE = XE(6188),
-       CE = XE(6346),
-       IE = XE(1897),
-       cE = XE(6197),
-       LE = XE(8089),
-       ME = XE(8091),
-       eE = XE(1412);
+       xk = Gk(439),
+       Hk = Gk(9661),
+       Jk = Gk(1266),
+       dk = Gk(434),
+       Zk = Gk(1263),
+       jk = Gk(1424),
+       Mk = Gk(1958),
+       nk = Gk(6523),
+       ek = Gk(1355),
+       Xk = Gk(7909),
+       Uk = Gk(4925),
+       gk = Gk(4931),
+       lk = Gk(1913),
+       pk = Gk(6999),
+       qk = Gk(7918),
+       Ck = Gk(1922),
+ ... (27 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L234-L238` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L101) · [Before (L234-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L234-L238)

```diff
-         folderName: mE,
-         onTexturePackUpdated: OE,
-         disabled: AE = !1,
-         maxFileSizeMb: PE,
-         packOwner: oE
+         position: mk
```

#### 12. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L240-L350` → after: `L103-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L103-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L103-L113) · [Before (L240-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L240-L350)

```diff
-       const {
-         t: JE
-       } = (0, DE.F)(), [TE, yE] = (0, uE.useState)(!1), [bE, HE] = (0, uE.useState)(null), [hE, jE] = (0, uE.useState)(null), zE = (0, uE.useRef)(null);
-       async function QE(EE) {
-         yE(!0);
-         try {
-           const mE = await (0, qE.m)(EE);
-           if ("customGame" === oE && (0, CE.i)(mE)) return void HE(JE(CE.b));
-           if (void 0 !== PE) {
-             const EE = JSON.stringify(mE).length / 1048576;
-             if (EE > PE) return void HE(JE("customTexturePack:packTooBig", {
-               size: EE.toFixed(1),
-               max: PE
-             }))
-           }
-           HE(null), jE(null), OE(mE), zE.current = mE,
- ... (95 more removed lines; see GitHub link above)
+       const Gk = Tk.d[mk];
+       return (0, Sk.jsxs)("td", {
+         className: ck()("StudioLeaderboardPosition", {
+           StudioLeaderboardTopPosition: void 0 !== Gk,
+           [`StudioLeaderboardTopPosition${mk}`]: void 0 !== Gk
+         }),
+         children: [void 0 !== Gk && (0, Sk.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: Gk,
+           alt: ""
+         }), mk]
```

#### 13. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L372-L374` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L119) · [Before (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L372-L374)

```diff
-         disabled: mE,
-         openFolderPicker: XE,
-         onFiles: lE
+         discoverability: mk
```

#### 14. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L377-L400` → after: `L122-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L122-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L122-L132) · [Before (L377-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L377-L400)

```diff
-         t: CE
-       } = (0, pE.F)(), IE = (0, uE.useRef)(null);
-       return (0, DE.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, DE.jsx)("input", {
-           ref: IE,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(EE) {
-             const mE = Array.from(EE.target.files);
-             EE.target.value = "", lE(mE)
-           }
-         }), qE() && (0, DE.jsx)(OE.f, {
-           disabled: mE,
- ... (8 more removed lines; see GitHub link above)
+         playsPerDay: Gk,
+         avgPlaytimeMinutes: hk,
+         retention: ck
+       } = null === mk ? Yk : (0, nk.m)(mk);
+       return (0, Sk.jsxs)(Qk.Fragment, {
+         children: [(0, Sk.jsx)("td", {
+           children: null !== Gk ? (0, nk.e)(Gk) : "-"
+         }), (0, Sk.jsx)("td", {
+           children: null !== hk ? (0, nk.i)(hk) : "-"
+         }), (0, Sk.jsx)("td", {
+           children: null !== ck ? (0, nk.k)(ck) : "-"
```

#### 15. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L404-L421` → after: `L136-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L136-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L136-L145) · [Before (L404-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L404-L421)

```diff
-   },
-   8077: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => eE,
-       f: () => AE
-     });
-     var uE = XE(6188),
-       OE = XE(3007),
-       pE = XE(86),
-       lE = XE(1392),
-       UE = XE.n(lE),
-       DE = XE(1607),
-       qE = XE(2001),
-       CE = XE(6181),
-       IE = XE(1850),
-       cE = XE(8082),
- ... (2 more removed lines; see GitHub link above)
+ 
+     function bk(kk) {
+       let {
+         discoverability: mk
+       } = kk;
+       return (0, Sk.jsx)("td", {
+         className: "StudioLeaderboardEngagementScore",
+         children: void 0 !== (null === mk || void 0 === mk ? void 0 : mk.engagementScore) ? (0, dk.x)(Math.round(mk.engagementScore)) : "-"
+       })
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L425` → after: `L156-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L156-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L156-L161) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L425)

```diff
-       const [, mE] = (0, pE.useReducer)((EE => EE + 1), 0);
+       const Vk = function(kk) {
+           return xk.fb.includes(kk) ? kk : null
+         }(tk.get(wk)),
+         zk = (0, Pk.c)(tk.get(Pk.b)),
+         [Ak, yk] = (0, Qk.useState)(null),
+         [Fk, fk] = (0, Qk.useState)(!1);
```

#### 17. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L428-L450` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L164-L166) · [Before (L428-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L428-L450)

```diff
-         CE.c.setFromJson(EE, "player");
-         const XE = CE.c.saveTexturePack(),
-           uE = CE.c.toJson();
-         XE.then((EE => {
-           EE && (0, LE.e)(uE)
-         })), mE()
-       }
-       async function lE(EE) {
-         if (CE.c.getId() !== EE.metaData.id) {
-           if (CE.c.getId() === OE.q.CUSTOM && CE.c.getFromFolderName()) {
-             const EE = IE.NotificationProvider.showPromptPopup({
-               title: "settingsMenu:loseChangesTitle",
-               subtitle: "settingsMenu:loseChangesSubtitle",
-               confirmText: "general:continue",
-               tone: "destructive",
-               confirmTooltip: "",
- ... (7 more removed lines; see GitHub link above)
+         Bk((mk => {
+           (0, Pk.f)(mk, ak, kk.scope === Ek ? null : kk.scope), (0, Pk.f)(mk, wk, kk.category), (0, Pk.j)(mk, kk.page)
+         }))
```

#### 18. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L452-L486` → after: `L168-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L168-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L168-L189) · [Before (L452-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L452-L486)

```diff
-       const UE = uE.d,
-         DE = [UE, ...Object.values(OE.q).filter((EE => EE !== UE))];
-       return (0, ME.jsx)(ME.Fragment, {
-         children: (0, ME.jsxs)("div", {
-           className: "TexturePackCategory SettingsMenuRightInner",
-           children: [(0, ME.jsx)("div", {
-             className: "TexturePackList",
-             children: DE.map((EE => (0, ME.jsx)(AE, {
-               id: EE,
-               isSelected: EE === CE.c.getId(),
-               setSelected: lE
-             }, EE)))
-           }), CE.c.getId() === OE.q.CUSTOM && (0, ME.jsx)(cE.e, {
-             folderName: null !== (EE = CE.c.getFromFolderName()) && void 0 !== EE ? EE : null,
-             onTexturePackUpdated: function(EE) {
-               XE(EE)
- ... (19 more removed lines; see GitHub link above)
+       const sk = !Tk && ck.playerHasRank("developer"),
+         km = sk && "allGames" === Nk,
+         mm = sk && "dormantGames" === Nk;
+       (0, Qk.useEffect)((() => {
+         if (Tk) return;
+         let kk = !1;
+         return yk(null), fk(!1), Mk.b.getPublishedGamePreviews(ck, {
+           searchQuery: null,
+           pageNumber: zk,
+           pageSize: Dk,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !1,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: null !== Vk ? [Vk] : [],
+           upAndComing: !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L488-L501` → after: `L191-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L191-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L191-L257) · [Before (L488-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L488-L501)

```diff
-           console.warn(`Failed to fetch texture pack ${mE}`, EE)
-         }))
-       }), [mE]), (0, ME.jsxs)(DE.e, {
-         level: 3,
-         "data-pad-focusable": !0,
-         "aria-disabled": CE || void 0,
-         className: UE()("TexturePack", {
-           Selected: XE,
-           Custom: mE === OE.q.CUSTOM,
-           Disabled: CE
-         }),
-         onClick: () => {
-           IE || CE || lE(TE.current)
-         },
+           console.error("Failed to load the studio leaderboard", mk), kk || fk(!0)
+         })), () => {
+           kk = !0
+         }
+       }), [Tk, km, mm, Vk, zk, ck]);
+       const Gm = null !== (kk = null === Ak || void 0 === Ak ? void 0 : Ak.results) && void 0 !== kk ? kk : null,
+         Qm = function(kk, mk, Gk) {
+           const [hk, ck] = (0, Qk.useState)({}), xk = Gk ? (null !== kk && void 0 !== kk ? kk : []).flatMap((kk => "firstPartyGame" === kk.type ? [(0, Jk.f)(kk.gameNameWithVariation, !0)] : [])).join(",") : "", Hk = (0, Qk.useMemo)((() => "" === xk ? [] : xk.split(",")), [xk]);
+           return (0, Qk.useEffect)((() => {
+             if (0 === Hk.length) return void ck({});
+             let kk = !1;
+             return Mk.b.getGamesByAnalyticsIds(mk, Hk).then((mk => {
+               kk || ck(mk)
+             })).catch((kk => {
+               console.error("Failed to load first party discoverability for the studio leaderboard", kk)
+             })), () => {
+ ... (51 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L503-L506` → after: `L259-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L259-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L259-L274) · [Before (L503-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L503-L506)

```diff
-           className: "TexturePackBg",
-           style: {
-             backgroundImage: oE ? `url(${oE})` : void 0
-           }
+           className: "StudioPageHeader",
+           children: (0, Sk.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: Gk("studio:leaderboard")
+           })
+         }), (0, Sk.jsxs)("div", {
+           className: "StudioLeaderboardBanner",
+           children: [!mm && (0, Sk.jsx)("div", {
+             children: Gk("studio:leaderboardBanner")
+           }), mm && (0, Sk.jsx)("div", {
+             children: Gk("studio:leaderboardDormantBanner")
+           }), (0, Sk.jsx)("div", {
+             children: Gk("studio:leaderboardMetricsBanner", {
+               days: xk.nb
+             })
+           })]
```

#### 21. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L508` → after: `L276-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L276-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L276-L312) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L508)

```diff
-           className: "TexturePackName",
+           className: "StudioLeaderboardScopes",
+           children: uk.map((kk => (0, Sk.jsx)(lk.ab, {
+             active: Nk === kk.scope,
+             onClick: () => {
+               rk({
+                 scope: kk.scope,
+                 category: Vk,
+                 page: 1
+               })
+             },
+             children: Gk(kk.title)
+           }, kk.scope)))
+         }), (0, Sk.jsxs)("div", {
+           className: "StudioLeaderboardCategories",
+           children: [(0, Sk.jsx)(lk.ab, {
+             active: null === Vk,
+ ... (21 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L510-L515` → after: `L314-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L314-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L314-L398) · [Before (L510-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L510-L515)

```diff
-         }), !IE && LE && (0, ME.jsx)("div", {
-           className: "TexturePackName",
-           children: LE
-         }), !IE && AE && (0, ME.jsx)("div", {
-           className: "TexturePackAuthor",
-           children: AE
+         }), Fk && (0, Sk.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: Gk("studio:failedToLoadLeaderboard")
+         }), xm && (0, Sk.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: Gk("studio:leaderboardEmpty")
+         }), !cm && !Fk && !xm && (0, Sk.jsx)("div", {
+           className: "StudioLeaderboardTableScroll AnimFadeIn",
+           children: (0, Sk.jsx)(qk.c, {
+             className: "StudioTable",
+             columns: [{
+               key: "position",
+               header: "#"
+             }, {
+               key: "game",
+               header: Gk("general:game")
+ ... (69 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L520` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L403) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L520)

```diff
-   8089: (EE, mE, XE) => {
+   7921: (kk, mk, Gk) => {
```

#### 24. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L522-L524` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L405-L406) · [Before (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L522-L524)

```diff
-       d: () => UE,
-       f: () => lE,
-       h: () => pE
+       b: () => Zk,
+       e: () => dk
```

#### 25. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L526-L538` → after: `L408-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L408-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L408-L412) · [Before (L526-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L526-L538)

```diff
-     var uE = XE(5766);
-     const OE = [EE => EE.strict ? "strict" : "nonStrict", EE => EE.program];
- 
-     function pE(EE, mE) {
-       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const uE = {};
-       for (const OE in XE) uE[OE] = `\0${OE}\0`;
-       return EE(mE, uE).replace(/\0(\w+)\0/g, ((EE, mE) => XE[mE]))
-     }
- 
-     function lE(EE) {
-       return null === EE.file ? null : EE.line > 0 ? `${EE.file}:${EE.line}` : EE.file
-     }
+     var Qk = Gk(434),
+       hk = Gk(1424),
+       ck = Gk(1770),
+       xk = Gk(2005),
+       Hk = Gk(1322);
```

#### 26. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L541-L573` → after: `L415-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L415-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L415-L432) · [Before (L541-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L541-L573)

```diff
-       const mE = new Map(EE.map((EE => [DE(EE).join("."), EE])));
-       if (0 === mE.size) return [];
-       const XE = CE([...mE.values()]);
-       return 0 === XE[0].length ? [] : XE
-     }
- 
-     function DE(EE) {
-       return OE.map((mE => mE(EE)))
-     }
-     const qE = OE.map((EE => new Set(uE.e.map(EE)).size));
- 
-     function CE(EE) {
-       const mE = OE.map((mE => new Set(EE.map(mE)))),
-         XE = mE.reduce(((EE, mE) => EE * mE.size), 1),
-         uE = mE.every(((EE, mE) => 1 === EE.size || EE.size === qE[mE]));
-       if (XE === EE.length && uE) return [OE.filter(((EE, XE) => 1 === mE[XE].size)).map((mE => mE(EE[0])))];
- ... (17 more removed lines; see GitHub link above)
+       let {
+         ccu: mk
+       } = kk;
+       const {
+         t: Gk
+       } = (0, hk.F)(), xk = Gk("studio:liveCcu", {
+         players: (0, Qk.x)(mk)
+       });
+       return (0, Hk.jsx)(ck.h, {
+         tooltipInner: xk,
+         hoverOnly: !0,
+         children: (0, Hk.jsx)("span", {
+           className: "StudioTableThumbnailCcu SmallTextBold",
+           role: "img",
+           "aria-label": xk,
+           children: (0, Qk.x)(mk)
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L600` → after: `L437-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L437-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L437-L439) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L600)

```diff
-         onFilePicked: mE
+         thumbnail: mk,
+         name: Gk,
+         ccu: Qk = null
```

#### 28. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L615` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L442) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L615)

```diff
-         className: "SchematicUploadContainer",
+         className: "StudioTableGameCell",
```

#### 29. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L617-L647` → after: `L444-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L444-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L444-L446) · [Before (L617-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L617-L647)

```diff
-           ...pE({
-             className: CE()("SchematicUpload", {
-               ActiveDrag: UE
-             })
-           }),
-           children: [(0, JE.jsx)("input", {
-             ...lE({
-               accept: ".bloxdschem"
-             })
-           }), !UE && uE ? (0, JE.jsxs)(JE.Fragment, {
-             children: [(0, JE.jsx)("div", {
-               className: CE()("SchematicUploadIcon", "Active", {
-                 TooBig: qE
-               }),
-               children: (0, JE.jsx)(AE.d, {
-                 name: "file-lines"
- ... (15 more removed lines; see GitHub link above)
+           className: "StudioTableThumbnail",
+           children: [mk, null !== Qk && (0, Hk.jsx)(Jk, {
+             ccu: Qk
```

#### 30. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L649-L657` → after: `L448-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L448-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L448-L450) · [Before (L649-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L649-L657)

```diff
-         }), (0, JE.jsx)(LE.o, {
-           disabled: qE || !uE,
-           className: "SchematicUploadButton",
-           onClick: () => {
-             !qE && uE && mE(uE)
-           },
-           children: qE ? XE("worldBuilder:fileTooBig", {
-             maxSizeKb: ME.Hc
-           }) : XE("worldBuilder:upload")
+         }), (0, Hk.jsx)("span", {
+           className: "StudioTableGameName",
+           children: Gk
```

#### 31. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L664-L667` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L457) · [Before (L664-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L664-L667)

```diff
-         ownedSchematics: mE,
-         onClose: XE,
-         onChosenPreset: uE,
-         onChosenFile: OE
+         game: mk
```

#### 32. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L669-L707` → after: `L459-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L459-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L459-L462) · [Before (L669-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L669-L707)

```diff
-       const {
-         t: pE
-       } = (0, eE.F)();
-       return (0, JE.jsxs)(JE.Fragment, {
-         children: [(0, JE.jsx)(oE.b, {
-           role: "heading",
-           "aria-level": 1,
-           children: pE("worldBuilder:loadSchematic")
-         }), (0, JE.jsxs)("div", {
-           className: "SchematicPopupBody",
-           children: [(0, JE.jsx)("h2", {
-             className: "SchematicPopupSubtitle",
-             children: pE("worldBuilder:chooseOneOfYourSchematics")
-           }), (0, JE.jsx)(PE.e, {
-             level: 2,
-             className: "SchematicPopupSchematicListContainer",
- ... (23 more removed lines; see GitHub link above)
+       return (0, Hk.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, xk.k)(mk),
+         alt: ""
```

#### 33. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L710-L713` → after: `L465-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L465-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L465-L477) · [Before (L710-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L710-L713)

```diff
-     var bE = XE(7992),
-       HE = XE(2306),
-       hE = XE(6828),
-       jE = XE(441);
+   },
+   9672: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => jk,
+       f: () => Zk,
+       g: () => dk
+     });
+     var Qk = Gk(9661),
+       hk = Gk(434),
+       ck = Gk(1424),
+       xk = Gk(4204),
+       Hk = Gk(1770),
+       Jk = Gk(1322);
```

#### 34. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L716-L779` → after: `L480-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L480-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L480-L483) · [Before (L716-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L716-L779)

```diff
-       var mE;
-       let {
-         ownedSchematics: XE,
-         onClose: uE,
-         onChosenEdit: OE,
-         onChosenNew: pE,
-         onChosenDownload: lE
-       } = EE;
-       const {
-         t: DE
-       } = (0, eE.F)(), [qE, CE] = (0, IE.useState)("choose"), [cE, ME] = (0, IE.useState)(null), [AE, TE] = (0, IE.useState)(null);
-       return (0, JE.jsxs)(JE.Fragment, {
-         children: [(0, JE.jsx)(oE.b, {
-           role: "heading",
-           "aria-level": 1,
-           children: DE("worldBuilder:saveSchematic")
- ... (48 more removed lines; see GitHub link above)
+       const mk = (0, Qk.b)(kk);
+       return 0 === mk ? (0, hk.x)(Math.round(kk)) : kk.toLocaleString(void 0, {
+         minimumFractionDigits: mk,
+         maximumFractionDigits: mk
```

#### 35. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L785-L789` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L496) · [Before (L785-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L785-L789)

```diff
-         type: mE,
-         prepopName: XE,
-         ownedSchematics: uE,
-         onSubmit: OE,
-         onBack: pE
+         earnings: mk
```

#### 36. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L793-L862` → after: `L500-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L500-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L500-L527) · [Before (L793-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L793-L862)

```diff
-       } = (0, eE.F)(), [UE, DE] = (0, IE.useState)(""), [qE, cE] = (0, IE.useState)(""), [ME, AE] = (0, IE.useState)(null), [PE, oE] = (0, IE.useState)(!0), TE = EE => {
-         var OE;
-         EE = null !== (OE = EE) && void 0 !== OE ? OE : UE;
-         const pE = (0, jE.gb)(EE, "new" === mE || "existing" === mE && EE !== XE);
-         return pE ? (AE(lE(pE.translationKey, pE.params)), !1) : "new" === mE && uE.find((mE => mE.name === EE)) ? (AE(lE("worldBuilder:schematicAlreadyExists")), !1) : (AE(null), !0)
-       };
-       return (0, JE.jsxs)("div", {
-         className: "SaveSchematicWindow",
-         children: [(0, JE.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: lE("general:name")
-         }), (0, JE.jsx)(HE.e, {
-           className: CE()("SaveSchematicName", {
-             Error: ME
-           }),
-           forcedText: XE,
- ... (54 more removed lines; see GitHub link above)
+       } = (0, ck.F)();
+       return null === mk ? (0, Jk.jsx)("td", {
+         children: "-"
+       }) : (0, Jk.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, Jk.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: dk(mk.total)
+         }), (0, Jk.jsx)("div", {
+           className: "StudioLeaderboardEarningsParts",
+           children: Zk.map((kk => {
+             let {
+               id: Qk,
+               icon: hk
+             } = kk;
+             const ck = Gk(`creatorMonetise:earningsPerPlayer_${Qk}`),
+ ... (12 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L866-L903` → after: `L531-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L531-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L531-L539) · [Before (L866-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L866-L903)

```diff
-     var SE = XE(2032),
-       iE = XE(1580),
-       sE = XE(1448);
-     async function RE(EE) {
-       var mE;
-       let XE;
-       try {
-         const mE = await sE.userContextManager.getCurrentUserContext();
-         XE = await SE.b.makeSocialApiRequest("/social/get-custom-game-live-counts", mE, {
-           schematicId: EE
-         })
-       } catch (pE) {
-         return console.warn("Couldn't count a custom game's players before saving over it", pE), !0
-       }
-       if (!((null === (mE = XE) || void 0 === mE ? void 0 : mE.players) >= 1)) return !0;
-       const uE = function(EE) {
- ... (22 more removed lines; see GitHub link above)
+   },
+   9485: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => Qk
+     });
+     const Qk = {
+       1: Gk(9488),
+       2: Gk(9490),
+       3: Gk(9499)
```

#### 38. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L905-L909` → after: `L541-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L541-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L541-L549) · [Before (L905-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L905-L909)

```diff
-     var BE = XE(2630),
-       fE = XE(1547),
-       KE = XE(2391),
-       gE = XE(42084);
-     let WE = null;
+   },
+   7918: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Hk
+     });
+     var Qk = Gk(68),
+       hk = Gk(1291),
+       ck = Gk.n(hk),
+       xk = Gk(1322);
```

#### 39. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L912-L1065` → after: `L552-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L552-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L552-L567) · [Before (L912-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L912-L1065)

```diff
-       BE.gameBridge.send("sendChatMessage", {
-         iD: `//export ${EE}`,
-         channelName: null
-       })
-     }
- 
-     function NE(EE, mE) {
-       if ("devDownloadJson" !== EE) ! function(EE, mE) {
-         const XE = fE.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, lE.d)().websocketUrl);
-         let DE = !1;
-         const qE = async (EE, mE) => {
-           if (DE) return;
-           DE = !0;
-           const {
-             gameNameWithVariation: uE,
-             lobbyName: OE
- ... (138 more removed lines; see GitHub link above)
+       let {
+         columns: mk,
+         rows: Gk,
+         getRowKey: hk,
+         renderRow: Hk,
+         className: Jk,
+         style: dk
+       } = kk;
+       return (0, xk.jsxs)("table", {
+         className: ck()("Table", Jk),
+         style: dk,
+         children: [(0, xk.jsx)("thead", {
+           children: (0, xk.jsx)("tr", {
+             children: mk.map((kk => (0, xk.jsx)("th", {
+               children: kk.header
+             }, kk.key)))
```

#### 40. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1067-L1086` → after: `L569-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L569-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L569-L574) · [Before (L1067-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L1067-L1086)

```diff
-         } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === EE) {
-           var IE;
-           if (!Array.isArray(mE) || "string" !== typeof mE[0] || "string" !== typeof mE[1]) return;
-           const [EE, XE] = mE;
-           if ((null === (IE = WE) || void 0 === IE ? void 0 : IE.token) === XE) return void(null !== WE.answer && xE(WE.answer));
-           const uE = {
-             token: XE,
-             answer: null
-           };
-           WE = uE, RE(EE).then((EE => {
-             uE.answer = `${EE?OE.r:OE.n}${XE}`, xE(uE.answer)
-           }))
-         } else console.error(`Unknown plugin message type ${EE}`)
-       }(EE, mE);
-       else {
-         const EE = JSON.stringify(mE.data, null, 2);
- ... (4 more removed lines; see GitHub link above)
+         }), (0, xk.jsx)("tbody", {
+           children: Gk.map(((kk, mk) => (0, xk.jsx)(Qk.Fragment, {
+             children: Hk(kk, mk)
+           }, hk(kk))))
+         })]
+       })
```

#### 41. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1089-L1095` → after: `L577-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L577-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L577-L579) · [Before (L1089-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L1089-L1095)

```diff
-   8105: (EE, mE, XE) => {
-     function uE(EE, mE) {
-       return lE(EE, mE)
-     }
- 
-     function OE(EE, mE) {
-       return lE(pE(EE), pE(mE))
+   9661: (kk, mk, Gk) => {
+     function Qk(kk) {
+       return Math.round(10 * kk) >= 1e3 ? 0 : Math.round(100 * kk) < 100 ? 2 : 1
```

#### 42. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1099-L1108` → after: `L583-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L583-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L583-L591) · [Before (L1099-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L1099-L1108)

```diff
-       var mE, XE, uE, OE, pE;
-       return {
-         textureOverrides: null !== (mE = EE.textureOverrides) && void 0 !== mE ? mE : {},
-         modelOverrides: null !== (XE = EE.modelOverrides) && void 0 !== XE ? XE : {},
-         skyBoxes: null !== (uE = EE.skyBoxes) && void 0 !== uE ? uE : {},
-         customCss: null !== (OE = EE.customCss) && void 0 !== OE ? OE : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (pE = EE.animations) && void 0 !== pE ? pE : {}
+       const {
+         earningsPerPlayer_total: mk,
+         earningsPerPlayer_superGems: Gk,
+         earningsPerPlayer_memberCores: Qk
+       } = kk;
+       return void 0 === mk || void 0 === Gk || void 0 === Qk ? null : {
+         total: mk,
+         superGems: Gk,
+         memberCores: Qk
```

#### 43. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1121-L1122` → after: `L595-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L595-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L595-L596) · [Before (L1121-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L1121-L1122)

```diff
-       c: () => OE,
-       g: () => uE
+       b: () => Qk,
+       d: () => hk
```

#### 44. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L1125-L1142` → after: `L599-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L599-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/142.js#L599-L607) · [Before (L1125-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/142.js#L1125-L1142)

```diff
-   8100: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => lE,
-       h: () => UE
-     });
-     var uE = XE(3007),
-       OE = XE(8105);
-     let pE = null;
- 
-     function lE(EE) {
-       pE = {
-         pack: EE.metaData.id === uE.e ? null : EE
-       }
-     }
- 
-     function UE(EE) {
- ... (2 more removed lines; see GitHub link above)
+   7901: () => {},
+   9488: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
+   },
+   9490: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
+   },
+   9499: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 1. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L4-L27` → after: `L4-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L4-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/143.js#L4-L99) · [Before (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/143.js#L4-L27)

```diff
-   9938: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       default: () => GE
-     });
-     var uE = XE(86),
-       OE = XE(2714),
-       pE = XE(9945),
-       lE = XE(9950),
-       UE = XE(9956),
-       DE = XE(9958),
-       qE = XE(7593),
-       CE = XE(1530),
-       IE = XE(1897),
-       cE = XE(2001),
-       LE = XE(9963),
-       ME = XE(1991),
- ... (8 more removed lines; see GitHub link above)
+   42350: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Uk,
+       g: () => lk,
+       i: () => nk,
+       j: () => qk,
+       l: () => Mk,
+       o: () => pk,
+       q: () => gk
+     });
+     var Qk = Gk(39111),
+       hk = Gk(4287),
+       ck = Gk(4290),
+       xk = Gk(12767),
+       Hk = Gk(1905),
+       Jk = Gk(6615),
+ ... (80 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L29-L509` → after: `L101-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L101-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/143.js#L101-L107) · [Before (L29-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/143.js#L29-L509)

```diff
-       hE = XE(2742),
-       jE = XE(4998),
-       zE = XE(5026),
-       QE = XE(5295),
-       SE = XE(1412);
- 
-     function iE(EE) {
-       var mE, XE, OE;
-       let {
-         plans: pE,
-         loadingLevels: lE = hE.C,
-         actionLabel: UE,
-         busy: DE,
-         notice: qE,
-         analyticsClick: CE,
-         quiet: IE = !1,
- ... (465 more removed lines; see GitHub link above)
+       ck = Gk(1807),
+       xk = Gk(1922),
+       Hk = Gk(5240),
+       Jk = Gk(822),
+       dk = Gk(5189),
+       Zk = Gk(6507),
+       jk = Gk(1322);
```

#### 3. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L516-L517` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/143.js#L114-L115) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/143.js#L516-L517)

```diff
-         uE = (0, qE.e)(mE, XE),
-         cE = (0, UE.g)(uE),
+         Qk = (0, dk.c)(mk, Gk),
+         Mk = (0, Hk.e)(Qk),
```

#### 4. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L524` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/143.js#L122) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/143.js#L524)

```diff
-           className: OE()("SchematicImage", CE.k, {
+           className: hk()("SchematicImage", Zk.f, {
```

#### 5. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L527-L528` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/143.js#L125-L126) · [Before (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/143.js#L527-L528)

```diff
-           style: (0, CE.g)(cE),
-           children: (0, IE.jsx)(CE.d, {
+           style: (0, Zk.d)(Mk),
+           children: (0, jk.jsx)(Zk.b, {
```

#### 6. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L533` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/143.js#L131) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/143.js#L533)

```diff
-           children: (0, IE.jsx)(pE.d, {
+           children: (0, jk.jsx)(ck.c, {
```

#### 7. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L540` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/143.js#L138) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/143.js#L540)

```diff
-   9916: (EE, mE, XE) => {
+   39111: (kk, mk, Gk) => {
```

#### 8. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L544-L547` → after: `L142-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L142-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/143.js#L142-L439) · [Before (L544-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/143.js#L544-L547)

```diff
-     var uE = XE(86),
-       OE = XE(2059),
-       pE = XE(2630),
-       lE = XE(1394);
+     var Qk = Gk(6957),
+       hk = Gk(6946);
+ 
+     function ck(kk) {
+       let {
+         children: mk,
+         showing: Gk,
+         globallyUniqueKey: ck,
+         alwaysMountChildren: xk = !1,
+         doGameplayStartStopOnShow: Hk = !0,
+         keepsMovement: Jk = !1
+       } = kk;
+       return (0, hk.e)(!0, Gk, ck, Jk), (0, Qk.b)(Hk, Gk), Gk || xk ? mk : null
+     }
+   },
+   7918: (kk, mk, Gk) => {
+ ... (282 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L550-L568` → after: `L442-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/143.js#L442-L443) · [Before (L550-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/143.js#L550-L568)

```diff
-       const EE = (0, OE.w)();
-       (0, uE.useEffect)((() => {
-         pE.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), lE.f.close({
-           gameState: "landingPage"
-         })
-       }), [EE.key])
-     }
-   },
-   9908: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => DE
-     });
-     var uE = XE(780),
-       OE = XE(2050),
- ... (3 more removed lines; see GitHub link above)
+       return (0, hk.g)() ? null : xk
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L571-L615` → after: `L446-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L446-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/143.js#L446-L451) · [Before (L571-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/143.js#L571-L615)

```diff
-       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-       const mE = (0, OE.useNavigatePreserveSearch)(),
-         {
-           userContext: XE
-         } = (0, UE.d)();
-       (0, lE.d)();
-       const DE = () => {
-         const pE = (0, OE.getPreviousLocation)();
-         null !== EE ? mE(pE === EE ? -1 : EE) : null === pE || pE.startsWith("/play") ? mE((0, uE.i)({
-           name: XE.getPlayerName()
-         })) : mE(-1)
-       };
-       return (0, pE.d)(DE), DE
-     }
-   },
-   9956: (EE, mE, XE) => {
- ... (29 more removed lines; see GitHub link above)
+       Qk.l.Ij(ck)
+     }
+ 
+     function dk(kk) {
+       return xk = kk, Jk(), () => {
+         xk === kk && (xk = null, Jk())
```

#### 11. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L618-L666` → after: `L454-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L454-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/143.js#L454-L463) · [Before (L618-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/143.js#L618-L666)

```diff
- 
-     function IE(EE) {
-       var mE;
-       let {
-         subscription: XE
-       } = EE;
-       const uE = DE(XE),
-         pE = qE(uE ? XE.actions.changeAtRenewalTo : null),
-         lE = uE ? XE.info.pendingProductId : null,
-         UE = null === lE ? null : null !== (mE = (0, OE.K)(lE)) && void 0 !== mE ? mE : null;
-       return null === XE || 0 === pE.length && null === UE ? null : {
-         subscription: XE,
-         levels: pE,
-         movingTo: UE
-       }
-     }
- ... (33 more removed lines; see GitHub link above)
+     const Zk = "clientGameHeldItemLabelChanged";
+     let jk = null;
+ 
+     function Mk() {
+       return (0, hk.g)() ? null : jk
+     }
+ 
+     function nk(kk) {
+       return jk = kk, Qk.l.Ij(Zk), () => {
+         jk === kk && (jk = null, Qk.l.Ij(Zk))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/144.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/144.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5)

#### 1. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L4-L11` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L4-L6) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L4-L11)

```diff
-   39076: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => AE,
-       c: () => PE,
-       f: () => DE,
-       h: () => CE,
-       l: () => cE,
-       m: () => eE
+   38742: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       CreateCustomLobby: () => Dk
```

#### 2. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L13-L54` → after: `L8-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L8-L35) · [Before (L13-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L13-L54)

```diff
-     var uE = XE(86),
-       OE = XE(1652),
-       pE = XE(25);
-     let lE = !1;
-     const UE = new OE.c;
- 
-     function DE() {
-       const [EE, mE] = (0, uE.useState)(lE);
-       return (0, uE.useEffect)((() => (mE(lE), UE.add(mE))), []), EE
-     }
-     const qE = 800;
- 
-     function CE(EE) {
-       return JE(EE + qE)
-     }
-     const IE = 600;
- ... (26 more removed lines; see GitHub link above)
+     var Qk = Gk(1500),
+       hk = (Gk(38751), Gk(7066)),
+       ck = Gk(68),
+       xk = Gk(2214),
+       Hk = Gk(1291),
+       Jk = Gk.n(Hk),
+       dk = Gk(5296),
+       Zk = Gk(1362),
+       jk = Gk(1439),
+       Mk = Gk(3070),
+       nk = Gk(1913),
+       ek = Gk(38753),
+       Xk = Gk(1424),
+       Uk = Gk(128),
+       gk = Gk(1976),
+       lk = Gk(19),
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L57-L66` → after: `L38-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L38-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L38-L81) · [Before (L57-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L57-L66)

```diff
-       (0, uE.useEffect)((() => {
-         if (EE) return oE(LE, ME + 1), () => {
-           oE(LE, ME - 1)
-         }
-       }), [EE])
-     }
- 
-     function oE(EE, mE) {
-       LE = EE, ME = mE, pE.e.set({
-         isUiHiddenByPostMatch: EE > 0
+       var mk, Gk, Hk, Dk;
+       let {
+         gameNameWithVariation: ak,
+         close: wk,
+         initialDefaultGamemode: Ek
+       } = kk;
+       const {
+         t: Yk
+       } = (0, Xk.F)(), Ok = (0, gk.useNavigatePreserveSearch)(), [Kk, bk] = (0, ck.useState)("Enter"), [tk, Bk] = (0, ck.useState)(""), Nk = ck.useRef(null), Wk = null === (mk = Rk.e[ak]) || void 0 === mk ? void 0 : mk.showWorldsInsteadOfCustomLobbies, Vk = Wk ? 1 : null === (Gk  … [truncated]
+       Ek || (Ek = "classic_creative" === ak || "classic_creativeFlat" === ak ? "creative" : "classic" === ak ? "peaceful" : "survival");
+       const yk = {
+         baseOptions: {
+           gameNameWithVariation: Wk ? "classic" : ak,
+           name: "",
+           visibility: "unlisted"
+         },
+ ... (28 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L68-L72` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L83) · [Before (L68-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L68-L72)

```diff
-       const XE = EE + mE > 0;
-       XE !== lE && (lE = XE, UE.forEach((EE => {
-         EE(XE)
-       })))
-     }
+       const [Fk, fk] = (0, ck.useState)(yk), [rk, sk] = (0, ck.useState)(null);
```

#### 5. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L74-L115` → after: `L85-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L85-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L85-L93) · [Before (L74-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L74-L115)

```diff
-     function JE(EE) {
-       const [mE, XE] = (0, uE.useState)(null);
-       return (0, uE.useEffect)((() => {
-         const mE = EE - performance.now();
-         if (mE <= 0) return void XE(EE);
-         const uE = window.setTimeout((() => {
-           XE(EE)
-         }), mE);
-         return () => {
-           window.clearTimeout(uE)
-         }
-       }), [EE]), mE === EE || performance.now() >= EE
-     }
-   },
-   39056: (EE, mE, XE) => {
-     XE.d(mE, {
- ... (26 more removed lines; see GitHub link above)
+       function km(kk, mk) {
+         fk({
+           ...Fk,
+           baseOptions: {
+             ...Fk.baseOptions,
+             [kk]: mk
+           }
+         })
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L117-L134` → after: `L95-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L95-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L95-L102) · [Before (L117-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L117-L134)

```diff
-     function UE(EE) {
-       lE(pE, EE, OE.c.cantOpen.text)
-     }
-   },
-   39044: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => cE,
-       g: () => IE,
-       j: () => LE
-     });
-     var uE = XE(86),
-       OE = XE(2630),
-       pE = XE(39050),
-       lE = XE(460);
-     const UE = "Someone";
-     class DE {
- ... (2 more removed lines; see GitHub link above)
+       function mm(kk, mk) {
+         fk({
+           ...Fk,
+           listedOptions: {
+             ...Fk.listedOptions,
+             [kk]: mk
+           }
+         })
```

#### 7. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L136-L154` → after: `L104-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L104-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L104-L112) · [Before (L136-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L136-L154)

```diff
-       shows(EE) {
-         const {
-           me: mE,
-           myTeam: XE
-         } = this, uE = "me" === this.scope;
-         switch (EE.kind) {
-           case "kill":
-             return !uE || EE.killer === mE || EE.victim === mE;
-           case "death":
-             return !uE || EE.victim === mE;
-           case "bed":
-             return !uE || EE.breaker === mE || EE.team === XE;
-           case "feed":
-             return !uE || EE.actor === mE || EE.targetId === mE;
-           case "armour":
-             return !uE && !this.found.ownRecording || EE.player === mE;
- ... (3 more removed lines; see GitHub link above)
+ 
+       function Gm(kk, mk) {
+         fk({
+           ...Fk,
+           worldOptions: {
+             ...Fk.worldOptions,
+             [kk]: mk
+           }
+         })
```

#### 8. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L156-L176` → after: `L114-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L114-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L114-L120) · [Before (L156-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L156-L176)

```diff
-       marker(EE) {
-         const {
-           subject: mE
-         } = this, XE = null === mE ? void 0 : this.myTeam;
-         switch (EE.kind) {
-           case "kill": {
-             const XE = EE.streak > 0 ? ` \xb7 ${EE.streak} kill streak` : "",
-               uE = `${EE.finalKill?"Final kill: ":""}${this.name(EE.killer)} eliminated ${this.name(EE.victim,"you")}${XE}`;
-             if (EE.victim === mE) return {
-               KI: EE.KI,
-               icon: "skull",
-               tone: "bad",
-               label: uE
-             };
-             const OE = EE.finalKill ? "star" : EE.streak > 0 ? "fire" : "swords";
-             return {
- ... (5 more removed lines; see GitHub link above)
+ 
+       function Qm(kk) {
+         fk({
+           ...Fk,
+           mapOptions: {
+             ...Fk.mapOptions,
+             ...kk
```

#### 9. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L178-L191` → after: `L122-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L122-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L122-L129) · [Before (L178-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L178-L191)

```diff
-           case "death":
-             return {
-               KI: EE.KI, icon: "skull", tone: EE.victim === mE ? "bad" : "neutral", label: `${this.name(EE.victim)} died`
-             };
-           case "bed": {
-             var uE;
-             const OE = null === EE.breaker ? null !== (uE = EE.breakerName) && void 0 !== uE ? uE : "Something" : this.name(EE.breaker),
-               pE = EE.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,lE.u)(EE.team)} bed`,
-               UE = EE.team === XE ? "bad" : EE.breaker === mE && null !== mE ? "good" : "neutral";
-             return {
-               KI: EE.KI,
-               icon: "hammer",
-               tone: UE,
-               label: `${OE} broke ${pE}`
+         })
+       }(0, ck.useEffect)((() => {
+         Mk.b.getNewStarterName().then((kk => {
+           fk((mk => "" !== mk.baseOptions.name ? mk : {
+             ...mk,
+             baseOptions: {
+               ...mk.baseOptions,
+               name: kk
```

#### 10. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L193-L202` → after: `L131-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L131-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L131-L147) · [Before (L193-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L193-L202)

```diff
-           }
-           case "feed": {
-             const mE = null === EE.targetId ? EE.targetName : this.name(EE.targetId, "you"),
-               XE = null === mE ? "" : ` \u2192 ${mE}`,
-               uE = "" === EE.withItem ? "" : ` (${EE.withItem})`;
-             return {
-               KI: EE.KI,
-               icon: "flag",
-               tone: "neutral",
-               label: `${this.name(EE.actor)}${XE}${uE}`
+           }))
+         })).catch((kk => {
+           console.error("Error getting new starter name:", kk)
+         }))
+       }), []), (0, ck.useEffect)((() => {
+         "customSchematic" === Fk.mapOptions.mapType && null === rk && (0, Zk.postJsonWithMetricsCookiesAndJsonResponse)(`${jk.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
+           retries: 0,
+           minTimeout: 3e3
+         }).then((kk => {
+           sk(kk)
+         }))
+       }), [Fk.mapOptions.mapType, rk]);
+       const hm = {
+           tpRequests: {
+             isEnabled: () => !Fk.worldOptions.disableTpRequests,
+             pT: kk => {
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L204-L215` → after: `L149-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L149-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L149-L153) · [Before (L204-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L204-L215)

```diff
-           }
-           case "armour":
-             return {
-               KI: EE.KI, icon: "shield", tone: EE.player === mE ? "good" : "neutral", label: `${this.name(EE.player)} got ${EE.material} armour`
-             };
-           case "upgrade": {
-             const mE = EE.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,lE.u)(EE.team)} team`;
-             return {
-               KI: EE.KI,
-               icon: "angles-up",
-               tone: EE.team === XE ? "good" : "neutral",
-               label: `${mE} upgraded armour to ${EE.tier}`
+           },
+           spawnProtection: {
+             isEnabled: () => Fk.worldOptions.spawnProtection,
+             pT: kk => {
+               Gm("spawnProtection", kk)
```

#### 12. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L290-L317` → after: `L156-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L156-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L156-L184) · [Before (L290-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L290-L317)

```diff
-           uE = new AbortController;
-         return this.scanning.set(mE, uE), this.scan(EE, uE.signal).then((EE => {
-           var mE;
-           XE.found = EE, (null === (mE = this.shown) || void 0 === mE ? void 0 : mE.scan) === XE && this.show(this.shown.replayId, XE, this.shown.crops, this.shown.openedMark)
-         }), (EE => {
-           console.error(EE)
-         })).finally((() => {
-           this.scanning.delete(mE)
-         })), XE
-       }
-       showSettled() {
-         const {
-           settled: EE
-         } = this;
-         if (null !== EE && ![...this.opening].some((mE => mE > EE.open)) && (this.settled = null, this.replayId() === EE.replayId)) {
-           for (const [mE, XE] of this.scanning) mE < EE.open && XE.abort();
- ... (12 more removed lines; see GitHub link above)
+           spawnReset: {
+             isEnabled: () => Fk.worldOptions.enableSpawnReset,
+             pT: kk => {
+               Gm("enableSpawnReset", kk)
+             }
+           },
+           smpMarketplace: {
+             isEnabled: () => Fk.worldOptions.enableSmpMarketplace,
+             pT: kk => {
+               Gm("enableSmpMarketplace", kk)
+             }
+           },
+           survivalGuns: {
+             isEnabled: () => Fk.worldOptions.enableSurvivalGuns,
+             pT: kk => {
+               Gm("enableSurvivalGuns", kk)
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L319-L392` → after: `L186-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L186-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L186-L488) · [Before (L319-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L319-L392)

```diff
-         }(EE, mE.start, mE.end)), mE.found);
-         this.shown = {
-           replayId: EE,
-           scan: mE,
-           crops: XE,
-           moments: OE,
-           openedMark: uE
-         }, this.changed()
-       }
-       changed() {
-         this.listeners.forEach((EE => {
-           EE()
-         }))
-       }
-     }((async function(EE, mE) {
-       var uE;
- ... (58 more removed lines; see GitHub link above)
+         },
+         cm = "Enter" !== Kk,
+         xm = (0, uk.jsx)(Ck.g, {
+           className: "NameInput",
+           label: "general:name",
+           disabled: "Enter" !== Kk,
+           children: (0, uk.jsx)(xk.d, {
+             domRef: Nk,
+             onValueChange: (kk, mk) => {
+               const Gk = (0, Lk.W)(kk);
+               km("name", Gk), Nk.current.value = Gk
+             },
+             maxLength: Lk.w,
+             defaultValue: Fk.baseOptions.name
+           })
+         });
+ ... (287 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L395` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L491) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L395)

```diff
-   39030: (EE, mE, XE) => {
+   38766: (kk, mk, Gk) => {
```

#### 15. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L399-L400` → after: `L495-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L495-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L495-L499) · [Before (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L399-L400)

```diff
-     var uE = XE(2682),
-       OE = XE(6635);
+     var Qk = Gk(1291),
+       hk = Gk.n(Qk),
+       ck = Gk(68),
+       xk = Gk(7014),
+       Hk = Gk(1322);
```

#### 16. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L402-L405` → after: `L501-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L501-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L501-L516) · [Before (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L402-L405)

```diff
-     function pE() {
-       const EE = (0, OE.i)(),
-         mE = (0, uE.j)("replay", (EE => null !== EE));
-       return EE || mE
+     function Jk(kk) {
+       let {
+         locked: mk,
+         children: Gk
+       } = kk;
+       const Qk = (0, ck.useRef)(null),
+         Jk = (0, xk.d)(Qk, "y");
+       return (0, Hk.jsx)("div", {
+         ref: Qk,
+         className: hk()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: Jk.before,
+           CreateCustomLobbyBodyMoreBelow: Jk.after
+         }),
+         "data-pad-ignore": mk || void 0,
+         children: Gk
+       })
```

#### 17. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L408` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L519) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L408)

```diff
-   39038: (EE, mE, XE) => {
+   38753: (kk, mk, Gk) => {
```

#### 18. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L410-L412` → after: `L521-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L521-L522) · [Before (L410-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L410-L412)

```diff
-       e: () => ME,
-       h: () => eE,
-       k: () => AE
+       c: () => Mk,
+       e: () => ek
```

#### 19. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L414-L424` → after: `L524-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L524-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L524-L532) · [Before (L414-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L414-L424)

```diff
-     var uE = XE(2630),
-       OE = XE(2656),
-       pE = XE(12867),
-       lE = XE(12875),
-       UE = XE(6635),
-       DE = XE(39044),
-       qE = XE(39056),
-       CE = XE(39070),
-       IE = XE(2200);
-     let cE = !1;
-     const LE = new Set;
+     var Qk = Gk(68),
+       hk = Gk(1757),
+       ck = Gk(1424),
+       xk = Gk(1922),
+       Hk = Gk(6471),
+       Jk = Gk(7932),
+       dk = Gk(1500),
+       Zk = Gk(1533),
+       jk = Gk(1322);
```

#### 20. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L427-L465` → after: `L535-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L535-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L535-L568) · [Before (L427-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L427-L465)

```diff
-       return LE.has(EE)
-     }
-     async function eE(EE) {
-       await JE(await (0, pE.e)(EE))
-     }
-     async function AE(EE, mE) {
-       if (!cE && PE(EE)) {
-         cE = !0;
-         try {
-           if (!await (0, qE.b)() || !PE(EE)) return;
-           const uE = await (0, pE.e)(EE).catch((mE => {
-             var XE;
-             mE instanceof Error && mE.message === lE.c.matchNotKept.text && (LE.add(EE), (null === (XE = OE.d.values.matchReplay) || void 0 === XE ? void 0 : XE.key) === EE && OE.d.apply({
-               matchReplay: null
-             }));
-             throw mE
- ... (23 more removed lines; see GitHub link above)
+       let {
+         loading: mk,
+         schematics: Gk,
+         onSchematicPicked: Qk,
+         selectedSchematicIdList: hk = [],
+         disableAutoExport: Jk
+       } = kk;
+       const {
+         t: dk
+       } = (0, ck.F)();
+       return (0, jk.jsxs)("div", {
+         className: "SchematicList",
+         children: [mk && (0, jk.jsx)(xk.b, {}), !mk && 0 === Gk.length && (0, jk.jsx)("div", {
+           className: "NoSchematicsText",
+           children: dk("worldBuilder:noSavedSchematic")
+         }), !mk && Gk.map((kk => (0, jk.jsx)(Hk.c, {
+ ... (18 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L469-L473` → after: `L572-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L572-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L572-L576) · [Before (L469-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L469-L473)

```diff
-       var mE;
-       return (null === (mE = OE.d.values.matchReplay) || void 0 === mE ? void 0 : mE.key) === EE && oE() && !(0, UE.d)()
-     }
- 
-     function oE() {
+       let {
+         ownedSchematics: mk,
+         currentWorldSchematicId: Gk,
+         onClose: hk
+       } = kk;
```

#### 22. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L475-L478` → after: `L578-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L578-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L578-L615) · [Before (L475-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L475-L478)

```diff
-         websocketUrl: EE,
-         replay: mE
-       } = uE.gameBridge.latest("connectedGame");
-       return null !== EE && !mE
+         t: xk
+       } = (0, ck.F)(), [Hk, nk] = (0, Qk.useState)(null);
+       return (0, jk.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === Hk && (0, jk.jsxs)(jk.Fragment, {
+           children: [(0, jk.jsx)(Zk.d, {
+             role: "heading",
+             "aria-level": 1,
+             children: xk("worldBuilder:schematicList")
+           }), (0, jk.jsxs)("div", {
+             className: "SchematicPopupBody",
+             children: [(0, jk.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: xk("worldBuilder:clickSchematicForOptions")
+             }), (0, jk.jsx)(dk.c, {
+               level: 2,
+ ... (22 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L480-L481` → after: `L617-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L617-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L617-L633) · [Before (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L480-L481)

```diff
-     async function JE(EE) {
-       (0, UE.f)(!0), await (0, DE.g)(EE.bytes, EE.source), uE.gameBridge.send("setReplayPlaying", !0)
+ 
+     function ek(kk) {
+       let {
+         ownedSchematics: mk,
+         currentWorldSchematicId: Gk,
+         onClose: Qk
+       } = kk;
+       hk.NotificationProvider.showCustomPopup({
+         body: kk => (0, jk.jsx)(nk, {
+           ownedSchematics: mk,
+           currentWorldSchematicId: Gk,
+           onClose: kk
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: Qk,
+         unlockPointerKey: "schematicListPopup"
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L484` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L636) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L484)

```diff
-   7961: (EE, mE, XE) => {
+   7909: (kk, mk, Gk) => {
```

#### 25. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L486` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L638) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L486)

```diff
-       c: () => cE
+       d: () => Mk
```

#### 26. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L488` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L640) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L488)

```diff
-     var uE = XE(1392),
+     var Qk = Gk(1291),
```

#### 27. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L490-L496` → after: `L642-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L642-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L642-L648) · [Before (L490-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L490-L496)

```diff
-       pE = XE(1897),
-       lE = XE(2001),
-       UE = XE(5207),
-       DE = XE(848),
-       qE = XE(5154),
-       CE = XE(6553),
-       IE = XE(1412);
+       ck = Gk(1807),
+       xk = Gk(1922),
+       Hk = Gk(5240),
+       Jk = Gk(822),
+       dk = Gk(5189),
+       Zk = Gk(6507),
+       jk = Gk(1322);
```

#### 28. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L503-L504` → after: `L655-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L655-L656) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L503-L504)

```diff
-         uE = (0, qE.e)(mE, XE),
-         cE = (0, UE.g)(uE),
+         Qk = (0, dk.c)(mk, Gk),
+         Mk = (0, Hk.e)(Qk),
```

#### 29. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L511` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L663) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L511)

```diff
-           className: OE()("SchematicImage", CE.k, {
+           className: hk()("SchematicImage", Zk.f, {
```

#### 30. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L514-L515` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L666-L667) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L514-L515)

```diff
-           style: (0, CE.g)(cE),
-           children: (0, IE.jsx)(CE.d, {
+           style: (0, Zk.d)(Mk),
+           children: (0, jk.jsx)(Zk.b, {
```

#### 31. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L520` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L672) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L520)

```diff
-           children: (0, IE.jsx)(pE.d, {
+           children: (0, jk.jsx)(ck.c, {
```

#### 32. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L527` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L679) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L527)

```diff
-   38813: (EE, mE, XE) => {
+   8039: (kk, mk, Gk) => {
```

#### 33. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L529` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L681) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L529)

```diff
-       c: () => pE
+       d: () => Uk
```

#### 34. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L531-L532` → after: `L683-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L683-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L683-L695) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L531-L532)

```diff
-     var uE = XE(7013),
-       OE = XE(7001);
+     var Qk = Gk(68),
+       hk = Gk(1291),
+       ck = Gk.n(hk),
+       xk = Gk(7991),
+       Hk = Gk(1922),
+       Jk = Gk(1424),
+       dk = Gk(6147),
+       Zk = Gk(6296),
+       jk = Gk(1807),
+       Mk = Gk(6154),
+       nk = Gk(8048),
+       ek = Gk(8064),
+       Xk = Gk(1322);
```

#### 35. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L536-L541` → after: `L699-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L699-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L699-L703) · [Before (L536-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L536-L541)

```diff
-         children: mE,
-         showing: XE,
-         globallyUniqueKey: pE,
-         alwaysMountChildren: lE = !1,
-         doGameplayStartStopOnShow: UE = !0,
-         keepsMovement: DE = !1
+         folderName: mk,
+         onTexturePackUpdated: hk,
+         disabled: Uk = !1,
+         maxFileSizeMb: gk,
+         packOwner: lk
```

#### 36. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L543` → after: `L705-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L705-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L705-L816) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L543)

```diff
-       return (0, OE.c)(!0, XE, pE, DE), (0, uE.e)(UE, XE), XE || lE ? mE : null
+       const {
+         t: pk
+       } = (0, Jk.F)(), [qk, Ck] = (0, Qk.useState)(!1), [Rk, Pk] = (0, Qk.useState)(null), [Lk, ik] = (0, Qk.useState)(null), Ik = (0, Qk.useRef)(null);
+       async function Tk(kk) {
+         Ck(!0);
+         try {
+           const mk = await (0, dk.o)(kk);
+           if ("customGame" === lk && (0, Zk.h)(mk)) return void Pk(pk(Zk.b));
+           if (void 0 !== gk) {
+             const kk = JSON.stringify(mk).length / 1048576;
+             if (kk > gk) return void Pk(pk("customTexturePack:packTooBig", {
+               size: kk.toFixed(1),
+               max: gk
+             }))
+           }
+           Pk(null), ik(null), hk(mk), Ik.current = mk,
+ ... (96 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L546` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L819) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L546)

```diff
-   12805: (EE, mE, XE) => {
+   8064: (kk, mk, Gk) => {
```

#### 38. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L548-L564` → after: `L821-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L821-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L821-L822) · [Before (L548-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L548-L564)

```diff
-       C: () => HE,
-       E: () => hE,
-       F: () => jE,
-       I: () => AE,
-       M: () => iE,
-       P: () => ME,
-       c: () => bE,
-       g: () => yE,
-       j: () => LE,
-       m: () => JE,
-       o: () => TE,
-       p: () => CE,
-       r: () => DE,
-       s: () => qE,
-       v: () => IE,
-       x: () => cE,
- ... (1 more removed lines; see GitHub link above)
+       b: () => Zk,
+       d: () => dk
```

#### 39. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L566-L585` → after: `L824-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L824-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L824-L832) · [Before (L566-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L566-L585)

```diff
-     var uE = XE(86),
-       OE = XE(4989),
-       pE = XE(4396),
-       lE = XE(33),
-       UE = XE(6663);
-     const DE = 8,
-       qE = "InGameHeaderContainer",
-       CE = "TopLeftStack",
-       IE = `.${qE}, .${CE}`,
-       cE = "TopRightElements",
-       LE = "--InGameHeaderRowsHeight";
- 
-     function ME(EE, mE, XE) {
-       const uE = new ResizeObserver((() => {
-         const uE = `${EE.offsetHeight}px`;
-         mE.style.getPropertyValue(XE) !== uE && mE.style.setProperty(XE, uE)
- ... (4 more removed lines; see GitHub link above)
+     var Qk = Gk(68),
+       hk = Gk(1913),
+       ck = Gk(1424),
+       xk = Gk(110),
+       Hk = Gk(6081),
+       Jk = Gk(1322);
+ 
+     function dk() {
+       return !(0, xk.isMobile)()
```

#### 40. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L590-L606` → after: `L836-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L836-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L836-L914) · [Before (L590-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L590-L606)

```diff
-       const [mE] = (0, OE.b)(), [XE, pE] = (0, uE.useState)(!1);
-       return (0, uE.useLayoutEffect)((() => {
-         if (!EE) return;
-         const mE = document.querySelector(IE),
-           XE = document.querySelector(`.${cE}`),
-           uE = () => {
-             const uE = EE.getBoundingClientRect(),
-               OE = mE ? mE.getBoundingClientRect().right : 0,
-               lE = XE ? XE.getBoundingClientRect().left : window.innerWidth,
-               UE = uE.left < OE + DE,
-               qE = uE.right > lE - DE;
-             pE(UE || qE)
-           };
-         uE();
-         const OE = new ResizeObserver(uE);
-         return OE.observe(EE), mE && OE.observe(mE), XE && OE.observe(XE), () => {
- ... (1 more removed lines; see GitHub link above)
+       let {
+         disabled: mk,
+         openFolderPicker: Gk,
+         onFiles: xk
+       } = kk;
+       const {
+         t: Zk
+       } = (0, ck.F)(), jk = (0, Qk.useRef)(null);
+       return (0, Jk.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, Jk.jsx)("input", {
+           ref: jk,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+ ... (63 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L608-L620` → after: `L916-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L916-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L916-L937) · [Before (L608-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L608-L620)

```diff
-       }), [EE, mE]), XE
-     }
-     const PE = `.InGameUi .${qE}, .InGameUi .${CE}`,
-       oE = [PE, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
-       JE = `.InGameUi .${cE}`,
-       TE = `${JE} .${UE.b}`,
-       yE = "cornerPushed",
-       bE = 1e3;
- 
-     function HE(EE, mE, XE) {
-       for (const uE of XE) mE.includes(uE) || EE.observe(uE);
-       for (const uE of mE) XE.includes(uE) || EE.unobserve(uE);
-       return XE
+       }
+       const Hk = Qk.e,
+         Jk = [Hk, ...Object.values(hk.o).filter((kk => kk !== Hk))];
+       return (0, ek.jsx)(ek.Fragment, {
+         children: (0, ek.jsxs)("div", {
+           className: "TexturePackCategory SettingsMenuRightInner",
+           children: [(0, ek.jsx)("div", {
+             className: "TexturePackList",
+             children: Jk.map((kk => (0, ek.jsx)(Uk, {
+               id: kk,
+               isSelected: kk === Zk.b.getId(),
+               setSelected: xk
+             }, kk)))
+           }), Zk.b.getId() === hk.o.CUSTOM && (0, ek.jsx)(Mk.d, {
+             folderName: null !== (kk = Zk.b.getFromFolderName()) && void 0 !== kk ? kk : null,
+             onTexturePackUpdated: function(kk) {
+ ... (6 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L623-L624` → after: `L940-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L940-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L940-L982) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L623-L624)

```diff
-     function hE(EE, mE) {
-       return zE(EE).some((EE => QE(EE, mE)))
+     function Uk(kk) {
+       let {
+         id: mk,
+         isSelected: Gk,
+         setSelected: xk,
+         disabled: Zk = !1
+       } = kk;
+       const [jk, Mk] = (0, ck.useState)(!0), [nk, Xk] = (0, ck.useState)(""), [Uk, gk] = (0, ck.useState)(""), [lk, pk] = (0, ck.useState)(""), qk = (0, ck.useRef)({});
+       return (0, ck.useEffect)((() => {
+         (0, Qk.l)(mk).then((kk => {
+           var mk;
+           kk && (qk.current = kk, Mk(!1), Xk(qk.current.metaData.name), gk(qk.current.metaData.author), pk(null !== (mk = qk.current.metaData.previewImage) && void 0 !== mk ? mk : ""))
+         })).catch((kk => {
+           console.warn(`Failed to fetch texture pack ${mk}`, kk)
+         }))
+       }), [mk]), (0, ek.jsxs)(Jk.c, {
+ ... (27 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L628-L631` → after: `L995-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L995-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L995-L998) · [Before (L628-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L628-L631)

```diff
-       return zE(EE).some((EE => {
-         var XE;
-         return EE.getBoundingClientRect().bottom > mE.top && 0 !== (null === (XE = EE.closest(`.${UE.i}-exit`)) || void 0 === XE ? void 0 : XE.getBoundingClientRect().height) && QE(EE, mE)
-       }))
+       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Qk = {};
+       for (const hk in Gk) Qk[hk] = `\0${hk}\0`;
+       return kk(mk, Qk).replace(/\0(\w+)\0/g, ((kk, mk) => Gk[mk]))
```

#### 44. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L635` → after: `L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1002) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L635)

```diff
-       return Array.from(EE.querySelectorAll(`:scope > .${UE.i} .NotificationToast`))
+       return null === kk.file ? null : kk.line > 0 ? `${kk.file}:${kk.line}` : kk.file
```

#### 45. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L638-L641` → after: `L1005-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1005-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1005-L1009) · [Before (L638-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L638-L641)

```diff
-     function QE(EE, mE) {
-       const XE = EE.getBoundingClientRect(),
-         uE = new DOMMatrixReadOnly(getComputedStyle(EE).transform).m41;
-       return XE.width > 0 && mE.left < XE.right - uE + DE && mE.right > XE.left - uE - DE
+     function Hk(kk) {
+       const mk = new Map(kk.map((kk => [Jk(kk).join("."), kk])));
+       if (0 === mk.size) return [];
+       const Gk = Zk([...mk.values()]);
+       return 0 === Gk[0].length ? [] : Gk
```

#### 46. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L650-L669` → after: `L1013-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1013-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1013-L1015) · [Before (L650-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L650-L669)

```diff
-       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE,
-         XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         OE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [UE, qE] = (0, uE.useState)(SE), CE = (0, uE.useRef)(null);
-       return (0, uE.useLayoutEffect)((() => {
-         if (!EE) return;
-         const uE = new ResizeObserver((() => {
-           ME()
-         }));
-         uE.observe(EE), mE && mE !== EE && uE.observe(mE);
-         let UE = [],
-           IE = null;
- 
-         function cE(EE, mE, XE) {
-           qE((uE => uE.top === EE && uE.bottom === mE && uE.belowToasts === XE ? uE : {
-             top: EE,
- ... (4 more removed lines; see GitHub link above)
+       return hk.map((mk => mk(kk)))
+     }
+     const dk = hk.map((kk => new Set(Qk.f.map(kk)).size));
```

#### 47. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L671-L675` → after: `L1017-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1017-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1017-L1029) · [Before (L671-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L671-L675)

```diff
-         function LE(EE) {
-           var XE, uE;
-           const OE = null !== (XE = null === mE || void 0 === mE || null === (uE = mE.offsetParent) || void 0 === uE ? void 0 : uE.getBoundingClientRect().top) && void 0 !== XE ? XE : 0;
-           return Math.ceil(EE + DE / 2) - Math.round(OE)
-         }
+     function Zk(kk) {
+       const mk = hk.map((mk => new Set(kk.map(mk)))),
+         Gk = mk.reduce(((kk, mk) => kk * mk.size), 1),
+         Qk = mk.every(((kk, mk) => 1 === kk.size || kk.size === dk[mk]));
+       if (Gk === kk.length && Qk) return [hk.filter(((kk, Gk) => 1 === mk[Gk].size)).map((mk => mk(kk[0])))];
+       let ck = null;
+       for (let xk = 0; xk < hk.length; xk++) {
+         if (1 === mk[xk].size) continue;
+         const Gk = jk(kk, hk[xk]).flatMap(Zk);
+         (null === ck || Gk.length < ck.length) && (ck = Gk)
+       }
+       return ck
+     }
```

#### 48. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L677-L709` → after: `L1031-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1031-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1031-L1033) · [Before (L677-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L677-L709)

```diff
-         function ME() {
-           var mE;
-           const pE = EE.getBoundingClientRect(),
-             lE = Math.ceil(pE.bottom),
-             qE = function() {
-               var EE, mE;
-               const XE = oE.map((EE => document.querySelector(EE))).filter((EE => null !== EE));
-               IE = OE ? document.querySelector(TE) : null;
-               const pE = null === (EE = IE) || void 0 === EE ? void 0 : EE.closest(JE),
-                 lE = null === (mE = IE) || void 0 === mE ? void 0 : mE.closest(`.${eE}`);
-               return UE = HE(uE, UE, IE && pE && lE ? [...XE, IE, pE, lE] : XE), XE
-             }(),
-             CE = function(EE) {
-               if (!IE) return null;
-               const mE = IE.getBoundingClientRect();
-               return mE.height <= 0 ? null : hE(IE, EE) ? LE(mE.bottom) : null
- ... (17 more removed lines; see GitHub link above)
+     function jk(kk, mk) {
+       const Gk = new Map;
+       for (const hk of kk) {
```

#### 49. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L711-L712` → after: `L1035-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1035-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1035-L1038) · [Before (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L711-L712)

```diff
-         null === (EE = CE.current) || void 0 === EE || EE.call(CE)
-       }), [UE.top, UE.belowToasts]), UE
+         const kk = mk(hk);
+         Gk.set(kk, [...null !== (Qk = Gk.get(kk)) && void 0 !== Qk ? Qk : [], hk])
+       }
+       return [...Gk.values()]
```

#### 50. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L715` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1041) · [Before (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L715)

```diff
-   12867: (EE, mE, XE) => {
+   38760: (kk, mk, Gk) => {
```

#### 51. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L718-L720` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1044) · [Before (L718-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L718-L720)

```diff
-       i: () => ME,
-       l: () => LE,
-       p: () => cE
+       g: () => jk
```

#### 52. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L722-L739` → after: `L1046-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1046-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1046-L1052) · [Before (L722-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L722-L739)

```diff
-     const uE = {
-       reason: "matchNotKept"
-     };
-     const OE = "replays/m/",
-       pE = "A-Za-z0-9_",
-       lE = new RegExp(`^${OE.replace(/\//g,"\\/")}\\d{8}\\/[${pE}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
-     var UE = XE(739),
-       DE = XE(2032),
-       qE = XE(140),
-       CE = XE(1448),
-       IE = XE(12875);
- 
-     function cE() {
-       const EE = qE.currentUrl.getSearchParam(qE.MATCH_REPLAY_PARAM);
-       return null === EE ? null : (qE.currentUrl.removeSearchParam(qE.MATCH_REPLAY_PARAM), function(EE) {
-         return "string" === typeof EE && lE.test(EE)
- ... (2 more removed lines; see GitHub link above)
+     var Qk = Gk(1500),
+       hk = (Gk(68), Gk(1291)),
+       ck = Gk.n(hk),
+       xk = Gk(7066),
+       Hk = Gk(439),
+       Jk = Gk(1424),
+       dk = Gk(1322);
```

#### 53. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L741-L742` → after: `L1054-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1054-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1054-L1089) · [Before (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L741-L742)

```diff
-     function LE() {
-       return qE.currentUrl.getSearchParam(qE.MATCH_REPLAY_PARAM)
+     function Zk(kk) {
+       let {
+         value: mk,
+         onChange: Gk,
+         showAll: hk,
+         disabled: Zk = !1
+       } = kk;
+       const {
+         t: jk
+       } = (0, Jk.F)();
+       return (0, dk.jsxs)("div", {
+         className: ck()("BloxdForm GamemodeForm", {
+           BasicOptions: !hk
+         }),
+         children: [(0, dk.jsx)("div", {
+           className: "SectionTitle",
+ ... (20 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L746-L768` → after: `L1093-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1093-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1093-L1129) · [Before (L746-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L746-L768)

```diff
-       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LE();
-       if (null === mE) return EE;
-       const XE = new URL(EE, window.location.origin);
-       return XE.searchParams.set(qE.MATCH_REPLAY_PARAM, mE), XE.pathname + XE.search + XE.hash
-     }
-     async function eE(EE) {
-       (0, IE.h)(IE.c.matchDownloading);
-       try {
-         return {
-           bytes: await DE.b.getMatchReplay(await CE.userContextManager.getCurrentUserContext(), EE),
-           source: {
-             fileName: EE.slice(EE.lastIndexOf("/") + 1)
-           }
-         }
-       } catch (XE) {
-         const EE = XE instanceof UE.d && 435 === XE.httpCode && ("object" === typeof(mE = XE.responseBody) && null !== mE && mE.reason === uE.reason) ? IE.c.matchNotKept : IE.c.matchDownloadFailed;
- ... (7 more removed lines; see GitHub link above)
+       let {
+         mapTypes: mk,
+         value: Gk,
+         onChange: hk,
+         showAll: Zk,
+         disabled: jk = !1,
+         children: Mk
+       } = kk;
+       const {
+         t: nk
+       } = (0, Jk.F)();
+       return (0, dk.jsxs)("div", {
+         className: ck()("BloxdForm MapTypeForm", {
+           BasicOptions: !Zk
+         }),
+         children: [(0, dk.jsx)("div", {
+ ... (21 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L771` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1132) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L771)

```diff
-   12735: (EE, mE, XE) => {
+   8050: (kk, mk, Gk) => {
```

#### 56. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L773` → after: `L1134-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1134-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1134-L1136) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L773)

```diff
-       d: () => DE
+       c: () => Qk.h,
+       f: () => hk,
+       i: () => Qk.o
```

#### 57. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L775-L787` → after: `L1138-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1138-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1138-L1163) · [Before (L775-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L775-L787)

```diff
-     var uE = XE(25),
-       OE = XE(2992),
-       pE = XE(1850),
-       lE = XE(1912),
-       UE = XE(6700);
-     const DE = async () => {
-       if ((0, lE.k)()) {
-         if (!0 !== await pE.NotificationProvider.showPromptPopup({
-             title: "controller:menusLeaveGameTitle",
-             confirmText: "controller:menusLeaveGameLeave",
-             cancelText: "controller:menusLeaveGameStay",
-             tone: "destructive"
-           }).getResult() || "inGame" !== uE.e.get("gameState")) return
+     var Qk = Gk(8058);
+     const hk = [!1, !0].flatMap((kk => ["terrain", "liquid", "model", "sky"].map((mk => ({
+       strict: kk,
+       program: mk
+     })))))
+   },
+   8079: (kk, mk, Gk) => {
+     function Qk(kk, mk) {
+       return xk(kk, mk)
+     }
+ 
+     function hk(kk, mk) {
+       return xk(ck(kk), ck(mk))
+     }
+ 
+     function ck(kk) {
+ ... (10 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L793` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1180) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L793)

```diff
-   39070: (EE, mE, XE) => {
+   8072: (kk, mk, Gk) => {
```

#### 59. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L795-L797` → after: `L1182-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1182-L1183) · [Before (L795-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L795-L797)

```diff
-       c: () => UE,
-       g: () => pE,
-       j: () => OE
+       d: () => xk,
+       h: () => Hk
```

#### 60. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L799` → after: `L1185-L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1185-L1187) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L799)

```diff
-     let uE = "/";
+     var Qk = Gk(3021),
+       hk = Gk(8079);
+     let ck = null;
```

#### 61. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L802` → after: `L1190-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1190-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1190-L1192) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L802)

```diff
-       uE = EE
+       ck = {
+         pack: kk.metaData.id === Qk.c ? null : kk
+       }
```

#### 62. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L805-L806` → after: `L1195-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1195-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1195-L1196) · [Before (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L805-L806)

```diff
-     function pE() {
-       return uE
+     function Hk(kk) {
+       return !(null === ck || !(0, hk.f)(ck.pack, kk)) && (ck = null, !0)
```

#### 63. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L808-L827` → after: `L1198-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1198-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1198-L1209) · [Before (L808-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L808-L827)

```diff
-     let lE = !1;
-     async function UE(EE, mE) {
-       if (!lE) {
-         lE = !0;
-         try {
-           const [{
-             reloadBloxd: uE
-           }, {
-             NotificationProvider: OE
-           }] = await Promise.all([Promise.resolve().then((() => XE(2391))), Promise.resolve().then((() => XE(1850)))]);
-           if (!EE || !0 === await OE.showPromptPopup({
-               title: "Unsaved changes",
-               subtitle: "Exit and lose your unsaved changes?",
-               confirmText: "Exit",
-               tone: "destructive",
-               cancelText: "Cancel",
- ... (4 more removed lines; see GitHub link above)
+   },
+   8002: (kk, mk, Gk) => {
+     var Qk = Gk(8008);
+ 
+     function hk() {}
+ 
+     function ck() {}
+     ck.resetWarningCache = hk, kk.exports = function() {
+       function kk(kk, mk, Gk, hk, ck, xk) {
+         if (xk !== Qk) {
+           var Hk = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw Hk.name = "Invariant Violation", Hk
```

#### 64. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L833` → after: `L1243-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1243-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1243-L1250) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L833)

```diff
-   39062: (EE, mE, XE) => {
+   7997: (kk, mk, Gk) => {
+     kk.exports = Gk(8002)()
+   },
+   8008: kk => {
+     kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   },
+   38751: () => {},
+   8058: (kk, mk, Gk) => {
```

#### 65. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L835-L836` → after: `L1252-L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1252-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1252-L1261) · [Before (L835-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L835-L836)

```diff
-       c: () => pE,
-       d: () => lE
+       b: () => Hk,
+       f: () => xk,
+       h: () => Qk,
+       i: () => Xk,
+       m: () => jk,
+       o: () => hk,
+       s: () => ck,
+       v: () => dk,
+       x: () => Zk,
+       z: () => Mk
```

#### 66. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L838-L848` → after: `L1263-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1263-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/144.js#L1263-L1429) · [Before (L838-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/144.js#L838-L848)

```diff
-     var uE = XE(2630),
-       OE = XE(1850);
-     async function pE(EE) {
-       return !0 === await OE.NotificationProvider.showPromptPopup({
-         title: EE,
-         confirmText: "general:yes",
-         cancelText: "general:no"
-       }).getResult()
-     }
-     async function lE(EE) {
-       return null === uE.gameBridge.latest("connectedGame").websocketUrl || pE(EE)
+     const Qk = 5;
+ 
+     function hk(kk) {
+       return kk === Qk
+     }
+ 
+     function ck(kk) {
+       return [...kk.features]
+     }
+     const xk = 262144,
+       Hk = 256,
+       Jk = 256;
+ 
+     function dk(kk) {
+       if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return "The pack has no files.";
+       const mk = [];
+ ... (151 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/145.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/145.js` (88 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977)

#### 1. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L2)

```diff
- export const ids = [145, 264];
+ export const ids = [145];
```

#### 2. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L4)

```diff
-   42256: (EE, mE, XE) => {
+   38753: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L6-L10` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L6-L7) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L6-L10)

```diff
-       d: () => oE,
-       g: () => HE,
-       k: () => bE,
-       l: () => PE,
-       p: () => yE
+       c: () => Mk,
+       e: () => ek
```

#### 4. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L12-L31` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L9-L17) · [Before (L12-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L12-L31)

```diff
-     var uE = XE(86),
-       OE = XE(105),
-       pE = XE(4019),
-       lE = XE(41795),
-       UE = XE(12680),
-       DE = XE(2630),
-       qE = XE(4950),
-       CE = XE(1726),
-       IE = XE(25),
-       cE = XE(452),
-       LE = XE(1401),
-       ME = XE(1979),
-       eE = XE(12689),
-       AE = (XE(41784), XE(1412));
-     const PE = Object.entries(pE.h),
-       oE = 3e4;
- ... (4 more removed lines; see GitHub link above)
+     var Qk = Gk(68),
+       hk = Gk(1757),
+       ck = Gk(1424),
+       xk = Gk(1922),
+       Hk = Gk(6471),
+       Jk = Gk(7932),
+       dk = Gk(1500),
+       Zk = Gk(1533),
+       jk = Gk(1322);
```

#### 5. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L34-L48` → after: `L20-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L20-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L20-L53) · [Before (L34-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L34-L48)

```diff
-       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE();
-       if ("all" === EE || DE.gameBridge.latest("connectedGame").replay) return PE.map((EE => {
-         let [mE] = EE;
-         return mE
-       }));
-       if (null === mE) return [];
-       const XE = new Set;
-       for (const pE of mE.ids) {
-         var uE, OE;
-         XE.add(null === (uE = mE.byId[pE]) || void 0 === uE || null === (OE = uE.cosmetics) || void 0 === OE ? void 0 : OE.profileEffect)
-       }
-       return PE.flatMap((EE => {
-         let [mE] = EE;
-         return XE.has(mE) ? [mE] : []
-       }))
+       let {
+         loading: mk,
+         schematics: Gk,
+         onSchematicPicked: Qk,
+         selectedSchematicIdList: hk = [],
+         disableAutoExport: Jk
+       } = kk;
+       const {
+         t: dk
+       } = (0, ck.F)();
+       return (0, jk.jsxs)("div", {
+         className: "SchematicList",
+         children: [mk && (0, jk.jsx)(xk.b, {}), !mk && 0 === Gk.length && (0, jk.jsx)("div", {
+           className: "NoSchematicsText",
+           children: dk("worldBuilder:noSavedSchematic")
+         }), !mk && Gk.map((kk => (0, jk.jsx)(Hk.c, {
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L52-L108` → after: `L57-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L57-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L57-L94) · [Before (L52-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L52-L108)

```diff
-       var mE;
-       const XE = JE(),
-         uE = TE(EE, XE).filter((EE => !(0, qE.m)((0, qE.e)(EE)))),
-         OE = null === XE ? void 0 : function(EE) {
-           var mE, XE, uE;
-           return null === EE.localId ? void 0 : null !== (mE = null === (XE = EE.byId[EE.localId]) || void 0 === XE || null === (uE = XE.cosmetics) || void 0 === uE ? void 0 : uE.profileEffect) && void 0 !== mE ? mE : void 0
-         }(XE),
-         pE = null !== (mE = uE.find((EE => EE === OE))) && void 0 !== mE ? mE : uE[0];
-       return void 0 === pE ? void 0 : PE.findIndex((EE => {
-         let [mE] = EE;
-         return mE === pE
-       }))
-     }
- 
-     function bE() {
-       const [EE, mE] = (0, uE.useState)(null), XE = (0, uE.useRef)((() => {})), OE = (0, UE.k)("chat effect", (EE => {
- ... (41 more removed lines; see GitHub link above)
+       let {
+         ownedSchematics: mk,
+         currentWorldSchematicId: Gk,
+         onClose: hk
+       } = kk;
+       const {
+         t: xk
+       } = (0, ck.F)(), [Hk, nk] = (0, Qk.useState)(null);
+       return (0, jk.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === Hk && (0, jk.jsxs)(jk.Fragment, {
+           children: [(0, jk.jsx)(Zk.d, {
+             role: "heading",
+             "aria-level": 1,
+             children: xk("worldBuilder:schematicList")
+           }), (0, jk.jsxs)("div", {
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L110-L145` → after: `L96-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L96-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L96-L100) · [Before (L110-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L110-L145)

```diff
-           QE = () => {
-             void 0 !== zE() ? (JE = !0, EE.whenIdle((XE => {
-               const uE = zE();
-               if (void 0 === uE) return XE(), void jE();
-               const {
-                 index: OE,
-                 why: pE
-               } = uE;
-               "menu" === pE && hE();
-               const lE = PE[OE][0],
-                 UE = performance.now();
-               mE(OE);
-               const DE = (0, qE.n)((0, qE.e)(lE));
-               EE.afterFrames((() => {
-                 mE(null), DE(), XE(), HE = !0, bE && (0, eE.b)(lE, performance.now() - UE, pE), QE()
-               }))
- ... (20 more removed lines; see GitHub link above)
+           onClose: () => {
+             nk(null), hk()
+           }
+         })]
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L150` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L105-L107) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L150)

```diff
-         index: mE
+         ownedSchematics: mk,
+         currentWorldSchematicId: Gk,
+         onClose: Qk
```

#### 9. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L152-L171` → after: `L109-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L109-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L109-L118) · [Before (L152-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L152-L171)

```diff
-       const XE = PE[mE];
-       if (void 0 === XE) return null;
-       const [, uE] = XE;
-       return (0, OE.createPortal)((0, AE.jsx)("div", {
-         className: "ChatMessages ChatEffectPrewarm",
-         "aria-hidden": !0,
-         children: (0, AE.jsxs)("div", {
-           className: "MessageWrapper ChatMsgSelectWrapper Still",
-           children: [(0, AE.jsx)(uE, {
-             className: "ChatMessageBackground",
-             simple: !0
-           }), (0, AE.jsx)("div", {
-             className: "TextFromServer",
-             children: (0, AE.jsx)("div", {
-               className: "IndividualText",
-               children: "Bloxd: gg"
- ... (4 more removed lines; see GitHub link above)
+       hk.NotificationProvider.showCustomPopup({
+         body: kk => (0, jk.jsx)(nk, {
+           ownedSchematics: mk,
+           currentWorldSchematicId: Gk,
+           onClose: kk
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: Qk,
+         unlockPointerKey: "schematicListPopup"
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L174` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L121) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L174)

```diff
-   41795: (EE, mE, XE) => {
+   7909: (kk, mk, Gk) => {
```

#### 11. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L176-L177` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L123) · [Before (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L176-L177)

```diff
-       e: () => jE,
-       h: () => zE
+       d: () => Mk
```

#### 12. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L179-L221` → after: `L125-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L125-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L125-L133) · [Before (L179-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L179-L221)

```diff
-     var uE = XE(86);
-     const OE = XE.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
-       pE = XE.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
-       lE = XE.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
-       UE = XE.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
-       DE = XE.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
-       qE = XE.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
-       CE = XE.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
-       IE = XE.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
-       cE = XE.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
-       LE = XE.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
-       ME = XE.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
-       eE = XE.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
-       AE = XE.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
-       PE = XE.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
-       oE = XE.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
- ... (27 more removed lines; see GitHub link above)
+     var Qk = Gk(1291),
+       hk = Gk.n(Qk),
+       ck = Gk(1807),
+       xk = Gk(1922),
+       Hk = Gk(5240),
+       Jk = Gk(822),
+       dk = Gk(5189),
+       Zk = Gk(6507),
+       jk = Gk(1322);
```

#### 13. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L223-L228` → after: `L135-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L135-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L135-L161) · [Before (L223-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L223-L228)

```diff
-     function zE() {
-       (0, uE.useEffect)((() => {
-         (0, hE.g)((() => {
-           for (const EE of Object.values(jE))(0, HE.m)(EE)
-         }))
-       }), [])
+     function Mk(kk) {
+       let {
+         game: mk
+       } = kk;
+       const Gk = (0, Jk.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Qk = (0, dk.c)(mk, Gk),
+         Mk = (0, Hk.e)(Qk),
+         nk = void 0 !== Mk.blurhash;
+       return (0, jk.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [Mk.isLoading && !nk && (0, jk.jsx)(xk.b, {
+           loaderType: "Secondary"
+         }), !Mk.failed && (null !== Mk.src || nk) && (0, jk.jsx)("div", {
+           className: hk()("SchematicImage", Zk.f, {
+             SchematicImageFadeIn: Mk.fadeIn && !nk
+           }),
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L231` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L164) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L231)

```diff
-   41734: (EE, mE, XE) => {
+   8039: (kk, mk, Gk) => {
```

#### 15. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L233` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L166) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L233)

```diff
-       b: () => YP
+       d: () => Uk
```

#### 16. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L235-L238` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L168-L169) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L235-L238)

```diff
-     XE(41732);
-     var uE = XE(2521),
-       OE = XE(86),
-       pE = XE(1392),
+     var Qk = Gk(68),
+       hk = Gk(1291),
```

#### 17. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L240-L309` → after: `L171-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L171-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L171-L180) · [Before (L240-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L240-L309)

```diff
-       UE = XE(3406),
-       DE = XE(1979),
-       qE = XE(2599),
-       CE = XE(1412);
- 
-     function IE() {
-       const EE = 2e3,
-         [mE, XE] = (0, OE.useState)(null),
-         [uE, pE] = (0, OE.useState)(null),
-         IE = (0, OE.useRef)(null);
-       (0, DE.c)("showBottomMessage", (mE => {
-         let {
-           message: XE,
-           timeoutLength: uE = EE,
-           type: OE,
-           raised: lE
- ... (54 more removed lines; see GitHub link above)
+       xk = Gk(7991),
+       Hk = Gk(1922),
+       Jk = Gk(1424),
+       dk = Gk(6147),
+       Zk = Gk(6296),
+       jk = Gk(1807),
+       Mk = Gk(6154),
+       nk = Gk(8048),
+       ek = Gk(8064),
+       Xk = Gk(1322);
```

#### 18. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L311-L323` → after: `L182-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L182-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L182-L189) · [Before (L311-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L311-L323)

```diff
-     function HE() {
-       return (0, CE.jsx)("svg", {
-         className: "TouchHand",
-         viewBox: "0 0 64 64",
-         "aria-hidden": !0,
-         children: (0, CE.jsx)("path", {
-           d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
-           strokeWidth: "3",
-           strokeLinejoin: "round"
-         })
-       })
-     }
-     const hE = (0, OE.memo)((function() {
+     function Uk(kk) {
+       let {
+         folderName: mk,
+         onTexturePackUpdated: hk,
+         disabled: Uk = !1,
+         maxFileSizeMb: gk,
+         packOwner: lk
+       } = kk;
```

#### 19. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L326-L335` → after: `L192-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L192-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L192-L203) · [Before (L326-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L326-L335)

```diff
-       } = (0, yE.F)(), mE = (0, PE.j)(), [XE, uE] = (0, OE.useState)((() => !TE.f.getItem(bE))), pE = (0, OE.useRef)(0);
-       if ((0, OE.useEffect)((() => {
-           if (!XE || mE) return;
-           TE.f.setItem(bE, !0);
-           const EE = performance.now(),
-             OE = setTimeout((() => {
-               uE(!1)
-             }), 9e3 - pE.current);
-           return () => {
-             clearTimeout(OE), pE.current += performance.now() - EE
+       } = (0, Jk.F)(), [qk, Ck] = (0, Qk.useState)(!1), [Rk, Pk] = (0, Qk.useState)(null), [Lk, ik] = (0, Qk.useState)(null), Ik = (0, Qk.useRef)(null);
+       async function Tk(kk) {
+         Ck(!0);
+         try {
+           const mk = await (0, dk.o)(kk);
+           if ("customGame" === lk && (0, Zk.h)(mk)) return void Pk(pk(Zk.b));
+           if (void 0 !== gk) {
+             const kk = JSON.stringify(mk).length / 1048576;
+             if (kk > gk) return void Pk(pk("customTexturePack:packTooBig", {
+               size: kk.toFixed(1),
+               max: gk
+             }))
```

#### 20. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L337-L356` → after: `L205-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L205-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L205-L278) · [Before (L337-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L337-L356)

```diff
-         }), [XE, mE]), !XE) return null;
-       const UE = [
-         ["Stick", EE("controls:touchCardMove")],
-         ["Swipe", EE("controls:touchCardLook")],
-         ["Hold", EE("controls:touchCardBreak")],
-         ["Jump", EE("controls:touchCardJump")]
-       ];
-       return (0, CE.jsx)("div", {
-         className: lE()("TouchControlsCard", {
-           Covered: mE
-         }),
-         children: UE.map((EE => {
-           let [mE, XE] = EE;
-           return (0, CE.jsxs)("div", {
-             className: "TouchCardTile",
-             children: [(0, CE.jsxs)("div", {
- ... (4 more removed lines; see GitHub link above)
+           Pk(null), ik(null), hk(mk), Ik.current = mk,
+             function(kk, mk) {
+               const Qk = kk.modelOverrides;
+               Qk && Gk.e(298).then((() => Gk(39384))).then((Gk => {
+                 let {
+                   packDisplayName: hk,
+                   refusedPackModels: ck,
+                   packModelSummary: xk
+                 } = Gk;
+                 const Hk = hk(kk.metaData);
+                 mk(xk(Hk, ck(Hk, Qk, !1)))
+               })).catch((kk => {
+                 console.error("Checking the texture pack's models failed:", kk)
+               }))
+             }(mk, (kk => {
+               Ik.current === mk && ik(kk)
+ ... (58 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L360-L361` → after: `L283-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L283-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L283-L300) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L360-L361)

```diff
-           }, mE)
-         }))
+           }), !qk && (uk || !mk) && (0, Xk.jsxs)(Xk.Fragment, {
+             children: [(0, Xk.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon",
+               children: (0, Xk.jsx)(jk.c, {
+                 name: "up-from-bracket"
+               })
+             }), (0, Xk.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions",
+               children: pk((0, ek.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+             })]
+           }), !qk && (0, Xk.jsx)(ek.b, {
+             disabled: Uk,
+             openFolderPicker: Dk,
+             onFiles: kk => {
+               Tk(kk)
+             }
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L363-L366` → after: `L302-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L302-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L302-L314) · [Before (L363-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L363-L366)

```diff
-     }));
-     var jE = XE(4989),
-       zE = XE(2391),
-       QE = XE(3993);
+     }
+   },
+   8064: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => Zk,
+       d: () => dk
+     });
+     var Qk = Gk(68),
+       hk = Gk(1913),
+       ck = Gk(1424),
+       xk = Gk(110),
+       Hk = Gk(6081),
+       Jk = Gk(1322);
```

#### 23. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L369-L371` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L317) · [Before (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L369-L371)

```diff
-       var EE;
-       const mE = null === (EE = document.querySelector(".JoystickZone")) || void 0 === EE ? void 0 : EE.getBoundingClientRect();
-       return mE && mE.width > 0 ? mE : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
+       return !(0, xk.isMobile)()
```

#### 24. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L501` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L322-L324) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L501)

```diff
-         goals: mE
+         disabled: mk,
+         openFolderPicker: Gk,
+         onFiles: xk
```

#### 25. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L505-L508` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L328) · [Before (L505-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L505-L508)

```diff
-       } = (0, yE.F)(), {
-         steps: uE,
-         current: OE
-       } = mE, pE = uE.filter((EE => EE.done)).length, UE = uE[OE];
+       } = (0, ck.F)(), jk = (0, Qk.useRef)(null);
```

#### 26. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L510-L537` → after: `L330-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L330-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L330-L351) · [Before (L510-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L510-L537)

```diff
-         className: lE()("StarterGoalsCard", {
-           AllDone: void 0 === UE
-         }),
-         children: [(0, CE.jsxs)("div", {
-           className: "StarterGoalsHeader",
-           children: [(0, CE.jsx)("span", {
-             children: XE("classicGame:starterGoalsTitle")
-           }), (0, CE.jsxs)("span", {
-             children: [pE, "/", uE.length]
-           })]
-         }), UE && (0, CE.jsxs)("div", {
-           className: "StarterGoalsStep",
-           children: [(0, CE.jsx)("div", {
-             className: "StarterGoalsIcon",
-             children: (0, CE.jsx)(RE.e, {
-               itemName: UE.icon,
- ... (12 more removed lines; see GitHub link above)
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, Jk.jsx)("input", {
+           ref: jk,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(kk) {
+             const mk = Array.from(kk.target.files);
+             kk.target.value = "", xk(mk)
+           }
+         }), dk() && (0, Jk.jsx)(hk.d, {
+           disabled: mk,
+           onClick: Gk,
+           children: Zk("general:chooseFolder")
+         }), (0, Jk.jsx)(hk.d, {
+ ... (6 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L540-L589` → after: `L354-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L354-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L354-L397) · [Before (L540-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L540-L589)

```diff
-     var fE = XE(1897);
-     const KE = (0, OE.memo)((function() {
-       return (0, jE.b)(), (0, CE.jsx)(gE, {})
-     }));
-     class gE extends OE.Component {
-       constructor(EE) {
-         super(EE), this.showQueue = [], this.slideDuration = 1, this.state = {
-           showQueue: [],
-           currState: null
-         }, this.currMessage = null, this.justShowed = !1
-       }
-       componentDidMount() {
-         this.sub = cE.n.subscribe("TopRightHelper", (EE => {
-           this.showQueue.push(EE), this.setState({
-             showQueue: this.showQueue
-           })
- ... (34 more removed lines; see GitHub link above)
+   },
+   8032: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => Xk,
+       g: () => Uk
+     });
+     var Qk = Gk(6147),
+       hk = Gk(3021),
+       ck = Gk(68),
+       xk = Gk(1291),
+       Hk = Gk.n(xk),
+       Jk = Gk(1500),
+       dk = Gk(1922),
+       Zk = Gk(6143),
+       jk = Gk(1757),
+       Mk = Gk(8039),
+ ... (28 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L592-L596` → after: `L401-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L401-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L401-L406) · [Before (L592-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L592-L596)

```diff
-         return pE ? (0, CE.jsxs)("div", {
-           className: "TopRightHelperBox",
-           style: {
-             ...mE
-           },
+       }
+       const Hk = Qk.e,
+         Jk = [Hk, ...Object.values(hk.o).filter((kk => kk !== Hk))];
+       return (0, ek.jsx)(ek.Fragment, {
+         children: (0, ek.jsxs)("div", {
+           className: "TexturePackCategory SettingsMenuRightInner",
```

#### 29. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L598-L611` → after: `L408-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L408-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L408-L419) · [Before (L598-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L598-L611)

```diff
-             className: "LeftSide",
-             style: XE,
-             children: (0, CE.jsx)(fE.d, {
-               name: this.currMessage.icon,
-               className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
-             })
-           }), (0, CE.jsx)("div", {
-             className: "RightSide",
-             style: uE,
-             children: (0, CE.jsx)("div", {
-               className: "HelperText",
-               style: OE,
-               children: this.currMessage.text
-             })
+             className: "TexturePackList",
+             children: Jk.map((kk => (0, ek.jsx)(Uk, {
+               id: kk,
+               isSelected: kk === Zk.b.getId(),
+               setSelected: xk
+             }, kk)))
+           }), Zk.b.getId() === hk.o.CUSTOM && (0, ek.jsx)(Mk.d, {
+             folderName: null !== (kk = Zk.b.getFromFolderName()) && void 0 !== kk ? kk : null,
+             onTexturePackUpdated: function(kk) {
+               Gk(kk)
+             },
+             packOwner: "player"
```

#### 30. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L613-L644` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L421) · [Before (L613-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L613-L644)

```diff
-         }) : null
-       }
-     }
-     var WE = XE(3951),
-       xE = XE(10063),
-       NE = XE(2853),
-       FE = XE(12726),
-       wE = XE(6489),
-       GE = XE(460),
-       vE = XE(452),
-       nE = XE(2785),
-       VE = XE(2682);
-     const YE = -2;
-     var kE = XE(38823),
-       rE = XE(1912);
-     const ZE = (EE, mE) => (null === EE || void 0 === EE ? void 0 : EE.idx) === mE ? EE.amount : null,
- ... (16 more removed lines; see GitHub link above)
+         })
```

#### 31. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L646` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L423) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L646)

```diff
-     };
+     }
```

#### 32. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L650-L687` → after: `L427-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L427-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L427-L430) · [Before (L650-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L650-L687)

```diff
-         idx: mE,
-         draggedInfo: XE,
-         specialItemInfo: uE,
-         craftFlyHoldbackInfo: OE,
-         ...pE
-       } = EE;
-       const lE = mE === YE ? uE : null;
-       return (0, CE.jsx)(Em, {
-         idx: mE,
-         draggedHeld: ZE(XE, mE),
-         specialHeld: ZE(uE, mE),
-         craftHeld: ZE(OE, mE),
-         specialName: null === lE || void 0 === lE ? void 0 : lE.name,
-         specialAmount: null === lE || void 0 === lE ? void 0 : lE.amount,
-         specialAttributes: null === lE || void 0 === lE ? void 0 : lE.attributes,
-         ...pE
- ... (22 more removed lines; see GitHub link above)
+         id: mk,
+         isSelected: Gk,
+         setSelected: xk,
+         disabled: Zk = !1
```

#### 33. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L689-L712` → after: `L432-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L432-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L432-L444) · [Before (L689-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L689-L712)

```diff
-       const hE = (0, VE.j)("inventory", (EE => OE === YE ? null : (0, kE.k)(EE, OE)));
-       let jE, zE, QE, SE;
-       if (OE === YE) void 0 !== ME && (jE = ME, QE = eE, SE = AE);
-       else if (hE) {
-         var iE;
-         jE = hE.name, zE = hE.icon, QE = null !== (iE = hE.amount) && void 0 !== iE ? iE : 0, SE = hE.attributes
-       }
-       const sE = null === (mE = SE) || void 0 === mE || null === (XE = mE.customAttributes) || void 0 === XE ? void 0 : XE.enchantmentTier,
-         BE = (0, nE.g)(SE),
-         {
-           displayedAmt: fE,
-           shown: KE
-         } = dE(QE, [qE, IE, cE]),
-         gE = jE && KE,
-         WE = void 0 !== oE && function(EE, mE) {
-           const {
- ... (8 more removed lines; see GitHub link above)
+       const [jk, Mk] = (0, ck.useState)(!0), [nk, Xk] = (0, ck.useState)(""), [Uk, gk] = (0, ck.useState)(""), [lk, pk] = (0, ck.useState)(""), qk = (0, ck.useRef)({});
+       return (0, ck.useEffect)((() => {
+         (0, Qk.l)(mk).then((kk => {
+           var mk;
+           kk && (qk.current = kk, Mk(!1), Xk(qk.current.metaData.name), gk(qk.current.metaData.author), pk(null !== (mk = qk.current.metaData.previewImage) && void 0 !== mk ? mk : ""))
+         })).catch((kk => {
+           console.warn(`Failed to fetch texture pack ${mk}`, kk)
+         }))
+       }), [mk]), (0, ek.jsxs)(Jk.c, {
+         level: 3,
+         "data-pad-focusable": !0,
+         "aria-disabled": Zk || void 0,
+         className: Hk()("TexturePack", {
```

#### 34. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L714-L715` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L446-L447) · [Before (L714-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L714-L715)

```diff
-           HotbarHighlighted: TE,
-           HoverDisabled: yE
+           Custom: mk === hk.o.CUSTOM,
+           Disabled: Zk
```

#### 35. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L717-L721` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L449-L450) · [Before (L717-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L717-L721)

```diff
-         onPointerEnter: () => {
-           null === pE || void 0 === pE || pE(!0)
-         },
-         onPointerLeave: () => {
-           null === pE || void 0 === pE || pE(!1)
+         onClick: () => {
+           jk || Zk || xk(qk.current)
```

#### 36. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L723-L736` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L452-L453) · [Before (L723-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L723-L736)

```diff
-         onPointerDown: UE,
-         onPointerUp: DE,
-         "data-inven-idx": OE,
-         children: [gE && (0, CE.jsx)(RE.e, {
-           itemName: null !== (uE = zE) && void 0 !== uE ? uE : jE,
-           amount: fE,
-           enchantmentTier: sE,
-           bar: BE
-         }), gE && HE && (0, CE.jsx)("div", {
-           className: "InvenItemNewDot"
-         }), bE && (0, CE.jsx)(aE, {
-           idx: OE
-         }), PE && !gE && (0, CE.jsx)("div", {
-           className: "InvenItemUnfilled",
+         children: [(0, ek.jsx)("div", {
+           className: "TexturePackBg",
```

#### 37. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L738` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L455) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L738)

```diff
-             backgroundImage: `url(${PE})`
+             backgroundImage: lk ? `url(${lk})` : void 0
```

#### 38. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L742-L744` → after: `L468-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L468-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L468-L484) · [Before (L742-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L742-L744)

```diff
-     }));
-     var mm = XE(12504),
-       Xm = XE(41747);
+     }
+   },
+   8048: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Hk,
+       e: () => xk,
+       i: () => ck
+     });
+     var Qk = Gk(8050);
+     const hk = [kk => kk.strict ? "strict" : "nonStrict", kk => kk.program];
+ 
+     function ck(kk, mk) {
+       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Qk = {};
+       for (const hk in Gk) Qk[hk] = `\0${hk}\0`;
+       return kk(mk, Qk).replace(/\0(\w+)\0/g, ((kk, mk) => Gk[mk]))
+ ... (1 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L747-L845` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L487) · [Before (L747-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L747-L845)

```diff
-       var mE, XE, uE, pE;
-       let {
-         slotIdx: UE
-       } = EE;
-       const IE = (0, VE.j)("hotbar", (EE => {
-           var mE;
-           return null !== (mE = EE.items[UE]) && void 0 !== mE ? mE : null
-         })),
-         cE = (0, VE.j)("hotbar", (EE => EE.ammo)),
-         [LE, ME] = (0, OE.useState)(!1),
-         eE = (0, OE.useRef)(null),
-         [AE, PE] = (0, OE.useState)(null),
-         [oE, TE] = (0, OE.useState)(null),
-         yE = (0, JE.d)("maxAuraLevel"),
-         bE = (0, wE.e)(),
-         HE = (0, WE.c)(),
- ... (83 more removed lines; see GitHub link above)
+       return null === kk.file ? null : kk.line > 0 ? `${kk.file}:${kk.line}` : kk.file
```

#### 40. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L848-L854` → after: `L490-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L490-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L490-L494) · [Before (L848-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L848-L854)

```diff
-     function lm(EE, mE) {
-       let XE = 0;
-       for (const uE of EE) "ingredient" !== uE.kind && uE.yC === mE && (XE += uE.amount);
-       return XE > 0 ? {
-         idx: mE,
-         amount: XE
-       } : null
+     function Hk(kk) {
+       const mk = new Map(kk.map((kk => [Jk(kk).join("."), kk])));
+       if (0 === mk.size) return [];
+       const Gk = Zk([...mk.values()]);
+       return 0 === Gk[0].length ? [] : Gk
```

#### 41. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L858-L905` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L498) · [Before (L858-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L858-L905)

```diff
-       var mE, XE;
-       let {
-         anim: uE,
-         onComplete: pE
-       } = EE;
-       const UE = null !== (mE = uE.delayMs) && void 0 !== mE ? mE : 0,
-         DE = null !== (XE = uE.durationMs) && void 0 !== XE ? XE : 350,
-         [qE, IE] = (0, OE.useState)(uE.from),
-         [cE, LE] = (0, OE.useState)(0 === UE),
-         [ME, eE] = (0, OE.useState)(!1),
-         AE = (0, OE.useRef)(!1);
-       return (0, OE.useEffect)((() => {
-         let EE, mE;
-         const XE = () => {
-             AE.current = !0, LE(!0), EE = requestAnimationFrame((() => {
-               mE = requestAnimationFrame((() => {
- ... (32 more removed lines; see GitHub link above)
+       return hk.map((mk => mk(kk)))
```

#### 42. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L907-L919` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L500) · [Before (L907-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L907-L919)

```diff
-     var Dm = XE(1394),
-       qm = XE(1401),
-       Cm = XE(756),
-       Im = XE(6445),
-       cm = XE(6448);
-     var Lm = XE(12841),
-       Mm = XE(4396),
-       em = XE(12816),
-       Am = XE(12833),
-       Pm = XE(12839);
-     var om = XE(12824),
-       Jm = XE(1433);
-     const Tm = "--touch-hotbar-moved-keys-reach";
+     const dk = hk.map((kk => new Set(Qk.f.map(kk)).size));
```

#### 43. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L922-L947` → after: `L503-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L503-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L503-L513) · [Before (L922-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L922-L947)

```diff
-       var mE, XE, uE;
-       const OE = EE.documentElement,
-         pE = OE.classList,
-         lE = null === (mE = EE.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === mE ? void 0 : mE.closest(".BottomMiddleElements"),
-         UE = EE.querySelector(".EntireInventoryWrapper"),
-         DE = null === UE || void 0 === UE ? void 0 : UE.querySelector(".Inventory");
-       if (!pE.contains("TouchHotbar") || !pE.contains("TouchHotbarKeysAbove") || !em.n.some((EE => pE.contains(EE))) || null === lE || void 0 === lE || !lE.classList.contains("TouchInventoryOpen") || !UE || !DE || !1 !== (null === (XE = EE.defaultView) || void 0 === XE || null == … [truncated]
-       const qE = OE.style.getPropertyValue(Tm);
-       OE.style.setProperty(Tm, "0px");
-       const CE = DE.getBoundingClientRect();
-       if (0 === CE.width) return void("" === qE ? OE.style.removeProperty(Tm) : OE.style.setProperty(Tm, qE));
-       const IE = Array.from(lE.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
-         cE = IE.filter((EE => EE.hasAttribute("data-pressing"))).map((EE => {
-           const mE = EE.style.transform;
-           return EE.style.transform = "none", {
-             key: EE,
- ... (10 more removed lines; see GitHub link above)
+       const mk = hk.map((mk => new Set(kk.map(mk)))),
+         Gk = mk.reduce(((kk, mk) => kk * mk.size), 1),
+         Qk = mk.every(((kk, mk) => 1 === kk.size || kk.size === dk[mk]));
+       if (Gk === kk.length && Qk) return [hk.filter(((kk, Gk) => 1 === mk[Gk].size)).map((mk => mk(kk[0])))];
+       let ck = null;
+       for (let xk = 0; xk < hk.length; xk++) {
+         if (1 === mk[xk].size) continue;
+         const Gk = jk(kk, hk[xk]).flatMap(Zk);
+         (null === ck || Gk.length < ck.length) && (ck = Gk)
+       }
+       return ck
```

#### 44. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L973-L975` → after: `L516-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L516-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L516-L523) · [Before (L973-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L973-L975)

```diff
-     function Bm() {
-       var EE, mE;
-       return null !== (EE = null === (mE = Rm) || void 0 === mE ? void 0 : mE.state) && void 0 !== EE ? EE : null
+     function jk(kk, mk) {
+       const Gk = new Map;
+       for (const hk of kk) {
+         var Qk;
+         const kk = mk(hk);
+         Gk.set(kk, [...null !== (Qk = Gk.get(kk)) && void 0 !== Qk ? Qk : [], hk])
+       }
+       return [...Gk.values()]
```

#### 45. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L979-L1060` → after: `L549-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L549-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L549-L569) · [Before (L979-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L979-L1060)

```diff
-       const mE = function(EE) {
-           return sm.flatMap((mE => {
-             if ("draggedInfo" !== mE && "specialItemInfo" !== mE) return [EE[mE]];
-             const XE = EE[mE];
-             return [XE, ...im.map((EE => null === XE || void 0 === XE ? void 0 : XE[EE]))]
-           }))
-         }(EE),
-         XE = null === Rm || (uE = Rm.key, OE = mE, !uE.every(((EE, mE) => Object.is(EE, OE[mE]))));
-       var uE, OE;
-       Rm = {
-         state: EE,
-         key: mE
-       }, XE && cE.n.DI("inventoryDraggedItemUpdated", EE)
-     }
- 
-     function Km() {
- ... (66 more removed lines; see GitHub link above)
+       let {
+         onFilePicked: mk
+       } = kk;
+       const {
+         t: Gk
+       } = (0, Xk.F)(), [Qk, hk] = (0, jk.useState)(null), {
+         getRootProps: ck,
+         getInputProps: xk,
+         isDragActive: Hk
+       } = (0, Jk.d)({
+         onDrop: kk => {
+           kk.length > 0 && hk(kk[0])
+         },
+         useFsAccessApi: !1
+       }), dk = Qk && Qk.size > 1024 * ek.Ec;
+       return (0, pk.jsxs)("div", {
+ ... (5 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1071-L1084` → after: `L572-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L572-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L572-L583) · [Before (L1071-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1071-L1084)

```diff
-           children: [(0, CE.jsxs)("div", {
-             className: lE()("HotBar", {
-               HoverDisabled: QE
-             }),
-             children: [pE && (0, CE.jsx)(Wm, {
-               useFullInventory: XE,
-               inventoryOpen: ME,
-               bagHidden: eE
-             }), !pE && (0, CE.jsxs)(CE.Fragment, {
-               children: [(0, CE.jsx)("div", {
-                 className: "HotBarEndRoom"
-               }), (0, CE.jsx)("div", {
-                 className: "HotBarFiller"
-               })]
+           children: [(0, pk.jsx)("input", {
+             ...xk({
+               accept: ".bloxdschem"
+             })
+           }), !Hk && Qk ? (0, pk.jsxs)(pk.Fragment, {
+             children: [(0, pk.jsx)("div", {
+               className: Zk()("SchematicUploadIcon", "Active", {
+                 TooBig: dk
+               }),
+               children: (0, pk.jsx)(Uk.c, {
+                 name: "file-lines"
+               })
```

#### 47. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1086-L1119` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L585-L586) · [Before (L1086-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1086-L1119)

```diff
-               className: "HotBarGameItemsContainer",
-               children: new Array(10).fill(0).map(((EE, mE) => (0, CE.jsx)(tE, {
-                 idx: mE,
-                 draggedInfo: RE,
-                 specialItemInfo: BE,
-                 craftFlyHoldbackInfo: lm(NE, mE),
-                 setHovered: fE(mE),
-                 pointerDown: KE(mE),
-                 pointerUp: gE(mE),
-                 variation: sE,
-                 isSelected: mE === HE,
-                 hotbarHighlighted: !0 === (null === uE || void 0 === uE ? void 0 : uE.includes(mE)),
-                 hoverDisabled: QE,
-                 showNumber: TE && !pE
-               }, mE)))
-             }), !pE && (0, CE.jsxs)(CE.Fragment, {
- ... (18 more removed lines; see GitHub link above)
+               className: "SchematicUploadInstructions Active",
+               children: Qk.name
```

#### 48. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1121-L1261` → after: `L588-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L588-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L588-L592) · [Before (L1121-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1121-L1261)

```diff
-           }), (0, CE.jsx)(um, {
-             slotIdx: HE
-           })]
-         })
-       })),
-       Wm = (0, OE.memo)((function(EE) {
-         let {
-           useFullInventory: mE,
-           inventoryOpen: XE,
-           bagHidden: uE
-         } = EE;
-         const pE = (0, JE.d)("maxAuraLevel"),
-           UE = (0, OE.useRef)(null),
-           DE = (0, wE.h)(),
-           qE = (0, FE.b)() && !DE;
-         return function(EE, mE, XE) {
- ... (125 more removed lines; see GitHub link above)
+           }) : (0, pk.jsxs)(pk.Fragment, {
+             children: [(0, pk.jsx)("div", {
+               className: "SchematicUploadIcon",
+               children: (0, pk.jsx)(Uk.c, {
+                 name: "up-from-bracket"
```

#### 49. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1264-L1297` → after: `L598-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L598-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L598-L610) · [Before (L1264-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1264-L1297)

```diff
-           })
-       })),
-       xm = (0, OE.memo)((function(EE) {
-         var mE, XE;
-         let {
-           touchKey: uE = !1,
-           holdingItem: OE = !1
-         } = EE;
-         const pE = (0, FE.b)(),
-           UE = (0, wE.h)(),
-           DE = (0, Hm.f)(),
-           qE = uE && null !== (mE = null === DE || void 0 === DE ? void 0 : DE.opens) && void 0 !== mE ? mE : null;
-         return (0, CE.jsx)("div", {
-           className: uE ? lE()("TouchInventoryKey ShopKey", {
-             Hidden: !pE || UE,
-             ShopKeyGlow: null !== qE
- ... (18 more removed lines; see GitHub link above)
+           })]
+         }), (0, pk.jsx)(nk.k, {
+           disabled: dk || !Qk,
+           className: "SchematicUploadButton",
+           onClick: () => {
+             !dk && Qk && mk(Qk)
+           },
+           children: dk ? Gk("worldBuilder:fileTooBig", {
+             maxSizeKb: ek.Ec
+           }) : Gk("worldBuilder:upload")
+         })]
+       })
+     }
```

#### 50. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1301` → after: `L614-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L614-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L614-L617) · [Before (L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1301)

```diff
-         player: mE
+         ownedSchematics: mk,
+         onClose: Gk,
+         onChosenPreset: Qk,
+         onChosenFile: hk
```

#### 51. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1303` → after: `L619-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L619-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L619-L658) · [Before (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1303)

```diff
-       return mE.some((EE => null !== EE && GE.zc.includes(EE.name)))
+       const {
+         t: ck
+       } = (0, Xk.F)();
+       return (0, pk.jsxs)(pk.Fragment, {
+         children: [(0, pk.jsx)(lk.d, {
+           role: "heading",
+           "aria-level": 1,
+           children: ck("worldBuilder:loadSchematic")
+         }), (0, pk.jsxs)("div", {
+           className: "SchematicPopupBody",
+           children: [(0, pk.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: ck("worldBuilder:chooseOneOfYourSchematics")
+           }), (0, pk.jsx)(gk.c, {
+             level: 2,
+             className: "SchematicPopupSchematicListContainer",
+ ... (24 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1307-L1309` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L666) · [Before (L1307-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1307-L1309)

```diff
-       EE.creative || TE.f.getItem("LogInInventoryRedDotTutorialComplete") || (Nm(EE) ? (cE.n.DI("RedDotOpenInventoryIcon", !0), cE.n.DI("TouchTutorialOpenInventoryIcon", !0)) : (cE.n.DI("RedDotOpenInventoryIcon", !1), cE.n.DI("TouchTutorialOpenInventoryIcon", !1)))
-     }
-     const wm = (0, OE.memo)((function(EE) {
+       var mk;
```

#### 53. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1311` → after: `L668-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L668-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L668-L672) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1311)

```diff
-         touchKey: mE = !1
+         ownedSchematics: Gk,
+         onClose: Qk,
+         onChosenEdit: hk,
+         onChosenNew: ck,
+         onChosenDownload: xk
```

#### 54. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1313-L1343` → after: `L674-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L674-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L674-L729) · [Before (L1313-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1313-L1343)

```diff
-       return (0, OE.useEffect)((() => {
-         (0, wE.d)() || Fm(LE.gameBridge.latest("inventory"))
-       }), []), (0, VE.e)("inventory", (EE => {
-         (0, wE.d)() || Fm(EE)
-       })), (0, DE.c)("appManagerUpdated|menuStack", (EE => {
-         "inventory" === (0, qm.u)(EE) && !(0, wE.d)() && Nm(LE.gameBridge.latest("inventory")) && (TE.f.setItem("LogInInventoryRedDotTutorialComplete", !0), cE.n.DI("RedDotOpenInventoryIcon", !1), cE.n.DI("TouchTutorialOpenInventoryIcon", !1))
-       })), mE ? (0, CE.jsx)(NE.c, {
-         icon: "backpack",
-         noaAction: "OpenInventory",
-         touchPressOn: "pointerdown",
-         onClick: () => {
-           Dm.f.toggleDialog("inventory")
-         },
-         showRedDotPubSubId: "RedDotOpenInventoryIcon",
-         showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
-         touchIconPosition: "topleft"
- ... (15 more removed lines; see GitHub link above)
+       const {
+         t: Jk
+       } = (0, Xk.F)(), [dk, Zk] = (0, jk.useState)("choose"), [Mk, ek] = (0, jk.useState)(null), [Uk, qk] = (0, jk.useState)(null);
+       return (0, pk.jsxs)(pk.Fragment, {
+         children: [(0, pk.jsx)(lk.d, {
+           role: "heading",
+           "aria-level": 1,
+           children: Jk("worldBuilder:saveSchematic")
+         }), (0, pk.jsxs)("div", {
+           className: "SchematicPopupBody",
+           children: ["choose" === dk && (0, pk.jsxs)(pk.Fragment, {
+             children: [(0, pk.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: Jk("worldBuilder:overwriteOneOfYourSchematics")
+             }), (0, pk.jsx)(gk.c, {
+               level: 2,
+ ... (40 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1375-L1494` → after: `L734-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L734-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L734-L740) · [Before (L1375-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1375-L1494)

```diff
-       return Math.min(1, Math.max(0, EE))
-     }
- 
-     function rm(EE, mE, XE) {
-       const uE = (1 - Math.abs(2 * XE - 1)) * mE,
-         OE = uE * (1 - Math.abs(EE / 60 % 2 - 1)),
-         pE = XE - uE / 2;
-       let lE;
-       return lE = EE < 60 ? [uE, OE, 0] : EE < 120 ? [OE, uE, 0] : EE < 180 ? [0, uE, OE] : EE < 240 ? [0, OE, uE] : EE < 300 ? [OE, 0, uE] : [uE, 0, OE], "#" + lE.map((EE => function(EE) {
-         return Math.round(255 * EE).toString(16).padStart(2, "0")
-       }(EE + pE))).join("")
-     }
-     var Zm = XE(4260),
-       dm = XE(38792),
-       am = XE(38795);
- 
- ... (104 more removed lines; see GitHub link above)
+       let {
+         type: mk,
+         prepopName: Gk,
+         ownedSchematics: Qk,
+         onSubmit: hk,
+         onBack: ck
+       } = kk;
```

#### 56. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1497-L1521` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L743) · [Before (L1497-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1497-L1521)

```diff
-       } = (0, yE.F)(), [mE, XE] = (0, OE.useState)(!1), [uE, pE] = (0, OE.useState)(0), [UE, DE] = (0, OE.useState)(null), qE = (0, OE.useRef)(null), IE = (0, OE.useRef)(null), cE = (0, JX.q)(), LE = (0, JX.m)();
-       (0, OE.useEffect)((() => {
-         if (!mE) return;
-         const EE = EE => {
-           var mE;
-           EE.target instanceof Node && null !== (mE = qE.current) && void 0 !== mE && mE.contains(EE.target) || XE(!1)
-         };
-         return document.addEventListener("pointerdown", EE, {
-           capture: !0,
-           passive: !0
-         }), () => {
-           document.removeEventListener("pointerdown", EE, {
-             capture: !0
-           })
-         }
-       }), [mE]), (0, OE.useEffect)((() => {
- ... (9 more removed lines; see GitHub link above)
+       } = (0, Xk.F)(), [Hk, Jk] = (0, jk.useState)(""), [dk, Mk] = (0, jk.useState)(""), [ek, Uk] = (0, jk.useState)(null), [gk, lk] = (0, jk.useState)(!0), qk = kk => {
```

#### 57. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1523-L1544` → after: `L745-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L745-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L745-L748) · [Before (L1523-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1523-L1544)

```diff
-         const XE = IE.current,
-           uE = qE.current;
-         if (!mE || !XE || !uE) return void DE(null);
-         const OE = () => {
-           const EE = uE.getBoundingClientRect(),
-             mE = window.innerWidth - 8 - EE.left;
-           XE.style.maxWidth = `${mE>=256?mE:window.innerWidth-16}px`;
-           const OE = Math.max(8, Math.min(EE.left, window.innerWidth - 8 - XE.offsetWidth));
-           DE({
-             above: EE.bottom + XE.offsetHeight + 8 > window.innerHeight && EE.top > window.innerHeight - EE.bottom,
-             shiftPx: OE - EE.left
-           })
-         };
-         OE();
-         const pE = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(OE);
-         null === pE || void 0 === pE || pE.observe(null !== (EE = uE.closest(".Chat")) && void 0 !== EE ? EE : uE);
- ... (6 more removed lines; see GitHub link above)
+         kk = null !== (hk = kk) && void 0 !== hk ? hk : Hk;
+         const ck = (0, ik.$)(kk, "new" === mk || "existing" === mk && kk !== Gk);
+         return ck ? (Uk(xk(ck.translationKey, ck.params)), !1) : "new" === mk && Qk.find((mk => mk.name === kk)) ? (Uk(xk("worldBuilder:schematicAlreadyExists")), !1) : (Uk(null), !0)
+       };
```

#### 58. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1546-L1551` → after: `L750-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L750-L756) · [Before (L1546-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1546-L1551)

```diff
-         ref: qE,
-         className: "QuickChat",
-         children: [(0, CE.jsx)("button", {
-           type: "button",
-           className: lE()("QuickChatIconWrapper SmallTextLight", {
-             Open: mE
+         className: "SaveSchematicWindow",
+         children: [(0, pk.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: xk("general:name")
+         }), (0, pk.jsx)(Pk.d, {
+           className: Zk()("SaveSchematicName", {
+             Error: ek
```

#### 59. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1553-L1565` → after: `L758-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L758-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L758-L766) · [Before (L1553-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1553-L1565)

```diff
-           "aria-label": EE("touchKeys:quickChat"),
-           "aria-expanded": mE,
-           ...(0, cX.c)((() => {
-             XE(!mE), pE(TX.j.nextClaimMs())
-           }), "pointerup"),
-           children: (0, CE.jsx)(fE.d, {
-             name: "message-lines",
-             className: "QuickChatIcon"
-           })
-         }), mE && (0, CE.jsx)("div", {
-           ref: IE,
-           className: lE()("QuickChatMenu", {
-             Above: null === UE || void 0 === UE ? void 0 : UE.above
+           forcedText: Gk,
+           onValueChange: kk => {
+             Jk(kk), qk(kk)
+           },
+           placeholderText: xk("worldBuilder:schematicNamePlaceholder"),
+           maxLength: ik.U
+         }), (0, pk.jsx)("h2", {
+           className: Zk()("SaveSchematicError", {
+             Hidden: !ek
```

#### 60. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1567-L1587` → after: `L768-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L768-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L768-L812) · [Before (L1567-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1567-L1587)

```diff
-           style: {
-             left: (null === UE || void 0 === UE ? void 0 : UE.shiftPx) || void 0
-           },
-           role: "menu",
-           children: cE.map(((EE, mE) => (0, CE.jsx)("button", {
-             type: "button",
-             role: "menuitem",
-             className: lE()("QuickChatPhrase SmallTextLight", {
-               Waiting: ME
-             }),
-             "data-replay-mask-text": void 0 !== LE[TX.g[mE]] || void 0,
-             "aria-disabled": ME,
-             ...(0, cX.c)((() => {
-               var mE;
-               TX.j.claim(performance.now()) ? (XE(!1), null === (mE = (0, lX.c)()) || void 0 === mE || mE.sendLine(EE)) : pE(TX.j.nextClaimMs())
-             }), "pointerup"),
- ... (5 more removed lines; see GitHub link above)
+           children: ek
+         }), (0, pk.jsx)("h2", {
+           className: Zk()("SchematicPopupSubtitle", {
+             Hidden: "file" === mk
+           }),
+           children: xk("general:description")
+         }), (0, pk.jsx)(Pk.d, {
+           className: Zk()("SaveSchematicDescription", {
+             Hidden: "file" === mk
+           }),
+           onValueChange: Mk,
+           placeholderText: xk("worldBuilder:schematicDescriptionPlaceholder"),
+           maxLength: ik.Q,
+           useTextarea: !0
+         }), (0, pk.jsxs)("div", {
+           className: Zk()("SaveSchematicCheckboxContainer", {
+ ... (29 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1591-L1598` → after: `L816-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L816-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L816-L859) · [Before (L1591-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1591-L1598)

```diff
-     var HX = XE(38548),
-       hX = XE(41795),
-       jX = XE(4241),
-       zX = XE(39014),
-       QX = XE(105);
-     var SX = XE(39006);
-     const iX = XE(41910),
-       sX = ["enter", "t", "/"];
+     var vk = Gk(1958),
+       Sk = Gk(1480),
+       uk = Gk(1362);
+     async function Dk(kk) {
+       var mk;
+       let Gk;
+       try {
+         const mk = await uk.userContextManager.getCurrentUserContext();
+         Gk = await vk.b.makeSocialApiRequest("/social/get-custom-game-live-counts", mk, {
+           schematicId: kk
+         })
+       } catch (ck) {
+         return console.warn("Couldn't count a custom game's players before saving over it", ck), !0
+       }
+       if (!((null === (mk = Gk) || void 0 === mk ? void 0 : mk.players) >= 1)) return !0;
+       const Qk = function(kk) {
+ ... (28 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1600-L1607` → after: `L861-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L861-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L861-L865) · [Before (L1600-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1600-L1607)

```diff
-     function RX() {
-       var EE, mE;
-       (0, DX.b)();
-       const XE = null !== (EE = null === (mE = (0, nm.h)()) || void 0 === mE ? void 0 : mE.getBoundButton("keyboardChannel")) && void 0 !== EE ? EE : null;
-       return XE ? (0, CE.jsx)(UX.e, {
-         className: "ChatInputChannelGlyph",
-         glyph: XE
-       }) : null
+     function Kk(kk) {
+       ak.gameBridge.send("sendChatMessage", {
+         ej: `//export ${kk}`,
+         channelName: null
+       })
```

#### 63. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1610-L1662` → after: `L868-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L868-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L868-L880) · [Before (L1610-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1610-L1662)

```diff
-     function BX() {
-       const {
-         t: EE
-       } = (0, yE.F)(), {
-         isTouchScreen: mE,
-         isChatFoldedByPostMatch: XE,
-         isUiHiddenByPostMatch: uE,
-         isUiHiddenByCamera: pE
-       } = (0, oE.m)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), UE = (0, SX.d)("experimentalNewHud"), IE = UE && mE && !uE && !XE, cE = (0, Sm.e)(), ME = mE && cE, AE = (0, rE.w)(), [PE, JE] = (0, OE.useState)(!1), TE = (0, OE.use … [truncated]
-         bE.current = EE, JE(EE)
-       }, hE = (0, OE.useRef)(null), jE = function(EE) {
-         const [mE, XE] = (0, OE.useState)(!1);
-         return (0, OE.useLayoutEffect)((() => {
-           var mE;
-           const uE = null === (mE = EE.current) || void 0 === mE ? void 0 : mE.closest(".InGameUi");
-           if (!uE) return;
- ... (37 more removed lines; see GitHub link above)
+     function bk(kk, mk) {
+       if ("devDownloadJson" !== kk) ! function(kk, mk) {
+         const Gk = wk.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, xk.c)().websocketUrl);
+         let Jk = !1;
+         const dk = async (kk, mk) => {
+           if (Jk) return;
+           Jk = !0;
+           const {
+             gameNameWithVariation: Qk,
+             lobbyName: hk
+           } = (0, xk.c)(), Hk = {
+             gameNameWithVariation: Qk,
+             lobbyName: hk
```

#### 64. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1664-L1736` → after: `L882-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L882-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L882-L927) · [Before (L1664-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1664-L1736)

```diff
-         return EE.addEventListener("touchstart", XE, {
-           passive: !0
-         }), EE.addEventListener("touchmove", uE, {
-           passive: !1
-         }), () => {
-           EE.removeEventListener("touchstart", XE), EE.removeEventListener("touchmove", uE)
-         }
-       }), [KE]);
-       const [gE, WE] = (0, OE.useState)(!1), [xE, NE] = (0, OE.useState)(!1), FE = (0, OE.useRef)(gE), wE = (0, OE.useRef)(null), vE = (0, OE.useRef)(!1), nE = (0, OE.useRef)(!0), VE = (0, OE.useRef)(null), YE = (0, OE.useRef)(null), kE = (0, OE.useRef)(null), ZE = (0, OE.useRef) … [truncated]
-       ZE.current = mm;
-       const dE = (0, eE.h)();
- 
-       function aE() {
-         HE(!0), kE.current.style.display = "flex", (0, uX.isIOS)() && YE.current.focus()
-       }
- 
- ... (57 more removed lines; see GitHub link above)
+           return await (0, uk.postJsonWithMetricsCookiesAndJsonResponse)(`${Gk}/schematic/${kk}`, ck.l[kk].toBuffer({
+             ...Hk,
+             ...mk
+           }), {
+             retries: 1
+           })
+         };
+         if ("Plugin|WorldBuilder|SaveSchematic" === kk) {
+           let kk = !1;
+           ! function(kk) {
+             let {
+               ownedSchematics: mk,
+               onChosenDownload: Gk,
+               onChosenEdit: Qk,
+               onChosenNew: hk,
+               onClose: ck
+ ... (30 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1738-L1739` → after: `L929-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L929-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L929-L931) · [Before (L1738-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1738-L1739)

```diff
-             OE = EE => {
-               EE.preventDefault()
+             onClose: () => {
+               if (kk) return;
+               dk("cancel", {})
```

#### 66. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1741-L1776` → after: `L933-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L933-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L933-L943) · [Before (L1741-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1741-L1776)

```diff
-             pE = () => {
-               (0, uX.isMobile)() || (document.pointerLockElement ? document.addEventListener("wheel", OE, {
-                 capture: !0,
-                 passive: !1
-               }) : document.removeEventListener("wheel", OE, {
-                 capture: !0
-               })), document.pointerLockElement ? (bE.current && HE(!1), NE(!0), vE.current = !1, FE.current && Em(!1), Om()) : NE(!1)
-             };
-           BE.current.addEventListener("scroll", (() => {
-             nE.current = Math.abs(BE.current.scrollTop) < 1
-           }), {
-             passive: !0
-           }), BE.current.addEventListener("pointermove", (EE => {
-             "touch" === EE.pointerType || vE.current || document.pointerLockElement || (vE.current = !0, clearTimeout(wE.current))
-           })), BE.current.addEventListener("pointerleave", (EE => {
-             "touch" !== EE.pointerType && (vE.current = !1, FE.current && uE())
- ... (20 more removed lines; see GitHub link above)
+             onChosenEdit: (mk, Gk, Qk, hk) => {
+               const ck = {
+                 schematicId: mk,
+                 name: Gk,
+                 description: Qk,
+                 includeLobbyCode: hk
+               };
+               kk = !0, Dk(mk).then((kk => {
+                 if (kk) dk("save-to-profile", ck);
+                 else {
+                   dk("cancel", {})
```

#### 67. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1778-L1829` → after: `L945-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L945-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L945-L988) · [Before (L1778-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1778-L1829)

```diff
-                 if ([...sX, "esc"].includes(mX()(EE)))
-                   if ("esc" !== mX()(EE)) {
-                     if (!TE.current || "/" !== mX()(EE)) {
-                       if ("t" === mX()(EE)) {
-                         if (TE.current) return void EE.stopPropagation();
-                         EE.preventDefault()
-                       }
-                       TE.current && "" !== YE.current.value && ZE.current(), EE.repeat || (TE.current || "/" === mX()(EE) && (YE.current.value = "/", EE.preventDefault()), HE(!TE.current))
-                     }
-                   } else TE.current && (HE(!1), EE.stopPropagation());
-                 else TE.current && EE.stopPropagation()
-               } else sX.includes(mX()(EE)) && !(0, pX.K)() && (EE.preventDefault(), EE.stopPropagation(), (0, pX.h)(EE))
-           };
-           document.addEventListener("keydown", lE, {
-             capture: !0
-           });
- ... (36 more removed lines; see GitHub link above)
+               }))
+             },
+             onChosenNew: (kk, mk, Gk) => {
+               dk("save-to-profile", {
+                 schematicId: null,
+                 name: kk,
+                 description: mk,
+                 includeLobbyCode: Gk
+               })
+             }
+           })
+         } else if ("Plugin|WorldBuilder|LoadSchematic" === kk) ! function(kk) {
+           let {
+             ownedSchematics: mk,
+             onChosenFile: Gk,
+             onChosenPreset: Qk,
+ ... (28 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1831-L1832` → after: `L990-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L990-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L990-L993) · [Before (L1831-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1831-L1832)

```diff
-           sendLine: EE => {
-             Xm(EE), tE()
+           onChosenPreset: kk => {
+             dk("load-from-profile", {
+               schematicId: kk
+             })
```

#### 69. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1834-L1835` → after: `L995-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L995-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L995-L996) · [Before (L1834-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1834-L1835)

```diff
-           selectNextChannel: () => {
-             qX.b.selectNextChannel()
+           onClose: () => {
+             dk("cancel", {})
```

#### 70. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1837-L1839` → after: `L998-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L998-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L998-L1006) · [Before (L1837-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1837-L1839)

```diff
-         }), (0, OE.useEffect)((() => ((0, HX.x)(aE), () => {
-           (0, HX.x)(null)
-         })), []), (0, OE.useEffect)((() => {
+         });
+         else if ("Plugin|WorldBuilder|ListSchematics" === kk)(0, Hk.e)({
+           ownedSchematics: Array.isArray(mk) ? mk : mk.schematics,
+           currentWorldSchematicId: Array.isArray(mk) ? null : mk.currentWorldSchematicId,
+           onClose: () => {
+             dk("cancel", {})
+           }
+         });
+         else if ("Plugin|WorldBuilder|ExportWorld" === kk) {
```

#### 71. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1841-L1856` → after: `L1008-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1008-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/145.js#L1008-L1014) · [Before (L1841-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/145.js#L1841-L1856)

```diff
-           (TE.current = PE, YE.current) && (PE ? (sE.current = 0, YE.current.focus()) : (YE.current.blur(), null === (EE = VE.current) || void 0 === EE || EE.call(VE)))
-         }), [PE]),
-         function(EE, mE) {
-           (0, OE.useLayoutEffect)((() => {
-             if (!mE) return;
-             eX.c.hold(), oX.keyboardUp();
-             const XE = EE.current.closest(".InGameHeaderAndChat"),
-               uE = (0, AX.e)((EE => {
-                 let {
-                   top: mE,
-                   height: uE
-                 } = EE;
-                 XE.style.setProperty("--keyboard-top", `${mE+uE}px`)
-               }));
-             return () => {
-               uE(), XE.style.removeProperty("--keyboard-top"), eX.c.release(), oX.keyboardDown()
+           const kk = null !== (Zk = mk.schematic) && void 0 !== Zk ? Zk : mk;
+           (0, Rk.n)({
+             schematic: kk,
+             inSourceWorld: kk.schematicId === mk.currentWorldSchematicId,
+             presetGameCategory: (0, Yk.k)(),
+             onClose: () => {
+               dk("cancel", {})
```
