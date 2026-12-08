# Changed — Bundle Modifications Report (Part 021 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `21 / 82` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 19. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L642` → after: `L476-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L476-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L476-L486) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L642)

```diff
-       return Px[Math.max(1, Math.min(xx, Px.length)) - 1]
+       const JP = [AP.k.ArmourAtlas, AP.k.LifeformAtlas, AP.k.GroupAtlas, AP.k.BlockImage, AP.k.Particle];
+       PP.reload(JP, (PP => {
+         switch (PP.kind) {
+           case AP.k.Particle:
+             return PP.index === AP.o.Item;
+           case AP.k.LifeformAtlas:
+             return PP.word !== IP;
+           default:
+             return !0
+         }
+       }))
```

#### 20. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L645-L649` → after: `L498-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L498-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L498-L501) · [Before (L645-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L645-L649)

```diff
-     function vx(xx, px) {
-       return xx < px ? function(xx) {
-         var px;
-         return null !== (px = Px[xx]) && void 0 !== px ? px : null
-       }(xx) : null
+     function fP() {
+       lP((() => {
+         window.location.reload()
+       }))
```

#### 21. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L653-L655` → after: `L504-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L504-L505) · [Before (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L653-L655)

```diff
-     function Yx(xx) {
-       var px;
-       return null !== (px = xx.baf2CoreOpen) && void 0 !== px ? px : Ux
+     function sP() {
+       return new Promise((() => {}))
```

#### 22. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L660` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L509-L511) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L660)

```diff
-       return qx.includes(xx)
+       lP((() => {
+         window.location.replace(PP(window.location.href))
+       }))
```

#### 23. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L667-L668` → after: `L515-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L515-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L515-L522) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L667-L668)

```diff
-       var px;
-       return null !== (px = ox[xx]) && void 0 !== px ? px : ["Workbench"]
+       Promise.resolve().then((() => RP(127))).then((JP => {
+         let {
+           currentUrl: RP
+         } = JP;
+         SP((() => RP.mergeSearchParamsInto(PP)))
+       }), (() => {
+         SP((() => PP))
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L672` → after: `L526-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L526-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L526-L556) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L672)

```diff
-       return Lx(xx)[0]
+       null !== window.onbeforeunload ? Promise.resolve().then((() => RP(2160))).then((JP => {
+         let {
+           prepareForUnloadWithoutConfirmation: RP
+         } = JP;
+         try {
+           RP()
+         } catch (AP) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", AP), window.onbeforeunload = null
+         }
+         PP()
+       }), (() => {
+         window.onbeforeunload = null, PP()
+       })) : PP()
+     }
+   },
+   45222: (PP, JP, RP) => {
+ ... (15 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L674-L676` → after: `L558-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L558-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L558-L579) · [Before (L674-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L674-L676)

```diff
-     Px.slice(1).map(((xx, px) => `Core Tier ${px+2}`));
-     var Cx = gx(11659);
-     const Hx = ["on", "hud", "off"];
+     async function IP() {
+       return await (0, sP.j)(void 0, !0), (0, AP.m)((0, GP.l)())
+     }
+   },
+   45251: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => DP,
+       g: () => jP,
+       h: () => HP,
+       l: () => nP,
+       o: () => ZP,
+       s: () => TP
+     });
+     var AP = RP(878),
+       fP = RP(16),
+       sP = RP(23),
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L678-L679` → after: `L581-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L581-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L581-L599) · [Before (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L678-L679)

```diff
-     function Bx(xx) {
-       return "on" === xx
+     function jP() {
+       var PP;
+       const JP = (0, SP.M)(),
+         RP = function(PP, JP) {
+           return {
+             sampleCount: PP.antiAliasing ? 4 : 1,
+             n: (0, SP.A)(PP.pixelScale, JP),
+             pixelated: (0, SP.x)(PP.pixelSmoothing)
+           }
+         }(fP.e.get("clientEscMenuOptions"), JP);
+       return RP.sampleCount > 1 && (0, lP.b)() && (RP.sampleCount = 1), RP.n = null !== (PP = (0, lP.p)()) && void 0 !== PP ? PP : RP.n, AP.m.includes((0, IP.getSoftwareRenderer)()) && (RP.sampleCount = 1, RP.n = Math.max(RP.n, (0, SP.A)(gP.q.pixelScale, JP))), RP
+     }
+     let vP = null,
+       yP = null;
+     const zP = new Set;
+     let pP = null;
+ ... (3 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L683-L688` → after: `L602-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L602-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L602-L605) · [Before (L683-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L683-L688)

```diff
-     function Xx(xx, px) {
-       for (var gx = arguments.length, Zx = new Array(gx > 2 ? gx - 2 : 0), Px = 2; Px < gx; Px++) Zx[Px - 2] = arguments[Px];
-       return {
-         baf2RxAt: [xx[0], xx[1], xx[2]],
-         baf2RxVerb: px,
-         baf2RxArgs: Zx
+     function LP() {
+       if (null === vP) {
+         const PP = document.createElement("div");
+         PP.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", PP.setAttribute("aria-hidden", "true"), document.body.append(PP), yP = PP, vP = new SP.c(PP, xP)
```

#### 28. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L723` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L611-L613) · [Before (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L723)

```diff
-       return `lifeform:${(0,Mx.Ke)(xx)}`
+       const JP = (0, SP.n)(),
+         [RP, AP] = LP().size(JP);
+       return (0, SP.g)(RP, AP, JP, PP.n)
```

#### 29. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L727-L736` → after: `L617-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L617-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L617-L622) · [Before (L727-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L727-L736)

```diff
-       if (!xx) return null;
-       if (xx.startsWith(rx)) {
-         const px = xx.slice(6);
-         return ux.includes(px) ? px : null
-       }
-       if (xx.endsWith(mx)) {
-         const px = xx.slice(0, -14);
-         return void 0 !== Sx[px] ? px : null
-       }
-       return null
+       var JP, RP, AP, fP;
+       const sP = (0, SP.n)(),
+         [lP, wP] = LP().size(sP);
+       if (lP <= 0 || wP <= 0) return null;
+       const IP = (0, SP.g)(lP, wP, sP, jP().n);
+       return (0, SP.f)(PP, IP), PP.style.left = `${null!==(JP=null===(RP=pP)||void 0===RP?void 0:RP.rect.left)&&void 0!==JP?JP:0}px`, PP.style.top = `${null!==(AP=null===(fP=pP)||void 0===fP?void 0:fP.rect.top)&&void 0!==AP?AP:0}px`, (0, GP.bb)(PP.style, pP), IP
```

#### 30. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L740` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L626) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L740)

```diff
-       return !0 === xx.mobFarm
+       pP = PP, LP(), (0, GP.W)(yP.style, PP, ""), xP()
```

#### 31. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L744` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L630) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L744)

```diff
-       return ix[Sx[px]] * xx.opMs / 1e3
+       PP.style.imageRendering = (0, SP.N)(JP.pixelated)
```

#### 32. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L750-L16427` → after: `L633-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L633-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L633-L640) · [Before (L750-L16427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L750-L16427)

```diff
-     function Zp(xx) {
-       const px = Px.findIndex((px => px.unlocks.includes(xx)));
-       return px < 0 ? 1 : px + 1
-     }
- 
-     function Pp(xx) {
-       return Math.floor(xx).toLocaleString("en-US")
-     }
-     var Up = gx(42065);
-     const bp = "baf2TerminalRequest";
- 
-     function Fp(xx, px) {
-       const gx = "number" === typeof xx ? xx : "one" === xx ? 1 : "stack" === xx ? 99 : px;
-       return Math.min(px, gx)
-     }
-     const fp = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];
- ... (15662 more removed lines; see GitHub link above)
+     function TP(PP, JP) {
+       const RP = (0, sP.o)("appManagerUpdated|clientEscMenuOptions", (() => {
+           DP(PP, jP()), JP()
+         })),
+         AP = (0, lP.z)(JP),
+         fP = (0, wP.l)(JP);
+       return LP(), zP.add(JP), () => {
+         RP(), AP(), fP(), zP.delete(JP)
```

#### 33. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16430-L16443` → after: `L643-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L643-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L643-L654) · [Before (L16430-L16443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16430-L16443)

```diff
-     class sc {
-       constructor() {
-         this.presses = new kc, this.predicted = null
-       }
-       tap(xx, px) {
-         const gx = this.presses.isNewPress(px);
-         return gx && (this.predicted = {
-           station: xx,
-           at: px
-         }), gx
-       }
-       consumeServerOpen(xx, px) {
-         const gx = this.predicted;
-         return !(null === gx || gx.station !== xx || px - gx.at > 2e3) && (this.predicted = null, !0)
+   },
+   45335: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => sP
+     });
+     var AP = RP(45343),
+       fP = RP(45331);
+     const sP = new class {
+       constructor(PP) {
+         this.pack = PP, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, PP.onWanted((() => {
+           this.release()
+         }))
```

#### 34. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16445-L16448` → after: `L656-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L656-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L656-L661) · [Before (L16445-L16448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16445-L16448)

```diff
-     }
-     class ac {
-       constructor() {
-         this.thrustAt = -1 / 0
+       setGame(PP) {
+         if (void 0 === PP && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const JP = this.inGame();
+         if (this.game = PP, this.update(), this.inGame() !== JP)
+           for (const RP of this.gameListeners) RP()
```

#### 35. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16450-L16451` → after: `L663-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L663-L664) · [Before (L16450-L16451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16450-L16451)

```diff
-       lit(xx, px) {
-         return xx && (this.thrustAt = px), px - this.thrustAt < 200
+       inGame() {
+         return void 0 !== this.game
```

#### 36. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16453-L16481` → after: `L666-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L666-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L666-L669) · [Before (L16453-L16481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16453-L16481)

```diff
-     }
-     const wc = [.1, .05, .1],
-       Nc = {
-         texture: "effect_5",
-         capacity: Math.ceil(48),
-         minLifeTime: .35,
-         maxLifeTime: .8,
-         minEmitPower: 1,
-         maxEmitPower: 2,
-         minSize: .2,
-         maxSize: .45,
-         emitRate: 0,
-         gravity: [0, -2, 0],
-         dir1: [-.15, -1, -.15],
-         dir2: [.15, -1, .15],
-         colorGradients: [{
- ... (13 more removed lines; see GitHub link above)
+       onGameChange(PP) {
+         return this.gameListeners.add(PP), () => {
+           this.gameListeners.delete(PP)
+         }
```

#### 37. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16483-L16484` → after: `L671-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L671-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L671-L674) · [Before (L16483-L16484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16483-L16484)

```diff
-       RI(xx, px) {
-         for (const [gx, Zx] of px.baf2JetFlames) xx.isLocalPlayer(gx) || (Zx ? this.lit.add(gx) : this.lit.delete(gx))
+       unwantedLeave(PP) {
+         PP && void 0 !== this.game ? this.hold = {
+           game: this.game
+         } : this.release()
```

#### 38. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16486-L16491` → after: `L676-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L676-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L676-L677) · [Before (L16486-L16491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16486-L16491)

```diff
-       onAfterRender(xx, px) {
-         const gx = performance.now(),
-           Zx = this.hold.lit(this.selfThrusting(xx, px), gx);
-         for (const [Px, Ux] of this.flames)(Px === px ? Zx : this.lit.has(Px)) || this.setEmitting(Ux, !1), Px === px || xx.getPositionView(Px) ? !Ux.emitting && gx - Ux.offAt >= 1300 && (Ux.particles.stop(), this.flames.delete(Px)) : (Ux.particles.dispose(), this.flames.delete(P … [truncated]
-         Zx && this.draw(xx, px, px);
-         for (const Px of this.lit) this.draw(xx, px, Px)
+       rejoinHold() {
+         return this.hold
```

#### 39. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16493-L16495` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L679-L680) · [Before (L16493-L16495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16493-L16495)

```diff
-       dispose() {
-         for (const xx of this.flames.values()) xx.particles.dispose();
-         this.flames.clear(), this.lit.clear()
+       releaseHold(PP) {
+         null !== PP && PP === this.hold && this.release()
```

#### 40. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16497-L16506` → after: `L682-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L682-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L682-L685) · [Before (L16497-L16506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16497-L16506)

```diff
-       selfThrusting(xx, px) {
-         var gx;
-         const Zx = xx.getLocalPlayerMovement();
-         return !!Zx && (null !== (Px = {
-           option: null !== (gx = xx.getClientOption(px, "jumpHoldThrust")) && void 0 !== gx ? gx : null,
-           jumping: Zx.jumpHeld,
-           onGround: Zx.onGround,
-           alive: xx.isAlive(px)
-         }).option && Px.option.maxUpSpeed >= 0 && Px.jumping && !Px.onGround && Px.alive);
-         var Px
+       release() {
+         if (null === this.hold) return;
+         const PP = this.endedWhileHeld;
+         this.hold = null, this.endedWhileHeld = !1, PP && this.setGame(void 0)
```

#### 41. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16508-L16520` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L687-L688) · [Before (L16508-L16520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16508-L16520)

```diff
-       draw(xx, px, gx) {
-         var Zx, Px;
-         const Ux = this.pos;
-         if (!xx.readDrawnPosition(gx, Ux)) return;
-         const bx = xx.readDrawnPosition(px, this.camera) ? this.camera : Ux;
-         if (!((Ux[0] - bx[0]) ** 2 + (Ux[1] - bx[1]) ** 2 + (Ux[2] - bx[2]) ** 2 < 1600) || !xx.particlesEnabled()) {
-           const xx = this.flames.get(gx);
-           return void(xx && this.setEmitting(xx, !1))
-         }
-         const Fx = null !== (Zx = this.flames.get(gx)) && void 0 !== Zx ? Zx : this.create(xx, gx, Ux),
-           fx = null !== (Px = xx.getDrawnHeading(gx)) && void 0 !== Px ? Px : 0,
-           zx = this.at;
-         zx[0] = Ux[0] - .35 * Math.sin(fx), zx[1] = Ux[1] + 1.05, zx[2] = Ux[2] - .35 * Math.cos(fx), Fx.particles.moveTo(zx), this.setEmitting(Fx, !0)
+       setSettled(PP) {
+         this.settle = PP, this.update()
```

#### 42. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16522-L16523` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L690-L691) · [Before (L16522-L16523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16522-L16523)

```diff
-       setEmitting(xx, px) {
-         xx.emitting !== px && (xx.emitting = px, px || (xx.offAt = performance.now()), xx.particles.setEmitRate(px ? 60 : 0))
+       update() {
+         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, AP.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
```

#### 43. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16525-L16534` → after: `L693-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L693-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L693-L711) · [Before (L16525-L16534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16525-L16534)

```diff
-       create(xx, px, gx) {
-         const Zx = {
-           particles: xx.createParticles(Nc, {
-             pos: gx,
-             half: wc
-           }),
-           emitting: !1,
-           offAt: performance.now()
-         };
-         return this.flames.set(px, Zx), Zx
+     }(fP.d)
+   },
+   45323: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => GP,
+       g: () => LP,
+       j: () => lP,
+       k: () => TP,
+       o: () => DP,
+       r: () => aP,
+       s: () => YP
+     });
+     var AP = RP(3042);
+     const fP = 8388608,
+       sP = 1e3,
+       SP = 3e4;
+ ... (3 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16537-L16543` → after: `L714-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L714-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L714-L717) · [Before (L16537-L16543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16537-L16543)

```diff
- 
-     function Ic(xx) {
-       return "Reactor Frame" === rg("reactor", xx)
-     }
- 
-     function cc(xx) {
-       return Hg("reactor", xx) && !Ic(xx) && (xx.startsWith("Reactor Glass") || xx.startsWith("Reactor Port"))
+     async function lP(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.G,
+         RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return IP(await wP(PP, JP), "string" === typeof PP ? PP : null, RP)
```

#### 45. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16545-L16586` → after: `L719-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L719-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L719-L726) · [Before (L16545-L16586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16545-L16586)

```diff
-     const vc = "baf2Goal";
-     class dc {
-       constructor() {
-         this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [vP.m.subscribe("setDirectionArrow", (xx => {
-           let {
-             id: px,
-             position: gx
-           } = xx;
-           px === vc && (this.goal = gx, this.checkedAt = -1 / 0)
-         })), vP.m.subscribe("clearDirectionArrow", (xx => {
-           let {
-             id: px
-           } = xx;
-           null !== px && px !== vc || (this.goal = null, this.open = null)
-         }))]
-       }
- ... (26 more removed lines; see GitHub link above)
+     async function wP(PP, JP) {
+       if ("string" !== typeof PP) return PP;
+       try {
+         return await JP(PP)
+       } catch (RP) {
+         throw new GP("fetch", PP, {
+           cause: RP
+         })
```

#### 46. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16589-L16770` → after: `L729-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L729-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L729-L742) · [Before (L16589-L16770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16589-L16770)

```diff
-     class Yc {
-       constructor() {
-         this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), th … [truncated]
-           this.boxStale = !0
-         }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.wq = () => {
-           this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
-         }, this.sizes = new ResizeObserver((xx => {
-           for (const px of xx) px.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(px.target, px.borderBoxSize[0].inlineSize / 2)
-         })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
-           this.queued = !1, this.DN || this.clear()
-         }, window.addEventListener("resize", this.wq)
-       }
-       onAfterRender(xx, px) {
-         var gx;
-         this.api = xx, this.project = null !== (gx = null === px || void 0 === px ? void 0 : px.projectWorldPosToScreenPos) && void 0 !== gx ? gx : null, this.queued || this.DN || (this.queued = !0, queueMicrotask(this.run))
-       }
- ... (166 more removed lines; see GitHub link above)
+     async function IP(PP, JP, RP) {
+       try {
+         const JP = new Blob([PP.slice()], {
+           type: "image/png"
+         });
+         return await createImageBitmap(JP, {
+           premultiplyAlpha: "none",
+           colorSpaceConversion: "none",
+           imageOrientation: RP
+         })
+       } catch (AP) {
+         throw new GP("decode", null !== JP && void 0 !== JP ? JP : `${PP.byteLength} bytes`, {
+           cause: AP
+         })
```

#### 47. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16773-L16806` → after: `L745-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L745-L751) · [Before (L16773-L16806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16773-L16806)

```diff
-     const qc = "Baf2ArrowText";
- 
-     function hc(xx, px) {
-       const gx = xx.rows.find((xx => xx.current));
-       return Bx(xx.tutorial) && null !== gx && void 0 !== gx && gx.item && BP(gx) && Lx(gx.item).includes(px) ? gx.item : null
-     }
-     const nc = new class {
-       constructor(xx) {
-         this.select = xx, this.picks = new Map
-       }
-       open(xx, px, gx) {
-         const Zx = hc(px, xx);
-         null !== Zx && this.Cw(xx, Zx, gx)
-       }
-       follow(xx, px) {
-         if (Fx())
- ... (18 more removed lines; see GitHub link above)
+     let gP = null;
+     const jP = new Map;
+     let vP = 1;
+     const yP = new Map,
+       zP = new Map,
+       pP = new Map;
+     let xP = null;
```

#### 48. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16809-L16812` → after: `L754-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L754-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L754-L758) · [Before (L16809-L16812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16809-L16812)

```diff
-       return px => {
-         let gx = 0;
-         for (const Zx of xx.getInventoryItems())(null === Zx || void 0 === Zx ? void 0 : Zx.name) === px && (gx += null === Zx.amount ? 1 : Math.max(Zx.amount, 0));
-         return gx
+       var JP;
+       if (gP = PP, null !== PP) {
+         null === (JP = PP.lGP) || void 0 === JP || JP.call(PP, nP);
+         for (const [JP, RP] of jP) HP(PP, JP, RP);
+         jP.clear()
```

#### 49. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16816-L16835` → after: `L762-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L762-L763) · [Before (L16816-L16835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16816-L16835)

```diff
-     function Lc(xx, px, gx, Zx) {
-       xx.getClientOption(px, "canCraft") && "inventory" !== UP.e.get("openInGameMenuName") && (nc.open(gx, Zx.get(), oc(xx)), vP.m.Ak("toggleMenu", `inventory|${gx}`))
-     }
-     let Tc = null,
-       Cc = !1;
- 
-     function Hc(xx) {
-       const px = (0, UU.b)();
-       xx === Tc && px === Cc || (Tc = xx, Cc = px, (0, dP.r)(function(xx, px) {
-         const gx = new Map;
-         for (let Zx = xx + 1; Zx <= Px.length; Zx++) {
-           const Px = LU(Zx, xx, px);
-           if (Px)
-             for (const px of cx(Zx).unlocks) gx.set(px, {
-               ...Px,
-               stepsAway: Zx - xx
- ... (4 more removed lines; see GitHub link above)
+     function HP(PP, JP, RP) {
+       yP.has(JP) && void 0 !== PP.gGP ? PP.gGP(JP, RP) : PP.wGP(JP, RP)
```

#### 50. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16838-L16841` → after: `L766-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L766-L767) · [Before (L16838-L16841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16838-L16841)

```diff
-     function Bc() {
-       return (0, dP.w)(oU(Object.keys(ox), dU)), () => {
-         (0, dP.w)([])
-       }
+     function ZP(PP, JP) {
+       gP ? HP(gP, PP, JP) : jP.set(PP, JP)
```

#### 51. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16844-L16904` → after: `L770-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L770-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L770-L778) · [Before (L16844-L16904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16844-L16904)

```diff
-     function ec(xx, px, gx) {
-       var Zx, Px;
-       const Ux = xx.getTargetedBlock();
-       if (!Ux || ! function(xx, px, gx) {
-           if ("Chest" !== px) return !1;
-           const Zx = xx.split("|")[0];
-           if (!xg(Zx) || 0 === np[Zx].outputSlots.length) return !1;
-           const Px = El(xx);
-           return gx[0] === Px[0] && gx[1] === Px[1] && gx[2] === Px[2]
-         }(gx, null === (Zx = xx.GPx(px)) || void 0 === Zx ? void 0 : Zx.name, Ux.normal)) return !1;
-       const [bx, Fx, fx] = Ux.qI, zx = xx.getBlockId(bx, Fx, fx);
-       return 0 === zx || !0 === (null === (Px = Cx.i[zx]) || void 0 === Px ? void 0 : Px.canBePlacedOver)
-     }
-     var Xc = gx(39782);
-     const yc = new Set(bg.e);
-     class Dc {
- ... (45 more removed lines; see GitHub link above)
+     function nP(PP) {
+       const JP = yP.get(PP);
+       void 0 === JP || JP.decoding || (JP.decoding = !0, IP(JP.bytes, JP.url, JP.orientation).then((RP => {
+         JP.decoding = !1, yP.get(PP) === JP ? (JP.failures = 0, ZP(PP, RP)) : RP.close()
+       }), (RP => {
+         JP.decoding = !1, JP.failures++, 1 === JP.failures && console.warn(`shellImages: decoding image ${PP} again failed; trying again until it decodes`, RP), setTimeout((() => {
+           nP(PP)
+         }), Math.min(sP * 2 ** (JP.failures - 1), SP))
+       })))
```

#### 52. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16908-L16930` → after: `L781-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L781-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L781-L783) · [Before (L16908-L16930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16908-L16930)

```diff
-     function Kc(xx, px) {
-       const gx = [...xx.baf2CoreBankPaused];
-       for (const [Px] of xx.baf2CoreBanked) gx.push(Px);
-       for (const bx of Px) {
-         for (const {
-             item: xx
-           }
-           of bx.cost) gx.push(xx);
-         for (const xx of bx.newDeposits) gx.push(xx.block);
-         for (const xx of bx.unlocks) gx.push(xx, Tx(xx));
-         bx.reward && gx.push(bx.reward);
-         for (const {
-             item: xx
-           }
-           of null !== (Zx = null === (Ux = bx.charge) || void 0 === Ux ? void 0 : Ux.items) && void 0 !== Zx ? Zx : []) {
-           var Zx, Ux;
- ... (7 more removed lines; see GitHub link above)
+     function DP(PP) {
+       const JP = vP++;
+       return ZP(JP, PP), JP
```

#### 53. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16932-L16993` → after: `L785-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L785-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L785-L796) · [Before (L16932-L16993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16932-L16993)

```diff
-     const Wc = "baf2MultiblockGuide";
-     const tc = new Map;
-     const Oc = function(xx, px, gx, Px) {
-       let {
-         localPlayerId: Ux
-       } = Px;
-       const bx = new ub,
-         Fx = new Da,
-         zx = new Va,
-         kx = new ta(zx),
-         sx = (xx, px) => {
-           px ? kx.observe(xx) : kx.unobserve(xx)
-         },
-         ax = new Wa,
-         wx = new Ga(sx),
-         Nx = xx => wx.covers(xx),
- ... (46 more removed lines; see GitHub link above)
+     async function TP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AP.G,
+         fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
+         sP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (sP && "string" === typeof JP && function() {
+           if (null === xP) {
+             if ("undefined" === typeof window) return !1;
+             let PP = new URLSearchParams(window.location.search).get("labAtlasReuse");
+             if (null === PP) try {
+               PP = window.localStorage.getItem("labAtlasReuse")
+             } catch {}
+             xP = "off" !== PP
```

#### 54. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L16996-L17079` → after: `L799-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L799-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L799-L840) · [Before (L16996-L17079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L16996-L17079)

```diff
-         }(Ix, xx)), Yx),
-         Sx = new tN(Wx, Yx),
-         ux = new QN,
-         ix = (xx, px) => {
-           let [gx, Zx, Px] = xx;
-           ux.answered(px) || ox.show({
-             baf2ToastText: [(0, Mx.oe)({
-               translationKey: "buildAFactory2Game:rxSizeNotTaken",
-               params: {
-                 w: gx,
-                 h: Zx,
-                 d: Px
-               }
-             }, Mx.I.whiteUiText)],
-             baf2ToastMs: 4e3,
-             baf2ToastStyle: "baf2ToastWarn"
- ... (68 more removed lines; see GitHub link above)
+         }()) {
+         const AP = function(PP, JP, RP, AP) {
+           const fP = `${RP} ${PP}`,
+             sP = zP.get(fP);
+           if (void 0 === sP) {
+             const sP = {
+               key: fP,
+               holders: new Set([AP]),
+               loaded: hP(PP, JP, RP, !0)
+             };
+             return zP.set(fP, sP), sP.loaded.then((PP => {
+               pP.set(PP.id, sP)
+             }), (() => {
+               zP.get(fP) === sP && zP.delete(fP)
+             })), sP.loaded
+           }
+ ... (26 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L17082-L17512` → after: `L844-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L844-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L844-L846) · [Before (L17082-L17512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L17082-L17512)

```diff
-       function Cp() {
-         (0, PP.p)(), Tp(null)
-       }
-       let Hp = new Set,
-         Bp = !1;
-       const ep = {
-         onCreate: xx => {
-           Ix = xx, Ix.setGroundArrowStyle({
-             width: .6,
-             alpha: .5,
-             endAtSolidFace: !0
-           });
-           for (const px of cp) {
-             const xx = np[px].inputSlots ? FF(bx) : PF(px, bx, Jx, cx);
-             Lp.push((0, gP.g)(px, xx))
-           }
- ... (415 more removed lines; see GitHub link above)
+     function aP(PP, JP) {
+       const RP = pP.get(JP);
+       void 0 !== RP && (!RP.holders.delete(PP) || RP.holders.size > 0) || iP(JP)
```

#### 56. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L17525-L17526` → after: `L850-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L850-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L850-L851) · [Before (L17525-L17526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L17525-L17526)

```diff
-       const px = (0, Ux.d)(xx);
-       return (0, Zx.cc)(xx, void 0 === px ? void 0 : (0, Px.displayNameOf)(px))
+       const JP = pP.get(PP);
+       void 0 !== JP && JP.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${PP} is shared: releaseHeldImage releases it once its last holder does`) : iP(PP)
```

#### 57. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L17529-L17530` → after: `L854-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L854-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L854-L860) · [Before (L17529-L17530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L17529-L17530)

```diff
-     function Fx(xx, px) {
-       return xx(bx(px))
+     function iP(PP) {
+       var JP;
+       const RP = pP.get(PP);
+       void 0 !== RP && (pP.delete(PP), zP.get(RP.key) === RP && zP.delete(RP.key)), yP.delete(PP);
+       const AP = jP.get(PP);
+       if (AP) return AP.close(), void jP.delete(PP);
+       null === (JP = gP) || void 0 === JP || JP.vGP(PP)
```

#### 58. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L17533-L17570` → after: `L863-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L863-L864) · [Before (L17533-L17570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L17533-L17570)

```diff
-   42171: (xx, px, gx) => {
-     function Zx(xx, px, gx) {
-       const Zx = new Set,
-         Px = new ResizeObserver(gx),
-         Ux = () => {
-           const px = new Set(document.querySelectorAll(xx));
-           let Ux = !1;
-           for (const xx of Zx) px.has(xx) || (Px.unobserve(xx), Zx.delete(xx), Ux = !0);
-           for (const xx of px) Zx.has(xx) || (Px.observe(xx), bx.observe(xx, {
-             attributes: !0,
-             attributeFilter: ["class", "style"]
-           }), Zx.add(xx));
-           Ux && gx()
-         },
-         bx = new MutationObserver((px => {
-           px.some((xx => "attributes" === xx.type)) && gx(), px.some((px => function(xx, px, gx) {
- ... (22 more removed lines; see GitHub link above)
+   45220: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/bloxd_wasm_models_bg.3cb758873c31b932d200.wasm"
```

#### 59. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L17572-L17592` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L866-L867) · [Before (L17572-L17592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L17572-L17592)

```diff
-   42157: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Fx
-     });
-     var Zx = gx(42150);
-     const Px = 5,
-       Ux = [0, 0, 0],
-       bx = {
-         x: 0,
-         y: 0,
-         distSq: 0
-       };
- 
-     function Fx(xx, px, gx, Fx, fx, zx) {
-       let [kx, sx, ax] = Fx;
-       const wx = (kx + .5 - gx[0]) ** 2 + (sx - gx[1]) ** 2 + (ax + .5 - gx[2]) ** 2;
- ... (5 more removed lines; see GitHub link above)
+   45214: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/bloxd_wasm_workers_bg.43e55b79d3057763a48c.wasm"
```

#### 60. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L17594-L17613` → after: `L869-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L869-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L869-L873) · [Before (L17594-L17613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L17594-L17613)

```diff
-   42143: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Ux,
-       c: () => Fx,
-       e: () => bx
-     });
-     var Zx = gx(1247);
-     const Px = "(max-height: 420px), (max-width: 650px)";
- 
-     function Ux() {
-       return (0, Zx.b)(Px)
-     }
- 
-     function bx(xx) {
-       return (0, Zx.e)(Px, xx)
-     }
- ... (4 more removed lines; see GitHub link above)
+   41916: PP => {
+     PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
+   },
+   41908: PP => {
+     PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
```

#### 61. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L17615` → after: `L875-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L875-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L875-L884) · [Before (L17615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L17615)

```diff
-   42150: (xx, px, gx) => {
+   41919: PP => {
+     PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
+   },
+   41903: PP => {
+     PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
+   },
+   41910: PP => {
+     PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
+   },
+   45207: (PP, JP, RP) => {
```

#### 62. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L17620-L17638` → after: `L889-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L889-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/308.js#L889-L899) · [Before (L17620-L17638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/308.js#L17620-L17638)

```diff
-     const Zx = new WeakMap;
- 
-     function Px(xx) {
-       let px = Zx.get(xx);
-       return px || (px = {
-         hidden: xx.hidden,
-         x: NaN,
-         y: NaN
-       }, Zx.set(xx, px)), px
-     }
- 
-     function Ux(xx, px) {
-       const gx = Px(xx);
-       gx.hidden !== px && (gx.hidden = px, xx.hidden = px)
-     }
- 
- ... (3 more removed lines; see GitHub link above)
+     const AP = {
+       name: "bloxd_wasm_workers",
+       url: function() {
+         return new RP.U(RP(45214))
+       }
+     };
+     const fP = {
+       name: "bloxd_wasm_models",
+       url: function() {
+         return new RP.U(RP(45220))
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L4-L103) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L4)

```diff
-   56566: (xx, px, gx) => {
+   42461: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => lP,
+       f: () => SP,
+       i: () => GP,
+       k: () => wP,
+       m: () => gP,
+       o: () => jP,
+       r: () => IP
+     });
+     const AP = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       fP = [0, 1, 2, 0, 2, 3],
+       sP = [4, 5];
+ 
+     function SP(PP, JP, RP, AP, fP) {
+       for (let SP = 0; SP < 6; SP++) sP.includes(SP) === fP && vP(PP, JP, RP, AP, SP)
+ ... (84 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L6` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L105) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L6)

```diff
-       PostMatchWinners: () => Nx
+       default: () => qx
```

#### 3. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L17` → after: `L107-L15761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L107-L15761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L107-L15761) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L8-L17)

```diff
-     var Zx = gx(74),
-       Px = gx(1352),
-       Ux = gx.n(Px),
-       bx = gx(37004),
-       Fx = gx(56575),
-       fx = gx(56578),
-       zx = gx(2473),
-       kx = gx(40204),
-       sx = gx(40206),
-       ax = gx(1526);
+     var AP = RP(71);
+     const fP = [{
+         nameKey: "tierBurner",
+         cost: [],
+         islandRadius: 11.5,
+         machineAllowance: 16,
+         beltAllowance: 64,
+         newDeposits: [],
+         unlocks: [],
+         reward: null
+       }, {
+         nameKey: "tierCurrent",
+         cost: [{
+           item: "Iron Bar",
+           amount: 40
+         }, {
+ ... (15639 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L20` → after: `L15764-L16030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R15764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L15764-L16030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L15764-L16030) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L20)

```diff
-       return bx.g.openMobLineup(xx)
+       return PP.endsWith(" Ore")
+     }
+     const op = {
+         mode: null,
+         detail: null,
+         next: null,
+         nextState: null
+       },
+       Np = [],
+       cp = {
+         info: null,
+         visible: !1,
+         tool: null,
+         live: null,
+         wrench: op,
+         plan: null,
+ ... (251 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L25` → after: `L16938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R16938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L16938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L16938) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L25)

```diff
-         view: Px
+         localPlayerId: sP
```

#### 6. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L27-L45` → after: `L16940-L16945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R16940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L16940-L16945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L16940-L16945) · [Before (L27-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L27-L45)

```diff
-       const bx = (0, zx.g)("players"),
-         Nx = (0, Zx.useRef)(null),
-         lx = Px.winners.slice(0, (0, kx.p)(Px)),
-         Ix = Px.winners.length - lx.length,
-         cx = (0, Zx.useMemo)((() => lx.map((xx => ({
-           cosmetics: (0, kx.d)(xx, bx.byId),
-           size: 1.15,
-           WC: null,
-           animation: Fx.h
-         })))), [Px.Fs]),
-         vx = (0, Zx.useMemo)((() => ({
-           figures: cx,
-           shown: cx.map((() => !0))
-         })), [cx]);
-       return (0, fx.e)(Nx, wx, vx), (0, ax.jsxs)("div", {
-         className: "PostMatchWinners",
- ... (3 more removed lines; see GitHub link above)
+       const SP = new tS,
+         GP = new Xj,
+         wP = new ej,
+         IP = new kj(wP),
+         gP = (PP, JP) => {
+           JP ? IP.observe(PP) : IP.unobserve(PP)
```

#### 7. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L47-L51` → after: `L16947-L17013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R16947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L16947-L17013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L16947-L17013) · [Before (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L47-L51)

```diff
-         children: [(0, ax.jsx)("div", {
-           className: "PostMatchWinnersStage",
-           children: (0, ax.jsx)("div", {
-             className: "PostMatchWinnersFigures MobPreview",
-             ref: Nx
+         jP = new Fj,
+         vP = new Kj(gP),
+         yP = PP => vP.covers(PP),
+         zP = new lv;
+       let pP;
+       const xP = new pS(((PP, JP) => {
+           pP.sendMessageToServer(PP, JP)
+         })),
+         LP = () => {
+           xP.send("baf2QuestBookRequest", null)
+         },
+         ZP = PP => {
+           xP.send(OP, PP)
+         },
+         nP = PP => function(PP, JP, RP) {
+           const AP = {};
+ ... (51 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L53-L57` → after: `L17015-L17151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R17015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L17015-L17151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L17015-L17151) · [Before (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L53-L57)

```diff
-         }), (0, ax.jsx)("div", {
-           className: "PostMatchWinnersNames",
-           children: lx.map((xx => (0, ax.jsxs)("div", {
-             className: Ux()("PostMatchWinnersName", {
-               IsLocal: xx.isLocal
+         };
+       dP.onSizeNotTaken(MP), QP.onSizeNotTaken(MP);
+       const UP = new dy,
+         tP = new Zz(kP),
+         EP = new Dz,
+         uP = new oz(EP),
+         PJ = new Cz,
+         RJ = new fp,
+         AJ = new yp(RJ),
+         fJ = new hp(RJ),
+         GJ = RJ.lookSource(),
+         lJ = new ep({
+           handles: PP => GJ.handles(PP) || PP === BP,
+           line: (PP, JP) => PP === BP ? function(PP, JP, RP) {
+             var AP;
+             const fP = VP(null === (AP = JP.at(RP)) || void 0 === AP ? void 0 : AP.item);
+ ... (121 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L59-L71` → after: `L17153-L17515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R17153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L17153-L17515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L17153-L17515) · [Before (L59-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L59-L71)

```diff
-             children: [(0, ax.jsx)("span", {
-               className: "PostMatchWinnersNameText SmallTextBold",
-               children: xx.name
-             }), (0, ax.jsx)(sx.d, {
-               row: xx
-             })]
-           }, xx.index)))
-         }), Ix > 0 && (0, ax.jsxs)("div", {
-           className: "PostMatchWinnersMore SmallTextBold",
-           children: ["+", Ix]
-         })]
-       })
-     }))
+             onClose: () => {
+               YJ(null)
+             }
+           })), aJ.push((0, Rf.B)({
+             id: "baf2Quests",
+             labelKey: "buildAFactory2Game:questBookTitle",
+             icon: {
+               kind: "item",
+               name: "Book"
+             },
+             className: "Baf2QuestsButton",
+             onClick: () => {
+               YJ({
+                 kind: "quests"
+               }), (0, Af.E)()
+             }
+ ... (347 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L73` → after: `L17517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R17517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L17517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L17517) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L73)

```diff
-   56578: (xx, px, gx) => {
+   42423: (PP, JP, RP) => {
```

#### 11. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L75` → after: `L17519-L17520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R17519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L17519-L17520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L17519-L17520) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L75)

```diff
-       e: () => Ux
+       e: () => SP,
+       f: () => GP
```

#### 12. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L77-L78` → after: `L17522-L17529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R17522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L17522-L17529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L17522-L17529) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L77-L78)

```diff
-     var Zx = gx(74),
-       Px = gx(4833);
+     var AP = RP(457),
+       fP = RP(37124),
+       sP = RP(5441);
+ 
+     function SP(PP) {
+       const JP = (0, sP.b)(PP);
+       return (0, AP.gc)(PP, void 0 === JP ? void 0 : (0, fP.displayNameOf)(JP))
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L81-L95` → after: `L17537-L17593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R17537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L17537-L17593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L17537-L17593) · [Before (L81-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L81-L95)

```diff
-       const Ux = (0, Zx.useRef)(null),
-         {
-           width: bx,
-           height: Fx
-         } = (0, Px.c)(xx);
-       (0, Zx.useEffect)((() => {
-         const gx = px(xx.current);
-         return Ux.current = gx, () => {
-           gx.close(), Ux.current = null
-         }
-       }), [xx, px]), (0, Zx.useEffect)((() => {
-         bx <= 0 || Fx <= 0 || Ux.current.resize(bx, Fx)
-       }), [bx, Fx]), (0, Zx.useEffect)((() => {
-         Ux.current.show(gx)
-       }), [gx])
+       const AP = new Set,
+         fP = new ResizeObserver(RP),
+         sP = () => {
+           const JP = new Set(document.querySelectorAll(PP));
+           let sP = !1;
+           for (const PP of AP) JP.has(PP) || (fP.unobserve(PP), AP.delete(PP), sP = !0);
+           for (const PP of JP) AP.has(PP) || (fP.observe(PP), SP.observe(PP, {
+             attributes: !0,
+             attributeFilter: ["class", "style"]
+           }), AP.add(PP));
+           sP && RP()
+         },
+         SP = new MutationObserver((JP => {
+           JP.some((PP => "attributes" === PP.type)) && RP(), JP.some((JP => function(PP, JP, RP) {
+             if ("childList" !== PP.type) return !1;
+             for (const AP of PP.addedNodes)
+ ... (41 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L98` → after: `L17596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R17596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L17596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L17596) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L98)

```diff
-   56575: (xx, px, gx) => {
+   42428: (PP, JP, RP) => {
```

#### 15. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L104-L105` → after: `L17602-L17603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R17602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L17602-L17603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L17602-L17603) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L104-L105)

```diff
-     var Zx = gx(40735),
-       Px = gx(42354);
+     var AP = RP(1227);
+     const fP = "(max-height: 420px), (max-width: 650px)";
```

#### 16. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L107-L115` → after: `L17605-L17606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R17605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L17605-L17606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L17605-L17606) · [Before (L107-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L107-L115)

```diff
-     function Ux(xx, px) {
-       let [gx, Zx, Px] = xx;
-       return [0, .5, 1].map((xx => ({
-         timeFraction: xx,
-         rotation: {
-           dP: "catmull-rom-spline",
-           point: [gx, Zx, Px + (.5 === xx ? px : 0)]
-         }
-       })))
+     function sP() {
+       return (0, AP.d)(fP)
```

#### 17. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L118-L148` → after: `L17609-L17614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R17609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L17609-L17614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L17609-L17614) · [Before (L118-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L118-L148)

```diff
-     function bx(xx, px, gx) {
-       return {
-         NP: 3200,
-         loop: !0,
-         IP: {
-           Root: {
-             timeline: [0, .5, 1].map((xx => ({
-               timeFraction: xx,
-               position: {
-                 dP: "catmull-rom-spline",
-                 point: [0, .5 === xx ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((xx => ({
- ... (15 more removed lines; see GitHub link above)
+     function SP(PP) {
+       return (0, AP.i)(fP, PP)
+     }
+ 
+     function GP() {
+       return (0, AP.g)(fP)
```

#### 18. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L157` → after: `L17617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R17617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L17617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L17617) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L157)

```diff
-   42354: (xx, px, gx) => {
+   42437: (PP, JP, RP) => {
```

#### 19. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L159-L160` → after: `L17619-L17620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R17619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L17619-L17620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L17619-L17620) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L159-L160)

```diff
-       d: () => Px,
-       g: () => Ux
+       b: () => SP,
+       e: () => sP
```

#### 20. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L165` → after: `L17634-L17635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R17634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L17634-L17635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L17634-L17635) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L165)

```diff
-       return Zx.set(xx, px), xx
+       const RP = fP(PP);
+       RP.hidden !== JP && (RP.hidden = JP, PP.hidden = JP)
```

#### 21. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L168-L170` → after: `L17638-L17640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R17638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L17638-L17640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/309.js#L17638-L17640) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/309.js#L168-L170)

```diff
-     function Ux(xx) {
-       var px;
-       return null !== (px = Zx.get(xx)) && void 0 !== px ? px : null
+     function SP(PP, JP, RP) {
+       const AP = fP(PP);
+       AP.x === JP && AP.y === RP || (AP.x = JP, AP.y = RP, PP.style.translate = `${JP}vw ${RP}vh`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L150` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/310.js#L4-L6) · [Before (L4-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/310.js#L4-L150)

```diff
-   57045: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Ux
-     });
-     var Zx = gx(44223),
-       Px = gx(57051);
-     class Ux {
-       constructor(xx, px) {
-         let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = gx, this.fzx = [], this._maxBlockCapacity = px || 64, this._selectionContent = new Zx.e(1024), this._creationFunc = xx
-       }
-       update(xx, px, gx) {
-         Px.d._CreateBlocks(xx, px, gx, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
-       }
-       Ibx(xx) {
-         for (let px = 0; px < this.blocks.length; px++) {
- ... (131 more removed lines; see GitHub link above)
+   57199: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       PostMatchWinners: () => yP
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L152-L222` → after: `L8-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/310.js#L8-L71) · [Before (L152-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/310.js#L152-L222)

```diff
-     var Zx = gx(44208),
-       Px = gx(40666),
-       Ux = gx(44541),
-       bx = gx(56988),
-       Fx = gx(44281),
-       fx = gx(40687),
-       zx = gx(57045);
-     class kx {
-       constructor(xx) {
-         this.name = Fx.e.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new bx.y(Px.o.Zero(), new Px.o(1, 1, 1)), (xx = xx || fx.b.LastCreatedScene) && (this.Rl = xx, this.Rl.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.Rl.getActiveSubMeshCandidat … [truncated]
-       }
-       register() {
-         this.Rl.onMeshRemovedObservable.add((xx => {
-           const px = this.Rl.selectionOctree;
-           if (void 0 !== px && null !== px) {
-             const gx = px.fzx.indexOf(xx); - 1 !== gx && px.fzx.splice(gx, 1)
- ... (55 more removed lines; see GitHub link above)
+     var AP = RP(71),
+       fP = RP(1337),
+       sP = RP.n(fP),
+       SP = RP(37184),
+       GP = RP(57206),
+       lP = RP(57209),
+       wP = RP(2460),
+       IP = RP(40488),
+       gP = RP(40495),
+       jP = RP(1536);
+ 
+     function vP(PP) {
+       return SP.i.openMobLineup(PP)
+     }
+     const yP = (0, AP.memo)((function(PP) {
+       var JP, RP;
+ ... (48 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L224` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/310.js#L73) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/310.js#L224)

```diff
-   56988: (xx, px, gx) => {
+   57209: (PP, JP, RP) => {
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L226-L235` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/310.js#L75) · [Before (L226-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/310.js#L226-L235)

```diff
-       c: () => Bx,
-       f: () => lx,
-       h: () => Nx,
-       j: () => wx,
-       n: () => Cx,
-       q: () => Tx,
-       r: () => nx,
-       s: () => Lx,
-       w: () => ox,
-       y: () => sx
+       e: () => sP
```

#### 5. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L237-L460` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/310.js#L77-L78) · [Before (L237-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/310.js#L237-L460)

```diff
-     var Zx = gx(40670),
-       Px = gx(40666),
-       Ux = gx(40677),
-       bx = gx(44401),
-       Fx = gx(44254),
-       fx = gx(40687),
-       zx = gx(44306);
-     const kx = {
-       internalPickerForMesh: void 0
-     };
-     class sx {
-       constructor(xx, px) {
-         let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
-           Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Zx.e;
-         this.origin = xx, this.direction = px, this.length = gx, this.epsilon = Px
-       }
- ... (208 more removed lines; see GitHub link above)
+     var AP = RP(71),
+       fP = RP(4940);
```

#### 6. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L462-L467` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/310.js#L80-L81) · [Before (L462-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/310.js#L462-L467)

```diff
-     function lx(xx, px, gx, Zx, Ux) {
-       if (!Fx.d) return xx;
-       const bx = xx.uN();
-       if (!Ux && !(Ux = xx.activeCamera) && !(Ux = xx.cameraToUseForPointers)) throw new Error("Active camera not set");
-       const fx = Ux.viewport,
-         zx = bx.getRenderHeight(),
+     function sP(PP, JP, RP) {
+       const sP = (0, AP.useRef)(null),
```

#### 7. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L473-L485` → after: `L85-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L85-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/310.js#L85-L95) · [Before (L473-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/310.js#L473-L485)

```diff
-         } = fx.toGlobal(bx.getRenderWidth(), zx),
-         Nx = Px.b.Identity(),
-         lx = 1 / bx.getHardwareScalingLevel();
-       return px = px * lx - kx, gx = gx * lx - (zx - sx - wx), Zx.update(px, gx, ax, wx, Nx, Nx, Ux.getProjectionMatrix()), xx
-     }
- 
-     function Ix(xx, px, gx, Zx, Px, Ux, bx, Fx) {
-       return cx(xx, gx, Zx, px(Zx, gx.enableDistantPicking), Px, Ux, bx, Fx)
-     }
- 
-     function cx(xx, px, gx, Zx, Px, Ux, bx, Fx) {
-       const fx = px.intersects(Zx, Px, bx, Ux, gx, Fx);
-       return fx && fx.hit ? !Px && null != xx && fx.distance >= xx.distance ? null : fx : null
+         } = (0, fP.b)(PP);
+       (0, AP.useEffect)((() => {
+         const RP = JP(PP.current);
+         return sP.current = RP, () => {
+           RP.close(), sP.current = null
+         }
+       }), [PP, JP]), (0, AP.useEffect)((() => {
+         SP <= 0 || GP <= 0 || sP.current.resize(SP, GP)
+       }), [SP, GP]), (0, AP.useEffect)((() => {
+         sP.current.show(RP)
+       }), [RP])
```

#### 8. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L489` → after: `L108-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L108-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/310.js#L108-L115) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/310.js#L489)

```diff
-       return "InstancedLinesMesh" === xx || "LinesMesh" === xx ? px.intersectionThreshold : 0
+       let [RP, AP, fP] = PP;
+       return [0, .5, 1].map((PP => ({
+         timeFraction: PP,
+         rotation: {
+           aP: "catmull-rom-spline",
+           point: [RP, AP, fP + (.5 === PP ? JP : 0)]
+         }
+       })))
```

#### 9. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L492-L498` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/310.js#L118) · [Before (L492-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/310.js#L492-L498)

```diff
-     function dx(xx) {
-       const px = xx.getClassName();
-       if ("GreasedLineMesh" === px) return {
-         rawBoundingInfo: null,
-         intersectionThreshold: 0
-       };
-       const gx = xx.rawBoundingInfo;
+     function SP(PP, JP, RP) {
```

#### 10. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L500-L541` → after: `L120-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L120-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/310.js#L120-L128) · [Before (L500-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/310.js#L500-L541)

```diff
-         rawBoundingInfo: gx,
-         intersectionThreshold: gx ? vx(px, xx) : 0
-       }
-     }
- 
-     function Yx(xx, px, gx, Zx, Px) {
-       const Ux = xx(gx, px.enableDistantPicking);
-       return Ux.intersectsSphere(Zx.vzx, Px) && Ux.intersectsBox(Zx.boundingBox, Px) ? Ux : null
-     }
- 
-     function qx(xx, px, gx, Zx, Ux, bx) {
-       let fx = null;
-       const zx = !!(xx.activeCameras && xx.activeCameras.length > 1 && xx.cameraToUseForPointers !== xx.activeCamera),
-         sx = xx.cameraToUseForPointers || xx.activeCamera,
-         ax = kx.internalPickerForMesh || Ix,
-         wx = ax === Ix;
- ... (26 more removed lines; see GitHub link above)
+         ZP: 3200,
+         loop: !0,
+         DP: {
+           Root: {
+             timeline: [0, .5, 1].map((PP => ({
+               timeFraction: PP,
+               position: {
+                 aP: "catmull-rom-spline",
+                 point: [0, .5 === PP ? .18 : 0, 0]
```

#### 11. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L543-L583` → after: `L130-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L130-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/310.js#L130-L137) · [Before (L543-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/310.js#L543-L583)

```diff
-             }
-           }
-         } else {
-           const xx = ax(fx, px, kx, lx, Zx, Ux, bx);
-           if (xx && (fx = xx, Zx)) return fx
-         }
-       }
-       return fx || new Fx.d
-     }
- 
-     function hx(xx, px, gx, Zx) {
-       if (!Fx.d) return null;
-       const Ux = [],
-         bx = !!(xx.activeCameras && xx.activeCameras.length > 1 && xx.cameraToUseForPointers !== xx.activeCamera),
-         fx = xx.cameraToUseForPointers || xx.activeCamera,
-         zx = kx.internalPickerForMesh || Ix,
- ... (25 more removed lines; see GitHub link above)
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((PP => ({
+               timeFraction: PP,
+               rotation: {
+                 aP: "catmull-rom-spline",
+                 point: [0, .25 === PP ? .12 : .75 === PP ? -.12 : 0, 0]
```

#### 12. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L585` → after: `L139-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L139-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/310.js#L139-L145) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/310.js#L585)

```diff
-             }
+             })))
+           },
+           ArmLeftMesh: {
+             timeline: sP(PP, RP)
+           },
+           ArmRightMesh: {
+             timeline: sP(JP, -RP)
```

#### 13. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L610-L904` → after: `L150-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L150-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/310.js#L150-L155) · [Before (L610-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/310.js#L610-L904)

```diff
- 
-     function Tx(xx, px, gx, Zx, Px, Ux) {
-       return hx(xx, (Zx => ax(xx, px, gx, Zx, Px || null)), Zx, Ux)
-     }
- 
-     function Cx(xx, px, gx, Zx) {
-       return hx(xx, (gx => (xx._pickWithRayInverseMatrix || (xx._pickWithRayInverseMatrix = Px.b.Identity()), gx.invertToRef(xx._pickWithRayInverseMatrix), xx._cachedRayForTransform || (xx._cachedRayForTransform = sx.Zero()), sx.TransformToRef(px, xx._pickWithRayInverseMatrix, xx … [truncated]
-     }
- 
-     function Hx(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
-         Zx = arguments.length > 3 ? arguments[3] : void 0,
-         Ux = arguments.length > 4 ? arguments[4] : void 0;
-       Zx || (Zx = xx.getWorldMatrix()), px.length = gx, Ux ? px.origin.iJ(Ux) : px.origin.iJ(xx.position);
-       const bx = Px.i.rN[2];
-       bx.set(0, 0, xx._scene.useRightHandedSystem ? -1 : 1);
- ... (279 more removed lines; see GitHub link above)
+     const GP = SP([0, 0, 0], [0, 0, 0], .07),
+       lP = (0, fP.d)((0, AP.g)(GP), "mobIdle"),
+       wP = SP([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       IP = SP([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       gP = (0, fP.d)((0, AP.g)(wP), "gunReady"),
+       jP = (0, fP.d)((0, AP.g)(IP), "gunAimed")
```

#### 14. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L906` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/310.js#L157) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/310.js#L906)

```diff
-   42442: (xx, px, gx) => {
+   42643: (PP, JP, RP) => {
```

#### 15. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1099-L4256` → after: `L162-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L162-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/310.js#L162-L165) · [Before (L1099-L4256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/310.js#L1099-L4256)

```diff
-     var Zx = gx(42442),
-       Px = gx(40693),
-       Ux = gx(40666),
-       bx = gx(44259),
-       Fx = gx(57018),
-       fx = gx(40687),
-       zx = gx(44383),
-       kx = gx(40779),
-       sx = gx(42449),
-       ax = gx(42396),
-       wx = gx(40700);
-     class Nx {
-       constructor() {
-         this.direction1 = new Ux.o(0, 1, 0), this.direction2 = new Ux.o(0, 1, 0)
-       }
-       startDirectionFunction(xx, px, gx, Zx) {
- ... (3142 more removed lines; see GitHub link above)
+     const AP = new WeakMap;
+ 
+     function fP(PP, JP) {
+       return AP.set(PP, JP), PP
```

#### 16. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4271-L4594` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/310.js#L170-L171) · [Before (L4271-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/310.js#L4271-L4594)

```diff
-       let px, Fx, zx, ax, dx, Yx, qx, hx, nx, ox, Lx, Tx, Cx, Hx, Bx, ex = fx.d,
-         Xx = [],
-         yx = [],
-         Dx = [],
-         Jx = [],
-         Qx = [],
-         Kx = [],
-         Wx = [],
-         tx = [],
-         Ox = [],
-         Vx = [],
-         Mx = [],
-         Gx = [],
-         Sx = [],
-         ux = [],
-         ix = [],
- ... (308 more removed lines; see GitHub link above)
+       return null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : null
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L4)

```diff
-   45170: (xx, px, gx) => {
+   57662: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L6-L8)

```diff
-       e: () => bx,
-       g: () => kx,
-       h: () => zx
+       c: () => sP
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L10-L28` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L8-L9) · [Before (L10-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L10-L28)

```diff
-     var Zx, Px = gx(40700),
-       Ux = gx(40666);
-     ! function(xx) {
-       xx[xx.CW = 0] = "CW", xx[xx.CCW = 1] = "CCW"
-     }(Zx || (Zx = {}));
-     class bx {
-       static Interpolate(xx, px, gx, Zx, Px) {
-         if (0 === xx) return 0;
-         const Ux = 1 - 3 * Zx + 3 * px,
-           bx = 3 * Zx - 6 * px,
-           Fx = 3 * px;
-         let fx = xx;
-         for (let zx = 0; zx < 5; zx++) {
-           const px = fx * fx;
-           fx -= (Ux * (px * fx) + bx * px + Fx * fx - xx) * (1 / (3 * Ux * px + 2 * bx * fx + Fx)), fx = Math.min(1, Math.max(0, fx))
-         }
- ... (3 more removed lines; see GitHub link above)
+     var AP = RP(44662),
+       fP = RP(57666);
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L30-L31` → after: `L11-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L11-L13) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L30-L31)

```diff
-       constructor(xx) {
-         this._radians = xx, this._radians < 0 && (this._radians += 2 * Math.PI)
+       constructor(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.maxDepth = RP, this.gIP = [], this._maxBlockCapacity = JP || 64, this._selectionContent = new AP.e(1024), this._creationFunc = PP
```

#### 5. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L33-L34` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L15-L16) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L33-L34)

```diff
-       degrees() {
-         return 180 * this._radians / Math.PI
+       update(PP, JP, RP) {
+         fP.d._CreateBlocks(PP, JP, RP, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
```

#### 6. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L36-L37` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L18-L21) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L36-L37)

```diff
-       radians() {
-         return this._radians
+       JGP(PP) {
+         for (let JP = 0; JP < this.blocks.length; JP++) {
+           this.blocks[JP].addEntry(PP)
+         }
```

#### 7. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L39-L42` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L23-L26) · [Before (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L39-L42)

```diff
-       static BetweenTwoPoints(xx, px) {
-         const gx = px.subtract(xx),
-           Zx = Math.atan2(gx.y, gx.x);
-         return new Fx(Zx)
+       GV(PP) {
+         for (let JP = 0; JP < this.blocks.length; JP++) {
+           this.blocks[JP].removeEntry(PP)
+         }
```

#### 8. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L44-L51` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L28-L33) · [Before (L44-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L44-L51)

```diff
-       static BetweenTwoVectors(xx, px) {
-         let gx = xx.lengthSquared() * px.lengthSquared();
-         if (0 === gx) return new Fx(Math.PI / 2);
-         gx = Math.sqrt(gx);
-         let Zx = xx.dot(px) / gx;
-         Zx = (0, Px.Clamp)(Zx, -1, 1);
-         const Ux = Math.acos(Zx);
-         return new Fx(Ux)
+       select(PP, JP) {
+         this._selectionContent.reset();
+         for (let RP = 0; RP < this.blocks.length; RP++) {
+           this.blocks[RP].select(PP, this._selectionContent, JP)
+         }
+         return JP ? this._selectionContent.concat(this.gIP) : this._selectionContent.concatWithNoDuplicate(this.gIP), this._selectionContent
```

#### 9. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L53-L54` → after: `L35-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L35-L40) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L53-L54)

```diff
-       static FromRadians(xx) {
-         return new Fx(xx)
+       intersects(PP, JP, RP) {
+         this._selectionContent.reset();
+         for (let AP = 0; AP < this.blocks.length; AP++) {
+           this.blocks[AP].intersects(PP, JP, this._selectionContent, RP)
+         }
+         return RP ? this._selectionContent.concat(this.gIP) : this._selectionContent.concatWithNoDuplicate(this.gIP), this._selectionContent
```

#### 10. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L56-L57` → after: `L42-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L42-L47) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L56-L57)

```diff
-       static FromDegrees(xx) {
-         return new Fx(xx * Math.PI / 180)
+       intersectsRay(PP) {
+         this._selectionContent.reset();
+         for (let JP = 0; JP < this.blocks.length; JP++) {
+           this.blocks[JP].intersectsRay(PP, this._selectionContent)
+         }
+         return this._selectionContent.concatWithNoDuplicate(this.gIP), this._selectionContent
```

#### 11. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L60-L72` → after: `L50-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L50-L54) · [Before (L60-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L60-L72)

```diff
-     class fx {
-       constructor(xx, px, gx) {
-         this.startPoint = xx, this.midPoint = px, this.endPoint = gx;
-         const Zx = Math.pow(px.x, 2) + Math.pow(px.y, 2),
-           Px = (Math.pow(xx.x, 2) + Math.pow(xx.y, 2) - Zx) / 2,
-           bx = (Zx - Math.pow(gx.x, 2) - Math.pow(gx.y, 2)) / 2,
-           fx = (xx.x - px.x) * (px.y - gx.y) - (px.x - gx.x) * (xx.y - px.y);
-         this.centerPoint = new Ux.m((Px * (px.y - gx.y) - bx * (xx.y - px.y)) / fx, ((xx.x - px.x) * bx - (px.x - gx.x) * Px) / fx), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = Fx.BetweenTwoPoints(this.centerPoint, this.startPoint);
-         const zx = this.startAngle.degrees();
-         let kx = Fx.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
-           sx = Fx.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
-         kx - zx > 180 && (kx -= 360), kx - zx < -180 && (kx += 360), sx - kx > 180 && (sx -= 360), sx - kx < -180 && (sx += 360), this.orientation = kx - zx < 0 ? 0 : 1, this.angle = Fx.FromDegrees(0 === this.orientation ? zx - sx : sx - zx)
-       }
+     sP.CreationFuncForMeshes = (PP, JP) => {
+       const RP = PP.yE();
+       !PP.isBlocked && RP.boundingBox.intersectsMinMax(JP.RIP, JP.JIP) && JP.entries.push(PP)
+     }, sP.CreationFuncForSubMeshes = (PP, JP) => {
+       PP.yE().boundingBox.intersectsMinMax(JP.RIP, JP.JIP) && JP.entries.push(PP)
```

#### 12. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L75-L99` → after: `L64-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L64-L71) · [Before (L75-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L75-L99)

```diff
-       constructor(xx, px) {
-         this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new Ux.m(xx, px))
-       }
-       addLineTo(xx, px) {
-         if (this.closed) return this;
-         const gx = new Ux.m(xx, px),
-           Zx = this._points[this._points.length - 1];
-         return this._points.push(gx), this._length += gx.subtract(Zx).length(), this
-       }
-       addArcTo(xx, px, gx, Zx) {
-         let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
-         if (this.closed) return this;
-         const bx = this._points[this._points.length - 1],
-           Fx = new Ux.m(xx, px),
-           zx = new Ux.m(gx, Zx),
-           kx = new fx(bx, Fx, zx);
- ... (9 more removed lines; see GitHub link above)
+       constructor(PP, JP, RP, AP, fP, sP) {
+         this.entries = [], this.yIP = new Array, this._capacity = RP, this._depth = AP, this._maxDepth = fP, this._creationFunc = sP, this._minPoint = PP, this._maxPoint = JP, this.yIP.push(PP.clone()), this.yIP.push(JP.clone()), this.yIP.push(PP.clone()), this.yIP[2].x = JP.x, t … [truncated]
+       }
+       get capacity() {
+         return this._capacity
+       }
+       get RIP() {
+         return this._minPoint
```

#### 13. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L101-L110` → after: `L73-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L73-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L73-L87) · [Before (L101-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L101-L110)

```diff
-       addQuadraticCurveTo(xx, px, gx, Zx) {
-         let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
-         if (this.closed) return this;
-         const Ux = (xx, px, gx, Zx) => (1 - xx) * (1 - xx) * px + 2 * xx * (1 - xx) * gx + xx * xx * Zx,
-           bx = this._points[this._points.length - 1];
-         for (let Fx = 0; Fx <= Px; Fx++) {
-           const fx = Fx / Px,
-             zx = Ux(fx, bx.x, xx, gx),
-             kx = Ux(fx, bx.y, px, Zx);
-           this.addLineTo(zx, kx)
+       get JIP() {
+         return this._maxPoint
+       }
+       addEntry(PP) {
+         if (this.blocks)
+           for (let JP = 0; JP < this.blocks.length; JP++) {
+             this.blocks[JP].addEntry(PP)
+           } else this._creationFunc(PP, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
+       }
+       removeEntry(PP) {
+         if (this.blocks) {
+           for (let JP = 0; JP < this.blocks.length; JP++) {
+             this.blocks[JP].removeEntry(PP)
+           }
+           return
```

#### 14. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L112` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L89-L90) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L112)

```diff
-         return this
+         const JP = this.entries.indexOf(PP);
+         JP > -1 && this.entries.splice(JP, 1)
```

#### 15. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L114-L123` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L92-L95) · [Before (L114-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L114-L123)

```diff
-       addBezierCurveTo(xx, px, gx, Zx, Px, Ux) {
-         let bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
-         if (this.closed) return this;
-         const Fx = (xx, px, gx, Zx, Px) => (1 - xx) * (1 - xx) * (1 - xx) * px + 3 * xx * (1 - xx) * (1 - xx) * gx + 3 * xx * xx * (1 - xx) * Zx + xx * xx * xx * Px,
-           fx = this._points[this._points.length - 1];
-         for (let zx = 0; zx <= bx; zx++) {
-           const kx = zx / bx,
-             sx = Fx(kx, fx.x, xx, gx, Px),
-             ax = Fx(kx, fx.y, px, Zx, Ux);
-           this.addLineTo(sx, ax)
+       addEntries(PP) {
+         for (let JP = 0; JP < PP.length; JP++) {
+           const RP = PP[JP];
+           this.addEntry(RP)
```

#### 16. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L127-L142` → after: `L98-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L98-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L98-L102) · [Before (L127-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L127-L142)

```diff
-       isPointInside(xx) {
-         let px = !1;
-         const gx = this._points.length;
-         for (let Zx = gx - 1, Px = 0; Px < gx; Zx = Px++) {
-           let gx = this._points[Zx],
-             Ux = this._points[Px],
-             bx = Ux.x - gx.x,
-             Fx = Ux.y - gx.y;
-           if (Math.abs(Fx) > Number.EPSILON) {
-             if (Fx < 0 && (gx = this._points[Px], bx = -bx, Ux = this._points[Zx], Fx = -Fx), xx.y < gx.y || xx.y > Ux.y) continue;
-             if (xx.y === gx.y && xx.x === gx.x) return !0;
-             {
-               const Zx = Fx * (xx.x - gx.x) - bx * (xx.y - gx.y);
-               if (0 === Zx) return !0;
-               if (Zx < 0) continue;
-               px = !px
+       select(PP, JP, RP) {
+         if (fP.d.IsInFrustum(this.yIP, PP)) {
+           if (this.blocks) {
+             for (let AP = 0; AP < this.blocks.length; AP++) {
+               this.blocks[AP].select(PP, JP, RP)
```

#### 17. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L144-L146` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L104) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L144-L146)

```diff
-           } else {
-             if (xx.y !== gx.y) continue;
-             if (Ux.x <= xx.x && xx.x <= gx.x || gx.x <= xx.x && xx.x <= Ux.x) return !0
+             return
```

#### 18. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L151-L152` → after: `L109-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L109-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L109-L118) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L151-L152)

```diff
-       close() {
-         return this.closed = !0, this
+       intersects(PP, JP, RP, AP) {
+         if (fP.d.IntersectsSphere(this._minPoint, this._maxPoint, PP, JP)) {
+           if (this.blocks) {
+             for (let fP = 0; fP < this.blocks.length; fP++) {
+               this.blocks[fP].intersects(PP, JP, RP, AP)
+             }
+             return
+           }
+           AP ? RP.concat(this.entries) : RP.concatWithNoDuplicate(this.entries)
+         }
```

#### 19. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L154-L158` → after: `L120-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L120-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L120-L128) · [Before (L154-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L154-L158)

```diff
-       length() {
-         let xx = this._length;
-         if (this.closed) {
-           const px = this._points[this._points.length - 1];
-           xx += this._points[0].subtract(px).length()
+       intersectsRay(PP, JP) {
+         if (PP.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
+           if (this.blocks) {
+             for (let RP = 0; RP < this.blocks.length; RP++) {
+               this.blocks[RP].intersectsRay(PP, JP)
+             }
+             return
+           }
+           JP.concatWithNoDuplicate(this.entries)
```

#### 20. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L162-L166` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L131-L132) · [Before (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L162-L166)

```diff
-       area() {
-         const xx = this._points.length;
-         let px = 0;
-         for (let gx = xx - 1, Zx = 0; Zx < xx; gx = Zx++) px += this._points[gx].x * this._points[Zx].y - this._points[Zx].x * this._points[gx].y;
-         return .5 * px
+       createInnerBlocks() {
+         sP._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
```

#### 21. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L168-L169` → after: `L134-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L134-L144) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L168-L169)

```diff
-       getPoints() {
-         return this._points
+       static _CreateBlocks(PP, JP, RP, fP, SP, GP, lP, wP) {
+         lP.blocks = new Array;
+         const IP = new AP.s((JP.x - PP.x) / 2, (JP.y - PP.y) / 2, (JP.z - PP.z) / 2);
+         for (let AP = 0; AP < 2; AP++)
+           for (let JP = 0; JP < 2; JP++)
+             for (let gP = 0; gP < 2; gP++) {
+               const jP = PP.add(IP.multiplyByFloats(AP, JP, gP)),
+                 vP = PP.add(IP.multiplyByFloats(AP + 1, JP + 1, gP + 1)),
+                 yP = new sP(jP, vP, fP, SP + 1, GP, wP);
+               yP.addEntries(RP), lP.blocks.push(yP)
+             }
```

#### 22. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L171-L183` → after: `L146-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L146-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L146-L167) · [Before (L171-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L171-L183)

```diff
-       getPointAtLengthPosition(xx) {
-         if (xx < 0 || xx > 1) return Ux.m.Zero();
-         const px = xx * this.length();
-         let gx = 0;
-         for (let Zx = 0; Zx < this._points.length; Zx++) {
-           const xx = (Zx + 1) % this._points.length,
-             Px = this._points[Zx],
-             bx = this._points[xx].subtract(Px),
-             Fx = bx.length() + gx;
-           if (px >= gx && px <= Fx) {
-             const xx = bx.normalize(),
-               Zx = px - gx;
-             return new Ux.m(Px.x + xx.x * Zx, Px.y + xx.y * Zx)
+     }
+   },
+   57673: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => IP
+     });
+     var AP = RP(44646),
+       fP = RP(40968),
+       sP = RP(44991),
+       SP = RP(57609),
+       GP = RP(44713),
+       lP = RP(40988),
+       wP = RP(57662);
+     class IP {
+       constructor(PP) {
+         this.name = GP.d.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new SP.z(fP.s.Zero(), new fP.s(1, 1, 1)), (PP = PP || lP.b.LastCreatedScene) && (this.Rp = PP, this.Rp.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.Rp.getActiveSubMeshCandidat … [truncated]
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L185` → after: `L169-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L169-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L169-L186) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L185)

```diff
-           gx = Fx
+         })), this.Rp.onMeshImportedObservable.add((PP => {
+           const JP = this.Rp.selectionOctree;
+           void 0 !== JP && null !== JP && JP.JGP(PP)
+         }))
+       }
+       getActiveMeshCandidates() {
+         return this.Rp.aIP?.select(this.Rp.frustumPlanes) || this.Rp._getDefaultMeshCandidates()
+       }
+       getActiveSubMeshCandidates(PP) {
+         if (PP._submeshesOctree && PP.useOctreeForRenderingSelection) {
+           return PP._submeshesOctree.select(this.Rp.frustumPlanes)
+         }
+         return this.Rp._getDefaultSubMeshCandidates(PP)
+       }
+       getIntersectingSubMeshCandidates(PP, JP) {
+         if (PP._submeshesOctree && PP.useOctreeForPicking) {
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L187` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L188) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L187)

```diff
-         return Ux.m.Zero()
+         return this.Rp._getDefaultSubMeshCandidates(PP)
```

#### 25. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L189-L190` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L190-L195) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L189-L190)

```diff
-       static StartingAt(xx, px) {
-         return new zx(xx, px)
+       getCollidingSubMeshCandidates(PP, JP) {
+         if (PP._submeshesOctree && PP.useOctreeForCollisions) {
+           const RP = JP._velocityWorldLength + Math.max(JP._radius.x, JP._radius.y, JP._radius.z);
+           return PP._submeshesOctree.intersects(JP._basePointWorld, RP)
+         }
+         return this.Rp._getDefaultSubMeshCandidates(PP)
```

#### 26. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L194-L199` → after: `L248-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L248-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L248-L251) · [Before (L194-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L194-L199)

```diff
-       static CreateQuadraticBezier(xx, px, gx, Zx) {
-         Zx = Zx > 2 ? Zx : 3;
-         const Px = [],
-           bx = (xx, px, gx, Zx) => (1 - xx) * (1 - xx) * px + 2 * xx * (1 - xx) * gx + xx * xx * Zx;
-         for (let Fx = 0; Fx <= Zx; Fx++) Px.push(new Ux.o(bx(Fx / Zx, xx.x, px.x, gx.x), bx(Fx / Zx, xx.y, px.y, gx.y), bx(Fx / Zx, xx.z, px.z, gx.z)));
-         return new kx(Px)
+       constructor(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
+           fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AP.e;
+         this.origin = PP, this.direction = JP, this.length = RP, this.epsilon = fP
```

#### 27. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L201-L206` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L253-L254) · [Before (L201-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L201-L206)

```diff
-       static CreateCubicBezier(xx, px, gx, Zx, Px) {
-         Px = Px > 3 ? Px : 4;
-         const bx = [],
-           Fx = (xx, px, gx, Zx, Px) => (1 - xx) * (1 - xx) * (1 - xx) * px + 3 * xx * (1 - xx) * (1 - xx) * gx + 3 * xx * xx * (1 - xx) * Zx + xx * xx * xx * Px;
-         for (let fx = 0; fx <= Px; fx++) bx.push(new Ux.o(Fx(fx / Px, xx.x, px.x, gx.x, Zx.x), Fx(fx / Px, xx.y, px.y, gx.y, Zx.y), Fx(fx / Px, xx.z, px.z, gx.z, Zx.z)));
-         return new kx(bx)
+       clone() {
+         return new gP(this.origin.clone(), this.direction.clone(), this.length)
```

#### 28. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L208-L212` → after: `L256-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L256-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L256-L271) · [Before (L208-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L208-L212)

```diff
-       static CreateHermiteSpline(xx, px, gx, Zx, Px) {
-         const bx = [],
-           Fx = 1 / Px;
-         for (let fx = 0; fx <= Px; fx++) bx.push(Ux.o.Hermite(xx, px, gx, Zx, fx * Fx));
-         return new kx(bx)
+       intersectsBoxMinMax(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const AP = gP._TmpVector3[0].nAP(PP.x - RP, PP.y - RP, PP.z - RP),
+           fP = gP._TmpVector3[1].nAP(JP.x + RP, JP.y + RP, JP.z + RP);
+         let sP, SP, GP, lP, wP = 0,
+           IP = Number.MAX_VALUE;
+         if (Math.abs(this.direction.x) < 1e-7) {
+           if (this.origin.x < AP.x || this.origin.x > fP.x) return !1
+         } else if (sP = 1 / this.direction.x, SP = (AP.x - this.origin.x) * sP, GP = (fP.x - this.origin.x) * sP, GP === -1 / 0 && (GP = 1 / 0), SP > GP && (lP = SP, SP = GP, GP = lP), wP = Math.max(SP, wP), IP = Math.min(GP, IP), wP > IP) return !1;
+         if (Math.abs(this.direction.y) < 1e-7) {
+           if (this.origin.y < AP.y || this.origin.y > fP.y) return !1
+         } else if (sP = 1 / this.direction.y, SP = (AP.y - this.origin.y) * sP, GP = (fP.y - this.origin.y) * sP, GP === -1 / 0 && (GP = 1 / 0), SP > GP && (lP = SP, SP = GP, GP = lP), wP = Math.max(SP, wP), IP = Math.min(GP, IP), wP > IP) return !1;
+         if (Math.abs(this.direction.z) < 1e-7) {
+           if (this.origin.z < AP.z || this.origin.z > fP.z) return !1
+         } else if (sP = 1 / this.direction.z, SP = (AP.z - this.origin.z) * sP, GP = (fP.z - this.origin.z) * sP, GP === -1 / 0 && (GP = 1 / 0), SP > GP && (lP = SP, SP = GP, GP = lP), wP = Math.max(SP, wP), IP = Math.min(GP, IP), wP > IP) return !1;
+         return !0
```

#### 29. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L214-L222` → after: `L273-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L273-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L273-L323) · [Before (L214-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L214-L222)

```diff
-       static CreateCatmullRomSpline(xx, px, gx) {
-         const Zx = [],
-           Px = 1 / px;
-         let bx = 0;
-         if (gx) {
-           const gx = xx.length;
-           for (let Fx = 0; Fx < gx; Fx++) {
-             bx = 0;
-             for (let fx = 0; fx < px; fx++) Zx.push(Ux.o.CatmullRom(xx[Fx % gx], xx[(Fx + 1) % gx], xx[(Fx + 2) % gx], xx[(Fx + 3) % gx], bx)), bx += Px
+       intersectsBox(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this.intersectsBoxMinMax(PP.minimum, PP.maximum, JP)
+       }
+       intersectsSphere(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const RP = PP.center.x - this.origin.x,
+           AP = PP.center.y - this.origin.y,
+           fP = PP.center.z - this.origin.z,
+           sP = RP * RP + AP * AP + fP * fP,
+           SP = PP.radius + JP,
+           GP = SP * SP;
+         if (sP <= GP) return !0;
+         const lP = RP * this.direction.x + AP * this.direction.y + fP * this.direction.z;
+         if (lP < 0) return !1;
+         return sP - lP * lP <= GP
+ ... (35 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L224-L231` → after: `L325-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L325-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L325-L331) · [Before (L224-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L224-L231)

```diff
-           Zx.push(Zx[0])
-         } else {
-           const gx = [];
-           gx.push(xx[0].clone()), gx.push(...xx), gx.push(xx[xx.length - 1].clone());
-           let Fx = 0;
-           for (; Fx < gx.length - 3; Fx++) {
-             bx = 0;
-             for (let xx = 0; xx < px; xx++) Zx.push(Ux.o.CatmullRom(gx[Fx], gx[Fx + 1], gx[Fx + 2], gx[Fx + 3], bx)), bx += Px
+           case "x": {
+             const PP = (this.origin.x - JP) / this.direction.x;
+             return PP > 0 ? null : new fP.s(JP, this.origin.y + this.direction.y * -PP, this.origin.z + this.direction.z * -PP)
+           }
+           case "z": {
+             const PP = (this.origin.z - JP) / this.direction.z;
+             return PP > 0 ? null : new fP.s(this.origin.x + this.direction.x * -PP, this.origin.y + this.direction.y * -PP, JP)
```

#### 31. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L233` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L333-L334) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L233)

```diff
-           Fx--, Zx.push(Ux.o.CatmullRom(gx[Fx], gx[Fx + 1], gx[Fx + 2], gx[Fx + 3], bx))
+           default:
+             return null
```

#### 32. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L237-L239` → after: `L337-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L337-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L337-L339) · [Before (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L237-L239)

```diff
-       static ArcThru3Points(xx, px, gx) {
-         let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
-           Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+       CIP(PP, JP, RP) {
+         let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           sP = arguments.length > 4 ? arguments[4] : void 0,
```

#### 33. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L241-L269` → after: `L341-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L341-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L341-L348) · [Before (L241-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L241-L269)

```diff
-         const Fx = [],
-           fx = px.subtract(xx),
-           zx = gx.subtract(px),
-           sx = xx.subtract(gx),
-           ax = Ux.o.Cross(fx, zx),
-           wx = ax.length();
-         if (wx < Math.pow(10, -8)) return new kx(Fx);
-         const Nx = fx.lengthSquared(),
-           lx = zx.lengthSquared(),
-           Ix = sx.lengthSquared(),
-           cx = ax.lengthSquared(),
-           vx = .5 * fx.length() * zx.length() * sx.length() / wx,
-           dx = -.5 * lx * Ux.o.Dot(fx, sx) / cx,
-           Yx = -.5 * Ix * Ux.o.Dot(fx, zx) / cx,
-           qx = -.5 * Nx * Ux.o.Dot(zx, sx) / cx,
-           hx = xx.scale(dx).add(px.scale(Yx)).add(gx.scale(qx)),
- ... (13 more removed lines; see GitHub link above)
+         const GP = fP.m.Matrix[0];
+         return PP.getWorldMatrix().invertToRef(GP), this._tmpRay ? gP.TransformToRef(this, GP, this._tmpRay) : this._tmpRay = gP.Transform(this, GP), PP.intersects(this._tmpRay, JP, RP, AP, sP, SP)
+       }
+       intersectsMeshes(PP, JP, RP) {
+         RP ? RP.length = 0 : RP = [];
+         for (let AP = 0; AP < PP.length; AP++) {
+           const fP = this.CIP(PP[AP], JP);
+           fP.hit && RP.push(fP)
```

#### 34. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L271` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L350) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L271)

```diff
-         return new kx(Fx)
+         return RP.sort(this._comparePickingInfo), RP
```

#### 35. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L273-L274` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L352-L353) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L273-L274)

```diff
-       constructor(xx) {
-         this._length = 0, this._points = xx, this._length = this._computeLength(xx)
+       _comparePickingInfo(PP, JP) {
+         return PP.distance < JP.distance ? -1 : PP.distance > JP.distance ? 1 : 0
```

#### 36. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L276-L277` → after: `L355-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L355-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L355-L379) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L276-L277)

```diff
-       getPoints() {
-         return this._points
+       intersectionSegment(PP, JP, RP) {
+         const AP = this.origin,
+           sP = fP.m.Cy[0],
+           SP = fP.m.Cy[1],
+           GP = fP.m.Cy[2],
+           lP = fP.m.Cy[3];
+         JP.subtractToRef(PP, sP), this.direction.scaleToRef(gP._Rayl, GP), AP.addToRef(GP, SP), PP.subtractToRef(AP, lP);
+         const wP = fP.s.Dot(sP, sP),
+           IP = fP.s.Dot(sP, GP),
+           jP = fP.s.Dot(GP, GP),
+           vP = fP.s.Dot(sP, lP),
+           yP = fP.s.Dot(GP, lP),
+           zP = wP * jP - IP * IP;
+         let pP, xP, LP = zP,
+           HP = zP;
+         zP < gP._Smallnum ? (pP = 0, LP = 1, xP = yP, HP = jP) : (pP = IP * yP - jP * vP, xP = wP * yP - IP * vP, pP < 0 ? (pP = 0, xP = yP, HP = jP) : pP > LP && (pP = LP, xP = yP + IP, HP = jP)), xP < 0 ? (xP = 0, -vP < 0 ? pP = 0 : -vP > wP ? pP = LP : (pP = -vP, LP = wP)) : x … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L279-L280` → after: `L381-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L381-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L381-L387) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L279-L280)

```diff
-       length() {
-         return this._length
+       update(PP, JP, RP, AP, sP, SP, GP) {
+         if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
+           gP._RayDistant || (gP._RayDistant = gP.Zero()), gP._RayDistant.unprojectRayToRef(PP, JP, RP, AP, fP.d.IdentityReadOnly, SP, GP);
+           const lP = fP.m.Matrix[0];
+           sP.invertToRef(lP), gP.TransformToRef(gP._RayDistant, lP, this)
+         } else this.unprojectRayToRef(PP, JP, RP, AP, sP, SP, GP);
+         return this
```

#### 38. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L282-L287` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L389-L390) · [Before (L282-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L282-L287)

```diff
-       continue (xx) {
-         const px = this._points[this._points.length - 1],
-           gx = this._points.slice(),
-           Zx = xx.getPoints();
-         for (let Px = 1; Px < Zx.length; Px++) gx.push(Zx[Px].subtract(Zx[0]).add(px));
-         return new kx(gx)
+       static Zero() {
+         return new gP(fP.s.Zero(), fP.s.Zero())
```

#### 39. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L289-L291` → after: `L392-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L392-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L392-L418) · [Before (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L289-L291)

```diff
-       _computeLength(xx) {
-         let px = 0;
-         for (let gx = 1; gx < xx.length; gx++) px += xx[gx].subtract(xx[gx - 1]).length();
+       static CreateNew(PP, JP, RP, AP, fP, sP, SP) {
+         return gP.Zero().update(PP, JP, RP, AP, fP, sP, SP)
+       }
+       static CreateNewFromTo(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fP.d.IdentityReadOnly;
+         const AP = new gP(new fP.s(0, 0, 0), new fP.s(0, 0, 0));
+         return gP.CreateFromToToRef(PP, JP, AP, RP)
+       }
+       static CreateFromToToRef(PP, JP, RP) {
+         let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fP.d.IdentityReadOnly;
+         RP.origin.Wk(PP);
+         const sP = JP.subtractToRef(PP, RP.direction),
+           SP = Math.sqrt(sP.x * sP.x + sP.y * sP.y + sP.z * sP.z);
+         return RP.length = SP, RP.direction.normalize(), gP.TransformToRef(RP, AP, RP)
+       }
+       static Transform(PP, JP) {
+ ... (11 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L296` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L673) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L296)

```diff
-   42396: (xx, px, gx) => {
+   57617: (PP, JP, RP) => {
```

#### 41. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L300-L303` → after: `L677-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L677-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L677-L913) · [Before (L300-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L300-L303)

```diff
-     var Zx = gx(42401);
-     const Px = (xx, px, gx) => xx ? xx.getClassName && "Mesh" === xx.getClassName() ? null : !xx.getClassName || "SubMesh" !== xx.getClassName() && "PhysicsBody" !== xx.getClassName() ? xx.clone ? xx.clone() : Array.isArray(xx) ? xx.slice() : gx && "object" === typeof xx ? {
-       ...xx
-     } : null : xx.clone(px) : null;
+     var AP = RP(44547),
+       fP = RP(44553),
+       sP = RP(40968),
+       SP = RP(44813),
+       GP = RP(57625),
+       lP = RP(44769),
+       wP = RP(41014);
+     let IP = (() => {
+         var PP;
+         let JP, RP, lP, wP, IP, gP, jP, vP, yP = GP.d,
+           zP = [],
+           pP = [],
+           xP = [],
+           LP = [],
+           HP = [],
+           ZP = [],
+ ... (221 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L305-L318` → after: `L915-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L915-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L915-L938) · [Before (L305-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L305-L318)

```diff
-       static DeepCopy(xx, px, gx, Ux) {
-         let bx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const Fx = function(xx) {
-           const px = [];
-           do {
-             const gx = Object.getOwnPropertyNames(xx);
-             for (const xx of gx) - 1 === px.indexOf(xx) && px.push(xx)
-           } while (xx = Object.getPrototypeOf(xx));
-           return px
-         }(xx);
-         for (const zx of Fx) {
-           if ("_" === zx[0] && (!Ux || -1 === Ux.indexOf(zx))) continue;
-           if (zx.endsWith("Observable")) continue;
-           if (gx && -1 !== gx.indexOf(zx)) continue;
+       constructor(PP, JP, RP) {
+         this.gradient = PP, this.color1 = JP, this.color2 = RP
+       }
+       getColorToRef(PP) {
+         this.color2 ? AP.g.LerpToRef(this.color1, this.color2, Math.random(), PP) : PP.Wk(this.color1)
+       }
+     }
+     class sP {
+       constructor(PP, JP) {
+         this.gradient = PP, this.color = JP
+       }
+     }
+     class SP {
+       constructor(PP, JP, RP) {
+         this.gradient = PP, this.factor1 = JP, this.factor2 = RP
+       }
+ ... (8 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L320-L333` → after: `L940-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L940-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L940-L942) · [Before (L320-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L320-L333)

```diff
-             kx = typeof Fx;
-           if ("function" !== kx) try {
-             if ("object" === kx)
-               if (Fx instanceof Uint8Array) px[zx] = Uint8Array.from(Fx);
-               else if (Fx instanceof Array) {
-               if (px[zx] = [], Fx.length > 0)
-                 if ("object" == typeof Fx[0])
-                   for (let xx = 0; xx < Fx.length; xx++) {
-                     const gx = Px(Fx[xx], px, bx); - 1 === px[zx].indexOf(gx) && px[zx].push(gx)
-                   } else px[zx] = Fx.slice(0)
-             } else px[zx] = Px(Fx, px, bx);
-             else px[zx] = Fx
-           } catch (fx) {
-             Zx.c.Warn(fx.message)
+             sP = JP[fP + 1];
+           if (PP >= AP.gradient && PP <= sP.gradient) {
+             return void RP(AP, sP, (PP - AP.gradient) / (sP.gradient - AP.gradient))
```

#### 44. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L339` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L1095) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L339)

```diff
-   42401: (xx, px, gx) => {
+   57635: (PP, JP, RP) => {
```

#### 45. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L344-L367` → after: `L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L1148) · [Before (L344-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L344-L367)

```diff
-       static _CheckLimit(xx, px) {
-         let gx = Zx._LogLimitOutputs[xx];
-         return gx ? gx.current++ : (gx = {
-           limit: px,
-           current: 1
-         }, Zx._LogLimitOutputs[xx] = gx), gx.current <= gx.limit
-       }
-       static _GenerateLimitMessage(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const gx = Zx._LogLimitOutputs[xx];
-         if (!gx || !Zx.MessageLimitReached) return;
-         const Px = this._Levels[px];
-         gx.current === gx.limit && Zx[Px.name](Zx.MessageLimitReached.replace(/%LIMIT%/g, "" + gx.limit).replace(/%TYPE%/g, Px.name ?? ""))
-       }
-       static _AddLogEntry(xx) {
-         Zx._LogCache = xx + Zx._LogCache, Zx.OnNewCacheEntry && Zx.OnNewCacheEntry(xx)
- ... (8 more removed lines; see GitHub link above)
+       constructor() {
```

#### 46. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L369-L408` → after: `L1150-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1150-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/311.js#L1150-L4594) · [Before (L369-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/311.js#L369-L408)

```diff
-           px = arguments.length > 1 ? arguments[1] : void 0,
-           gx = arguments.length > 2 ? arguments[2] : void 0;
-         const Px = Array.isArray(px) ? px[0] : px;
-         if (void 0 !== gx && !Zx._CheckLimit(Px, gx)) return;
-         const Ux = Zx._FormatMessage(Px),
-           bx = this._Levels[xx],
-           Fx = Array.isArray(px) ? px.slice(1) : [];
-         bx.logFunc && bx.logFunc("BJS - " + Ux, ...Fx);
-         const fx = `<div style='color:${bx.color}'>${Ux}</div><br>`;
-         Zx._AddLogEntry(fx), Zx._GenerateLimitMessage(Px, xx)
-       }
-       static get LogCache() {
-         return Zx._LogCache
-       }
-       static ClearLogCache() {
-         Zx._LogCache = "", Zx._LogLimitOutputs = {}, Zx.errorsCount = 0
- ... (24 more removed lines; see GitHub link above)
+           JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.radius = PP, this.radiusRange = JP, this.directionRandomizer = RP
+       }
+       startDirectionFunction(PP, JP, RP, AP) {
+         const fP = RP.position.subtract(PP.getTranslation()).normalize(),
+           SP = (0, vP.RandomRange)(0, this.directionRandomizer),
+           GP = (0, vP.RandomRange)(0, this.directionRandomizer),
+           lP = (0, vP.RandomRange)(0, this.directionRandomizer);
+         fP.x += SP, fP.y += GP, fP.z += lP, fP.normalize(), AP ? JP.Wk(fP) : sP.s.TransformNormalFromFloatsToRef(fP.x, fP.y, fP.z, PP, JP)
+       }
+       startPositionFunction(PP, JP, RP, AP) {
+         const fP = this.radius - (0, vP.RandomRange)(0, this.radius * this.radiusRange),
+           SP = (0, vP.RandomRange)(0, 1),
+           GP = (0, vP.RandomRange)(0, 2 * Math.PI),
+           lP = Math.acos(2 * SP - 1),
+ ... (3429 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L35` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L4) · [Before (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L4-L35)

```diff
-   42889: (xx, px, gx) => {
-     function Zx(xx) {
-       return void 0 === xx ? void 0 : [xx[0], xx[1], xx[2]]
-     }
- 
-     function Px(xx) {
-       const px = xx.particles;
-       return {
-         opts: {
-           texture: px.texture,
-           capacity: px.capacity,
-           minLifeTime: px.minLifeTime,
-           maxLifeTime: px.maxLifeTime,
-           minSize: px.minSize,
-           maxSize: px.maxSize,
-           minEmitPower: px.minEmitPower,
- ... (16 more removed lines; see GitHub link above)
+   45603: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L37-L38` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L6-L8) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L37-L38)

```diff
-       e: () => Px,
-       f: () => Zx
+       d: () => SP,
+       f: () => IP,
+       g: () => wP
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L40-L192` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L10-L24) · [Before (L40-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L40-L192)

```diff
-     const Zx = 130,
-       Px = {
-         hat: {
-           hat_0_0: 141,
-           hat_0_1: 141,
-           hat_0_2: 141,
-           hat_0_3: 141,
-           hat_0_4: 141,
-           hat_0_5: 141,
-           hat_0_6: 141,
-           hat_13_0: 148,
-           hat_13_1: 148,
-           hat_13_2: 148,
-           hat_13_3: 148,
-           hat_13_4: 148,
-           hat_13_5: 148,
- ... (137 more removed lines; see GitHub link above)
+     var AP, fP = RP(41003),
+       sP = RP(40968);
+     ! function(PP) {
+       PP[PP.CW = 0] = "CW", PP[PP.CCW = 1] = "CCW"
+     }(AP || (AP = {}));
+     class SP {
+       static Interpolate(PP, JP, RP, AP, fP) {
+         if (0 === PP) return 0;
+         const sP = 1 - 3 * AP + 3 * JP,
+           SP = 3 * AP - 6 * JP,
+           GP = 3 * JP;
+         let lP = PP;
+         for (let wP = 0; wP < 5; wP++) {
+           const JP = lP * lP;
+           lP -= (sP * (JP * lP) + SP * JP + GP * lP - PP) * (1 / (3 * sP * JP + 2 * SP * lP + GP)), lP = Math.min(1, Math.max(0, lP))
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L195-L206` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L28) · [Before (L195-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L195-L206)

```diff
-   },
-   42876: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Fx,
-       g: () => zx,
-       k: () => fx,
-       o: () => sx
-     });
-     var Zx = gx(142),
-       Px = gx(2935),
-       Ux = gx(42881);
-     const bx = ["hat", "head"];
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L208-L217` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L30-L31) · [Before (L208-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L208-L217)

```diff
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
-         this.random = xx, this.pose = {
-           pos: [0, 0, 0],
-           yaw: 0,
-           mode: "flying",
-           seated: !1,
-           moving: !1,
-           clip: void 0
-         }, this.TI = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
+       constructor(PP) {
+         this._radians = PP, this._radians < 0 && (this._radians += 2 * Math.PI)
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L219-L252` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L33-L34) · [Before (L219-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L219-L252)

```diff
-       step(xx) {
-         var px;
-         const {
-           feet: gx,
-           heading: Zx,
-           tuning: Px
-         } = xx, Ux = Math.min(Math.max(xx.dt, 0), .1), {
-           pose: bx,
-           TI: Fx,
-           target: zx
-         } = this;
-         if (this.started && Ux > 0) {
-           const xx = Math.hypot(gx[0] - this.lastFeet[0], gx[1] - this.lastFeet[1], gx[2] - this.lastFeet[2]);
-           this.speed += (xx / Ux - this.speed) * Math.min(Ux / .15, 1)
-         }
-         this.lastFeet[0] = gx[0], this.lastFeet[1] = gx[1], this.lastFeet[2] = gx[2];
- ... (18 more removed lines; see GitHub link above)
+       degrees() {
+         return 180 * this._radians / Math.PI
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L254-L255` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L36-L37) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L254-L255)

```diff
-       reset() {
-         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
+       radians() {
+         return this._radians
```

#### 8. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L257-L258` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L39-L42) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L257-L258)

```diff
-       tricking(xx) {
-         return void 0 !== xx.trick && this.trickS < xx.trick.lengthS
+       static BetweenTwoPoints(PP, JP) {
+         const RP = JP.subtract(PP),
+           AP = Math.atan2(RP.y, RP.x);
+         return new GP(AP)
```

#### 9. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L260-L266` → after: `L44-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L44-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L44-L51) · [Before (L260-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L260-L266)

```diff
-       stepTrick(xx, px, gx) {
-         var Zx;
-         this.trickS += gx;
-         const {
-           trick: Px
-         } = xx;
-         Px && void 0 !== (null === (Zx = xx.clips) || void 0 === Zx ? void 0 : Zx.trick) && px && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Px)), this.untilTrickS -= gx, this.untilTrickS <= 0 && !this.tricking(xx) && (this.trickS = 0, this.untilTrickS = … [truncated]
+       static BetweenTwoVectors(PP, JP) {
+         let RP = PP.lengthSquared() * JP.lengthSquared();
+         if (0 === RP) return new GP(Math.PI / 2);
+         RP = Math.sqrt(RP);
+         let AP = PP.dot(JP) / RP;
+         AP = (0, fP.Clamp)(AP, -1, 1);
+         const sP = Math.acos(AP);
+         return new GP(sP)
```

#### 10. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L268-L273` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L53-L54) · [Before (L268-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L268-L273)

```diff
-       trickGap(xx) {
-         let {
-           minGapS: px,
-           maxGapS: gx
-         } = xx;
-         return px + (gx - px) * this.random()
+       static FromRadians(PP) {
+         return new GP(PP)
```

#### 11. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L275-L276` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L56-L57) · [Before (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L275-L276)

```diff
-       sP(xx, px) {
-         return "perched" === xx ? this.perchLocked ? "perch" : "land" : this.tricking(px) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
+       static FromDegrees(PP) {
+         return new GP(PP * Math.PI / 180)
```

#### 12. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L279-L290` → after: `L60-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L60-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L60-L71) · [Before (L279-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L279-L290)

```diff
- 
-     function fx(xx, px) {
-       return xx.bobAmplitude * Math.sin(2 * Math.PI * xx.bobHz * px)
-     }
- 
-     function zx(xx, px) {
-       let gx = Ux.f;
-       for (const Fx of bx) {
-         const bx = xx[Fx];
-         if (void 0 === bx) continue;
-         const fx = (0, Zx.d)(Ux.e[Fx], bx);
-         void 0 !== fx && fx > gx && !kx((0, Zx.d)(Px.i[Fx], bx), px) && (gx = fx)
+     class lP {
+       constructor(PP, JP, RP) {
+         this.startPoint = PP, this.midPoint = JP, this.endPoint = RP;
+         const AP = Math.pow(JP.x, 2) + Math.pow(JP.y, 2),
+           fP = (Math.pow(PP.x, 2) + Math.pow(PP.y, 2) - AP) / 2,
+           SP = (AP - Math.pow(RP.x, 2) - Math.pow(RP.y, 2)) / 2,
+           lP = (PP.x - JP.x) * (JP.y - RP.y) - (JP.x - RP.x) * (PP.y - JP.y);
+         this.centerPoint = new sP.o((fP * (JP.y - RP.y) - SP * (PP.y - JP.y)) / lP, ((PP.x - JP.x) * SP - (JP.x - RP.x) * fP) / lP), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = GP.BetweenTwoPoints(this.centerPoint, this.startPoint);
+         const wP = this.startAngle.degrees();
+         let IP = GP.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
+           gP = GP.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
+         IP - wP > 180 && (IP -= 360), IP - wP < -180 && (IP += 360), gP - IP > 180 && (gP -= 360), gP - IP < -180 && (gP += 360), this.orientation = IP - wP < 0 ? 0 : 1, this.angle = GP.FromDegrees(0 === this.orientation ? wP - gP : gP - wP)
```

#### 13. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L303-L421` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L74-L76) · [Before (L303-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L303-L421)

```diff
- 
-     function sx(xx, px, gx, Zx, Px) {
-       const [Ux, bx, Fx] = gx;
-       xx[0] = px[0] + Ux * Px + Fx * Zx, xx[1] = px[1] + bx, xx[2] = px[2] - Ux * Zx + Fx * Px
-     }
-   },
-   42593: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => bx
-     });
-     var Zx = gx(505),
-       Px = gx.n(Zx);
-     const Ux = [0, 0, 0];
- 
-     function bx(xx, px, gx, Zx, bx, Fx) {
-       const fx = Zx ? xx.cameraRotationOffset : Px().ZERO;
- ... (103 more removed lines; see GitHub link above)
+     class wP {
+       constructor(PP, JP) {
+         this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new sP.o(PP, JP))
```

#### 14. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L423-L627` → after: `L78-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L78-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L78-L97) · [Before (L423-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L423-L627)

```diff
-     }
- 
-     function qx() {
-       return Promise.all([gx.e(322), gx.e(323), gx.e(320), gx.e(330), gx.e(324), gx.e(329), gx.e(327), gx.e(319), gx.e(332), gx.e(348), gx.e(331), gx.e(325), gx.e(326), gx.e(310), gx.e(0)]).then((() => gx(56978)))
-     }
-     async function hx() {
-       return (await qx()).createSceneParticleSystem
-     }
-     async function nx() {
-       Promise.all([gx.e(322), gx.e(664)]).then((() => gx(57065))).then((xx => {
-         xx.installImageBitmapTextureLoader()
-       })).catch((() => {}));
-       const [xx, px] = await Promise.all([qx(), Promise.all([gx.e(322), gx.e(323), gx.e(320), gx.e(330), gx.e(324), gx.e(329), gx.e(327), gx.e(319), gx.e(332), gx.e(348), gx.e(331), gx.e(325), gx.e(326), gx.e(310), gx.e(0)]).then((() => gx(57073))), Promise.all([gx.e(322), gx.e(3 … [truncated]
-       return (0, Fx.d)(px.SkyMaterial), xx.default
-     }
- 
- ... (189 more removed lines; see GitHub link above)
+       addLineTo(PP, JP) {
+         if (this.closed) return this;
+         const RP = new sP.o(PP, JP),
+           AP = this._points[this._points.length - 1];
+         return this._points.push(RP), this._length += RP.subtract(AP).length(), this
+       }
+       addArcTo(PP, JP, RP, AP) {
+         let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
+         if (this.closed) return this;
+         const SP = this._points[this._points.length - 1],
+           GP = new sP.o(PP, JP),
+           wP = new sP.o(RP, AP),
+           IP = new lP(SP, GP, wP);
+         let gP = IP.angle.radians() / fP;
+         0 === IP.orientation && (gP *= -1);
+         let jP = IP.startAngle.radians() + gP;
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L629-L660` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L99-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L99-L110) · [Before (L629-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L629-L660)

```diff
-       },
-       ax = {
-         name: "Cape",
-         className: "CapeMaterialPlugin",
-         priority: 200,
-         defines: (xx, px) => ({
-           ...(0, Zx.b)("CAPE"),
-           BLOXD_CAPE_BONES: `${xx}`,
-           BLOXD_CAPE_MAX_Y: (0, Px.Cb)(px)
-         }),
-         getUniforms(xx) {
-           return (0, Ux.c)(function(xx) {
-             const px = [];
-             for (let gx = 0; gx < xx; gx++) px.push({
-               name: `skele${gx}`,
-               type: "highp vec3"
- ... (16 more removed lines; see GitHub link above)
+         return this
+       }
+       addQuadraticCurveTo(PP, JP, RP, AP) {
+         let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
+         if (this.closed) return this;
+         const sP = (PP, JP, RP, AP) => (1 - PP) * (1 - PP) * JP + 2 * PP * (1 - PP) * RP + PP * PP * AP,
+           SP = this._points[this._points.length - 1];
+         for (let GP = 0; GP <= fP; GP++) {
+           const lP = GP / fP,
+             wP = sP(lP, SP.x, PP, RP),
+             IP = sP(lP, SP.y, JP, AP);
+           this.addLineTo(wP, IP)
```

#### 16. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L662-L703` → after: `L112-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L112-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L112-L123) · [Before (L662-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L662-L703)

```diff
-       };
-     (0, bx.k)(ax)
-   },
-   42416: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => kx,
-       d: () => sx
-     });
-     var Zx = gx(40787),
-       Px = gx(40887),
-       Ux = gx(40791),
-       bx = gx(40803);
-     const Fx = "bloxdTextLodBias",
-       fx = [{
-         name: Fx,
-         type: "float"
- ... (26 more removed lines; see GitHub link above)
+         return this
+       }
+       addBezierCurveTo(PP, JP, RP, AP, fP, sP) {
+         let SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
+         if (this.closed) return this;
+         const GP = (PP, JP, RP, AP, fP) => (1 - PP) * (1 - PP) * (1 - PP) * JP + 3 * PP * (1 - PP) * (1 - PP) * RP + 3 * PP * PP * (1 - PP) * AP + PP * PP * PP * fP,
+           lP = this._points[this._points.length - 1];
+         for (let wP = 0; wP <= SP; wP++) {
+           const IP = wP / SP,
+             gP = GP(IP, lP.x, PP, RP, fP),
+             jP = GP(IP, lP.y, JP, AP, sP);
+           this.addLineTo(gP, jP)
```

#### 17. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L705-L840` → after: `L125-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L125-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L125-L146) · [Before (L705-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L705-L840)

```diff
-       };
-     (0, bx.k)(sx)
-   },
-   42472: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => zx,
-       d: () => Fx,
-       f: () => fx
-     });
-     var Zx = gx(40945),
-       Px = gx(40822);
-     const Ux = new Set;
-     let bx = null;
- 
-     function Fx(xx) {
-       bx = xx
- ... (120 more removed lines; see GitHub link above)
+         return this
+       }
+       isPointInside(PP) {
+         let JP = !1;
+         const RP = this._points.length;
+         for (let AP = RP - 1, fP = 0; fP < RP; AP = fP++) {
+           let RP = this._points[AP],
+             sP = this._points[fP],
+             SP = sP.x - RP.x,
+             GP = sP.y - RP.y;
+           if (Math.abs(GP) > Number.EPSILON) {
+             if (GP < 0 && (RP = this._points[fP], SP = -SP, sP = this._points[AP], GP = -GP), PP.y < RP.y || PP.y > sP.y) continue;
+             if (PP.y === RP.y && PP.x === RP.x) return !0;
+             {
+               const AP = GP * (PP.x - RP.x) - SP * (PP.y - RP.y);
+               if (0 === AP) return !0;
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L843-L873` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L149) · [Before (L843-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L843-L873)

```diff
-         let Fx;
-         return Fx = "string" !== typeof xx && "str" in xx ? xx : {
-             str: xx
-           }, null !== (gx = Fx.style) && void 0 !== gx && gx.fontSize ? Fx.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : Fx.style ? Fx.style.fontSize = `${px}px` : Fx.style = {
-             fontSize: `${px}px`
-           },
-           function(xx) {
-             if ("object" !== typeof xx.str || !("translationKey" in xx.str)) return [xx];
-             const px = Px.g.get().getCurrentLanguageCode(),
-               gx = (0, Zx.s)(xx.str.params, Lx.b.shown),
-               Ux = (0, Zx.x)(px, xx.str.translationKey, gx);
-             if (Ux.every((xx => "string" === typeof xx))) return [xx];
-             return Ux.map((px => "string" === typeof px ? {
-               str: px,
-               style: xx.style
-             } : {
- ... (15 more removed lines; see GitHub link above)
+         return JP
```

#### 19. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L875-L911` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L151-L152) · [Before (L875-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L875-L911)

```diff
-     }
- 
-     function ix(xx) {
-       return xx && void 0 !== xx.str
-     }
- 
-     function rx(xx) {
-       return xx && "object" === typeof xx && "icon" in xx && !("mainRGB" in xx)
-     }
- 
-     function mx(xx) {
-       return xx && "object" === typeof xx && "mainRGB" in xx
-     }
- 
-     function Ex(xx) {
-       var px, gx;
- ... (21 more removed lines; see GitHub link above)
+       close() {
+         return this.closed = !0, this
```

#### 20. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L913-L925` → after: `L154-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L154-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L154-L160) · [Before (L913-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L913-L925)

```diff
-       return "entityName" in xx.str ? (0, ox.e)(xx.str.entityName, Lx.b.shown) : ""
-     }
- 
-     function xp(xx, px) {
-       if ((0, nx.P)(xx) || 0 === xx.length) return {
-         width: 0,
-         height: 0,
-         sizeCache: []
-       };
-       let gx = 0;
-       for (const bx of xx) {
-         const xx = sp(bx);
-         gx = Math.max(gx, xx)
+       length() {
+         let PP = this._length;
+         if (this.closed) {
+           const JP = this._points[this._points.length - 1];
+           PP += this._points[0].subtract(JP).length()
+         }
+         return PP
```

#### 21. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L927-L937` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L162-L166) · [Before (L927-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L927-L937)

```diff
-       const Zx = gx + Vx.VERTICAL_PADDING,
-         Px = [];
-       let Ux = 0;
-       Ux += Zp(void 0, xx[0]);
-       for (let bx = 0; bx < xx.length; bx++) {
-         const gx = xx[bx],
-           Zx = {
-             x: Ux,
-             width: 0
-           };
-         Ux += pp(gx, px), Ux += Zp(gx, xx[bx + 1]), Zx.width = Ux - Zx.x, Px.push(Zx)
+       area() {
+         const PP = this._points.length;
+         let JP = 0;
+         for (let RP = PP - 1, AP = 0; AP < PP; RP = AP++) JP += this._points[RP].x * this._points[AP].y - this._points[AP].x * this._points[RP].y;
+         return .5 * JP
```

#### 22. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L939-L942` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L168-L169) · [Before (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L939-L942)

```diff
-       return {
-         width: Ux,
-         height: Zx,
-         sizeCache: Px
+       getPoints() {
+         return this._points
```

#### 23. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L944-L982` → after: `L171-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L171-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L171-L190) · [Before (L944-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L944-L982)

```diff
-     }
- 
-     function pp(xx, px) {
-       if (rx(xx)) return sp(xx);
-       if (mx(xx)) return xx.icon === bx.q ? Fx.e + Vx.HORIZONTAL_PADDING : function(xx) {
-         const px = jx(xx);
-         if (!px) return Gx;
-         const [gx, Zx] = px.icon;
-         return Gx * (gx / Zx)
-       }(xx.icon) + Vx.HORIZONTAL_PADDING;
-       const gx = Ex(xx);
-       return function(xx, px, gx) {
-         return gx.font = px, gx.measureText(xx).width
-       }(Ax(xx), gx, px)
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+       getPointAtLengthPosition(PP) {
+         if (PP < 0 || PP > 1) return sP.o.Zero();
+         const JP = PP * this.length();
+         let RP = 0;
+         for (let AP = 0; AP < this._points.length; AP++) {
+           const PP = (AP + 1) % this._points.length,
+             fP = this._points[AP],
+             SP = this._points[PP].subtract(fP),
+             GP = SP.length() + RP;
+           if (JP >= RP && JP <= GP) {
+             const PP = SP.normalize(),
+               AP = JP - RP;
+             return new sP.o(fP.x + PP.x * AP, fP.y + PP.y * AP)
+           }
+           RP = GP
+         }
+ ... (4 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L985-L1063` → after: `L193-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L193-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L193-L222) · [Before (L985-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L985-L1063)

```diff
- 
-     function fp(xx, px, gx, Zx, Px, fx) {
-       var wx;
-       let Nx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : bp;
-       if (rx(xx)) {
-         const Zx = sp(xx);
-         return function(xx, px, gx, Zx, Px) {
-           var bx;
-           let Fx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : bp;
-           const fx = (0, ax.l)(Px);
-           gx += Vx.VERTICAL_PADDING / 2;
-           const wx = Fx(),
-             Nx = (0, ex.i)(xx.icon),
-             lx = (0, Kx.d)(xx.icon);
-           if (lx) {
-             var Ix;
- ... (63 more removed lines; see GitHub link above)
+     class IP {
+       static CreateQuadraticBezier(PP, JP, RP, AP) {
+         AP = AP > 2 ? AP : 3;
+         const fP = [],
+           SP = (PP, JP, RP, AP) => (1 - PP) * (1 - PP) * JP + 2 * PP * (1 - PP) * RP + PP * PP * AP;
+         for (let GP = 0; GP <= AP; GP++) fP.push(new sP.s(SP(GP / AP, PP.x, JP.x, RP.x), SP(GP / AP, PP.y, JP.y, RP.y), SP(GP / AP, PP.z, JP.z, RP.z)));
+         return new IP(fP)
+       }
+       static CreateCubicBezier(PP, JP, RP, AP, fP) {
+         fP = fP > 3 ? fP : 4;
+         const SP = [],
+           GP = (PP, JP, RP, AP, fP) => (1 - PP) * (1 - PP) * (1 - PP) * JP + 3 * PP * (1 - PP) * (1 - PP) * RP + 3 * PP * PP * (1 - PP) * AP + PP * PP * PP * fP;
+         for (let lP = 0; lP <= fP; lP++) SP.push(new sP.s(GP(lP / fP, PP.x, JP.x, RP.x, AP.x), GP(lP / fP, PP.y, JP.y, RP.y, AP.y), GP(lP / fP, PP.z, JP.z, RP.z, AP.z)));
+         return new IP(SP)
+       }
+       static CreateHermiteSpline(PP, JP, RP, AP, fP) {
+ ... (14 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1065-L1081` → after: `L224-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L224-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L224-L231) · [Before (L1065-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L1065-L1081)

```diff
-           if (!hx) return;
-           const nx = new Image;
-           Nx && (nx.crossOrigin = "anonymous");
-           if (nx.src = hx, qx) return void(nx.onload = () => {
-             const px = function(xx, px) {
-               let [gx, Zx, Px] = px;
-               const Ux = document.createElement("canvas");
-               Ux.width = xx.naturalWidth, Ux.height = xx.naturalHeight;
-               const bx = Ux.getContext("2d", {
-                 willReadFrequently: !0
-               });
-               return bx.drawImage(xx, 0, 0), bx.globalCompositeOperation = "multiply", bx.fillStyle = `rgb(${gx}, ${Zx}, ${Px})`, bx.fillRect(0, 0, Ux.width, Ux.height), bx.globalCompositeOperation = "destination-in", bx.drawImage(xx, 0, 0), Ux
-             }(nx, qx);
-             Ox[xx.icon] = px, cx(px), (0, Yx.l)(Px)
-           });
-           tx[xx.icon] = nx, nx.onload = () => {
- ... (1 more removed lines; see GitHub link above)
+           AP.push(AP[0])
+         } else {
+           const RP = [];
+           RP.push(PP[0].clone()), RP.push(...PP), RP.push(PP[PP.length - 1].clone());
+           let GP = 0;
+           for (; GP < RP.length - 3; GP++) {
+             SP = 0;
+             for (let PP = 0; PP < JP; PP++) AP.push(sP.s.CatmullRom(RP[GP], RP[GP + 1], RP[GP + 2], RP[GP + 3], SP)), SP += fP
```

#### 26. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1083` → after: `L233-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L233-L235) · [Before (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L1083)

```diff
-         }(xx, px, gx, Zx, Px, Nx), Zx
+           GP--, AP.push(sP.s.CatmullRom(RP[GP], RP[GP + 1], RP[GP + 2], RP[GP + 3], SP))
+         }
+         return new IP(AP)
```

#### 27. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1085-L1108` → after: `L237-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L237-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L237-L271) · [Before (L1085-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L1085-L1108)

```diff
-       const lx = (0, ax.l)(Px);
-       if (mx(xx)) {
-         const Px = null !== fx && void 0 !== fx ? fx : pp(xx, lx);
-         return function(xx, px, gx, Zx, Px, Ux) {
-           var fx, zx;
-           if (xx.icon === bx.q) {
-             const xx = Ux;
-             return void(0, Fx.i)(xx, px, gx, Zx, Px, ((px, gx, Zx, Px, Ux, bx) => {
-               Jx(xx, px, gx, Zx, Px, Ux, bx, Vx.TEXT_SHADOW_WIDTH)
-             }))
-           }
-           Ux.fillStyle = xx.mainRGB, Ux.fillRect(px, gx, Zx, Px);
-           const kx = jx(xx.icon);
-           if (!kx) return;
-           const sx = (null === (fx = xx.nameTag) || void 0 === fx ? void 0 : fx.iconRGB) || "white",
-             ax = (null === (zx = xx.nameTag) || void 0 === zx ? void 0 : zx.iconShadowRGB) || "black",
- ... (8 more removed lines; see GitHub link above)
+       static ArcThru3Points(PP, JP, RP) {
+         let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
+           fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           SP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         const GP = [],
+           lP = JP.subtract(PP),
+           wP = RP.subtract(JP),
+           gP = PP.subtract(RP),
+           jP = sP.s.Cross(lP, wP),
+           vP = jP.length();
+         if (vP < Math.pow(10, -8)) return new IP(GP);
+         const yP = lP.lengthSquared(),
+           zP = wP.lengthSquared(),
+           pP = gP.lengthSquared(),
+           xP = jP.lengthSquared(),
+           LP = .5 * lP.length() * wP.length() * gP.length() / vP,
+ ... (19 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1110-L1135` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L273-L274) · [Before (L1110-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L1110-L1135)

```diff
-       const Ix = Ax(xx);
-       if (0 === Ix.length) return 0;
-       const cx = Ex(xx);
-       lx.font = cx;
-       const vx = null !== fx && void 0 !== fx ? fx : pp(xx, lx),
-         dx = ix(xx) && null !== (wx = (0, Ux.Ub)(xx.style)) && void 0 !== wx ? wx : "white";
-       let qx = gx + Zx;
-       return qx -= Vx.VERTICAL_PADDING, qx += ix(xx) ? 5 : 0,
-         function(xx, px, gx, Zx, Px, Ux, bx) {
-           let Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Vx.TEXT_SHADOW_WIDTH;
-           for (const fx of [-1, 1])
-             for (const Px of [-1, 1]) zp(bx, xx, px + Fx * fx, gx + Fx * Px, Zx, Ux);
-           zp(bx, xx, px, gx, Zx, Px)
-         }(Ix, px, qx, cx, dx, "black", lx), vx
-     }
- 
- ... (10 more removed lines; see GitHub link above)
+       constructor(PP) {
+         this._length = 0, this._points = PP, this._length = this._computeLength(PP)
```

#### 29. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1137-L1187` → after: `L276-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L276-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L276-L292) · [Before (L1137-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L1137-L1187)

```diff
-       return Vx.DEFAULT_FONT_SIZE
-     }
- 
-     function ap(xx, px, gx) {
-       let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-         Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const bx = xx.Ts.pG(),
-         Fx = (0, Yx.h)(xx, `${gx}Tex`, Zx, Px, {
-           mipped: wx.h.nearestLinearMipLinear,
-           unmipped: wx.h.nearestLinearMipNearest
-         }),
-         fx = (0, Nx.q)(xx.Ts, gx, (0, lx.k)({
-           width: 1,
-           height: 1
-         }));
- ... (35 more removed lines; see GitHub link above)
+       getPoints() {
+         return this._points
+       }
+       length() {
+         return this._length
+       }
+       continue (PP) {
+         const JP = this._points[this._points.length - 1],
+           RP = this._points.slice(),
+           AP = PP.getPoints();
+         for (let fP = 1; fP < AP.length; fP++) RP.push(AP[fP].subtract(AP[0]).add(JP));
+         return new IP(RP)
+       }
+       _computeLength(PP) {
+         let JP = 0;
+         for (let RP = 1; RP < PP.length; RP++) JP += PP[RP].subtract(PP[RP - 1]).length();
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1198` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L296) · [Before (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L1198)

```diff
-   42410: (xx, px, gx) => {
+   42694: (PP, JP, RP) => {
```

#### 31. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1200-L1203` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L298) · [Before (L1200-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L1200-L1203)

```diff
-       e: () => zx,
-       h: () => bx,
-       k: () => fx,
-       l: () => Fx
+       b: () => sP
```

#### 32. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1205-L1234` → after: `L300-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L300-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L300-L335) · [Before (L1205-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L1205-L1234)

```diff
-     var Zx = gx(40844),
-       Px = gx(40822),
-       Ux = gx(42416);
- 
-     function bx(xx, px, gx, Px, Ux) {
-       const bx = function(xx) {
-           return !xx.Ts.engine.needPOTTextures
-         }(xx),
-         Fx = bx ? Ux.mipped : Ux.unmipped;
-       return (0, Zx.n)(xx.Ts.pG(), px, {
-         width: gx,
-         height: Px,
-         mipmaps: bx,
-         samplingMode: Fx,
-         hasAlpha: !0
-       })
- ... (14 more removed lines; see GitHub link above)
+     var AP = RP(42702);
+     const fP = (PP, JP, RP) => PP ? PP.getClassName && "Mesh" === PP.getClassName() ? null : !PP.getClassName || "SubMesh" !== PP.getClassName() && "PhysicsBody" !== PP.getClassName() ? PP.clone ? PP.clone() : Array.isArray(PP) ? PP.slice() : RP && "object" === typeof PP ? {
+       ...PP
+     } : null : PP.clone(JP) : null;
+     class sP {
+       static DeepCopy(PP, JP, RP, sP) {
+         let SP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const GP = function(PP) {
+           const JP = [];
+           do {
+             const RP = Object.getOwnPropertyNames(PP);
+             for (const PP of RP) - 1 === JP.indexOf(PP) && JP.push(PP)
+           } while (PP = Object.getPrototypeOf(PP));
+           return JP
+         }(PP);
+         for (const wP of GP) {
+ ... (20 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1244-L1253` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L339) · [Before (L1244-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L1244-L1253)

```diff
-   42478: (xx, px, gx) => {
-     function Zx(xx, px) {
-       return "object" === typeof xx && null !== xx ? Object.assign(xx, {
-         startStep: px
-       }) : xx
-     }
- 
-     function Px(xx) {
-       return "object" === typeof xx && null !== xx && "startStep" in xx ? xx.startStep : null
-     }
+   42702: (PP, JP, RP) => {
```

#### 34. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1255-L1283` → after: `L341-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L341-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L341-L393) · [Before (L1255-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L1255-L1283)

```diff
-       e: () => Px,
-       f: () => Zx
-     })
-   },
-   42533: (xx, px, gx) => {
-     var Zx = {
-       "./cape_cow_cream.png": 30176,
-       "./cape_cow_normal.png": 30182,
-       "./cape_creator_level1.png": 30185,
-       "./cape_creator_level2.png": 30190,
-       "./cape_creator_level3.png": 30196,
-       "./cape_gift.png": 30202,
-       "./cape_none.png": 30209,
-       "./cape_pig.png": 30215,
-       "./cape_sheep.png": 30220,
-       "./cape_super.png": 30225,
- ... (13 more removed lines; see GitHub link above)
+       e: () => AP
+     });
+     class AP {
+       static _CheckLimit(PP, JP) {
+         let RP = AP._LogLimitOutputs[PP];
+         return RP ? RP.current++ : (RP = {
+           limit: JP,
+           current: 1
+         }, AP._LogLimitOutputs[PP] = RP), RP.current <= RP.limit
+       }
+       static _GenerateLimitMessage(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const RP = AP._LogLimitOutputs[PP];
+         if (!RP || !AP.MessageLimitReached) return;
+         const fP = this._Levels[JP];
+         RP.current === RP.limit && AP[fP.name](AP.MessageLimitReached.replace(/%LIMIT%/g, "" + RP.limit).replace(/%TYPE%/g, fP.name ?? ""))
+ ... (37 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1287-L1289` → after: `L396-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L396-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/312.js#L396-L408) · [Before (L1287-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/312.js#L1287-L1289)

```diff
-     Px.keys = function() {
-       return Object.keys(Zx)
-     }, Px.resolve = Ux, xx.exports = Px, Px.id = 42533
+     AP.NoneLogLevel = 0, AP.MessageLogLevel = 1, AP.WarningLogLevel = 2, AP.ErrorLogLevel = 4, AP.AllLogLevel = 7, AP.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", AP._LogCache = "", AP._LogLimitOutputs = {}, AP._Levels =  … [truncated]
+       color: "white",
+       logFunc: console.log,
+       name: "Log"
+     }, {
+       color: "orange",
+       logFunc: console.warn,
+       name: "Warn"
+     }, {}, {
+       color: "red",
+       logFunc: console.error,
+       name: "Error"
+     }], AP.errorsCount = 0, AP.Log = AP._LogEnabled.bind(AP, AP.MessageLogLevel), AP.Warn = AP._LogEnabled.bind(AP, AP.WarningLogLevel), AP.Error = AP._LogEnabled.bind(AP, AP.ErrorLogLevel)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (77 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L36` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L4-L18) · [Before (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L4-L36)

```diff
-   43475: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       default: () => Gg
-     });
-     const Zx = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
-     var Px = gx(74),
-       Ux = gx(3903),
-       bx = gx(1352),
-       Fx = gx.n(bx),
-       fx = gx(24),
-       zx = gx(1715),
-       kx = gx(47),
-       sx = gx(1429),
-       ax = gx(39974),
-       wx = gx(1764),
-       Nx = gx(32);
- ... (17 more removed lines; see GitHub link above)
+   42851: (PP, JP, RP) => {
+     var AP = {
+       "./cape_cow_cream.png": 30397,
+       "./cape_cow_normal.png": 30401,
+       "./cape_creator_level1.png": 30408,
+       "./cape_creator_level2.png": 30415,
+       "./cape_creator_level3.png": 30424,
+       "./cape_gift.png": 30430,
+       "./cape_none.png": 30435,
+       "./cape_pig.png": 30442,
+       "./cape_sheep.png": 30451,
+       "./cape_super.png": 30459,
+       "./cape_super_inverted.png": 30464,
+       "./cape_youtuber.png": 30470
+     };
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L39-L40` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L21-L22) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L39-L40)

```diff
-       const px = 100 / 3;
-       return [xx % 3 * px, Math.floor(xx / 3) * px]
+       var JP = sP(PP);
+       return RP(JP)
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L43-L159` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L25-L28) · [Before (L43-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L43-L159)

```diff
-     function Yx(xx, px, gx) {
-       return function(xx, px, gx, Zx, Px) {
-         const Ux = gx / 3,
-           bx = xx => Math.min(2, Math.max(0, Math.floor(xx / Ux)));
-         return 3 * bx(Px - px) + 2 - bx(Zx - xx)
-       }(xx.santaMarketMinX, xx.santaMarketMinZ, xx.santaMarketSize, px, gx)
-     }
-     const qx = "secretSantaDistrictEntered",
-       hx = "data-here";
-     class nx {
-       constructor() {
-         this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
-       }
-       reset() {
-         this.here = -1, this.bannerAt = [], this.setBanner(null)
-       }
- ... (101 more removed lines; see GitHub link above)
+     function sP(PP) {
+       if (!RP.o(AP, PP)) {
+         var JP = new Error("Cannot find module '" + PP + "'");
+         throw JP.code = "MODULE_NOT_FOUND", JP
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L162-L181` → after: `L32-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L32-L38) · [Before (L162-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L162-L181)

```diff
-     class Bx {
-       constructor(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.at = xx, this.minSpanMs = px, this.element = null, this.animation = null
-       }
-       bind(xx, px, gx) {
-         this.element = xx, this.run(px, gx)
-       }
-       run(xx) {
-         var px;
-         let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
-         if (null === (px = this.animation) || void 0 === px || px.cancel(), this.animation = null, !this.element || null === xx) return;
-         const Zx = Math.max(1, gx, this.minSpanMs),
-           Px = Zx - gx,
-           Ux = xx => Math.max(0, Math.min(1, xx / Zx));
-         this.animation = this.element.animate([this.at(Ux(Math.max(0, xx) + Px)), this.at(Ux(Px))], {
- ... (4 more removed lines; see GitHub link above)
+     fP.keys = function() {
+       return Object.keys(AP)
+     }, fP.resolve = sP, PP.exports = fP, fP.id = 42851
+   },
+   43232: (PP, JP, RP) => {
+     function AP(PP) {
+       return void 0 === PP ? void 0 : [PP[0], PP[1], PP[2]]
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L184-L240` → after: `L41-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L41-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L41-L60) · [Before (L184-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L184-L240)

```diff
-     function ex() {
-       return new Bx((xx => ({
-         opacity: .5 + .5 * xx
-       })), 5e3)
-     }
-     class Xx {
-       constructor() {
-         this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
-       }
-       press(xx, px, gx) {
-         var Zx, Px;
-         this.forgetOldRoundTrips(xx);
-         const Ux = xx - this.lastPressAt;
-         if (this.lastPressAt = xx, Ux < this.quietMs() || this.awaitingTimedOut(xx) || "idle" !== this.state || gx || xx < this.cooldownUntil || null === px) return 0;
-         const bx = Math.max(0, px.awaySpeed) * ((null !== (Zx = this.averageRoundTrip) && void 0 !== Zx ? Zx : 300) / 1e3);
-         return px.distance + bx > 5 ? 0 : (this.state = "predicted", this.predictedAt = xx, 500 + (null !== (Px = this.averageRoundTrip) && void 0 !== Px ? Px : 0))
- ... (41 more removed lines; see GitHub link above)
+     function fP(PP) {
+       const JP = PP.particles;
+       return {
+         opts: {
+           texture: JP.texture,
+           capacity: JP.capacity,
+           minLifeTime: JP.minLifeTime,
+           maxLifeTime: JP.maxLifeTime,
+           minSize: JP.minSize,
+           maxSize: JP.maxSize,
+           minEmitPower: JP.minEmitPower,
+           maxEmitPower: JP.maxEmitPower,
+           emitRate: JP.emitRate,
+           gravity: AP(JP.gravity),
+           dir1: AP(JP.dir1),
+           dir2: AP(JP.dir2),
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L243-L247` → after: `L63-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L63-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L63-L72) · [Before (L243-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L243-L247)

```diff
-     const yx = "secretSantaHudChanged",
-       Dx = "SecretSantaHudShown",
-       Jx = "SecretSantaMatchOrFinish",
-       Qx = "SecretSantaNaughtyLock",
-       Kx = ["Wrapping", "Naughty", "Cancelled"],
+     RP.d(JP, {
+       e: () => fP
+     })
+   },
+   43223: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => fP,
+       h: () => AP
+     });
+     const AP = 130,
```

#### 7. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L249-L283` → after: `L74-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L74-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L74-L224) · [Before (L249-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L249-L283)

```diff
-         shown: !1,
-         market: null,
-         hint: null,
-         status: null,
-         endsAt: 0,
-         naughtyEndsAt: 0,
-         treeLitAt: 0,
-         nextHintAt: 0,
-         pulse: 0,
-         bells: 0,
-         rush: !1,
-         rushBannerAt: 0
-       };
-     class tx {
-       constructor(xx) {
-         this.onWrapStart = xx, this.view = Wx, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new Bx((xx => ({
- ... (19 more removed lines; see GitHub link above)
+         hat: {
+           hat_0_0: 141,
+           hat_0_1: 141,
+           hat_0_2: 141,
+           hat_0_3: 141,
+           hat_0_4: 141,
+           hat_0_5: 141,
+           hat_0_6: 141,
+           hat_13_0: 148,
+           hat_13_1: 148,
+           hat_13_2: 148,
+           hat_13_3: 148,
+           hat_13_4: 148,
+           hat_13_5: 148,
+           hat_13_6: 148,
+           hat_14_0: 170,
+ ... (135 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L286-L363` → after: `L227-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L227-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L227-L252) · [Before (L286-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L286-L363)

```diff
-       getView() {
-         return this.view
-       }
-       receiveMarket(xx) {
-         this.district.reset(), this.tips.clear(), this.Ak({
-           ...this.view,
-           market: xx,
-           bells: 0,
-           rush: !1,
-           rushBannerAt: 0
-         })
-       }
-       receiveBells(xx) {
-         xx !== this.view.bells && this.Ak({
-           ...this.view,
-           bells: xx
- ... (62 more removed lines; see GitHub link above)
+   },
+   43220: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => GP,
+       g: () => wP,
+       h: () => lP,
+       i: () => gP
+     });
+     var AP = RP(151),
+       fP = RP(2951),
+       sP = RP(43223);
+     const SP = ["hat", "head"];
+     class GP {
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
+         this.random = PP, this.pose = {
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L365-L385` → after: `L254-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L254-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L254-L282) · [Before (L365-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L365-L385)

```diff
-           market: gx,
-           hint: Zx
-         } = this.view;
-         if (!this.view.shown || !gx || !px || !this.arrow || !this.map) return;
-         const [Px, Ux] = vx(gx, px[0], px[2]), bx = Math.min(100, Math.max(0, Px)), Fx = Math.min(100, Math.max(0, Ux)), fx = Math.min(95, Math.max(5, bx)), zx = Math.min(95, Math.max(5, Fx)), kx = Math.round(180 * function(xx) {
-           return xx - lx.g
-         }(xx) / Math.PI), sx = `${fx.toFixed(1)}% ${zx.toFixed(1)}% ${kx}`;
-         sx !== this.drawnArrow && (this.drawnArrow = sx, this.arrow.style.left = `${fx.toFixed(1)}%`, this.arrow.style.top = `${zx.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${kx}deg)`), this.district.update(gx, bx, Fx, Yx(gx, px[0], px[2]), this.ma … [truncated]
-         const ax = "hunting" === (null === Zx || void 0 === Zx ? void 0 : Zx.santaHintState) ? Zx : null,
-           wx = null !== ax && function(xx, px) {
-             let [gx, , Zx] = px;
-             const {
-               santaHintCircleX: Px,
-               santaHintCircleZ: Ux,
-               santaHintCircleR: bx
-             } = xx;
- ... (5 more removed lines; see GitHub link above)
+           feet: RP,
+           heading: AP,
+           tuning: fP
+         } = PP, sP = Math.min(Math.max(PP.dt, 0), .1), {
+           pose: SP,
+           Yp: GP,
+           target: wP
+         } = this;
+         if (this.started && sP > 0) {
+           const PP = Math.hypot(RP[0] - this.lastFeet[0], RP[1] - this.lastFeet[1], RP[2] - this.lastFeet[2]);
+           this.speed += (PP / sP - this.speed) * Math.min(sP / .15, 1)
+         }
+         this.lastFeet[0] = RP[0], this.lastFeet[1] = RP[1], this.lastFeet[2] = RP[2];
+         const IP = this.speed > .3;
+         this.stillS = IP ? 0 : this.stillS + sP;
+         const jP = this.stillS >= .6 && !this.tricking(fP) ? "perched" : "flying";
+ ... (13 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L387-L390` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L284) · [Before (L387-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L387-L390)

```diff
-         null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Jx), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null ===  … [truncated]
-       }
-       Ak(xx) {
-         this.view = xx, document.body.classList.toggle(Dx, xx.shown), document.body.classList.toggle(Qx, xx.shown && 0 !== xx.naughtyEndsAt), xx.shown && (this.clearFinishEnd(), document.body.classList.add(Jx)), Nx.m.Ak(yx, xx, !0)
+         return this.started ? SP.yaw += ((LP = xP - SP.yaw) - 2 * Math.PI * Math.round(LP / (2 * Math.PI))) * Math.min(8 * sP, 1) : SP.yaw = xP, this.started = !0, SP.seated = "perched" === jP && this.perchLocked, SP.clip = null === (JP = fP.clips) || void 0 === JP ? void 0 : JP[ … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L392-L408` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L286-L287) · [Before (L392-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L392-L408)

```diff
-       scheduleEnd(xx) {
-         null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
-           this.endTimer = null, this.wrap.stop(), this.Ak({
-             ...this.view,
-             shown: !1,
-             endsAt: 0,
-             naughtyEndsAt: 0,
-             treeLitAt: 0,
-             bells: 0,
-             rush: !1
-           }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
-             this.finishEndTimer = null, document.body.classList.remove(Jx)
-           }), 13e3)
-         }), xx)
-       }
-       clearFinishEnd() {
- ... (1 more removed lines; see GitHub link above)
+       reset() {
+         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
```

#### 12. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L410-L411` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L289-L290) · [Before (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L410-L411)

```diff
-       targetFadeMs() {
-         return this.view.nextHintAt - this.targetFreshAt
+       tricking(PP) {
+         return void 0 !== PP.trick && this.trickS < PP.trick.lengthS
```

#### 13. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L413` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L292) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L413)

```diff
-       hintMsLeft() {
+       stepTrick(PP, JP, RP) {
```

#### 14. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L415-L419` → after: `L294-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L294-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L294-L298) · [Before (L415-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L415-L419)

```diff
-         return "hunting" === (null === (xx = this.view.hint) || void 0 === xx ? void 0 : xx.santaHintState) ? this.view.nextHintAt - performance.now() : null
-       }
-       restartCountdown() {
-         const xx = this.hintMsLeft();
-         this.countdown.run(xx), this.targetGlow.run(xx, this.targetFadeMs()), this.circleFade.run(xx, this.targetFadeMs())
+         this.trickS += RP;
+         const {
+           trick: fP
+         } = PP;
+         fP && void 0 !== (null === (AP = PP.clips) || void 0 === AP ? void 0 : AP.trick) && JP && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(fP)), this.untilTrickS -= RP, this.untilTrickS <= 0 && !this.tricking(PP) && (this.trickS = 0, this.untilTrickS = … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L421-L434` → after: `L300-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L300-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L300-L305) · [Before (L421-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L421-L434)

```diff
-       runRing(xx, px) {
-         if (this.stopRing(), !this.ring || !this.ringFill) return;
-         this.ring.classList.add(xx);
-         const [gx, Zx] = "Wrapping" === xx ? [cx, 0] : [0, cx], Px = [{
-           strokeDashoffset: gx
-         }, {
-           strokeDashoffset: Zx
-         }], Ux = this.ringFill.animate(Px, {
-           duration: px,
-           fill: "forwards"
-         });
-         this.ringAnimation = Ux, "Naughty" === xx && (Ux.onfinish = () => {
-           this.ringAnimation === Ux && this.stopRing()
-         })
+       trickGap(PP) {
+         let {
+           minGapS: JP,
+           maxGapS: RP
+         } = PP;
+         return JP + (RP - JP) * this.random()
```

#### 16. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L436-L437` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L307-L308) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L436-L437)

```diff
-       startWrapRing(xx) {
-         this.runRing("Wrapping", xx), this.onWrapStart()
+       xP(PP, JP) {
+         return "perched" === PP ? this.perchLocked ? "perch" : "land" : this.tricking(JP) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
```

#### 17. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L439-L441` → after: `L310-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L310-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L310-L330) · [Before (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L439-L441)

```diff
-       endWrapRing(xx) {
-         const px = this.ring;
-         if (null === px || void 0 === px || !px.classList.contains("Wrapping")) return;
+     }
+ 
+     function lP(PP, JP) {
+       return PP.bobAmplitude * Math.sin(2 * Math.PI * PP.bobHz * JP)
+     }
+ 
+     function wP(PP, JP) {
+       let RP = sP.h;
+       for (const GP of SP) {
+         const SP = PP[GP];
+         if (void 0 === SP) continue;
+         const lP = (0, AP.b)(sP.e[GP], SP);
+         void 0 !== lP && lP > RP && !IP((0, AP.b)(fP.f[GP], SP), JP) && (RP = lP)
+       }
+       return (RP - sP.h) / 64
+     }
+ ... (5 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L443-L463` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L332-L333) · [Before (L443-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L443-L463)

```diff
-         xx ? null === (gx = this.ringAnimation) || void 0 === gx || gx.finish() : null === (Zx = this.ringAnimation) || void 0 === Zx || Zx.pause();
-         px.classList.toggle("Cancelled", !xx);
-         const Px = px.animate([{
-           opacity: 1,
-           scale: 1
-         }, {
-           opacity: 0,
-           scale: xx ? 1.6 : .8
-         }], {
-           duration: xx ? 350 : 300,
-           easing: xx ? "ease-out" : "ease-in",
-           fill: "forwards"
-         });
-         this.ringEndAnimation = Px, Px.onfinish = () => {
-           this.ringEndAnimation === Px && this.stopRing()
-         }
- ... (5 more removed lines; see GitHub link above)
+         return null !== (RP = null === (AP = PP.hideOnArmourPartsEquip) || void 0 === AP ? void 0 : AP.some(JP)) && void 0 !== RP && RP
+       }))
```

#### 19. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L467` → after: `L362-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L362-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L362-L366) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L467)

```diff
-       return 0 === xx || px - xx > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? px : Math.min(xx, px)
+       var RP;
+       PP.blendMode = JP.blendMode, PP.minLifeTime = JP.minLifeTime, PP.maxLifeTime = JP.maxLifeTime, PP.minSize = JP.minSize, PP.maxSize = JP.maxSize, PP.minEmitPower = JP.minEmitPower, PP.maxEmitPower = JP.maxEmitPower;
+       const sP = null !== (RP = JP.gravity) && void 0 !== RP ? RP : [0, 0, 0];
+       PP.gravity = new AP.Cy(sP[0], sP[1], sP[2]);
+       for (const AP of JP.colorGradients) PP.addColorGradient(AP.timeFraction, (0, fP.h)(AP.minColor), AP.maxColor ? (0, fP.h)(AP.maxColor) : void 0)
```

#### 20. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L469-L489` → after: `L368-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L368-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L368-L417) · [Before (L469-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L469-L489)

```diff
-     var Vx = gx(1526);
-     const Mx = "secretSantaControlsShown",
-       Gx = (0, Px.memo)((function(xx) {
-         let {
-           controller: px
-         } = xx;
-         const {
-           isTouchScreen: gx
-         } = (0, fx.p)(["isTouchScreen"]), Zx = (0, zx.w)(), {
-           t: Ux
-         } = (0, sx.D)(), bx = (0, wx.h)(yx, px.getView()).shown, Nx = (0, ax.m)(), [lx] = (0, Px.useState)((() => {
-           var xx;
-           return null !== (xx = kx.e.getItem(Mx)) && void 0 !== xx ? xx : 0
-         })), [Ix, cx] = (0, Px.useState)(lx >= 2), [vx, dx] = (0, Px.useState)(!1), Yx = (0, Px.useRef)(!1), qx = gx && !Zx, hx = !Ix && vx && bx && !qx;
-         return (0, Px.useEffect)((() => {
-           if (!bx || vx || Ix) return;
- ... (5 more removed lines; see GitHub link above)
+   },
+   42771: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => ZP,
+       h: () => TP,
+       k: () => DP,
+       l: () => aP,
+       o: () => YP,
+       q: () => HP
+     });
+     var AP = RP(445),
+       fP = RP(42790),
+       sP = RP(4968),
+       SP = RP(4977),
+       GP = RP(42776),
+       lP = RP(42782),
+ ... (34 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L491-L516` → after: `L419-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L419-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L419-L455) · [Before (L491-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L491-L516)

```diff
-         }), [bx, vx, Ix]), (0, Px.useEffect)((() => {
-           !hx || Nx || Yx.current || (Yx.current = !0, kx.e.setItem(Mx, lx + 1))
-         }), [hx, Nx, lx]), (0, Px.useEffect)((() => {
-           !Ix && vx && bx && qx && (px.tips.show("give"), kx.e.setItem(Mx, lx + 1), cx(!0))
-         }), [Ix, vx, bx, qx, px, lx]), (0, ax.p)(hx ? "secretSanta" : null, Nx, (() => {
-           cx(!0)
-         })), hx ? (0, Vx.jsxs)("div", {
-           className: Fx()("ControlsTutorialDiv", {
-             Covered: Nx
-           }),
-           children: [(0, Vx.jsx)(ax.k, {}), (0, Vx.jsx)(ax.e, {
-             header: "Jump",
-             noaAction: "jump"
-           }), (0, Vx.jsx)(ax.e, {
-             header: Ux("secretSantaHud:givePresent"),
-             noaAction: "alt-fire"
- ... (10 more removed lines; see GitHub link above)
+           let IP = "load_failed";
+           try {
+             const {
+               create: RP
+             } = await (0, sP.n)(SP).load();
+             IP = "start_failed";
+             const AP = wP.e.antiAliasingOnWebGpuAdapter((0, vP.k)()),
+               fP = (0, lP.e)(PP),
+               GP = (0, lP.b)(fP, {
+                 size: PP => (0, gP.k)(fP, PP)
+               });
+             return await RP(PP, {
+               zC: AP,
+               sceneDepth: JP.sceneDepth,
+               sunShadow: JP.sunShadow,
+               bufferSize: GP
+ ... (21 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L519` → after: `L458-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L458-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L458-L468) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L519)

```diff
-       return document.querySelector(".TouchComponentsButtons")
+       return Promise.all([RP.e(324), RP.e(325), RP.e(322), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), RP.e(334), RP.e(350), RP.e(333), RP.e(327), RP.e(328), RP.e(311), RP.e(0)]).then((() => RP(57595)))
+     }
+     async function DP() {
+       return (await nP()).createSceneParticleSystem
+     }
+     async function TP() {
+       Promise.all([RP.e(324), RP.e(666)]).then((() => RP(57685))).then((PP => {
+         PP.installImageBitmapTextureLoader()
+       })).catch((() => {}));
+       const [PP, JP] = await Promise.all([nP(), Promise.all([RP.e(324), RP.e(325), RP.e(322), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), RP.e(334), RP.e(350), RP.e(333), RP.e(327), RP.e(328), RP.e(311), RP.e(0)]).then((() => RP(57694))), Promise.all([RP.e(324), RP.e(3 … [truncated]
+       return (0, GP.d)(JP.SkyMaterial), PP.default
```

#### 23. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L541-L559` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L472) · [Before (L541-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L541-L559)

```diff
-       let {
-         aim: px,
-         slot: gx
-       } = xx;
-       const {
-         t: Zx
-       } = (0, sx.D)();
-       return (0, Vx.jsx)(ix.b, {
-         ref: px.bindKey,
-         slot: gx,
-         className: "SecretSantaGiveKey",
-         label: Zx("secretSantaHud:giveKey"),
-         ...(0, ix.g)((xx => {
-           xx && px.press()
-         })),
-         children: (0, Vx.jsx)(ux.b, {
- ... (3 more removed lines; see GitHub link above)
+       return "lite" === (0, SP.r)((0, SP.o)(PP, !1)).choice && (0, jP.getWebGpuSupported)() && !yP.h.getItem(xP.G)
```

#### 24. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L563-L575` → after: `L475-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L475-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L475-L478) · [Before (L563-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L563-L575)

```diff
-     function Ax(xx, px, gx) {
-       const Zx = gx[0] - xx[0],
-         Px = gx[2] - xx[2],
-         Ux = Math.hypot(px[0], px[2]);
-       let bx = xx[1];
-       const Fx = Ux > 0 ? (Zx * px[0] + Px * px[2]) / Ux : 0;
-       Fx > 0 && (bx += px[1] / Ux * Fx), bx = Math.max(gx[1], Math.min(gx[1] + 1.8, bx));
-       const fx = [Zx, bx - xx[1], Px],
-         zx = Math.hypot(fx[0], fx[1], fx[2]),
-         kx = Math.hypot(px[0], px[1], px[2]);
-       if (0 === zx || 0 === kx) return 0;
-       const sx = (fx[0] * px[0] + fx[1] * px[1] + fx[2] * px[2]) / (zx * kx);
-       return 180 * Math.acos(Math.max(-1, Math.min(1, sx))) / Math.PI
+     function aP(PP) {
+       hP(PP) || TP().catch((PP => {
+         console.warn("Failed to prefetch noa's Babylon backend.", PP)
+       }))
```

#### 25. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L577-L681` → after: `L480-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L480-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L480-L486) · [Before (L577-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L577-L681)

```diff
-     const xp = [1, .82, .3],
-       pp = Rx.f.hc * Rx.f.playerEyeToHeightRatio;
-     class gp {
-       constructor(xx, px) {
-         this.api = xx, this.give = px, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ri … [truncated]
-           this.key = xx, this.shownCheckedAt = -1 / 0, xx || (this.setShown(!1), this.setPicked(null))
-         }
-       }
-       frame(xx, px, gx) {
-         this.refreshShown();
-         const Zx = this.shown && px && !gx ? this.Cw(xx, px) : null;
-         this.setPicked(Zx), null !== Zx && this.drawRing(Zx)
-       }
-       press() {
-         const xx = performance.now();
-         null === this.picked || xx - this.lastSentAt < 300 || (this.lastSentAt = xx, this.give(this.picked))
- ... (89 more removed lines; see GitHub link above)
+ 
+     function YP(PP) {
+       (0, pP.i)((() => {
+         hP(PP) ? (0, sP.l)().load().catch((PP => {
+           console.warn("Failed to prefetch the Lite renderer.", PP)
+         })) : aP(PP)
+       }))
```

#### 26. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L683-L717` → after: `L488-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L488-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L488-L496) · [Before (L683-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L683-L717)

```diff
-     var Zp = gx(40193),
-       Pp = gx(37116),
-       Up = gx(1363),
-       bp = gx(40219);
-     const Fp = (0, Px.memo)((function(xx) {
-       let {
-         controller: px,
-         naughtyEndsAt: gx
-       } = xx;
-       return (0, Vx.jsxs)("div", {
-         ref: px.bindRing,
-         className: "SecretSantaRing",
-         children: [(0, Vx.jsxs)("svg", {
-           viewBox: "0 0 40 40",
-           "aria-hidden": "true",
-           children: [(0, Vx.jsx)("circle", {
- ... (19 more removed lines; see GitHub link above)
+   },
+   42782: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => GP,
+       e: () => SP
+     });
+     var AP = RP(16),
+       fP = RP(37023),
+       sP = RP(5123);
```

#### 27. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L720-L739` → after: `L499-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L499-L500) · [Before (L720-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L720-L739)

```diff
-       let {
-         endsAt: px
-       } = xx;
-       const {
-         t: gx
-       } = (0, sx.D)(), Zx = (0, bp.e)(px);
-       return Zx <= 0 ? null : (0, Vx.jsxs)("div", {
-         className: "SecretSantaNaughty SmallTextBold",
-         children: [(0, Vx.jsxs)("span", {
-           className: "SecretSantaNaughtyTitle",
-           children: [(0, Vx.jsx)(ux.b, {
-             name: "ban",
-             "aria-hidden": "true"
-           }), " ", gx("secretSantaHud:naughty")]
-         }), (0, Vx.jsx)("span", {
-           children: gx("secretSantaHud:naughtyWait", {
- ... (4 more removed lines; see GitHub link above)
+       var JP;
+       return null !== (JP = PP.parentElement) && void 0 !== JP ? JP : PP
```

#### 28. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L741-L754` → after: `L502-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L502-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L502-L515) · [Before (L741-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L741-L754)

```diff
-     const zp = "user-magnifying-glass",
-       kp = "eyes",
-       sp = "tree-christmas",
-       ap = {
-         gingerbreadLane: "gingerbread-man",
-         toyRow: "teddy-bear",
-         iceRink: "ice-skate",
-         carousel: "horse-saddle",
-         greatTree: "tree-christmas",
-         cocoaCorner: "mug-hot",
-         lanternWalk: "lamp-street",
-         marketGate: "archway",
-         santasGrotto: "hat-santa"
-       };
+ 
+     function GP(PP, JP) {
+       if (PP.clientWidth <= 0 || PP.clientHeight <= 0 || fP.d.isHeld()) return null;
+       const RP = (0, sP.n)(),
+         [SP, GP] = JP.size(RP);
+       return (0, sP.t)(SP, GP, RP, AP.e.get("clientEscMenuOptions").pixelScale)
+     }
+   },
+   42928: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP,
+       h: () => fP
+     });
+     const AP = 2.2;
```

#### 29. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L757` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L518-L519) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L757)

```diff
-       return xx && ap[xx] || "snowflake"
+       let JP = 0;
+       return PP > 5 && (JP = .12 * Math.min(PP - 5, 15), PP > 20 && (JP += .01 * (PP - 20))), 1.4 + JP
```

#### 30. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L759-L784` → after: `L521-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L521-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L521-L539) · [Before (L759-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L759-L784)

```diff
-     const Np = "SecretSantaDistrictBanner",
-       lp = {
-         animationDuration: "2200ms"
-       },
-       Ip = (0, Px.memo)((function(xx) {
-         let {
-           controller: px
-         } = xx;
-         const {
-           t: gx
-         } = (0, sx.D)(), Zx = (0, wx.h)(qx, px.district.getBanner());
-         return Zx ? (0, Vx.jsxs)("div", {
-           className: Fx()(Np, `District-${Zx.key}`),
-           style: lp,
-           children: [(0, Vx.jsx)("span", {
-             className: "SecretSantaDistrictBannerIcon",
- ... (10 more removed lines; see GitHub link above)
+   },
+   42908: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => GP,
+       c: () => lP,
+       d: () => SP,
+       h: () => pP,
+       j: () => yP,
+       k: () => wP,
+       l: () => gP,
+       o: () => IP,
+       s: () => zP
+     });
+     var AP = RP(40965),
+       fP = RP(41255),
+       sP = RP(42917);
+ ... (3 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L787-L799` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L542) · [Before (L787-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L787-L799)

```diff
-       let {
-         scarf: px,
-         className: gx
-       } = xx;
-       const {
-         t: Zx
-       } = (0, sx.D)();
-       return (0, Vx.jsxs)("span", {
-         className: Fx()("SecretSantaScarf", `Scarf-${px}`, gx),
-         children: [(0, Vx.jsx)("span", {
-           className: "SecretSantaScarfSwatch"
-         }), Zx(`secretSantaHud:scarfName_${px}`)]
-       })
+       return !1 !== PP && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
```

#### 32. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L801-L806` → after: `L544-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L544-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L544-L553) · [Before (L801-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L801-L806)

```diff
-     const hp = {
-       santa: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA2OSURBVHic7Z1bbBzVGcf/55y57Xq943ucG5vENAbbQAiBkNL0SlNoUVSgfWh5KJXSQiUqtfBUtUKteIOXPvSlQuoTKq3UQtVWbR8IhXBJTANKIEmJUpLYuRhix85u1rtz5nb6sJes13udmd1ZE/8kP3jGO3P2 … [truncated]
-       elf: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAk8SURBVHic7Z1Nb9vIAYbf4YclU4zpRLFjbeKVYzh11zHQ7B6qukAXbQ7r+rC3bPsL+h/aX9D/sJcCBXrLPdhDN4cAXaTApls08TbobgI32cSxE9tSLIWSSE4PHiYkTUnUx3y41gsEgWjSM5qH83Jm+JoExpIqIr … [truncated]
-       bobble: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAhiSURBVHic7Z3NbyLnHce/z/AywOKOQX6RnY3Xa4fNhjarKk262kpppV62p16r/gu99FJVzanKIWqUW9VjLr30Rcqtp+6lVTdqV5us0qrakmbdOAY7JDEE+xlgYICZpwdmyDDGhoFhnsH7fC6rNQw8+n2Yhy/ … [truncated]
-       antlers: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA9mSURBVHic7Z1bbBzXecd/Z2b2Tu0sL6Luomj5EtuyIyuNaFu24zoJDAeIgxoOEgF5cF7aoA9N0YfAaVEkRRAU8EtbIH0o2qAFGtRI6xcngC+xYyduZIFB4kvDWKFki16JomiSu+Tscnd2dmfm9GFnyd3lrr … [truncated]
-     };
+ 
+     function IP(PP, JP) {
+       return null !== PP && void 0 !== PP ? PP : JP
+     }
+ 
+     function gP(PP, JP, RP) {
+       return JP && !RP ? Math.max(1, PP / lP) : 1
+     }
+     const jP = new WeakMap,
+       vP = [0, 0, 0];
```

#### 33. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L809-L812` → after: `L556-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L556-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L556-L612) · [Before (L809-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L809-L812)

```diff
-       let {
-         hat: px,
-         className: gx
-       } = xx;
+       const JP = PP.camera,
+         RP = Math.min(JP.ePP, JP.VPP),
+         AP = 0 !== RP ? JP.AJP() : PP.pY.FPP(JP.NPP).sJP,
+         fP = RP * PP.bloxd.GJP(PP.gM),
+         SP = JP.xJP();
+       for (let sP = 0; sP < 3; sP++) vP[sP] = AP[sP] - SP[sP] * fP;
+       return (0, sP.b)(JP, JP.heading, JP.pitch, 0 !== RP, PP.og.iJP().WJP, vP), vP
+     }
+ 
+     function zP(PP, JP, RP, fP) {
+       const sP = PP.pY.tfP(RP),
+         SP = sP.offset;
+       SP[0] = SP[1] = SP[2] = 0;
+       const GP = PP.pY.tfP(JP);
+       if (fP || !GP || !sP.mesh.isEnabled() || !sP.mesh.isVisible) return 1;
+       const lP = PP.pY.FPP(RP).sJP,
+ ... (41 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L814-L824` → after: `L614-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L614-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L614-L617) · [Before (L814-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L814-L824)

```diff
-         t: Zx
-       } = (0, sx.D)();
-       return (0, Vx.jsxs)("span", {
-         className: Fx()("SecretSantaHat", `Hat-${px}`, gx),
-         children: [(0, Vx.jsx)("img", {
-           className: "SecretSantaHatIcon",
-           src: hp[px],
-           alt: "",
-           draggable: !1
-         }), Zx(`secretSantaHud:hatName_${px}`)]
-       })
+         mesh: RP,
+         offset: AP
+       } = PP.pY.tfP(JP), sP = PP.pY.FPP(JP).sJP, SP = sP[0] + AP[0], GP = sP[1] + AP[1], lP = sP[2] + AP[2];
+       (0, fP.t)(RP, SP, GP, lP)
```

#### 35. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L828-L844` → after: `L631-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L631-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L631-L648) · [Before (L828-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L828-L844)

```diff
-       let {
-         scarf: px,
-         hat: gx
-       } = xx;
-       const {
-         t: Zx
-       } = (0, sx.D)();
-       return (0, Vx.jsx)(Vx.Fragment, {
-         children: Lp(Zx("secretSantaHud:lookName", {
-           scarf: dp,
-           hat: Yp
-         }), (0, Vx.jsx)(qp, {
-           scarf: px
-         }), (0, Vx.jsx)(np, {
-           hat: gx
-         }))
- ... (1 more removed lines; see GitHub link above)
+       return `\n\t\t\t\t${(0,GP.z)(PP,"mat2","rotate",[{name:"ang",type:"float"}],`\
+       n\ t\ t\ t\ t\ t$ {
+         (0, GP.C)(PP, "float", "s", "sin(ang)")
+       }\
+       n\ t\ t\ t\ t\ t$ {
+         (0, GP.C)(PP, "float", "c", "cos(ang)")
+       }\
+       n\ t\ t\ t\ t\ treturn $ {
+         (0, GP.q)(PP, "mat2", "c", "s", "-s", "c")
+       };\
+       n\ t\ t\ t\ t`)}\n\t\t\t`
+     }
+ 
+     function wP(PP, JP) {
+       let RP = (0, GP.Nb)(PP, "skele" + (JP - 1));
+       for (let fP = JP - 2; fP >= 0; fP--) RP = (0, GP.Fb)(PP, `boneIdx == ${fP}`, (0, GP.Nb)(PP, `skele${fP}`), RP);
+ ... (2 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L848-L856` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L652) · [Before (L848-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L848-L856)

```diff
-       for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
-       const Ux = [];
-       return xx.split(dp).forEach(((xx, px) => {
-         px > 0 && Ux.push(gx[0]), xx.split(Yp).forEach(((xx, px) => {
-           px > 0 && Ux.push(gx[1]), Ux.push(xx)
-         }))
-       })), Ux.map(((xx, px) => (0, Vx.jsx)(Px.Fragment, {
-         children: xx
-       }, px)))
+       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,GP.q)(PP,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
```

#### 37. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L859-L861` → after: `L655-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L655-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L655-L679) · [Before (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L859-L861)

```diff
-         circle: {
-           icon: zp,
-           text: "secretSantaHud:circleNote"
+         x: 0,
+         y: 0,
+         z: 0,
+         gg(PP, JP) {
+           return this.x = PP[JP], this.y = PP[JP + 1], this.z = PP[JP + 2], this
+         }
+       },
+       jP = {
+         name: "Cape",
+         className: "CapeMaterialPlugin",
+         priority: 200,
+         defines: (PP, JP) => ({
+           ...(0, AP.e)("CAPE"),
+           BLOXD_CAPE_BONES: `${PP}`,
+           BLOXD_CAPE_MAX_Y: (0, fP.$)(JP)
+         }),
+ ... (9 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L863-L865` → after: `L681-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L681-L682) · [Before (L863-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L863-L865)

```diff
-         catchUp: {
-           icon: zp,
-           text: "secretSantaHud:catchUpNote"
+         bind(PP) {
+           for (let JP = 0; JP < this.skeleLen; JP++) PP.updateVector3(`skele${JP}`, gP.gg(this.skele, 3 * JP))
```

#### 39. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L867-L869` → after: `L684-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L684-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L684-L692) · [Before (L867-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L867-L869)

```diff
-         lit: {
-           icon: sp,
-           text: "secretSantaHud:targetLit"
+         uniformsVersion() {
+           return this.bonesVersion
+         },
+         getCustomCode(PP, JP) {
+           return "vertex" !== PP ? null : {
+             CUSTOM_VERTEX_DEFINITIONS: lP(JP),
+             CUSTOM_VERTEX_UPDATE_POSITION: wP(JP, this.skeleLen),
+             CUSTOM_VERTEX_UPDATE_NORMAL: IP(JP)
+           }
```

#### 40. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L872-L1010` → after: `L716-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L716-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L716-L749) · [Before (L872-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L872-L1010)

```diff
-       Cp = (0, Px.memo)((function(xx) {
-         var px, gx, Zx;
-         let {
-           controller: Ux,
-           market: bx,
-           hint: fx,
-           nextHintAt: zx,
-           pulse: kx,
-           rush: ax
-         } = xx;
-         const {
-           t: wx
-         } = (0, sx.D)(), Nx = (0, cp.g)("hiddenPlayerNames"), lx = null !== (px = null === fx || void 0 === fx ? void 0 : fx.santaHintState) && void 0 !== px ? px : "none", Ix = null !== (gx = null === fx || void 0 === fx ? void 0 : fx.santaHintTargetName) && void 0 !== gx ? gx : … [truncated]
-           className: "SecretSantaTargetName",
-           children: (0, vp.e)(Ix, Nx)
-         }), vx = "hunting" === lx && null !== fx, dx = vx && !0 === fx.santaHintTreeLit, Yx = function(xx, px) {
- ... (123 more removed lines; see GitHub link above)
+       gP = {
+         name: "TextSampler",
+         className: "TextSamplerMaterialPlugin",
+         priority: 60,
+         defines: () => (0, AP.e)("TEXT_SAMPLER"),
+         getUniforms: PP => (0, fP.c)(lP, "fragment", PP),
+         bind(PP) {
+           PP.updateFloat(GP, this.lodBias)
+         },
+         uniformsVersion: () => 0,
+         getCustomCode(PP, JP) {
+           if ("fragment" !== PP) return null;
+           const RP = (0, sP.L)(JP, `vec4 ${wP}(sampler2D s, vec2 uv, float bias)`, `fn ${wP}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
+             AP = (0, sP.L)(JP, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
+             fP = `${(0,sP.X)(JP,"vDiffuseUV")} + uvOffset`,
+             SP = (0, sP.L)(JP, `${wP}(diffuseSampler, ${fP}, ${(0,sP.Nb)(JP,GP)})`, `${wP}(diffuseSampler, diffuseSamplerSampler, ${fP}, ${(0,sP.Nb)(JP,GP)})`);
+ ... (18 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1013-L1030` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L752) · [Before (L1013-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1013-L1030)

```diff
-       let {
-         scarf: px,
-         hat: gx
-       } = xx;
-       return (0, Vx.jsxs)(Vx.Fragment, {
-         children: [(0, Vx.jsx)(qp, {
-           scarf: px,
-           className: "SecretSantaClueChip"
-         }), null !== gx && (0, Vx.jsxs)(Vx.Fragment, {
-           children: [(0, Vx.jsx)("span", {
-             className: "SecretSantaClueJoin",
-             children: "+"
-           }), (0, Vx.jsx)(np, {
-             hat: gx,
-             className: "SecretSantaClueChip"
-           })]
- ... (2 more removed lines; see GitHub link above)
+       SP = PP
```

#### 42. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1034-L1051` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L756-L757) · [Before (L1034-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1034-L1051)

```diff
-       let {
-         kind: px
-       } = xx;
-       const {
-         t: gx
-       } = (0, sx.D)(), {
-         icon: Zx,
-         text: Px
-       } = Tp[px];
-       return (0, Vx.jsxs)("div", {
-         className: Fx()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${px}`),
-         children: [(0, Vx.jsx)("span", {
-           className: "SecretSantaClueNoteIcon",
-           children: (0, Vx.jsx)(ux.b, {
-             name: Zx
-           })
- ... (2 more removed lines; see GitHub link above)
+       if (!SP) throw new Error("No SkyMaterial: WebGL2's backend installs it");
+       return new SP("sky", PP)
```

#### 43. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1119-L1139` → after: `L760-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L760-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L760-L768) · [Before (L1119-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1119-L1139)

```diff
-     function Kp(xx) {
-       let {
-         litAt: px,
-         hunters: gx
-       } = xx;
-       const {
-         t: Zx
-       } = (0, sx.D)(), Px = (0, bp.e)(px);
-       return (0, Vx.jsxs)("span", {
-         className: Fx()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
-           Lit: Px <= 0
-         }),
-         children: [(0, Vx.jsx)("span", {
-           className: "SecretSantaTreeLightsIcon",
-           children: (0, Vx.jsx)(ux.b, {
-             name: sp
- ... (5 more removed lines; see GitHub link above)
+     function wP(PP, JP, RP) {
+       if (!(0, AP.f)(PP)) return void PP.material.forceCompilation(PP, JP);
+       const SP = () => {
+         if (PP.qm()) return void sP.delete(PP);
+         const AP = (0, fP.eb)(PP.material);
+         if (![null === AP || void 0 === AP ? void 0 : AP.diffuseTexture, null === AP || void 0 === AP ? void 0 : AP.opacityTexture, null === AP || void 0 === AP ? void 0 : AP.emissiveTexture, null === AP || void 0 === AP ? void 0 : AP.reflectionTexture].every((PP => !PP || RP.pre … [truncated]
+         sP.delete(PP), JP()
+       };
+       SP()
```

#### 44. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1142-L1151` → after: `L817-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L817-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L817-L820) · [Before (L1142-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1142-L1151)

```diff
-     function Wp(xx) {
-       let {
-         on: px
-       } = xx;
-       return (0, Vx.jsx)("span", {
-         className: Fx()("SecretSantaTreeLightString", {
-           On: px
-         }),
-         "aria-hidden": "true"
-       })
+     function NP(PP, JP, RP, AP, fP, sP, SP, GP) {
+       for (const lP of [-1, 1])
+         for (const sP of [-1, 1]) cP(PP, JP, RP + GP * lP, AP + GP * sP, fP, SP);
+       cP(PP, JP, RP, AP, fP, sP)
```

#### 45. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1153-L1180` → after: `L822-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L822-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L822-L873) · [Before (L1153-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1153-L1180)

```diff
-     const tp = (0, Px.memo)((function(xx) {
-       var px, gx;
-       let {
-         controller: Px,
-         market: Ux,
-         hint: bx,
-         pulse: fx,
-         treeLightsOn: zx,
-         santaDistricts: kx
-       } = xx;
-       const {
-         t: ax
-       } = (0, sx.D)(), wx = null !== (px = null === bx || void 0 === bx ? void 0 : bx.santaHintState) && void 0 !== px ? px : "none", Nx = "hunting" === wx && bx ? bx.santaHintDistrict : -1, lx = null !== (gx = null === Ux || void 0 === Ux ? void 0 : Ux.santaMarketDistricts) && v … [truncated]
-         const {
-           santaHintCircleX: gx,
-           santaHintCircleZ: Zx,
- ... (12 more removed lines; see GitHub link above)
+ 
+     function cP(PP, JP, RP, AP, fP, sP) {
+       PP.save(), PP.translate(RP, AP), PP.scale(fP, fP), PP.fillStyle = sP, PP.fill(JP), PP.restore()
+     }
+     var FP = RP(39545),
+       kP = RP(39556);
+     const qP = Object.create(null),
+       eP = Object.create(null),
+       dP = {
+         DEFAULT_FONT_SIZE: 47,
+         DEFAULT_SUBTITLE_FONT_SIZE: 30,
+         HORIZONTAL_PADDING: 30,
+         VERTICAL_PADDING: 22,
+         TEXT_SHADOW_WIDTH: 2,
+         TEXT_PLANE_RATIO: .2 / 64,
+         LINE_SPACING: 8,
+ ... (36 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1182-L1288` → after: `L875-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L875-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L875-L899) · [Before (L1182-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1182-L1288)

```diff
-       }(Ux, bx) : null;
-       return (0, Vx.jsxs)("div", {
-         ref: Px.bindMap,
-         className: Fx()("SecretSantaMinimap", `State-${wx}`, {
-           WithCircle: null !== Ix
-         }),
-         children: [(0, Vx.jsx)("img", {
-           className: "SecretSantaMinimapTerrain",
-           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAACAASURBVHic7V1pWBRX1n6h2ZqmEAJis8RBo7gjxDVuKBMXEBV1lKiAaMii0UkiLtmMJGYSY6JJZozESBRBTdSoqCiKhoi4oSKIOxpgDAIiyFI03c36/ei+RVV1VXU3Lvl+zPs8/VTXrbvfOveec8+5pyzy8o … [truncated]
-           alt: "",
-           draggable: !1
-         }), (0, Vx.jsx)("div", {
-           className: "SecretSantaMinimapGrid",
-           children: lx.map(((xx, px) => (0, Vx.jsxs)("div", {
-             className: Fx()("SecretSantaDistrict", `District-${xx}`, {
-               Target: px === Nx
- ... (91 more removed lines; see GitHub link above)
+         let GP;
+         return GP = "string" !== typeof PP && "str" in PP ? PP : {
+             str: PP
+           }, null !== (RP = GP.style) && void 0 !== RP && RP.fontSize ? GP.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : GP.style ? GP.style.fontSize = `${JP}px` : GP.style = {
+             fontSize: `${JP}px`
+           },
+           function(PP) {
+             if ("object" !== typeof PP.str || !("translationKey" in PP.str)) return [PP];
+             const JP = fP.g.get().getCurrentLanguageCode(),
+               RP = (0, AP.q)(PP.str.params, aP.b.shown),
+               sP = (0, AP.u)(JP, PP.str.translationKey, RP);
+             if (sP.every((PP => "string" === typeof PP))) return [PP];
+             return sP.map((JP => "string" === typeof JP ? {
+               str: JP,
+               style: PP.style
+             } : {
+ ... (9 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1291` → after: `L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L902) · [Before (L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1291)

```diff
-       const [px, gx] = dx(xx);
+       const JP = Object.keys(PP).length;
```

#### 48. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1293-L1294` → after: `L904-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L904-L905) · [Before (L1293-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1293-L1294)

```diff
-         left: `${px}%`,
-         top: `${gx}%`
+         width: dP.EFFECT_ICON_SIZE * JP,
+         height: JP > 0 ? dP.EFFECT_ICON_SIZE : 0
```

#### 49. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1299` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L910) · [Before (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1299)

```diff
-       return Math.min(91, Math.max(9, xx))
+       return PP && void 0 !== PP.str
```

#### 50. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1303-L1312` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L914) · [Before (L1303-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1303-L1312)

```diff
-       let {
-         bells: px
-       } = xx;
-       return (0, Vx.jsx)("div", {
-         className: Fx()("SecretSantaFrost", `Bells-${px}`),
-         "aria-hidden": "true",
-         children: (0, Vx.jsx)("div", {
-           className: "SecretSantaFrostPulse"
-         })
-       })
+       return PP && "object" === typeof PP && "icon" in PP && !("mainRGB" in PP)
```

#### 51. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1316-L1330` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L918) · [Before (L1316-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1316-L1330)

```diff
-       let {
-         bells: px
-       } = xx;
-       const {
-         t: gx
-       } = (0, sx.D)();
-       return (0, Vx.jsxs)("span", {
-         className: Fx()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${px}`),
-         children: [(0, Vx.jsx)("span", {
-           className: "SecretSantaBell",
-           children: (0, Vx.jsx)(ux.b, {
-             name: "bell"
-           })
-         }), " ", gx(2 === px ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
-       })
+       return PP && "object" === typeof PP && "mainRGB" in PP
```

#### 52. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1337-L1379` → after: `L923-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L923-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L923-L924) · [Before (L1337-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1337-L1379)

```diff
-       let {
-         controller: Zx
-       } = xx;
-       const Px = (0, wx.h)(yx, Zx.getView());
-       return (0, Vx.jsxs)(Vx.Fragment, {
-         children: [Px.shown && (0, Vx.jsx)(Mp, {
-           bells: Px.bells
-         }), (0, Vx.jsx)("div", {
-           ref: Zx.bindFlash,
-           className: "SecretSantaFlash",
-           "aria-hidden": "true"
-         }), (0, Vx.jsx)(Fp, {
-           controller: Zx,
-           naughtyEndsAt: Px.naughtyEndsAt
-         }), Px.shown && (0, Vx.jsxs)(Vx.Fragment, {
-           children: [(0, Vx.jsx)(xg, {
- ... (27 more removed lines; see GitHub link above)
+       const AP = null !== (JP = MP(PP) ? null === (RP = PP.style) || void 0 === RP ? void 0 : RP.fontSize : void 0) && void 0 !== JP ? JP : `${dP.DEFAULT_FONT_SIZE}px`;
+       return KP.text(Number(AP.replace("px", "")))
```

#### 53. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1383-L1426` → after: `L928-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L928-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L928-L930) · [Before (L1383-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1383-L1426)

```diff
-       let {
-         controller: px,
-         market: gx,
-         hint: Zx,
-         pulse: Ux,
-         treeLightsOn: bx,
-         rush: fx,
-         santaDistricts: zx
-       } = xx;
-       const {
-         t: kx
-       } = (0, sx.D)(), [ax, wx] = (0, Px.useState)(null);
-       (0, rx.o)(ax, Ep);
-       const Nx = fx ? zx : Sp;
-       return (0, Vx.jsx)("div", {
-         ref: wx,
- ... (28 more removed lines; see GitHub link above)
+       var JP;
+       const RP = null !== (JP = Object.hasOwn(kP.b, PP) ? kP.b[PP] : null) && void 0 !== JP ? JP : (0, lP.b)(PP, (0, lP.j)(PP));
+       return RP || console.warn(`Unknown rank icon "${PP}" \u2014 not in the bundled Font Awesome subset.`), RP
```

#### 54. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1430-L1435` → after: `L934-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L934-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L934-L952) · [Before (L1430-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1430-L1435)

```diff
-       const px = () => {
-         const px = xx.getBoundingClientRect();
-         let gx = 0;
-         for (const xx of Ap()) xx.left < px.right && xx.right > px.left && (gx = Math.max(gx, xx.bottom));
-         const Zx = (0, rx.l)(px.left, px.right, gx);
-         jp(xx, "--ss-map-top", gx + 6), jp(xx, "--ss-map-bottom", null === Zx ? null : (0, rx.i)(xx) - Zx + 6)
+       return tP(PP) ? "" : uP(PP)
+     }
+ 
+     function uP(PP) {
+       if (!MP(PP)) return "";
+       if ("string" === typeof PP.str) return PP.str;
+       if ("translationKey" in PP.str) {
+         const JP = fP.g.get().getCurrentLanguageCode(),
+           RP = (0, AP.q)(PP.str.params, aP.b.shown);
+         return (0, AP.x)(JP, PP.str.translationKey, RP)
+       }
+       return "entityName" in PP.str ? (0, hP.h)(PP.str.entityName, aP.b.shown) : ""
+     }
+ 
+     function PJ(PP, JP) {
+       if ((0, TP.J)(PP) || 0 === PP.length) return {
+ ... (3 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1437-L1438` → after: `L954-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L954-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L954-L970) · [Before (L1437-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1437-L1438)

```diff
-       px();
-       const gx = Rp(px);
+       let RP = 0;
+       for (const SP of PP) {
+         const PP = gJ(SP);
+         RP = Math.max(RP, PP)
+       }
+       const AP = RP + dP.VERTICAL_PADDING,
+         fP = [];
+       let sP = 0;
+       sP += AJ(void 0, PP[0]);
+       for (let SP = 0; SP < PP.length; SP++) {
+         const RP = PP[SP],
+           AP = {
+             x: sP,
+             width: 0
+           };
+         sP += JJ(RP, JP), sP += AJ(RP, PP[SP + 1]), AP.width = sP - AP.x, fP.push(AP)
+ ... (1 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1440-L1443` → after: `L972-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L972-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L972-L974) · [Before (L1440-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1440-L1443)

```diff
-         layout: px,
-         clear: () => {
-           gx(), xx.style.removeProperty("--ss-map-top"), xx.style.removeProperty("--ss-map-bottom")
-         }
+         width: sP,
+         height: AP,
+         sizeCache: fP
```

#### 57. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1447-L1449` → after: `L978-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L978-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L978-L989) · [Before (L1447-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1447-L1449)

```diff
-     function jp(xx, px, gx) {
-       const Zx = null === gx ? "" : `${Math.ceil(gx)}px`;
-       xx.style.getPropertyValue(px) !== Zx && xx.style.setProperty(px, Zx)
+     function JJ(PP, JP) {
+       if (UP(PP)) return gJ(PP);
+       if (tP(PP)) return PP.icon === SP.j ? GP.e + dP.HORIZONTAL_PADDING : function(PP) {
+         const JP = VP(PP);
+         if (!JP) return BP;
+         const [RP, AP] = JP.icon;
+         return BP * (RP / AP)
+       }(PP.icon) + dP.HORIZONTAL_PADDING;
+       const RP = bP(PP);
+       return function(PP, JP, RP) {
+         return RP.font = JP, RP.measureText(PP).width
+       }(uP(PP), RP, JP)
```

#### 58. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1453-L1464` → after: `L993-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L993-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L993-L999) · [Before (L1453-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1453-L1464)

```diff
-       const px = document.querySelector(`.${Pp.i}`),
-         gx = new ResizeObserver(xx);
-       for (const Ux of [document.querySelector(`.${Pp.f}`), px]) Ux && gx.observe(Ux);
-       const Zx = new MutationObserver(xx),
-         Px = null === px || void 0 === px ? void 0 : px.querySelector(".TopRightElementsRight");
-       return Px && Zx.observe(Px, {
-         childList: !0,
-         subtree: !0,
-         characterData: !0
-       }), () => {
-         gx.disconnect(), Zx.disconnect()
-       }
+       return MP(PP) || UP(PP)
+     }
+ 
+     function AJ(PP, JP) {
+       const RP = RJ(PP),
+         AP = RJ(JP);
+       return void 0 === PP && !AP || !RP && void 0 === JP ? 0 : RP !== AP ? .5 * dP.HORIZONTAL_PADDING : 0
```

#### 59. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1468-L1470` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1004) · [Before (L1468-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1468-L1470)

```diff
-       const xx = `.${Pp.i}`,
-         px = document.querySelectorAll(`.${Pp.f}, ${xx} .TopRightIcon:not(.TopRightTray *), ${xx} .CondensedSocialBarInner`);
-       return Array.from(px, (xx => xx.getBoundingClientRect())).filter((xx => xx.width > 0 && xx.height > 0))
+       return fJ ??= document.createElement("canvas").getContext("2d"), fJ
```

#### 60. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1472-L1514` → after: `L1006-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1006-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1006-L1085) · [Before (L1472-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1472-L1514)

```diff
-     const xg = (0, Px.memo)((function(xx) {
-       let {
-         controller: px,
-         status: gx,
-         endsAt: Zx,
-         bells: Ux,
-         treeLitAt: bx,
-         rush: Fx,
-         rushBannerAt: fx
-       } = xx;
-       const {
-         t: zx
-       } = (0, sx.D)(), [kx, ax] = (0, Px.useState)(null);
-       return function(xx) {
-         (0, Px.useLayoutEffect)((() => {
-           if (!xx) return;
- ... (27 more removed lines; see GitHub link above)
+     const SJ = () => 0;
+ 
+     function GJ(PP, JP, RP, AP, fP) {
+       let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : SJ;
+       JP += AJ(void 0, PP[0]);
+       for (let SP = 0; SP < PP.length; SP++) {
+         const GP = PP[SP],
+           lP = lJ(GP, JP, RP, AP, fP, void 0, sP);
+         JP += 0 === lP ? 0 : lP + AJ(GP, PP[SP + 1])
+       }
+     }
+ 
+     function lJ(PP, JP, RP, AP, fP, lP) {
+       var vP;
+       let yP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : SJ;
+       if (UP(PP)) {
+ ... (64 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1516-L1536` → after: `L1087-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1087-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1087-L1110) · [Before (L1516-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1516-L1536)

```diff
-               Fx > 0 && (xx.style.top = `${xx.getBoundingClientRect().top+Fx}px`);
-               const fx = Math.max(0, ...bx.map((xx => xx.bottom - Ux.top)));
-               (0, Up.l)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (gx = Math.max(gx, Math.ceil(xx.getBoundingClientRect().top + fx)), px.style.setProperty("--ss-top-bar-bottom", `${gx}px`))
-             },
-             Ux = () => {
-               window.innerWidth !== Zx && (Zx = window.innerWidth, gx = 0), Px()
-             };
-           Px();
-           const bx = new ResizeObserver(Px);
-           bx.observe(xx);
-           const Fx = Rp(Px),
-             fx = new MutationObserver((xx => {
-               xx.some((xx => {
-                 const px = xx.target instanceof Element ? xx.target : xx.target.parentElement;
-                 return !(null !== px && void 0 !== px && px.closest(".SecretSantaClock"))
-               })) && Px()
- ... (5 more removed lines; see GitHub link above)
+             }(PP.icon),
+             nP = HP.tint;
+           let DP = HP.url;
+           if ((0, XP.b)(null === (SP = gP.i.itemsClient[PP.icon]) || void 0 === SP ? void 0 : SP.type)) {
+             const JP = PP.icon;
+             if (!gP.i.itemsClient[JP].itemTexture) return void(0, rP.f)(JP, AP).then((PP => {
+               xP(PP), (0, ZP.k)(fP)
+             }), (() => {}));
+             DP = (0, oP.g)(JP)
+           }
+           if (!DP) return;
+           const TP = new Image;
+           yP && (TP.crossOrigin = "anonymous");
+           if (TP.src = DP, nP) return void(TP.onload = () => {
+             const JP = function(PP, JP) {
+               let [RP, AP, fP] = JP;
+ ... (8 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1538-L1547` → after: `L1112-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1112-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1112-L1113) · [Before (L1538-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1538-L1547)

```diff
-           const zx = new MutationObserver((xx => {
-               xx.some((xx => xx.target instanceof Element && xx.target.classList.contains("Chat"))) && Px()
-             })),
-             kx = document.querySelector(".TopLeftElements");
-           return kx && zx.observe(kx, {
-             attributes: !0,
-             attributeFilter: ["class"],
-             subtree: !0
-           }), window.addEventListener("resize", Ux), () => {
-             bx.disconnect(), Fx(), fx.disconnect(), zx.disconnect(), window.removeEventListener("resize", Ux), px.style.removeProperty("--ss-top-bar-bottom")
+           qP[PP.icon] = TP, TP.onload = () => {
+             xP(TP), (0, ZP.k)(fP)
```

#### 63. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1549-L1585` → after: `L1115-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1115-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1115-L1161) · [Before (L1549-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1549-L1585)

```diff
-         }), [xx])
-       }(kx), (0, Vx.jsxs)("div", {
-         ref: ax,
-         className: "SecretSantaTop",
-         children: [(0, Vx.jsxs)("div", {
-           className: "SecretSantaTopBar",
-           children: [(0, Vx.jsx)(pg, {
-             endsAt: Zx,
-             rush: Fx
-           }), gx && (0, Vx.jsxs)("span", {
-             className: "SecretSantaScore",
-             children: [(0, Vx.jsxs)("span", {
-               className: "SecretSantaPoints",
-               children: [(0, Vx.jsx)(ux.b, {
-                 name: "star"
-               }), " ", gx.santaStatusPoints]
- ... (21 more removed lines; see GitHub link above)
+         }(PP, JP, RP, AP, fP, yP), AP
+       }
+       const zP = (0, jP.h)(fP);
+       if (tP(PP)) {
+         const fP = null !== lP && void 0 !== lP ? lP : JJ(PP, zP);
+         return function(PP, JP, RP, AP, fP, sP) {
+           var lP, wP;
+           if (PP.icon === SP.j) {
+             const PP = sP;
+             return void(0, GP.g)(PP, JP, RP, AP, fP, ((JP, RP, AP, fP, sP, SP) => {
+               NP(PP, JP, RP, AP, fP, sP, SP, dP.TEXT_SHADOW_WIDTH)
+             }))
+           }
+           sP.fillStyle = PP.mainRGB, sP.fillRect(JP, RP, AP, fP);
+           const IP = VP(PP.icon);
+           if (!IP) return;
+ ... (31 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1588-L1608` → after: `L1164-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1164-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1164-L1169) · [Before (L1588-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1588-L1608)

```diff
-       let {
-         endsAt: px,
-         rush: gx
-       } = xx;
-       const Zx = (0, bp.e)(px);
-       return 0 === px ? (0, Vx.jsx)("span", {
-         className: "SecretSantaClock"
-       }) : (0, Vx.jsxs)("span", {
-         className: Fx()("SecretSantaClock", {
-           Rush: gx,
-           Urgent: Zx <= 30
-         }),
-         children: [(0, Vx.jsx)(ux.b, {
-           name: "stopwatch",
-           className: "SecretSantaClockIcon",
-           "aria-hidden": "true"
- ... (5 more removed lines; see GitHub link above)
+       if (MP(PP) || UP(PP)) {
+         var JP, RP;
+         const AP = null !== (JP = null === (RP = PP.style) || void 0 === RP ? void 0 : RP.fontSize) && void 0 !== JP ? JP : `${dP.DEFAULT_FONT_SIZE}px`;
+         return Number(AP.replace("px", "")) || dP.DEFAULT_FONT_SIZE
+       }
+       return dP.DEFAULT_FONT_SIZE
```

#### 65. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1610-L1620` → after: `L1171-L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1171-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1171-L1189) · [Before (L1610-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1610-L1620)

```diff
-     const gg = (0, Px.memo)((function(xx) {
-       let {
-         status: px,
-         bells: gx,
-         treeLitAt: Zx
-       } = xx;
-       const {
-         t: Px
-       } = (0, sx.D)(), Ux = Math.min(2, Math.max(0, px.santaStatusHunters)), bx = px.santaStatusScarf, Fx = (0, Vx.jsx)(op, {
-         scarf: bx,
-         hat: px.santaStatusHat
+ 
+     function jJ(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+         fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const SP = PP.og.YM(),
+         GP = (0, ZP.f)(PP, `${RP}Tex`, AP, fP, {
+           mipped: vP.d.nearestLinearMipLinear,
+           unmipped: vP.d.nearestLinearMipNearest
+         }),
+         lP = (0, yP.o)(PP.og, RP, (0, zP.h)({
+           width: 1,
+           height: 1
+         }));
+       lP.metadata = new PP.og.Sp, lP.metadata[pP.G] = !0, lP.billboardMode = xP.d.BILLBOARDMODE_ALL, lP.renderingGroupId = LP.b;
+       const wP = PP.pY.add([0, 0, 0], 1, 1, lP, [0, 0, 0]);
+ ... (3 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1622-L1625` → after: `L1191-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1191-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1191-L1211) · [Before (L1622-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1622-L1625)

```diff
-       let fx = (0, Vx.jsx)("span", {
-         children: Lp(Px("secretSantaHud:youWearLook", {
-           look: dp
-         }), Fx)
+       const {
+         mirror: gP
+       } = (0, nP.d)({
+         name: `${RP}Mat`,
+         Rp: SP,
+         sets: {
+           specularColor: [0, 0, 0],
+           ambientColor: [1.3, 1.3, 1.3],
+           emissiveColor: [1, 1, 1],
+           ...(0, ZP.h)(GP)
+         },
+         features: JP => {
+           (0, ZP.d)(JP, "planes"), IP = (0, DP.b)(JP, PP.og, sP ? {
+             x: 1,
+             y: 1,
+             z: 1,
+ ... (5 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1627-L1640` → after: `L1213-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1213-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1213-L1219) · [Before (L1627-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1627-L1640)

```diff
-       if (px.santaStatusKnown) {
-         const xx = px.santaStatusHatKnown ? Lp(Px("secretSantaHud:spottedLook", {
-           look: dp
-         }), Fx) : Lp(Px("secretSantaHud:spottedScarf", {
-           scarf: dp
-         }), (0, Vx.jsx)(qp, {
-           scarf: bx
-         }));
-         fx = (0, Vx.jsxs)("span", {
-           className: "SecretSantaSpotted",
-           children: [(0, Vx.jsx)(ux.b, {
-             name: "eye"
-           }), " ", xx]
-         })
+       return lP.material = gP, sP ? PP.pY.tfP(wP).hgP = !1 : (0, HP.c)(lP), lP.PU.add((() => {
+         gP.dispose(!1, !0)
+       })), {
+         planeEId: wP,
+         plane: lP,
+         texture: GP,
+         lightState: IP
```

#### 68. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1642-L1666` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1221) · [Before (L1642-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1642-L1666)

```diff
-       let zx = null;
-       return 0 !== Zx ? zx = (0, Vx.jsx)(Kp, {
-         litAt: Zx,
-         hunters: Ux
-       }) : 0 !== gx ? zx = (0, Vx.jsx)(Gp, {
-         bells: gx
-       }) : Ux > 0 && (zx = (0, Vx.jsxs)("span", {
-         className: "SecretSantaHuntedBanner",
-         children: [(0, Vx.jsx)(ux.b, {
-           name: "eyes",
-           "aria-hidden": "true"
-         }), " ", Px(1 === Ux ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
-       })), (0, Vx.jsxs)("div", {
-         className: "SecretSantaYouTab",
-         children: [zx, fx]
-       }, Ux)
- ... (9 more removed lines; see GitHub link above)
+     }
```

#### 69. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1669-L1678` → after: `L1224-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1224-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1224-L1227) · [Before (L1669-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1669-L1678)

```diff
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       return [{
-         timeFraction: 0,
-         minColor: [xx[0], xx[1], xx[2], gx],
-         maxColor: [px[0], px[1], px[2], gx]
-       }, {
-         timeFraction: 1,
-         minColor: [xx[0], xx[1], xx[2], 0],
-         maxColor: [px[0], px[1], px[2], 0]
-       }]
+       let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const fP = (0, LP.k)(JP, RP, AP);
+       return PP.renderingGroupId = fP ? LP.b : LP.d, fP
```

#### 70. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1681-L1686` → after: `L1241-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1241-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1241-L1252) · [Before (L1681-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1681-L1686)

```diff
-     function ag(xx, px, gx) {
-       let [Zx, Px, Ux] = xx;
-       return {
-         pos1: [Zx - px, Px, Ux - px],
-         pos2: [Zx + px, Px + gx, Ux + px]
-       }
+     function SP(PP, JP, RP, fP, sP) {
+       const SP = function(PP) {
+           return !PP.og.engine.needPOTTextures
+         }(PP),
+         GP = SP ? sP.mipped : sP.unmipped;
+       return (0, AP.k)(PP.og.YM(), JP, {
+         width: RP,
+         height: fP,
+         mipmaps: SP,
+         samplingMode: GP,
+         hasAlpha: !0
+       })
```

#### 71. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1690-L1767` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1256) · [Before (L1690-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1690-L1767)

```diff
-       let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       const gx = .45 * px;
-       return [{
-         texture: "square_particle",
-         ...ag(xx, gx, 1.4 * px),
-         dir1: [-.7, .5, -.7],
-         dir2: [.7, 1.4, .7],
-         minEmitPower: .5,
-         maxEmitPower: 1,
-         minLifeTime: .8,
-         maxLifeTime: 1.4,
-         minSize: .18 * px,
-         maxSize: .34 * px,
-         manualEmitCount: Math.round(26 * px),
-         gravity: [0, .6, 0],
-         velocityGradients: [{
- ... (62 more removed lines; see GitHub link above)
+       (0, AP.M)(PP, !0, !PP.sampler.noMipmap)
```

#### 72. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1770` → after: `L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1259) · [Before (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1770)

```diff
-     function Ng(xx, px) {
+     function lP(PP) {
```

#### 73. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1772-L1791` → after: `L1261-L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1261-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1261-L1266) · [Before (L1772-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1772-L1791)

```diff
-         texture: "glint",
-         ...ag(xx, .9, 1.9),
-         dir1: [-.5, .6, -.5],
-         dir2: [.5, 1.6, .5],
-         minEmitPower: .6,
-         maxEmitPower: 1.2,
-         minLifeTime: .8,
-         maxLifeTime: 1.5,
-         minSize: .05,
-         maxSize: .13,
-         manualEmitCount: px,
-         gravity: [0, .4, 0],
-         velocityGradients: [{
-           timeFraction: 0,
-           factor: 1,
-           factor2: 1
- ... (4 more removed lines; see GitHub link above)
+         diffuseTexture: PP,
+         useAlphaFromDiffuseTexture: !0,
+         transparencyMode: fP.q.alphaTestAndBlend,
+         alphaCutOff: .05,
+         alphaMode: fP.e.premultiplied,
+         forceDepthWrite: !0
```

#### 74. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1836-L2335` → after: `L1271-L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1271-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1271-L1273) · [Before (L1836-L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L1836-L2335)

```diff
-       return 1 === px ? xx : {
-         ...xx,
-         manualEmitCount: Math.max(1, Math.round(xx.manualEmitCount * px))
-       }
-     }
-     class Cg {
-       constructor(xx, px) {
-         this.api = xx, this.localPlayerId = px, this.layers = [{
-           sound: null,
-           volume: 0,
-           target: 0,
-           rate: 1
-         }, {
-           sound: null,
-           volume: 0,
-           target: 0,
- ... (484 more removed lines; see GitHub link above)
+       PP.diffuseTexture.sampler.noMipmap || (0, fP.s)(PP, sP.i, {
+         lodBias: sP.e[JP]
+       })
```

#### 75. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2338-L2345` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1276) · [Before (L2338-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L2338-L2345)

```diff
-   42607: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Fx,
-       g: () => Ux
-     });
-     const Zx = 1400,
-       Px = .45;
- 
+   42790: (PP, JP, RP) => {
```

#### 76. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2347-L2348` → after: `L1278-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1278-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1278-L1280) · [Before (L2347-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L2347-L2348)

```diff
-       const gx = Math.max(xx, px);
-       return gx < Zx ? Math.pow(Zx / gx, Px) : 1
+       return "object" === typeof PP && null !== PP ? Object.assign(PP, {
+         startStep: JP
+       }) : PP
```

#### 77. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2352-L2355` → after: `L1283-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1283-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/313.js#L1283-L1284) · [Before (L2352-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/313.js#L2352-L2355)

```diff
-     function Fx(xx, px, gx, Zx, Px, Ux) {
-       if (!(Px > 0 && Px < Ux && px > 0)) return xx;
-       const Fx = 2 * gx * Zx * (Px / Ux);
-       return Fx > 0 ? Math.min(xx, bx * Fx / px) : xx
+     function fP(PP) {
+       return "object" === typeof PP && null !== PP && "startStep" in PP ? PP.startStep : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L4-L7)

```diff
-   42836: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Fx,
-       f: () => Ux
+   43800: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => KR
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L9-L10` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L8-L36) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L9-L10)

```diff
-     var Zx = gx(3436);
-     let Px = null;
+     const AP = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
+     var fP = RP(71),
+       sP = RP(3902),
+       SP = RP(1337),
+       GP = RP.n(SP),
+       lP = RP(16),
+       wP = RP(1725),
+       IP = RP(36),
+       gP = RP(1442),
+       jP = RP(40220),
+       vP = RP(1781),
+       yP = RP(23);
+     var zP = RP(42472),
+       pP = RP(42465);
+     const xP = 2 * Math.PI * 17;
+ 
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L13` → after: `L39-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L39-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L39-L181) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L13)

```diff
-       return null !== Px && xx === Px
+       const JP = 100 / 3;
+       return [PP % 3 * JP, Math.floor(PP / 3) * JP]
+     }
+ 
+     function ZP(PP, JP, RP) {
+       return function(PP, JP, RP, AP, fP) {
+         const sP = RP / 3,
+           SP = PP => Math.min(2, Math.max(0, Math.floor(PP / sP)));
+         return 3 * SP(fP - JP) + 2 - SP(AP - PP)
+       }(PP.santaMarketMinX, PP.santaMarketMinZ, PP.santaMarketSize, JP, RP)
+     }
+     const nP = "secretSantaDistrictEntered",
+       DP = "data-here";
+     class TP {
+       constructor() {
+         this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
+ ... (127 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L17` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L185-L187) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L17)

```diff
-       this.A_ = !1, this.stopPropagation = !1, this.pxx = !1, this.disabled = !1
+       return new mP((PP => ({
+         opacity: .5 + .5 * PP
+       })), 5e3)
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L20-L36` → after: `L190-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L190-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L190-L239) · [Before (L20-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L20-L36)

```diff
-       constructor(xx, px) {
-         this.version = "0.7.0";
-         var gx = Object.assign({}, new bx, px || {});
-         this.element = xx || document, this.A_ = !!gx.A_, this.stopPropagation = !!gx.stopPropagation, this.pxx = !!gx.pxx, this.disabled = !!gx.disabled, this.filterEvents = (xx, px) => !0, this.ignoreEvent = xx => !1, this.down = new Zx.EventEmitter, this.up = new Zx.EventEmitt … [truncated]
-           dx: 0,
-           dy: 0,
-           UPx: 0,
-           bPx: 0,
-           FPx: 0
-         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
-           lastX: 0,
-           lastY: 0,
-           currID: null
-         }, "loading" !== document.readyState ? zx(this) : document.addEventListener("DOMContentLoaded", (xx => {
-           zx(this)
-         }), {
- ... (1 more removed lines; see GitHub link above)
+       constructor() {
+         this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
+       }
+       press(PP, JP, RP) {
+         var AP, fP;
+         this.forgetOldRoundTrips(PP);
+         const sP = PP - this.lastPressAt;
+         if (this.lastPressAt = PP, sP < this.quietMs() || this.awaitingTimedOut(PP) || "idle" !== this.state || RP || PP < this.cooldownUntil || null === JP) return 0;
+         const SP = Math.max(0, JP.awaySpeed) * ((null !== (AP = this.averageRoundTrip) && void 0 !== AP ? AP : 300) / 1e3);
+         return JP.distance + SP > 5 ? 0 : (this.state = "predicted", this.predictedAt = PP, 500 + (null !== (fP = this.averageRoundTrip) && void 0 !== fP ? fP : 0))
+       }
+       Xg(PP, JP, RP) {
+         const AP = JP > 0 || !RP,
+           fP = "predicted" === this.state;
+         return RP && (this.cooldownUntil = PP + 1e3), AP && fP ? this.learnRoundTrip(PP, PP - this.predictedAt) : AP && this.awaitingTimedOut(PP) && (this.timedOutPressAt = null), JP > 0 ? (this.state = "confirmed", fP ? null : {
+           kind: "start",
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L39-L50` → after: `L242-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L242-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L242-L283) · [Before (L39-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L39-L50)

```diff
-       bind(xx) {
-         for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
-         gx.forEach((px => {
-           var gx = this._keyBindmap[px] || [];
-           gx.includes(xx) || (gx.push(xx), this._keyBindmap[px] = gx)
-         })), this.state[xx] = !!this.state[xx], this.pressCount[xx] = this.pressCount[xx] || 0, this.releaseCount[xx] = this.releaseCount[xx] || 0
-       }
-       unbind(xx) {
-         for (var px in this._keyBindmap) {
-           var gx = this._keyBindmap[px],
-             Zx = gx.indexOf(xx);
-           Zx > -1 && gx.splice(Zx, 1)
+     }
+     const XP = "secretSantaHudChanged",
+       oP = "SecretSantaHudShown",
+       NP = "SecretSantaMatchOrFinish",
+       cP = "SecretSantaNaughtyLock",
+       FP = ["Wrapping", "Naughty", "Cancelled"],
+       kP = {
+         shown: !1,
+         market: null,
+         hint: null,
+         status: null,
+         endsAt: 0,
+         naughtyEndsAt: 0,
+         treeLitAt: 0,
+         nextHintAt: 0,
+         pulse: 0,
+ ... (26 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L53-L58` → after: `L286-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L286-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L286-L457) · [Before (L53-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L53-L58)

```diff
-       getBindings() {
-         var xx = {};
-         for (var px in this._keyBindmap) {
-           this._keyBindmap[px].forEach((gx => {
-             xx[gx] = xx[gx] || [], xx[gx].push(px)
-           }))
+       getView() {
+         return this.view
+       }
+       receiveMarket(PP) {
+         this.district.reset(), this.tips.clear(), this.lg({
+           ...this.view,
+           market: PP,
+           bells: 0,
+           rush: !1,
+           rushBannerAt: 0
+         })
+       }
+       receiveBells(PP) {
+         PP !== this.view.bells && this.lg({
+           ...this.view,
+           bells: PP
+ ... (156 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L62-L63` → after: `L460-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L460-L462) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L62-L63)

```diff
-       Hs() {
-         fx(this.gxx), fx(this.pressCount), fx(this.releaseCount)
+       stopRing() {
+         var PP, JP, RP;
+         null === (PP = this.ringAnimation) || void 0 === PP || PP.cancel(), null === (JP = this.ringEndAnimation) || void 0 === JP || JP.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (RP = this.ring) || void 0 === RP || RP.classList.remove(...FP)
```

#### 9. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L68` → after: `L541-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L541-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L541-L559) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L68)

```diff
-       for (var px in xx) xx[px] = 0
+       let {
+         aim: JP,
+         slot: RP
+       } = PP;
+       const {
+         t: AP
+       } = (0, gP.A)();
+       return (0, dP.jsx)(MP.e, {
+         ref: JP.bindKey,
+         slot: RP,
+         className: "SecretSantaGiveKey",
+         label: AP("secretSantaHud:giveKey"),
+         ...(0, MP.o)((PP => {
+           PP && JP.press()
+         })),
+         children: (0, dP.jsx)(CP.b, {
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L72-L74` → after: `L720-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L720-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L720-L753) · [Before (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L72-L74)

```diff
-       window.addEventListener("keydown", Ix.bind(null, xx, !0), !1), window.addEventListener("keyup", Ix.bind(null, xx, !1), !1);
-       var px = {
-         passive: !0
+       let {
+         endsAt: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, gP.A)(), AP = (0, SJ.g)(JP);
+       return AP <= 0 ? null : (0, dP.jsxs)("div", {
+         className: "SecretSantaNaughty SmallTextBold",
+         children: [(0, dP.jsxs)("span", {
+           className: "SecretSantaNaughtyTitle",
+           children: [(0, dP.jsx)(CP.b, {
+             name: "ban",
+             "aria-hidden": "true"
+           }), " ", RP("secretSantaHud:naughty")]
+         }), (0, dP.jsx)("span", {
+           children: RP("secretSantaHud:naughtyWait", {
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L76-L78` → after: `L755-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L755-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L755-L757) · [Before (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L76-L78)

```diff
-       xx.element.addEventListener("touchstart", wx.bind(void 0, xx), {
-         passive: !1
-       }), xx.element.addEventListener("touchend", lx.bind(void 0, xx), px), xx.element.addEventListener("mousedown", cx.bind(null, xx, !0), px), window.document.addEventListener("mouseup", cx.bind(null, xx, !1), px), xx.element.addEventListener("touchmove", vx.bind(null, xx), px) … [truncated]
+ 
+     function vJ(PP) {
+       return PP && jJ[PP] || "snowflake"
```

#### 12. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L80-L82` → after: `L759-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L759-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L759-L784) · [Before (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L80-L82)

```diff
-     var kx = 0,
-       sx = 0,
-       ax = null;
+     const yJ = "SecretSantaDistrictBanner",
+       zJ = {
+         animationDuration: "2200ms"
+       },
+       pJ = (0, fP.memo)((function(PP) {
+         let {
+           controller: JP
+         } = PP;
+         const {
+           t: RP
+         } = (0, gP.A)(), AP = (0, vP.l)(nP, JP.district.getBanner());
+         return AP ? (0, dP.jsxs)("div", {
+           className: GP()(yJ, `District-${AP.key}`),
+           style: zJ,
+           children: [(0, dP.jsx)("span", {
+             className: "SecretSantaDistrictBannerIcon",
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L84-L85` → after: `L786-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L786-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L786-L1151) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L84-L85)

```diff
-     function wx(xx, px) {
-       px.preventDefault(), Nx(px)
+     function nJ(PP) {
+       let {
+         scarf: JP,
+         className: RP
+       } = PP;
+       const {
+         t: AP
+       } = (0, gP.A)();
+       return (0, dP.jsxs)("span", {
+         className: GP()("SecretSantaScarf", `Scarf-${JP}`, RP),
+         children: [(0, dP.jsx)("span", {
+           className: "SecretSantaScarfSwatch"
+         }), AP(`secretSantaHud:scarfName_${JP}`)]
+       })
+     }
+     const DJ = {
+ ... (350 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L89-L96` → after: `L1291-L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1291-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L1291-L1294) · [Before (L89-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L89-L96)

```diff
-       let px = !1;
-       for (let gx = 0; gx < xx.touches.length; ++gx)
-         if (xx.touches[gx].identifier === ax) {
-           px = !0;
-           break
-         } if (!px) {
-         const px = xx.changedTouches[0];
-         kx = px.clientX, sx = px.clientY, ax = px.identifier
+       const [JP, RP] = HP(PP);
+       return {
+         left: `${JP}%`,
+         top: `${RP}%`
```

#### 15. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L100-L101` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L1298-L1299) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L100-L101)

```diff
-     function lx(xx, px) {
-       for (var gx = px.changedTouches, Zx = 0; Zx < gx.length; ++Zx) gx[Zx].identifier === ax && (ax = null)
+     function dJ(PP) {
+       return Math.min(91, Math.max(9, PP))
```

#### 16. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L104-L108` → after: `L1302-L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1302-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L1302-L1443) · [Before (L104-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L104-L108)

```diff
-     function Ix(xx, px, gx) {
-       if (!xx.ignoreEvent(gx)) try {
-         ox(xx, gx), px && gx.isTrusted && !gx.repeat && xx._keyStates[gx.code] && Cx(xx, gx.code)
-       } finally {
-         Hx(gx.code, px, xx, gx)
+     function KJ(PP) {
+       let {
+         bells: JP
+       } = PP;
+       return (0, dP.jsx)("div", {
+         className: GP()("SecretSantaFrost", `Bells-${JP}`),
+         "aria-hidden": "true",
+         children: (0, dP.jsx)("div", {
+           className: "SecretSantaFrostPulse"
+         })
+       })
+     }
+ 
+     function BJ(PP) {
+       let {
+         bells: JP
+ ... (126 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L113-L126` → after: `L1448-L1463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1448-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L1448-L1463) · [Before (L113-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L113-L126)

```diff
-       if (!xx.ignoreEvent(gx)) try {
-         ox(xx, gx), Tx(xx, gx, gx.button, px)
-       } finally {
-         ! function(xx, px, gx) {
-           if ("pointerId" in gx)
-             if (px) {
-               if (null !== xx._touches.currID) return;
-               xx._touches.currID = gx.pointerId
-             } else {
-               if (xx._touches.currID !== gx.pointerId) return;
-               xx._touches.currID = null
-             } var Zx = "button" in gx ? gx.button + 1 : 1;
-           Hx("Mouse" + Zx, px, xx, gx)
-         }(xx, px, gx)
+       const AP = null === RP ? "" : `${Math.ceil(RP)}px`;
+       PP.style.getPropertyValue(JP) !== AP && PP.style.setProperty(JP, AP)
+     }
+ 
+     function VJ(PP) {
+       const JP = document.querySelector(`.${fJ.l}`),
+         RP = new ResizeObserver(PP);
+       for (const sP of [document.querySelector(`.${fJ.h}`), JP]) sP && RP.observe(sP);
+       const AP = new MutationObserver(PP),
+         fP = null === JP || void 0 === JP ? void 0 : JP.querySelector(".TopRightElementsRight");
+       return fP && AP.observe(fP, {
+         childList: !0,
+         subtree: !0,
+         characterData: !0
+       }), () => {
+         RP.disconnect(), AP.disconnect()
```

#### 18. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L130-L145` → after: `L1467-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1467-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L1467-L1470) · [Before (L130-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L130-L145)

```diff
-     function vx(xx, px) {
-       var gx = px.movementX || px.mozMovementX || 0,
-         Zx = px.movementY || px.mozMovementY || 0;
-       if (px.touches && 0 === (gx | Zx)) {
-         var Px = function(xx) {
-           Nx(xx);
-           for (let px = 0; px < xx.changedTouches.length; ++px)
-             if (xx.changedTouches[px].identifier == ax) {
-               const gx = xx.changedTouches[px],
-                 Zx = [gx.clientX - kx, gx.clientY - sx];
-               return kx = gx.clientX, sx = gx.clientY, Zx
-             } return console.error(`Did not find touch id ${ax}`), [0, 0]
-         }(px);
-         gx = Px[0], Zx = Px[1]
-       }
-       xx.gxx.dx += gx, xx.gxx.dy += Zx
+     function EJ() {
+       const PP = `.${fJ.l}`,
+         JP = document.querySelectorAll(`.${fJ.h}, ${PP} .TopRightIcon:not(.TopRightTray *), ${PP} .CondensedSocialBarInner`);
+       return Array.from(JP, (PP => PP.getBoundingClientRect())).filter((PP => PP.width > 0 && PP.height > 0))
```

#### 19. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L149-L159` → after: `L1669-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1669-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L1669-L1685) · [Before (L149-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L149-L159)

```diff
-       ox(xx, px), Tx(xx, px, -1, !1);
-       var gx = 1;
-       switch (px.deltaMode) {
-         case 0:
-           gx = 1;
-           break;
-         case 1:
-           gx = 12;
-           break;
-         case 2:
-           gx = xx.element.clientHeight || window.innerHeight
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       return [{
+         timeFraction: 0,
+         minColor: [PP[0], PP[1], PP[2], RP],
+         maxColor: [JP[0], JP[1], JP[2], RP]
+       }, {
+         timeFraction: 1,
+         minColor: [PP[0], PP[1], PP[2], 0],
+         maxColor: [JP[0], JP[1], JP[2], 0]
+       }]
+     }
+ 
+     function gR(PP, JP, RP) {
+       let [AP, fP, sP] = PP;
+       return {
+         pos1: [AP - JP, fP, sP - JP],
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L164-L176` → after: `L1689-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1689-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L1689-L1768) · [Before (L164-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L164-L176)

```diff
-     function Yx(xx, px) {
-       if (!xx.pxx) return px.preventDefault(), !1
-     }
-     var qx = {
-       AltLeft: "altKey",
-       AltRight: "altKey",
-       ControlLeft: "ctrlKey",
-       ControlRight: "ctrlKey",
-       ShiftLeft: "shiftKey",
-       ShiftRight: "shiftKey",
-       MetaLeft: "metaKey",
-       MetaRight: "metaKey"
-     };
+     function jR(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const RP = .45 * JP;
+       return [{
+         texture: "square_particle",
+         ...gR(PP, RP, 1.4 * JP),
+         dir1: [-.7, .5, -.7],
+         dir2: [.7, 1.4, .7],
+         minEmitPower: .5,
+         maxEmitPower: 1,
+         minLifeTime: .8,
+         maxLifeTime: 1.4,
+         minSize: .18 * JP,
+         maxSize: .34 * JP,
+         manualEmitCount: Math.round(26 * JP),
+         gravity: [0, .6, 0],
+ ... (64 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L179` → after: `L1771-L1792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1771-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L1771-L1792) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L179)

```diff
-       return !!xx[qx[px]] || ("AltRight" === px || "ControlLeft" === px) && "function" === typeof xx.getModifierState && !0 === xx.getModifierState("AltGraph")
+       return {
+         texture: "glint",
+         ...gR(PP, .9, 1.9),
+         dir1: [-.5, .6, -.5],
+         dir2: [.5, 1.6, .5],
+         minEmitPower: .6,
+         maxEmitPower: 1.2,
+         minLifeTime: .8,
+         maxLifeTime: 1.5,
+         minSize: .05,
+         maxSize: .13,
+         manualEmitCount: JP,
+         gravity: [0, .4, 0],
+         velocityGradients: [{
+           timeFraction: 0,
+           factor: 1,
+ ... (6 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L183-L188` → after: `L1836-L1918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1836-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L1836-L1918) · [Before (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L183-L188)

```diff
-       for (var gx in xx._modifiersHeldThroughBlur = {}, qx) xx._keyStates[gx] && (xx._modifiersHeldThroughBlur[gx] = !0);
-       px && px.isTrusted && function() {
-         try {
-           return window.self !== window.top
-         } catch (xx) {
-           return !0
+       return 1 === JP ? PP : {
+         ...PP,
+         manualEmitCount: Math.max(1, Math.round(PP.manualEmitCount * JP))
+       }
+     }
+     class YR {
+       constructor(PP, JP) {
+         this.api = PP, this.localPlayerId = JP, this.layers = [{
+           sound: null,
+           volume: 0,
+           target: 0,
+           rate: 1
+         }, {
+           sound: null,
+           volume: 0,
+           target: 0,
+ ... (67 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L190-L193` → after: `L1920-L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1920-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L1920-L1954) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L190-L193)

```diff
-       }() && (clearTimeout(xx._blurRelease), xx._blurRelease = setTimeout((function() {
-         if (!document.hasFocus())
-           for (var px in xx._modifiersHeldThroughBlur = {}, xx._keyStates) xx._keyStates[px] && !/^Mouse\d/.test(px) && Cx(xx, px)
-       }), 0))
+       }
+       dispose() {
+         for (const PP of this.timers) window.clearTimeout(PP);
+         this.timers.clear();
+         for (const PP of this.layers) PP.target = 0, this.silence(PP)
+       }
+       silence(PP) {
+         var JP;
+         null === (JP = PP.sound) || void 0 === JP || JP.stop(), PP.sound = null, PP.volume = 0
+       }
+       stopLater(PP) {
+         const JP = PP.sound,
+           RP = window.setTimeout((() => {
+             this.timers.delete(RP), PP.sound === JP && 0 === PP.target && this.silence(PP)
+           }), PP.volume / 1.2 * 1e3 + 150);
+         this.timers.add(RP)
+ ... (19 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L195-L199` → after: `L1956-L1999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1956-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L1956-L1999) · [Before (L195-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L195-L199)

```diff
- 
-     function ox(xx, px) {
-       var gx = xx._modifiersHeldThroughBlur;
-       if (gx && px.isTrusted && document.hasFocus())
-         for (var Zx in gx) delete gx[Zx], xx._keyStates[Zx] && Zx !== px.code && (hx(px, Zx) || Cx(xx, Zx))
+     class iR {
+       constructor(PP) {
+         this.api = PP, this.wait = null
+       }
+       Xg(PP) {
+         const JP = performance.now();
+         this.wait = {
+           min: PP.santaFlyoverMin,
+           max: PP.santaFlyoverMax,
+           start: PP.santaFlyoverStart,
+           until: JP + PP.santaFlyoverWaitMs,
+           loadedAt: null,
+           settledFrames: 0,
+           lastFrameAt: JP
+         }
+       }
+ ... (28 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L201-L203` → after: `L2001-L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2001-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L2001-L2039) · [Before (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L201-L203)

```diff
- 
-     function Lx(xx) {
-       return 1 === xx ? 4 : 2 === xx ? 2 : 1 << xx
+     var WR = RP(42932),
+       mR = RP(1554);
+     class OR {
+       constructor(PP) {
+         this.api = PP, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
+           this.xg()
+         }), 5e3), this.resized = () => {
+           null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
+             this.timer = null, this.xg()
+           }), 400)
+         }, window.addEventListener("resize", this.resized), this.xg()
+       }
+       resend() {
+         this.sent = null, this.xg()
+       }
+       dispose() {
+ ... (23 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L205-L212` → after: `L2041-L2124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2041-L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L2041-L2124) · [Before (L205-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L205-L212)

```diff
- 
-     function Tx(xx, px, gx, Zx) {
-       var Px = px.isTrusted && "number" === typeof px.buttons,
-         Ux = xx._maskedPresses || (xx._maskedPresses = {});
-       if (Zx && (Ux["Mouse" + (gx + 1)] = Px && 0 !== (px.buttons & Lx(gx))), Px && (-1 === gx && 0 !== px.buttons && (xx._wheelButtonsReported = !0), -1 !== gx || xx._wheelButtonsReported))
-         for (var bx = 0; bx < 5; bx++) {
-           var Fx = "Mouse" + (bx + 1);
-           bx === gx || !Ux[Fx] || !xx._keyStates[Fx] || px.buttons & Lx(bx) || (Ux[Fx] = !1, Cx(xx, Fx))
+     var rR = RP(43668),
+       XR = RP(43673),
+       oR = RP(40312);
+     const NR = [{
+         icon: "user-secret",
+         title: "secretSantaHud:introHideTitle",
+         line: "secretSantaHud:introHide"
+       }, {
+         icon: "gift",
+         title: "secretSantaHud:introFindTitle",
+         line: "secretSantaHud:introFind"
+       }, {
+         icon: "eyes",
+         title: "secretSantaHud:introWatchTitle",
+         line: "secretSantaHud:introWatch",
+         points: 100
+ ... (68 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L216-L220` → after: `L2212-L2241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2212-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L2212-L2241) · [Before (L216-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L216-L220)

```diff
-     function Cx(xx, px) {
-       const gx = {
-           code: px,
-           preventDefault: () => {},
-           stopPropagation: () => {}
+     function dR(PP) {
+       document.body.classList.toggle("SecretSantaPodium", PP)
+     }
+     const KR = function(PP, JP, RP, AP) {
+       let {
+         localPlayerId: SP
+       } = AP;
+       const GP = new qP((() => {
+           var PP;
+           null === (PP = jP) || void 0 === PP || PP.wrapStarted()
+         })),
+         lP = new kR,
+         wP = [0, 0, 0];
+       let IP = null,
+         gP = null,
+         jP = null,
+ ... (14 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L222-L244` → after: `L2243-L2332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2243-L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L2243-L2332) · [Before (L222-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L222-L244)

```diff
-         Zx = Px;
-       Px = gx;
-       try {
-         Hx(px, !1, xx, gx)
-       } finally {
-         Px = Zx
-       }
-     }
- 
-     function Hx(xx, px, gx, Zx) {
-       var Px = gx._keyBindmap[xx];
-       Px && (Bx(gx._keyStates[xx], px) && (gx._keyStates[xx] = px, Px.forEach((xx => {
-         (!gx.filterEvents || gx.filterEvents(Zx, xx)) && function(xx, px, gx, Zx) {
-           var Px = px ? gx.pressCount : gx.releaseCount;
-           Px[xx] = (Px[xx] || 0) + 1;
-           var Ux = gx._bindPressCount[xx] || 0;
- ... (7 more removed lines; see GitHub link above)
+         ZP = (PP, JP, RP) => {
+           const AP = [0, 0, 0];
+           RP && PP.readDrawnPosition(JP.target, AP) ? JP.first ? HP(JP, function(PP, JP, RP, AP) {
+             const fP = RP[0] - PP[0],
+               sP = RP[1] - PP[1],
+               SP = RP[2] - PP[2],
+               GP = Math.hypot(fP, sP, SP);
+             return 0 === GP || AP <= 0 ? {
+               distance: GP,
+               awaySpeed: 0
+             } : {
+               distance: GP,
+               awaySpeed: (fP * (RP[0] - JP[0]) + sP * (RP[1] - JP[1]) + SP * (RP[2] - JP[2])) / GP / AP
+             }
+           }(RP, JP.first.pos, AP, (performance.now() - JP.first.at) / 1e3)) : JP.first = {
+             pos: AP,
+ ... (74 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L246-L247` → after: `L2334-L2335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2334-L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L2334-L2335) · [Before (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L246-L247)

```diff
-         }(xx, px, gx, Zx)
-       }))), "button" in Zx || (gx.A_ && !Zx.defaultPrevented && Zx.preventDefault(), gx.stopPropagation && Zx.stopPropagation()))
+         }
+       }
```

#### 30. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L251-L261` → after: `L2347-L2348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2347-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L2347-L2348) · [Before (L251-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L251-L261)

```diff
-       return xx ? !px : px
-     }
-   },
-   42723: (xx, px, gx) => {
-     function Zx(xx, px, gx, Zx, Px) {
-       var Ux = {};
-       return Object.keys(Zx).forEach((function(xx) {
-         Ux[xx] = Zx[xx]
-       })), Ux.enumerable = !!Ux.enumerable, Ux.configurable = !!Ux.configurable, ("value" in Ux || Ux.initializer) && (Ux.writable = !0), Ux = gx.slice().reverse().reduce((function(gx, Zx) {
-         return Zx(xx, px, gx) || gx
-       }), Ux), Px && void 0 !== Ux.initializer && (Ux.value = Ux.initializer ? Ux.initializer.call(Px) : void 0, Ux.initializer = void 0), void 0 === Ux.initializer && (Object.defineProperty(xx, px, Ux), Ux = null), Ux
+       const RP = Math.max(PP, JP);
+       return RP < AP ? Math.pow(AP / RP, fP) : 1
```

#### 31. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L263-L274` → after: `L2350-L2355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2350-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/314.js#L2350-L2355) · [Before (L263-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/314.js#L263-L274)

```diff
-     gx.d(px, {
-       b: () => Zx
-     })
-   },
-   42719: (xx, px, gx) => {
-     function Zx(xx, px, gx, Zx) {
-       gx && Object.defineProperty(xx, px, {
-         enumerable: gx.enumerable,
-         configurable: gx.configurable,
-         writable: gx.writable,
-         value: gx.initializer ? gx.initializer.call(Zx) : void 0
-       })
+     const SP = .9;
+ 
+     function GP(PP, JP, RP, AP, fP, sP) {
+       if (!(fP > 0 && fP < sP && JP > 0)) return PP;
+       const GP = 2 * RP * AP * (fP / sP);
+       return GP > 0 ? Math.min(PP, SP * GP / JP) : PP
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 1. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L4-L6)

```diff
-   43489: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       default: () => qp
+   43166: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => GP,
+       f: () => sP
```

#### 2. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L8-L22` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L9-L10) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L8-L22)

```diff
-     const Zx = 2.5,
-       Px = 1500,
-       Ux = {
-         jingle: 3,
-         scatter: 2,
-         reindeer: 0,
-         mistletoe: 0
-       };
-     var bx = gx(74),
-       Fx = gx(3903),
-       fx = gx(1352),
-       zx = gx.n(fx),
-       kx = gx(40193),
-       sx = gx(1429),
-       ax = gx(1764);
+     var AP = RP(3435);
+     let fP = null;
```

#### 3. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L24-L31` → after: `L12-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L12-L17) · [Before (L24-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L24-L31)

```diff
-     function wx(xx, px) {
-       (0, bx.useLayoutEffect)((() => {
-         if (!px) return;
-         const gx = document.documentElement.classList;
-         return gx.add(xx), () => {
-           gx.remove(xx)
-         }
-       }), [xx, px])
+     function sP(PP) {
+       return null !== fP && PP === fP
+     }
+ 
+     function SP() {
+       this.IPP = !1, this.stopPropagation = !1, this.gPP = !1, this.disabled = !1
```

#### 4. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L44-L114` → after: `L20-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L20-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L20-L37) · [Before (L44-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L44-L114)

```diff
-       constructor() {
-         this.round = {
-           wire: ["none"],
-           endsAt: 0
-         }, this.self = {
-           reloadEndsAt: 0,
-           reloadMs: 1,
-           frozenEndsAt: 0,
-           frozenMs: 1,
-           thawing: !1,
-           protectedEndsAt: 0,
-           frost: 0,
-           frostMax: 1
-         }, this.toasts = {
-           plate: null,
-           big: null,
- ... (55 more removed lines; see GitHub link above)
+       constructor(PP, JP) {
+         this.version = "0.7.0";
+         var RP = Object.assign({}, new SP, JP || {});
+         this.element = PP || document, this.IPP = !!RP.IPP, this.stopPropagation = !!RP.stopPropagation, this.gPP = !!RP.gPP, this.disabled = !!RP.disabled, this.filterEvents = (PP, JP) => !0, this.ignoreEvent = PP => !1, this.down = new AP.EventEmitter, this.up = new AP.EventEmi … [truncated]
+           dx: 0,
+           dy: 0,
+           qfP: 0,
+           efP: 0,
+           dfP: 0
+         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
+           lastX: 0,
+           lastY: 0,
+           currID: null
+         }, "loading" !== document.readyState ? wP(this) : document.addEventListener("DOMContentLoaded", (PP => {
+           wP(this)
+         }), {
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L116-L123` → after: `L39-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L39-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L39-L51) · [Before (L116-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L116-L123)

```diff
-       receiveItem(xx) {
-         let [px, gx, Zx, Px] = xx;
-         this.item = {
-           item: px,
-           charges: gx,
-           endsAt: performance.now() + Zx,
-           ms: Math.max(1, Px)
-         }, lx.m.Ak(hx, this.item, !0)
+       bind(PP) {
+         for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
+         RP.forEach((JP => {
+           var RP = this._keyBindmap[JP] || [];
+           RP.includes(PP) || (RP.push(PP), this._keyBindmap[JP] = RP)
+         })), this.state[PP] = !!this.state[PP], this.pressCount[PP] = this.pressCount[PP] || 0, this.releaseCount[PP] = this.releaseCount[PP] || 0
+       }
+       unbind(PP) {
+         for (var JP in this._keyBindmap) {
+           var RP = this._keyBindmap[JP],
+             AP = RP.indexOf(PP);
+           AP > -1 && RP.splice(AP, 1)
+         }
```

#### 6. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L125-L126` → after: `L53-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L53-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L53-L60) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L125-L126)

```diff
-       receiveBoard(xx) {
-         this.board = xx, lx.m.Ak(nx, this.board, !0)
+       getBindings() {
+         var PP = {};
+         for (var JP in this._keyBindmap) {
+           this._keyBindmap[JP].forEach((RP => {
+             PP[RP] = PP[RP] || [], PP[RP].push(JP)
+           }))
+         }
+         return PP
```

#### 7. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L128-L129` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L62-L63) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L128-L129)

```diff
-       receiveFrozenBy(xx) {
-         this.frozenBy = xx, lx.m.Ak(qx, this.frozenBy, !0)
+       cg() {
+         lP(this.jPP), lP(this.pressCount), lP(this.releaseCount)
```

#### 8. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L135-L161` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L68) · [Before (L135-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L135-L161)

```diff
-       let {
-         className: px
-       } = xx;
-       return (0, Lx.jsx)("svg", {
-         className: px,
-         viewBox: "-12 -12 24 24",
-         "aria-hidden": !0,
-         children: (0, Lx.jsx)("g", {
-           stroke: "currentColor",
-           strokeWidth: "2.2",
-           strokeLinecap: "round",
-           fill: "none",
-           children: [0, 60, 120].map((xx => (0, Lx.jsxs)("g", {
-             transform: `rotate(${xx})`,
-             children: [(0, Lx.jsx)("line", {
-               x1: "0",
- ... (11 more removed lines; see GitHub link above)
+       for (var JP in PP) PP[JP] = 0
```

#### 9. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L165-L208` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L72-L78) · [Before (L165-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L165-L208)

```diff
-       let {
-         className: px
-       } = xx;
-       return (0, Lx.jsxs)("svg", {
-         className: px,
-         viewBox: "0 0 24 28",
-         "aria-hidden": !0,
-         children: [(0, Lx.jsx)("circle", {
-           cx: "12",
-           cy: "19",
-           r: "7.5",
-           fill: "currentColor"
-         }), (0, Lx.jsx)("circle", {
-           cx: "12",
-           cy: "8.5",
-           r: "5",
- ... (28 more removed lines; see GitHub link above)
+       window.addEventListener("keydown", pP.bind(null, PP, !0), !1), window.addEventListener("keyup", pP.bind(null, PP, !1), !1);
+       var JP = {
+         passive: !0
+       };
+       PP.element.addEventListener("touchstart", vP.bind(void 0, PP), {
+         passive: !1
+       }), PP.element.addEventListener("touchend", zP.bind(void 0, PP), JP), PP.element.addEventListener("mousedown", xP.bind(null, PP, !0), JP), window.document.addEventListener("mouseup", xP.bind(null, PP, !1), JP), PP.element.addEventListener("touchmove", LP.bind(null, PP), JP) … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L211-L241` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L84-L85) · [Before (L211-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L211-L241)

```diff
-     function Hx(xx) {
-       let {
-         className: px
-       } = xx;
-       return (0, Lx.jsxs)("svg", {
-         className: px,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: [(0, Lx.jsx)("rect", {
-           x: "3",
-           y: "9",
-           width: "18",
-           height: "13",
-           fill: "#d7263d"
-         }), (0, Lx.jsx)("rect", {
-           x: "2",
- ... (15 more removed lines; see GitHub link above)
+     function vP(PP, JP) {
+       JP.preventDefault(), yP(JP)
```

#### 11. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L245-L537` → after: `L89-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L89-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L89-L96) · [Before (L245-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L245-L537)

```diff
-       let {
-         className: px
-       } = xx;
-       return (0, Lx.jsx)("svg", {
-         className: px,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, Lx.jsx)("path", {
-           d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
-           fill: "#ffd23f",
-           stroke: "#12202e",
-           strokeWidth: "1.4",
-           strokeLinejoin: "round"
-         })
-       })
-     }
- ... (277 more removed lines; see GitHub link above)
+       let JP = !1;
+       for (let RP = 0; RP < PP.touches.length; ++RP)
+         if (PP.touches[RP].identifier === jP) {
+           JP = !0;
+           break
+         } if (!JP) {
+         const JP = PP.changedTouches[0];
+         IP = JP.clientX, gP = JP.clientY, jP = JP.identifier
```

#### 12. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L558-L580` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L100-L101) · [Before (L558-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L558-L580)

```diff
-     function Dx(xx) {
-       const [px, gx] = (0, bx.useState)(null);
-       return (0, bx.useLayoutEffect)((() => {
-         if (!xx) return;
-         const px = [yx.f, yx.i].map((xx => document.querySelector(`.${xx}`))).filter((xx => null !== xx)),
-           Zx = () => {
-             const Zx = xx.getBoundingClientRect();
-             let Px = null;
-             for (const xx of px) {
-               const px = xx.getBoundingClientRect();
-               var Ux;
-               if (px.width > 0 && Zx.left < px.right + yx.c && Zx.right > px.left - yx.c) Px = Math.max(null !== (Ux = Px) && void 0 !== Ux ? Ux : 0, Math.ceil(px.bottom) + yx.c / 2)
-             }
-             gx(Px)
-           };
-         Zx();
- ... (7 more removed lines; see GitHub link above)
+     function zP(PP, JP) {
+       for (var RP = JP.changedTouches, AP = 0; AP < RP.length; ++AP) RP[AP].identifier === jP && (jP = null)
```

#### 13. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L598-L653` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L104-L109) · [Before (L598-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L598-L653)

```diff
-     function Kx(xx) {
-       let {
-         toast: px,
-         team: gx
-       } = xx;
-       const {
-         t: Zx
-       } = (0, sx.D)(), Px = function(xx) {
-         const [, px] = (0, bx.useState)(0);
-         return (0, bx.useEffect)((() => {
-           const gx = xx ? xx.until - performance.now() : 0;
-           if (gx <= 0) return;
-           const Zx = window.setTimeout((() => {
-             px((xx => xx + 1))
-           }), gx);
-           return () => {
- ... (40 more removed lines; see GitHub link above)
+     function pP(PP, JP, RP) {
+       if (!PP.ignoreEvent(RP)) try {
+         hP(PP, RP), JP && RP.isTrusted && !RP.repeat && PP._keyStates[RP.code] && iP(PP, RP.code)
+       } finally {
+         WP(RP.code, JP, PP, RP)
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L656-L669` → after: `L112-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L112-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L112-L127) · [Before (L656-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L656-L669)

```diff
-     function Wx(xx) {
-       let {
-         icon: px,
-         text: gx
-       } = xx;
-       return (0, Lx.jsxs)("div", {
-         className: "FortsStep",
-         children: [(0, Lx.jsx)(Xx, {
-           icon: px,
-           className: "FortsStepBadge"
-         }), (0, Lx.jsx)("span", {
-           children: gx
-         })]
-       })
+     function xP(PP, JP, RP) {
+       if (!PP.ignoreEvent(RP)) try {
+         hP(PP, RP), YP(PP, RP, RP.button, JP)
+       } finally {
+         ! function(PP, JP, RP) {
+           if ("pointerId" in RP)
+             if (JP) {
+               if (null !== PP._touches.currID) return;
+               PP._touches.currID = RP.pointerId
+             } else {
+               if (PP._touches.currID !== RP.pointerId) return;
+               PP._touches.currID = null
+             } var AP = "button" in RP ? RP.button + 1 : 1;
+           WP("Mouse" + AP, JP, PP, RP)
+         }(PP, JP, RP)
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L748-L783` → after: `L130-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L130-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L130-L145) · [Before (L748-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L748-L783)

```diff
-     function Ox(xx) {
-       let {
-         store: px
-       } = xx;
-       const {
-         t: gx
-       } = (0, sx.D)(), [Zx, Px] = (0, ax.h)(nx, px.board);
-       return Zx || 0 !== Px.length ? (0, Lx.jsxs)("div", {
-         className: "FortsStarBoard",
-         children: [Zx && (0, Lx.jsxs)("div", {
-           className: "FortsStarBoardNext",
-           children: [gx("snowballFortsHud:nextMapLabel"), (0, Lx.jsx)("b", {
-             children: Zx
-           })]
-         }), Px.length > 0 && (0, Lx.jsxs)("div", {
-           className: "FortsStarBoardTitle",
- ... (20 more removed lines; see GitHub link above)
+     function LP(PP, JP) {
+       var RP = JP.movementX || JP.mozMovementX || 0,
+         AP = JP.movementY || JP.mozMovementY || 0;
+       if (JP.touches && 0 === (RP | AP)) {
+         var fP = function(PP) {
+           yP(PP);
+           for (let JP = 0; JP < PP.changedTouches.length; ++JP)
+             if (PP.changedTouches[JP].identifier == jP) {
+               const RP = PP.changedTouches[JP],
+                 AP = [RP.clientX - IP, RP.clientY - gP];
+               return IP = RP.clientX, gP = RP.clientY, AP
+             } return console.error(`Did not find touch id ${jP}`), [0, 0]
+         }(JP);
+         RP = fP[0], AP = fP[1]
+       }
+       PP.jPP.dx += RP, PP.jPP.dy += AP
```

#### 16. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L798-L839` → after: `L148-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L148-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L148-L161) · [Before (L798-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L798-L839)

```diff
-     function Gx(xx) {
-       let {
-         store: px
-       } = xx;
-       const {
-         t: gx
-       } = (0, sx.D)(), Zx = (0, ax.h)(hx, px.item), Px = (0, Nx.d)(Zx.endsAt);
-       if (!Zx.item || Px <= 0) return null;
-       const bx = Ux[Zx.item];
-       return (0, Lx.jsxs)("div", {
-         className: zx()("FortsItemChip", `Item-${Zx.item}`),
-         children: [(0, Lx.jsx)(Xx, {
-           icon: Zx.item,
-           className: "FortsItemBadge"
-         }), (0, Lx.jsxs)("div", {
-           className: "FortsItemBody",
- ... (26 more removed lines; see GitHub link above)
+     function HP(PP, JP) {
+       hP(PP, JP), YP(PP, JP, -1, !1);
+       var RP = 1;
+       switch (JP.deltaMode) {
+         case 0:
+           RP = 1;
+           break;
+         case 1:
+           RP = 12;
+           break;
+         case 2:
+           RP = PP.element.clientHeight || window.innerHeight
+       }
+       PP.jPP.qfP += (JP.deltaX || 0) * RP, PP.jPP.efP += (JP.deltaY || 0) * RP, PP.jPP.dfP += (JP.deltaZ || 0) * RP
```

#### 17. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L870-L916` → after: `L164-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L164-L165) · [Before (L870-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L870-L916)

```diff
-     function rx(xx) {
-       let {
-         store: px,
-         reticle: gx,
-         markers: Zx
-       } = xx;
-       const Px = (0, ax.h)(Ix, px.round),
-         Ux = (0, ax.h)(cx, px.self),
-         bx = (0, ax.h)(vx, px.toasts),
-         Fx = (0, ax.h)(dx, px.markers),
-         fx = (0, ax.h)(qx, px.frozenBy),
-         zx = "roundEnd" === (0, ax.h)(Yx, px.roundEnd).wire[0],
-         sx = "round" === Px.wire[0] ? Px.wire[1] : null;
-       return (0, Lx.jsxs)(Lx.Fragment, {
-         children: [(0, Lx.jsx)(xp, {
-           wire: Fx,
- ... (31 more removed lines; see GitHub link above)
+     function ZP(PP, JP) {
+       if (!PP.gPP) return JP.preventDefault(), !1
```

#### 18. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L918-L980` → after: `L167-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L167-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L167-L176) · [Before (L918-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L918-L980)

```diff
-     const mx = (0, bx.memo)((function(xx) {
-       let {
-         round: px,
-         markers: gx
-       } = xx;
-       const {
-         t: Zx
-       } = (0, sx.D)(), [Px, Ux] = (0, bx.useState)(null), Fx = Dx(Px), fx = "round" === px.wire[0] ? px.wire[5] : null;
-       if ((0, bx.useLayoutEffect)((() => {
-           if (!Px) return;
-           const xx = Px.querySelector(".FortsClock"),
-             px = () => {
-               gx.setTopBarBottom((null !== xx && void 0 !== xx ? xx : Px).getBoundingClientRect().bottom), gx.refreshRootFont()
-             };
-           px();
-           const Zx = new ResizeObserver(px);
- ... (47 more removed lines; see GitHub link above)
+     var nP = {
+       AltLeft: "altKey",
+       AltRight: "altKey",
+       ControlLeft: "ctrlKey",
+       ControlRight: "ctrlKey",
+       ShiftLeft: "shiftKey",
+       ShiftRight: "shiftKey",
+       MetaLeft: "metaKey",
+       MetaRight: "metaKey"
+     };
```

#### 19. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L982-L1006` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L178-L179) · [Before (L982-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L982-L1006)

```diff
-     function Ex(xx) {
-       let {
-         round: px
-       } = xx;
-       const {
-         t: gx
-       } = (0, sx.D)(), Zx = Math.max(0, Math.ceil((0, Nx.d)(px.endsAt)));
-       if ("round" !== px.wire[0]) return null;
-       const Px = px.wire[5],
-         Ux = "starting" === Px ? Math.ceil(px.wire[4] / 1e3) : Zx;
-       return (0, Lx.jsxs)("div", {
-         className: zx()("FortsClock", {
-           Urgent: "starting" !== Px && Zx <= 10
-         }),
-         children: ["blizzard" === Px && (0, Lx.jsx)("span", {
-           className: "FortsClockTag",
- ... (9 more removed lines; see GitHub link above)
+     function DP(PP, JP) {
+       return !!PP[nP[JP]] || ("AltRight" === JP || "ControlLeft" === JP) && "function" === typeof PP.getModifierState && !0 === PP.getModifierState("AltGraph")
```

#### 20. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1042-L1069` → after: `L182-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L182-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L182-L193) · [Before (L1042-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L1042-L1069)

```diff
-     function Rx(xx) {
-       let {
-         self: px
-       } = xx;
-       const {
-         frost: gx,
-         frostMax: Zx,
-         frozenEndsAt: Px
-       } = px;
-       return gx <= 0 || 0 !== Px ? null : (0, Lx.jsxs)(Lx.Fragment, {
-         children: [(0, Lx.jsx)("div", {
-           className: "FortsChill",
-           style: {
-             opacity: gx / Zx
-           }
-         }), (0, Lx.jsx)("div", {
- ... (12 more removed lines; see GitHub link above)
+     function TP(PP, JP) {
+       for (var RP in PP._modifiersHeldThroughBlur = {}, nP) PP._keyStates[RP] && (PP._modifiersHeldThroughBlur[RP] = !0);
+       JP && JP.isTrusted && function() {
+         try {
+           return window.self !== window.top
+         } catch (PP) {
+           return !0
+         }
+       }() && (clearTimeout(PP._blurRelease), PP._blurRelease = setTimeout((function() {
+         if (!document.hasFocus())
+           for (var JP in PP._modifiersHeldThroughBlur = {}, PP._keyStates) PP._keyStates[JP] && !/^Mouse\d/.test(JP) && iP(PP, JP)
+       }), 160))
```

#### 21. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1072-L1125` → after: `L196-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L196-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L196-L199) · [Before (L1072-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L1072-L1125)

```diff
-     function Ax(xx) {
-       let {
-         self: px,
-         frozenByName: gx,
-         markers: Zx
-       } = xx;
-       const {
-         t: Px
-       } = (0, sx.D)(), Ux = (0, Nx.d)(px.frozenEndsAt), bx = 0 !== px.frozenEndsAt && Ux > 0, Fx = (0, Nx.d)(px.protectedEndsAt) > 0 && 0 !== px.protectedEndsAt;
-       return wx("FortsStateFrozen", bx), bx ? (0, Lx.jsxs)("div", {
-         className: zx()("FortsFrozen", {
-           Thawing: px.thawing
-         }),
-         children: [(0, Lx.jsx)("div", {
-           className: "FortsFrost"
-         }), (0, Lx.jsxs)("div", {
- ... (38 more removed lines; see GitHub link above)
+     function hP(PP, JP) {
+       var RP = PP._modifiersHeldThroughBlur;
+       if (RP && JP.isTrusted && document.hasFocus())
+         for (var AP in RP) delete RP[AP], PP._keyStates[AP] && AP !== JP.code && (DP(JP, AP) || iP(PP, AP))
```

#### 22. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L1228-L1272` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/315.js#L203) · [Before (L1228-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/315.js#L1228-L1272)

```diff
-       let {
-         toast: px,
-         className: gx
-       } = xx;
-       const Zx = function(xx) {
-         const [, px] = (0, bx.useState)(0);
-         (0, bx.useEffect)((() => {
-           if (!xx) return;
-           const gx = [xx.until, xx.until + pp].map((xx => window.setTimeout((() => {
-             px((xx => xx + 1))
-           }), Math.max(0, xx - performance.now()))));
-           return () => {
-             for (const xx of gx) window.clearTimeout(xx)
-           }
-         }), [xx]);
-         const gx = performance.now();
- ... (29 more removed lines; see GitHub link above)
+       return 1 === PP ? 4 : 2 === PP ? 2 : 1 << PP
```
