# Changed — Bundle Modifications Report (Part 016 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `16 / 82` (**332** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/248.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/248.js` (92 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6)

#### 17. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L145-L150` → after: `L366-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L366-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L366-L387) · [Before (L145-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L145-L150)

```diff
-       var px;
-       wx || console.warn(`[loading-character] pictures are taken on the page, as their worker ${xx}`), wx = !0, null === (px = ax) || void 0 === px || px.then((xx => {
-         xx.terminate()
-       }), (() => {})), ax = null;
-       for (const gx of lx.values()) gx("failed");
-       lx.clear()
+       let {
+         contents: JP,
+         capacity: RP
+       } = PP;
+       const AP = [...JP].sort(((PP, JP) => {
+         let [RP] = PP, [AP] = JP;
+         return RP.localeCompare(AP)
+       }));
+       let fP = 0;
+       return (0, nP.jsx)("div", {
+         className: "GreenvilleBackpackWindow",
+         children: AP.map((PP => {
+           let [JP, AP] = PP;
+           const sP = Math.min(1 - fP, AP / RP),
+             SP = (0, nP.jsx)(WP, {
+               item: JP,
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L153-L171` → after: `L390-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L390-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L390-L408) · [Before (L153-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L153-L171)

```diff
-     function dx() {
-       return ax ??= (async () => {
-         const xx = await async function() {
-           return await Fx.ready(), Fx.start()
-         }(), px = new Promise(((px, gx) => {
-           xx.onmessage = gx => {
-             var Zx;
-             let {
-               data: Px
-             } = gx;
-             "started" !== Px.type ? "failed" !== Px.type ? (null === (Zx = lx.get(Px.id)) || void 0 === Zx || Zx(Px.url), lx.delete(Px.id)) : vx(`failed a picture (${Px.message})`) : px(xx)
-           }, xx.onerror = xx => {
-             xx.preventDefault();
-             const px = xx.message || "its script did not load or run";
-             vx(`stopped (${px})`), gx(new Error(px))
-           }
- ... (3 more removed lines; see GitHub link above)
+     function iP(PP) {
+       let {
+         pile: JP
+       } = PP;
+       return (0, nP.jsx)(nP.Fragment, {
+         children: JP.map(((PP, JP) => {
+           const [RP, AP, fP] = TP[JP];
+           return (0, nP.jsx)("div", {
+             className: "GreenvilleBasketGood",
+             style: {
+               left: `${RP}%`,
+               top: `${AP}%`,
+               rotate: `${fP}deg`
+             },
+             children: (0, nP.jsx)(pP.d, {
+               itemName: PP,
+ ... (3 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L173` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L410) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L173)

```diff
-       })(), ax
+       })
```

#### 20. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L175-L181` → after: `L412-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L412-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L412-L452) · [Before (L175-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L175-L181)

```diff
-     const Yx = 480,
-       qx = {
-         page: "bloxd-figure-picture-page",
-         snapshot: "bloxd-figure-picture-snapshot",
-         worker: "bloxd-figure-picture-worker",
-         keep: "bloxd-figure-picture-keep"
-       };
+     const WP = (0, fP.memo)((function(PP) {
+       let {
+         item: JP,
+         below: RP,
+         share: AP
+       } = PP;
+       return (0, nP.jsx)("div", {
+         className: "GreenvilleBackpackOre",
+         style: {
+           bottom: `calc(var(--rise) * ${RP})`,
+           height: `calc(var(--rise) * ${AP} + var(--slant))`
+         },
+         children: Array.from({
+           length: 18
+         }, ((PP, RP) => (0, nP.jsx)("div", {
+           className: "GreenvilleBackpackOreTile",
+ ... (25 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L184-L189` → after: `L455-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L455-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L455-L532) · [Before (L184-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L184-L189)

```diff
-       try {
-         performance.measure(xx, {
-           start: px,
-           end: performance.now()
-         })
-       } catch {}
+       const RP = PP.getBoundingClientRect(),
+         AP = JP.left + JP.width / 2 - (RP.left + RP.width / 2);
+       return PP.animate([{
+         transform: `translate(${AP}px, ${JP.bottom-RP.bottom}px) scale(${JP.width/RP.width})`
+       }, {
+         transform: "none"
+       }], {
+         duration: 480,
+         easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
+       })
+     }
+ 
+     function cP(PP) {
+       let {
+         view: JP,
+         bursting: RP,
+ ... (62 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L193` → after: `L544-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L544-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L544-L547) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L193)

```diff
-       const px = Math.min(xx.width, Math.round(xx.height * Px.e));
+       let {
+         x: JP,
+         y: RP
+       } = PP;
```

#### 23. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L195-L197` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L549-L550) · [Before (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L195-L197)

```diff
-         canvas: xx,
-         x: Math.round((xx.width - px) / 2),
-         width: px
+         x: Math.min(Math.max(JP, 32), window.innerWidth - 32),
+         y: Math.min(Math.max(RP, 32), window.innerHeight - 32)
```

#### 24. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L201-L254` → after: `L554-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L554-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L554-L574) · [Before (L201-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L201-L254)

```diff
-     function ox(xx, px, gx, Px) {
-       return new Promise((Ux => {
-         let Fx = !1;
-         const kx = Px => {
-           (0, Zx.b)((() => {
-             if (!px() || !xx.isConnected) return void Ux();
-             const Zx = nx(xx),
-               ax = Lx(Zx);
-             if (null === ax) return void Ux();
-             if ("gs" === gx.wanted(ax.height)) return gx.gs(), void Ux();
-             const Yx = (0, bx.s)(),
-               ox = () => {
-                 Px > 1 && px() ? kx(Px - 1) : Ux()
-               },
-               Cx = xx => {
-                 const px = performance.now();
- ... (38 more removed lines; see GitHub link above)
+     function KP(PP) {
+       let {
+         unload: JP,
+         from: RP
+       } = PP;
+       const AP = (0, xP.d)(),
+         [sP, SP] = (0, fP.useState)([]),
+         [GP, lP] = (0, fP.useState)([]),
+         wP = (0, fP.useRef)(null),
+         gP = (0, fP.useRef)(null === JP || void 0 === JP ? void 0 : JP.token);
+       (0, fP.useLayoutEffect)((() => {
+         if (null !== JP && JP.token !== gP.current && (gP.current = JP.token, !AP && !(0, IP.b)())) {
+           const PP = function(PP, JP) {
+             const RP = Math.max(1, Math.min(4, Math.floor(14 / PP.items.length))),
+               AP = [];
+             for (const [sP, SP] of PP.items) {
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L256-L262` → after: `L576-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L576-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L576-L597) · [Before (L256-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L256-L262)

```diff
-             hx(qx.snapshot, Hx);
-             (async () => {
-               let xx;
-               try {
-                 xx = await Bx
-               } catch {
-                 return Fx = !0, void ox()
+             const fP = {
+               x: JP.left + JP.width / 2,
+               y: JP.top + .55 * JP.height
+             };
+             return AP.map(((PP, RP) => {
+               let {
+                 item: sP,
+                 gain: SP
+               } = PP;
+               const GP = (240 * (RP + .5) / AP.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
+                 lP = JP.height * (.6 + .35 * Math.random());
+               return {
+                 id: eP++,
+                 item: sP,
+                 order: RP,
+                 from: fP,
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L264-L287` → after: `L599-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L599-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L599-L621) · [Before (L264-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L264-L287)

```diff
-               const px = await async function(xx, px, gx, Zx) {
-                 let Px = null;
-                 if (!wx) try {
-                   Px = await dx()
-                 } catch (kx) {
-                   vx(`did not start (${String(kx)})`)
-                 }
-                 if (null === Px || wx) return xx.close(), "failed";
-                 const Ux = ++Nx,
-                   bx = new Promise((xx => {
-                     lx.set(Ux, xx)
-                   })),
-                   Fx = {
-                     type: "picture",
-                     id: Ux,
-                     bitmap: xx,
- ... (8 more removed lines; see GitHub link above)
+             }))
+           }(JP, RP.current.getBoundingClientRect());
+           SP((JP => [...JP, ...PP]))
+         }
+       }), [JP]), (0, fP.useEffect)((() => () => {
+         var PP;
+         null === (PP = wP.current) || void 0 === PP || PP.cancel()
+       }), []);
+       const jP = (0, fP.useCallback)(((PP, JP) => {
+           var RP;
+           null !== JP && void 0 !== JP && JP.slot && (null === (RP = wP.current) || void 0 === RP || RP.cancel(), wP.current = JP.element.animate(qP, {
+             duration: 200,
+             easing: "ease-out"
+           }));
+           if (null !== JP && null !== PP.gain) {
+             const RP = JP.element.getBoundingClientRect(),
+ ... (7 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L289-L297` → after: `L623-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L623-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L623-L660) · [Before (L289-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L289-L297)

```diff
-                 const zx = `did not answer in ${sx/1e3} s`;
-                 return (0, fx.k)(bx, sx, zx).catch((() => (vx(zx), "failed")))
-               }(xx.bitmap, xx.crop, ax.width, ax.height).catch((() => "failed"));
-               hx(qx.worker, Hx), null !== px && "failed" !== px ? (Cx(px), Ux()) : ox()
-             })()
-           }))
-         };
-         kx(Px)
-       }))
+               };
+             lP((PP => [...PP, AP]))
+           }
+           SP((JP => JP.filter((JP => JP.id !== PP.id))))
+         }), []),
+         vP = (0, fP.useCallback)((PP => {
+           lP((JP => JP.filter((JP => JP.id !== PP))))
+         }), []);
+       return (0, mP.createPortal)((0, nP.jsxs)(nP.Fragment, {
+         children: [sP.map((PP => (0, nP.jsx)(QP, {
+           flight: PP,
+           onLanded: jP
+         }, PP.id))), GP.map((PP => (0, nP.jsxs)("div", {
+           className: "GreenvilleBackpackGain SmallTextBold",
+           style: {
+             left: PP.at.x,
+ ... (22 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L302-L303` → after: `L665-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L665-L666) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L302-L303)

```diff
-         canvas: px,
-         width: gx
+         flight: JP,
+         onLanded: RP
```

#### 29. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L305-L310` → after: `L668-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L668-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L668-L739) · [Before (L305-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L305-L310)

```diff
-       if (0 === gx || 0 === px.height) return null;
-       const Zx = Math.min(1, Yx / px.height);
-       return {
-         width: Math.max(1, Math.round(gx * Zx)),
-         height: Math.max(1, Math.round(px.height * Zx))
-       }
+       const AP = (0, fP.useRef)(null);
+       return (0, fP.useEffect)((() => {
+         const {
+           from: PP,
+           burstTo: fP,
+           spinDeg: sP,
+           order: SP
+         } = JP, GP = AP.current, lP = GP.animate([{
+           transform: BP(PP, .4, 0),
+           opacity: 0
+         }, {
+           opacity: 1,
+           offset: .2
+         }, {
+           transform: BP(fP, 1.3, sP),
+           opacity: 1
+ ... (56 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L314-L325` → after: `L761-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L761-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L761-L771) · [Before (L314-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L314-L325)

```diff
-       const px = Lx(xx);
-       if (null === px) return null;
-       const {
-         canvas: gx,
-         x: Zx,
-         width: Px
-       } = xx, bx = document.createElement("canvas");
-       bx.width = px.width, bx.height = px.height;
-       const Fx = bx.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return Fx ? (Fx.drawImage(gx, Zx, 0, Px, gx.height, 0, 0, bx.width, bx.height), (0, Ux.c)(Fx.getImageData(0, 0, bx.width, bx.height).data) ? bx.toDataURL("image/webp", .85) : null) : null
+       let {
+         controller: JP
+       } = PP;
+       (0, LP.l)(gP, null), (0, fP.useEffect)(aP, []);
+       const RP = JP.getView();
+       return null === RP ? null : (0, nP.jsx)(zP.f, {
+         placement: "bottomLeft",
+         children: (0, nP.jsx)(VP, {
+           view: RP
+         })
+       })
```

#### 31. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L327-L328` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L773) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L327-L328)

```diff
-   },
-   39266: (xx, px, gx) => {
+ 
```

#### 32. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L330-L332` → after: `L775-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L775-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L775-L932) · [Before (L330-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L330-L332)

```diff
-       for (let px = 3; px < xx.length; px += 4)
-         if (0 !== xx[px]) return !0;
-       return !1
+       let {
+         view: JP
+       } = PP;
+       const RP = (0, xP.d)(),
+         [AP, sP] = (0, fP.useState)([]),
+         SP = (0, fP.useRef)(null),
+         GP = (0, fP.useRef)(null),
+         lP = (0, fP.useRef)(null),
+         wP = (0, fP.useRef)(null),
+         gP = (0, fP.useRef)([]),
+         jP = (0, fP.useRef)({
+           arrival: JP.arrival,
+           showToken: JP.showToken
+         }),
+         {
+           arrival: vP,
+ ... (142 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L334-L358` → after: `L934-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L934-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L934-L983) · [Before (L334-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L334-L358)

```diff
-     gx.d(px, {
-       c: () => Zx
-     })
-   },
-   37019: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Ux
-     });
-     const Zx = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       Px = {
-         ...Zx,
- ... (9 more removed lines; see GitHub link above)
+ 
+     function EP(PP) {
+       let {
+         shards: JP,
+         shardsPerItem: RP
+       } = PP;
+       return (0, nP.jsx)("div", {
+         className: "GreenvilleBackpackShards",
+         children: Array.from({
+           length: RP
+         }, ((PP, RP) => (0, nP.jsx)("span", {
+           className: yP()("GreenvilleBackpackShard", {
+             Filled: RP < JP
+           })
+         }, RP)))
+       })
+ ... (34 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L360-L368` → after: `L985-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L985-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L985-L1020) · [Before (L360-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L360-L368)

```diff
-       }
-   },
-   37012: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Ux,
-       e: () => zx
-     });
-     var Zx = gx(1887),
-       Px = gx(37019);
+       }), [JP, RP]), (0, nP.jsx)("div", {
+         ref: AP,
+         className: "GreenvilleBackpackFalling",
+         children: (0, nP.jsx)(pP.d, {
+           itemName: JP.item,
+           amount: 0
+         })
+       })
+     }
+     var PJ = RP(37178),
+       JJ = RP(3867),
+       RJ = RP(37164);
+     const AJ = "gold",
+       fJ = "Gold Coin";
+ 
+     function sJ() {
+ ... (20 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L372-L375` → after: `L1024-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1024-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1024-L1031) · [Before (L372-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L372-L375)

```diff
-       return {
-         ...Px.d.store,
-         yaw: Px.d.store.yaw + (null !== (px = Zx.d[xx].previewYaw) && void 0 !== px ? px : 0)
-       }
+       let {
+         sounds: RP
+       } = PP;
+       const AP = null === (JP = (0, JJ.j)("currencyAmounts")) || void 0 === JP ? void 0 : JP[AJ];
+       return !AP || AP.hidden ? null : (0, nP.jsx)(IJ, {
+         gold: AP.amount,
+         sounds: RP
+       })
```

#### 36. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L378-L381` → after: `L1034-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1034-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1034-L1199) · [Before (L378-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L378-L381)

```diff
-     function bx(xx, px) {
-       xx instanceof Promise ? xx.then(px).catch((xx => {
-         console.error("Couldn't open the preview", xx)
-       })) : px(xx)
+     function IJ(PP) {
+       let {
+         gold: JP,
+         sounds: RP
+       } = PP;
+       const AP = (0, xP.d)(),
+         [sP, SP] = (0, fP.useState)([]),
+         GP = (0, fP.useRef)(null),
+         lP = (0, fP.useRef)(null),
+         wP = (0, fP.useRef)(null),
+         gP = (0, fP.useRef)(null),
+         jP = (0, fP.useRef)(JP);
+       (0, fP.useLayoutEffect)((() => {
+         const PP = JP - jP.current;
+         if (jP.current = JP, !(PP <= 0) && (RP.onGain(), !AP && !(0, IP.b)())) {
+           const JP = function(PP) {
+ ... (150 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L385-L387` → after: `L1204-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1204-L1206) · [Before (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L385-L387)

```diff
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, bx(xx, (xx => {
-           this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
-         }))
+         this.onTimedOut = PP, this.timer = null, this.onTimeout = () => {
+           this.timer = null, this.onTimedOut()
+         }
```

#### 38. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L389-L391` → after: `L1208-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1208-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1208-L1210) · [Before (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L389-L391)

```diff
-       show(xx) {
-         var px;
-         this.view = xx, null === (px = this.opened) || void 0 === px || px.show(xx)
+       start() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jJ.b;
+         this.timer ??= setTimeout(this.onTimeout, PP)
```

#### 39. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L393-L398` → after: `L1212-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1212-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1212-L1213) · [Before (L393-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L393-L398)

```diff
-       resize(xx, px) {
-         var gx;
-         this.size = {
-           width: xx,
-           height: px
-         }, null === (gx = this.opened) || void 0 === gx || gx.resize(xx, px)
+       restart() {
+         this.stop(), this.start()
```

#### 40. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L400-L402` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1215-L1216) · [Before (L400-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L400-L402)

```diff
-       close() {
-         var xx;
-         this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
+       stop() {
+         null !== this.timer && (clearTimeout(this.timer), this.timer = null)
```

#### 41. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L406-L413` → after: `L1220-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1220-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1220-L1232) · [Before (L406-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L406-L413)

```diff
-       constructor(xx) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), bx(xx, (xx => {
-           if (this.closed) xx.close();
-           else {
-             this.opened = xx, null !== this.size && xx.resize(...this.size);
-             for (const [px, gx] of this.cosmetics) xx.setCosmetic(px, gx);
-             null !== this.armour && xx.setArmour(this.armour), this.still && xx.setStill(!0), this.parked && xx.setParked(!0)
-           }
+       constructor(PP, JP) {
+         this.send = PP, this.onAnswersTimedOut = JP, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
+           const PP = performance.now();
+           for (; this.unanswered.length > 0 && PP - this.unanswered[0].sentAtMs >= jJ.b;) this.unanswered.shift();
+           this.waitForOldest(), this.onAnswersTimedOut()
+         }, this.answerTimer = new vJ(this.onAnswerTimeout)
+       }
+       getPending() {
+         return this.unanswered.map((PP => {
+           let {
+             request: JP
+           } = PP;
+           return JP
```

#### 42. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L416-L417` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1235-L1236) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L416-L417)

```diff
-       get dev() {
-         return this.opened.dev
+       ig() {
+         return 0 === this.unanswered.length
```

#### 43. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L419-L421` → after: `L1238-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1238-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1238-L1244) · [Before (L419-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L419-L421)

```diff
-       isReady() {
-         var xx, px;
-         return null !== (xx = null === (px = this.opened) || void 0 === px ? void 0 : px.isReady()) && void 0 !== xx && xx
+       push(PP) {
+         const JP = this.nextId++;
+         this.unanswered.push({
+           request: PP,
+           id: JP,
+           sentAtMs: performance.now()
+         }), this.answerTimer.start(), this.send(PP, JP)
```

#### 44. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L423-L425` → after: `L1246-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1246-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1246-L1252) · [Before (L423-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L423-L425)

```diff
-       setCosmetic(xx, px) {
-         var gx;
-         this.cosmetics.set(xx, px), null === (gx = this.opened) || void 0 === gx || gx.setCosmetic(xx, px)
+       takeAnswer(PP) {
+         const JP = this.unanswered.findIndex((JP => JP.id === PP));
+         if (-1 === JP) return null;
+         const {
+           request: RP
+         } = this.unanswered[JP];
+         return this.unanswered.splice(0, JP + 1), this.waitForOldest(), RP
```

#### 45. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L427-L429` → after: `L1254-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1254-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1254-L1255) · [Before (L427-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L427-L429)

```diff
-       setNametag(xx) {
-         var px;
-         null === (px = this.opened) || void 0 === px || px.setNametag(xx)
+       clear() {
+         this.unanswered = [], this.answerTimer.stop()
```

#### 46. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L431-L433` → after: `L1257-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1257-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1257-L1258) · [Before (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L431-L433)

```diff
-       playEmote(xx) {
-         var px;
-         null === (px = this.opened) || void 0 === px || px.playEmote(xx)
+       waitForOldest() {
+         this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + jJ.b - performance.now()))
```

#### 47. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L435-L437` → after: `L1260-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1260-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1260-L1265) · [Before (L435-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L435-L437)

```diff
-       setArmour(xx) {
-         var px;
-         this.armour = xx, null === (px = this.opened) || void 0 === px || px.setArmour(xx)
+     }
+     class zJ {
+       constructor(PP, JP, RP) {
+         this.confirmed = PP, this.send = JP, this.onAnswersTimedOut = RP, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
+           this.sendHeld() || this.onAnswersTimedOut()
+         }, this.answerTimer = new vJ(this.onAnswerTimeout)
```

#### 48. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L439-L441` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1267-L1268) · [Before (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L439-L441)

```diff
-       setParked(xx) {
-         var px;
-         this.parked = xx, null === (px = this.opened) || void 0 === px || px.setParked(xx)
+       confirm(PP) {
+         this.confirmed = PP
```

#### 49. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L443-L445` → after: `L1270-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1270-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1270-L1272) · [Before (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L443-L445)

```diff
-       setStill(xx) {
-         var px;
-         this.still = xx, null === (px = this.opened) || void 0 === px || px.setStill(xx)
+       getLastPending() {
+         var PP, JP;
+         return null !== (PP = this.held) && void 0 !== PP ? PP : null === (JP = this.sent) || void 0 === JP ? void 0 : JP.pv
```

#### 50. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L447` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1274) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L447)

```diff
-       setOrbit(xx) {
+       getLatest() {
```

#### 51. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L449` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1276) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L449)

```diff
-         null === (px = this.opened) || void 0 === px || px.setOrbit(xx)
+         return null !== (PP = this.getLastPending()) && void 0 !== PP ? PP : this.confirmed
```

#### 52. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L451-L453` → after: `L1278-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1278-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1278-L1279) · [Before (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L451-L453)

```diff
-       resetCamera() {
-         var xx;
-         null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
+       ig() {
+         return void 0 === this.sent
```

#### 53. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L455` → after: `L1281-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1281-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1281-L1284) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L455)

```diff
-       async untilDrawn(xx) {
+       push(PP) {
+         void 0 === this.sent ? this.sendPick(PP) : this.held = PP
+       }
+       takeAnswer(PP, JP) {
```

#### 54. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L457` → after: `L1286-L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1286-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1286-L1311) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L457)

```diff
-         await this.ready, await (null === (px = this.opened) || void 0 === px ? void 0 : px.untilDrawn(xx))
+         this.confirmed = JP, PP === (null === (RP = this.sent) || void 0 === RP ? void 0 : RP.id) && (this.answerTimer.stop(), this.sendHeld())
+       }
+       clear() {
+         this.sent = void 0, this.held = void 0, this.answerTimer.stop()
+       }
+       sendPick(PP) {
+         this.sent = {
+           pv: PP,
+           id: this.nextId++
+         }, this.answerTimer.restart(), this.send(PP, this.sent.id)
+       }
+       sendHeld() {
+         const PP = this.held;
+         return this.sent = void 0, this.held = void 0, void 0 !== PP && PP !== this.confirmed && (this.sendPick(PP), !0)
+       }
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L459-L461` → after: `L1313-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1313-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1313-L1314) · [Before (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L459-L461)

```diff
-       resize() {
-         for (var xx, px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
-         this.size = gx, null === (xx = this.opened) || void 0 === xx || xx.resize(...gx)
+       show(PP) {
+         this.set(PP), this.menu.open(this)
```

#### 56. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L465` → after: `L1900-L2668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L1900-L2668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L1900-L2668) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L465)

```diff
-         this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
+         const AP = PP.orders[JP];
+         return {
+           ...PP,
+           tracked: null !== (RP = PP.tracked) && void 0 !== RP ? RP : JP,
+           orders: PP.orders.map((PP => PP === AP ? {
+             ...PP,
+             VG: !0
+           } : PP)),
+           sellLines: PP.sellLines.map((PP => {
+             const [JP, RP, fP] = PP, sP = AP.items.find((PP => {
+               let [RP] = PP;
+               return RP === JP
+             }));
+             return void 0 === sP ? PP : [JP, Math.max(0, RP - sP[1]), fP]
+           }))
+         }
+ ... (753 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L468-L470` → after: `L6559-L6681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6559-L6681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L6559-L6681) · [Before (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L468-L470)

```diff
-     const zx = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
+ 
+     function lS(PP) {
+       let {
+         title: JP,
+         tagRef: RP,
+         job: AP,
+         home: fP,
+         sewers: sP
+       } = PP;
+       return (0, nP.jsxs)("div", {
+         ref: RP,
+         className: yP()("GreenvillePlaceTag", {
+           Sewers: sP
+         }),
+         role: "status",
+         children: [null !== JP.eyebrow && (0, nP.jsx)("span", {
+ ... (107 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L472-L473` → after: `L6683-L6784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6683-L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L6683-L6784) · [Before (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L472-L473)

```diff
-       setHost(xx) {
-         this.host = xx
+     }
+ 
+     function gS(PP) {
+       let {
+         home: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, XP.A)();
+       return JP.pvp || JP.parkour || !JP.visitorsAllowed ? (0, nP.jsxs)("div", {
+         className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
+         children: [JP.pvp && (0, nP.jsx)("span", {
+           className: "GreenvillePlaceChip Danger",
+           children: RP("greenvilleGame:houseChipPvp")
+         }), JP.parkour && (0, nP.jsx)("span", {
+           className: "GreenvillePlaceChip",
+ ... (86 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L475-L476` → after: `L6786-L6787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6786-L6787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L6786-L6787) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L475-L476)

```diff
-       setDefaultHost(xx) {
-         this.makeDefault = xx
+       getView() {
+         return this.view
```

#### 60. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L478-L481` → after: `L6789-L6853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6789-L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L6789-L6853) · [Before (L478-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L478-L481)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
+       Xg(PP) {
+         switch (PP[0]) {
+           case "tutCard": {
+             const [, JP, RP, AP, fP, sP, SP, GP, lP] = PP;
+             this.setCard({
+               kind: "step",
+               owner: JP,
+               lineKey: RP,
+               byDevice: AP,
+               count: fP,
+               goal: sP,
+               action: SP,
+               target: GP && {
+                 x: GP[0],
+                 y: GP[1],
+                 z: GP[2],
+ ... (49 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L488-L489` → after: `L6856-L6858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6856-L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L6856-L6858) · [Before (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L488-L489)

```diff
-       openPet(xx) {
-         return new Fx(this.current().openPet(xx))
+       getTarget() {
+         const PP = this.view.card;
+         return "step" === (null === PP || void 0 === PP ? void 0 : PP.kind) ? PP.target : null
```

#### 62. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L491-L492` → after: `L6860-L6864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6860-L6864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L6860-L6864) · [Before (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L491-L492)

```diff
-       openMobLineup(xx) {
-         return new Fx(this.current().openMobLineup(xx))
+       getShownHome() {
+         if (!this.view.homeMarker) return null;
+         const PP = this.nav.getHomeGate(),
+           JP = this.getTarget();
+         return null === PP || JP && Math.hypot(JP.x - PP[0], JP.z - PP[1]) < 12 ? null : PP
```

#### 63. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L494-L495` → after: `L6866-L6871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6866-L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L6866-L6871) · [Before (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L494-L495)

```diff
-       client() {
-         return this.current().client
+       frame(PP, JP) {
+         if (this.markers.setRender(PP), !this.markers.hasMarkers()) return;
+         const RP = this.getTarget();
+         RP && this.markers.update(vS, RP.x, RP.y + 1, RP.z, JP);
+         const AP = JP && this.getShownHome();
+         AP && this.markers.update(yS, AP[0], 2, AP[1], JP)
```

#### 64. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L497-L513` → after: `L6873-L6874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6873-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L6873-L6874) · [Before (L497-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L497-L513)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
-       }
-       openCharacter(xx, px) {
-         return new fx(this.current().openCharacter(xx, px))
-       }
-     }
-   },
-   37004: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Zx.b,
-       g: () => Zx.e
-     });
-     var Zx = gx(37012);
-     class Px {
-       constructor(xx) {
- ... (1 more removed lines; see GitHub link above)
+       dispose() {
+         this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
```

#### 65. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L515-L518` → after: `L6876-L6885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6876-L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L6876-L6885) · [Before (L515-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L515-L518)

```diff
-       run(xx) {
-         return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
-           throw this.loading = null, xx
-         })), this.loading.then(xx))
+       setCard(PP) {
+         xS(PP) !== xS(this.view.card) && this.forgetPresses(), this.set({
+           ...this.view,
+           card: PP
+         });
+         const JP = this.getTarget();
+         this.nav.setGoal(JP && {
+           x: JP.x,
+           z: JP.z
+         })
```

#### 66. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L520-L523` → after: `L6887-L6888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6887-L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L6887-L6888) · [Before (L520-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L520-L523)

```diff
-     }
-     class Ux {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Px((() => Promise.all([gx.e(93), gx.e(126), gx.e(298), gx.e(297), gx.e(322), gx.e(323), gx.e(97), gx.e(94), gx.e(98), gx.e(320), gx.e(95), gx.e(96), gx.e(330), gx.e(324), gx.e(329), gx.e(327), gx.e(319), g … [truncated]
+       set(PP) {
+         this.view = PP, this.lg(PP)
```

#### 67. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L525-L526` → after: `L6890-L6894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6890-L6894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L6890-L6894) · [Before (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L525-L526)

```diff
-       openMob(xx) {
-         return this.mobScene.run((px => px.openMobPreview(xx)))
+       press(PP) {
+         const JP = JSON.stringify(PP);
+         this.pressed.has(JP) || (this.pressed.set(JP, setTimeout((() => {
+           this.pressed.delete(JP)
+         }), 3e3)), this.send(PP))
```

#### 68. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L528-L529` → after: `L6896-L6898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6896-L6898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L6896-L6898) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L528-L529)

```diff
-       openPet(xx) {
-         return this.mobScene.run((px => px.openPetPreview(xx)))
+       forgetPresses() {
+         for (const PP of this.pressed.values()) clearTimeout(PP);
+         this.pressed.clear()
```

#### 69. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L531-L532` → after: `L6900-L6901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6900-L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L6900-L6901) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L531-L532)

```diff
-       openMobLineup(xx) {
-         return this.mobScene.run((px => px.openMobLineupPreview(xx)))
+       dropPickerPresses() {
+         this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
```

#### 70. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L534-L535` → after: `L6903-L6905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6903-L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L6903-L6905) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L534-L535)

```diff
-       openCharacter(xx, px) {
-         return this.characterScene.run((gx => gx.openCharacterPreview(xx, px)))
+       getLatestHouse() {
+         var PP;
+         return null !== (PP = this.tries.getPending().at(-1)) && void 0 !== PP ? PP : this.confirmedHouse
```

#### 71. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L538-L559` → after: `L6908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L6908) · [Before (L538-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L538-L559)

```diff
-     Zx.e.setDefaultHost((() => new Ux))
-   },
-   39250: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => vx,
-       f: () => sx,
-       h: () => lx,
-       k: () => wx,
-       n: () => ax,
-       r: () => dx,
-       t: () => Ix,
-       v: () => cx,
-       x: () => Nx
-     });
-     const Zx = 30,
-       Px = 4;
- ... (6 more removed lines; see GitHub link above)
+     const HS = "GreenvilleHousePickerTitle";
```

#### 72. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L561-L566` → after: `L6910-L6934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6910-L6934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L6910-L6934) · [Before (L561-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L561-L566)

```diff
-     function sx() {
-       0 === Ux && (Fx = !1, fx = !1), Ux++;
-       let xx = !1;
-       return () => {
-         xx || (xx = !0, Ux--)
-       }
+     function ZS() {}
+ 
+     function nS(PP) {
+       let {
+         controller: JP
+       } = PP;
+       (0, LP.l)(jS, null);
+       const RP = JP.getView().picker;
+       return (0, nP.jsx)(aJ.e, {
+         show: null !== RP,
+         forcePointerUnlock: null !== RP,
+         close: ZS,
+         globallyUniqueKey: "greenvilleHousePicker",
+         escDoesExit: !1,
+         closeOnPressBackground: !1,
+         padBackCloses: !1,
+ ... (9 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L569-L578` → after: `L6937-L7014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6937-L7014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L6937-L7014) · [Before (L569-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L569-L578)

```diff
-     function ax() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zx;
-       Ux + bx.length === 0 && (Fx = !1);
-       const px = {
-         fps: xx
-       };
-       return bx.push(px), () => {
-         const xx = bx.indexOf(px);
-         xx >= 0 && bx.splice(xx, 1)
-       }
+     function DS(PP) {
+       let {
+         picker: JP,
+         controller: RP
+       } = PP;
+       const {
+         t: AP
+       } = (0, XP.A)();
+       return (0, nP.jsxs)("section", {
+         className: "GreenvilleHousePicker",
+         role: "dialog",
+         "aria-modal": "true",
+         "aria-labelledby": HS,
+         children: [(0, nP.jsx)("h2", {
+           id: HS,
+           className: "GreenvilleHousePickerTitle",
+ ... (62 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L582` → after: `L7018-L7025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7018-L7025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7018-L7025) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L582)

```diff
-       xx && (fx = !0)
+       let {
+         keyCode: JP
+       } = PP;
+       return (0, nP.jsx)(rP.b, {
+         className: "GreenvilleTutorialCardKey",
+         keyCode: JP,
+         padHidesKey: !0
+       })
```

#### 75. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L586` → after: `L7037-L7041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7037-L7041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7037-L7041) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L586)

```diff
-       return fx
+       const [PP, JP] = (0, fP.useState)(null);
+       return (0, fP.useLayoutEffect)((() => PP ? OS.claim(PP) : void 0), [PP]), (0, nP.jsx)("div", {
+         ref: JP,
+         className: "GreenvilleTutorialCardSlot"
+       })
```

#### 76. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L590` → after: `L7045-L7073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7045-L7073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7045-L7073) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L590)

```diff
-       Fx = xx
+       let {
+         controller: JP
+       } = PP;
+       (0, LP.l)(jS, null);
+       const RP = (0, yA.n)(vA.m),
+         AP = (0, zP.n)("topCentre"),
+         sP = (0, zA.c)(OS),
+         SP = RP ? sP : AP,
+         [GP] = (0, fP.useState)((() => {
+           const PP = document.createElement("div");
+           return PP.style.display = "contents", PP
+         }));
+       (0, fP.useLayoutEffect)((() => {
+         if (SP) return SP.append(GP), () => {
+           GP.remove()
+         }
+ ... (13 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L593-L594` → after: `L7076-L7129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7076-L7129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7076-L7129) · [Before (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L593-L594)

```diff
-     function Ix() {
-       return Ux > 0
+     function oS(PP) {
+       let {
+         card: JP,
+         controller: RP,
+         wide: AP
+       } = PP;
+       const {
+         t: fP
+       } = (0, XP.A)(), {
+         isTouchScreen: sP
+       } = (0, OP.q)(["isTouchScreen"]), SP = fP(`greenvilleGame:${JP.lineKey}${JP.byDevice&&sP?"Touch":""}`, {
+         count: (0, PJ.c)(JP.count),
+         goal: (0, PJ.c)(JP.goal),
+         target: JP.target && fP(JP.target.labelKey)
+       }), GP = JP.goal > 0, lP = JP.skippable ? () => {
+         RP.skip(JP.owner)
+ ... (38 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L598` → after: `L7133-L7180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7133-L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7133-L7180) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L598)

```diff
-       return !(Ux + bx.length > 0 && (Fx || xx - zx < 1e3 / Math.min(Ux > 0 ? Zx : 1 / 0, ...bx.map((xx => xx.fps))) - Px)) && (zx = xx, !0)
+       let {
+         card: JP,
+         controller: RP,
+         wide: AP
+       } = PP;
+       const {
+         t: fP
+       } = (0, XP.A)(), sP = () => {
+         RP.skip("guide")
+       }, SP = FS(), GP = iS(RP, xS(JP), null, sP, SP.compact);
+       return (0, nP.jsx)(kS, {
+         wide: AP,
+         fold: SP,
+         jobs: !0,
+         heading: (0, nP.jsx)("span", {
+           className: "GreenvilleTutorialCardLine",
+ ... (32 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L602-L604` → after: `L7184-L7199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7184-L7199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7184-L7199) · [Before (L602-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L602-L604)

```diff
-       return kx.push(xx), () => {
-         kx = kx.filter((px => px !== xx))
-       }
+       let {
+         owner: JP,
+         skip: RP,
+         showKey: AP
+       } = PP;
+       const {
+         t: fP
+       } = (0, XP.A)();
+       return (0, nP.jsxs)(nJ.f, {
+         className: "GreenvilleTutorialCardSkip",
+         touchPressOn: "pointerup",
+         onClick: RP,
+         children: [fP("guide" === JP ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), AP && (0, nP.jsx)(WS, {
+           keyCode: "KeyX"
+         })]
+       })
```

#### 80. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L608-L614` → after: `L7203-L7326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7203-L7326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7203-L7326) · [Before (L608-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L608-L614)

```diff
-       if (0 === kx.length) return;
-       const xx = kx;
-       kx = [];
-       for (const gx of xx) try {
-         gx()
-       } catch (px) {
-         console.warn("[bloxd-previews] an after-draw callback threw", px)
+       const PP = (0, TS.e)(),
+         [JP, RP] = (0, fP.useState)(!1);
+       return {
+         phone: PP,
+         expanded: JP,
+         setExpanded: RP,
+         compact: PP && !JP
+       }
+     }
+ 
+     function kS(PP) {
+       let {
+         wide: JP,
+         fold: {
+           phone: RP,
+           expanded: AP,
+ ... (108 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L623-L626` → after: `L7330-L7349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7330-L7349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7330-L7349) · [Before (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L623-L626)

```diff
-       wait: function(xx) {
-         return new Promise((px => {
-           setTimeout(px, xx)
-         }))
+         rain: {
+           style: dS.d,
+           rate: .6
+         },
+         storm: {
+           style: dS.d,
+           rate: 1
+         },
+         snow: {
+           style: {
+             ...dS.f,
+             desktop: {
+               capacity: 1200,
+               perS: 110
+             },
+             prefill: !1,
+ ... (4 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L628-L629` → after: `L7351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7351) · [Before (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L628-L629)

```diff
-       stallMs: 2e4
-     };
+       QS = "greenvilleWeatherView";
```

#### 83. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L631-L634` → after: `L7353-L7354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7353-L7354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7353-L7354) · [Before (L631-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L631-L634)

```diff
-       constructor(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zx;
-         this.url = xx, this.options = px, this.timing = gx, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = xx
+       constructor(PP, JP, RP) {
+         this.api = PP, this.localPlayerId = JP, this.name = RP, this.sound = null, PP.preloadSounds([RP])
```

#### 84. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L636-L641` → after: `L7356-L7357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7356-L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7356-L7357) · [Before (L636-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L636-L641)

```diff
-       ready() {
-         if (null === this.fetched) {
-           const xx = new AbortController;
-           this.fetchAbort = xx, this.fetched = this.fetchWithRetries(xx.signal).then((px => (this.fetchAbort === xx && (this.fetchAbort = null), px)))
-         }
-         return this.fetched
+       set(PP, JP) {
+         0 === PP ? this.stop() : this.sound ? this.sound.setRelativeVolume(PP).setMuffle(JP) : this.sound = this.api.playSound(this.localPlayerId, this.name, PP, 1, void 0, !0).setMuffle(JP)
```

#### 85. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L643-L644` → after: `L7359-L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7359-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7359-L7361) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L643-L644)

```diff
-       cancel() {
-         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+       stop() {
+         var PP;
+         null === (PP = this.sound) || void 0 === PP || PP.stop(), this.sound = null
```

#### 86. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L646-L647` → after: `L7363-L7366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7363-L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7363-L7366) · [Before (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L646-L647)

```diff
-       forgetFailedFetch() {
-         this.fetched = null
+     }
+     class MS {
+       constructor(PP, JP, RP) {
+         this.api = PP, this.localPlayerId = JP, this.publishWeather = RP, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightni … [truncated]
```

#### 87. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L649-L650` → after: `L7368-L7373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7368-L7373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7368-L7373) · [Before (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L649-L650)

```diff
-       get href() {
-         return this.url.href
+       Xg(PP) {
+         if ("weather" === PP[0]) this.weather = PP[1], this.publishWeather(this.weather);
+         else if ("lightning" === PP[0]) {
+           var JP, RP;
+           this.lightning.strike(PP[1], PP[2], null !== (JP = null === (RP = this.precipitation) || void 0 === RP ? void 0 : RP.isRoofed()) && void 0 !== JP && JP)
+         } else this.inCabin = PP[1]
```

#### 88. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L652-L653` → after: `L7375-L7376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7375-L7376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7375-L7376) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L652-L653)

```diff
-       start() {
-         return new Worker(this.scriptUrl, this.options)
+       getWeather() {
+         return this.weather
```

#### 89. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L655-L660` → after: `L7378-L7387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7378-L7387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7378-L7387) · [Before (L655-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L655-L660)

```diff
-       async fetchWithRetries(xx) {
-         for (let px = 0;; px++) {
-           const gx = new URL(this.url);
-           if (px > 0 && gx.searchParams.set("cache-bust", `${Date.now()}-${px}`), await this.fetchWhole(gx, xx)) return this.scriptUrl = gx, !0;
-           if (px >= 3 || xx.aborted) return !1;
-           if (await this.timing.wait(500 * 2 ** px), xx.aborted) return !1
+       frame(PP, JP) {
+         this.inSewers = JP;
+         const RP = performance.now(),
+           AP = 0 === this.lastMs ? 0 : Math.min(RP - this.lastMs, 250);
+         if (this.lastMs = RP, this.shown !== this.weather && 0 === this.strength) {
+           var fP, sP;
+           this.shown = this.weather;
+           const PP = null === (fP = BS[this.shown]) || void 0 === fP ? void 0 : fP.style;
+           var SP;
+           if (PP && PP !== (null === (sP = this.precipitation) || void 0 === sP ? void 0 : sP.style)) null === (SP = this.precipitation) || void 0 === SP || SP.dispose(), this.precipitation = new eS.b(this.api, PP)
```

#### 90. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L663-L669` → after: `L7396-L7510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7396-L7510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7396-L7510) · [Before (L663-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L663-L669)

```diff
-       async fetchWhole(xx, px) {
-         const gx = new AbortController;
-         let Zx;
-         const Px = () => {
-             clearTimeout(Zx), Zx = setTimeout((() => {
-               gx.abort()
-             }), this.timing.stallMs)
+       dispose() {
+         var PP;
+         null === (PP = this.precipitation) || void 0 === PP || PP.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
+       }
+       muffle() {
+         return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
+       }
+     }
+     const US = {
+         farmGold: 1,
+         oreGold: 1,
+         deliveryGold: 1,
+         regrowTimeScale: 1,
+         smugglerPrice: 1
+       },
+       tS = {
+ ... (99 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L671-L690` → after: `L7512-L7513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7512-L7513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7512-L7513) · [Before (L671-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L671-L690)

```diff
-           Ux = () => {
-             gx.abort()
-           };
-         px.addEventListener("abort", Ux, {
-           once: !0
-         }), Px();
-         try {
-           var bx;
-           const px = await fetch(xx, {
-             signal: gx.signal
-           });
-           if (!px.ok) return !1;
-           const Zx = null === (bx = px.body) || void 0 === bx ? void 0 : bx.getReader();
-           if (!Zx) return !1;
-           for (;;) {
-             const {
- ... (4 more removed lines; see GitHub link above)
+           onCoinLanded: (PP, JP) => {
+             IP.playSound(vP, "pickUp", .3, 1 + .5 * PP / Math.max(1, JP - 1))
```

#### 92. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L692-L695` → after: `L7515-L7688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R7515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L7515-L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L7515-L7688) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L692-L695)

```diff
-         } catch {
-           return !1
-         } finally {
-           clearTimeout(Zx), px.removeEventListener("abort", Ux)
+         },
+         xP = [],
+         LP = {
+           open: PP => {
+             for (const JP of xP) JP !== PP && JP.onMenuClosed();
+             (0, lP.E)()
+           },
+           close: lP.q,
+           dismiss: lP.s
+         },
+         HP = new ZR((PP => {
+           sP.m.lg(LR, PP)
+         }), LP, ((PP, JP) => {
+           IP.sendMessageToServer("greenvilleOreSell", {
+             oreSellItem: PP,
+             greenvilleOreSellRequestId: JP
+ ... (158 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/249.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/249.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479)

#### 1. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/249.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/249.js#L2)

```diff
- export const ids = [249];
+ export const ids = [249, 273];
```

#### 2. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L4-L9` → after: `L4-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L4-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/249.js#L4-L64) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/249.js#L4-L9)

```diff
-   56578: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Ux
-     });
-     var Zx = gx(74),
-       Px = gx(4833);
+   39503: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => wP,
+       h: () => lP
+     });
+     var AP = RP(39491),
+       fP = RP(39487);
+     const sP = 16,
+       SP = 40;
+     let GP = null;
+ 
+     function lP(PP) {
+       const JP = IP({
+         canvas: PP,
+         x: 0,
+         width: PP.width
+ ... (45 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L12-L31` → after: `L67-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L67-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/249.js#L67-L118) · [Before (L12-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/249.js#L12-L31)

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
-     }
- ... (4 more removed lines; see GitHub link above)
+       for (const SP of AP.p) {
+         var sP;
+         PP.setCosmetic(SP, null !== (sP = JP.cosmetics[SP]) && void 0 !== sP ? sP : (0, fP.b)(SP))
+       }
+       const GP = Promise.all(AP.p.map((JP => PP.untilDrawn(JP)))).then((() => !0)),
+         lP = new Promise((PP => {
+           setTimeout((() => {
+             RP((() => {
+               PP(!1)
+             }))
+           }), SP)
+         }));
+       return Promise.race([GP, lP])
+     }
+   },
+   39513: (PP, JP, RP) => {
+ ... (36 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L33-L36` → after: `L120-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L120-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/249.js#L120-L181) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/249.js#L33-L36)

```diff
-       h: () => fx
-     });
-     var Zx = gx(40735),
-       Px = gx(42354);
+       j: () => aP
+     });
+     var AP = RP(39476),
+       fP = RP(5626),
+       sP = RP(39491),
+       SP = RP(5640);
+     const GP = new(RP(39496).d)(new URL(RP.p + RP.u(43), RP.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var lP = RP(1205),
+       wP = RP(115);
+     const IP = 3e4,
+       gP = 1e4;
+     let jP = null,
+       vP = !1,
+ ... (46 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L39-L49` → after: `L184-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L184-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/249.js#L184-L193) · [Before (L39-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/249.js#L39-L49)

```diff
-       let [gx, Zx, Px] = xx;
-       return [0, .5, 1].map((xx => ({
-         timeFraction: xx,
-         rotation: {
-           dP: "catmull-rom-spline",
-           point: [gx, Zx, Px + (.5 === xx ? px : 0)]
-         }
-       })))
-     }
- 
-     function bx(xx, px, gx) {
+       try {
+         performance.measure(PP, {
+           start: JP,
+           end: performance.now()
+         })
+       } catch {}
+     }
+ 
+     function TP(PP) {
+       const JP = Math.min(PP.width, Math.round(PP.height * fP.i));
```

#### 6. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L51-L59` → after: `L195-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L195-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/249.js#L195-L262) · [Before (L51-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/249.js#L51-L59)

```diff
-         NP: 3200,
-         loop: !0,
-         IP: {
-           Root: {
-             timeline: [0, .5, 1].map((xx => ({
-               timeFraction: xx,
-               position: {
-                 dP: "catmull-rom-spline",
-                 point: [0, .5 === xx ? .18 : 0, 0]
+         canvas: PP,
+         x: Math.round((PP.width - JP) / 2),
+         width: JP
+       }
+     }
+ 
+     function hP(PP, JP, RP, fP) {
+       return new Promise((sP => {
+         let GP = !1;
+         const IP = fP => {
+           (0, AP.e)((() => {
+             if (!JP() || !PP.isConnected) return void sP();
+             const AP = TP(PP),
+               jP = aP(AP);
+             if (null === jP) return void sP();
+             if ("jg" === RP.wanted(jP.height)) return RP.jg(), void sP();
+ ... (52 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L61-L88` → after: `L264-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L264-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/249.js#L264-L338) · [Before (L61-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/249.js#L61-L88)

```diff
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((xx => ({
-               timeFraction: xx,
-               rotation: {
-                 dP: "catmull-rom-spline",
-                 point: [0, .25 === xx ? .12 : .75 === xx ? -.12 : 0, 0]
-               }
-             })))
-           },
-           ArmLeftMesh: {
-             timeline: Ux(xx, gx)
-           },
-           ArmRightMesh: {
-             timeline: Ux(px, -gx)
- ... (12 more removed lines; see GitHub link above)
+               const JP = await async function(PP, JP, RP, AP) {
+                 let fP = null;
+                 if (!vP) try {
+                   fP = await HP()
+                 } catch (IP) {
+                   LP(`did not start (${String(IP)})`)
+                 }
+                 if (null === fP || vP) return PP.close(), "failed";
+                 const sP = ++yP,
+                   SP = new Promise((PP => {
+                     zP.set(sP, PP)
+                   })),
+                   GP = {
+                     type: "picture",
+                     id: sP,
+                     bitmap: PP,
+ ... (59 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L112` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/249.js#L362) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/249.js#L112)

```diff
-   42354: (xx, px, gx) => {
+   37188: (PP, JP, RP) => {
```

#### 9. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L133-L134` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/249.js#L367-L368) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/249.js#L133-L134)

```diff
-     var Zx = gx(1887),
-       Px = gx(37019);
+     var AP = RP(1918),
+       fP = RP(37190);
```

#### 10. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L140` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/249.js#L374) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/249.js#L140)

```diff
-         yaw: Px.d.store.yaw + (null !== (px = Zx.d[xx].previewYaw) && void 0 !== px ? px : 0)
+         yaw: fP.d.store.yaw + (null !== (JP = AP.c[PP].previewYaw) && void 0 !== JP ? JP : 0)
```

#### 11. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L271-L276` → after: `L505-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L505-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/249.js#L505-L510) · [Before (L271-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/249.js#L271-L276)

```diff
-   37004: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Zx.b,
-       g: () => Zx.e
-     });
-     var Zx = gx(37012);
+   37184: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP.d,
+       i: () => AP.e
+     });
+     var AP = RP(37188);
```

#### 12. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L289` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/249.js#L523) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/249.js#L289)

```diff
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Px((() => Promise.all([gx.e(93), gx.e(126), gx.e(298), gx.e(297), gx.e(322), gx.e(323), gx.e(97), gx.e(94), gx.e(98), gx.e(320), gx.e(95), gx.e(96), gx.e(330), gx.e(324), gx.e(329), gx.e(327), gx.e(319), g … [truncated]
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new fP((() => Promise.all([RP.e(94), RP.e(127), RP.e(299), RP.e(298), RP.e(324), RP.e(325), RP.e(98), RP.e(95), RP.e(99), RP.e(322), RP.e(96), RP.e(97), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), R … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L306-L337` → after: `L540-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L540-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/249.js#L540-L690) · [Before (L306-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/249.js#L306-L337)

```diff
-   57179: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       FrontlineMvpLineup: () => sx
-     });
-     var Zx = gx(74),
-       Px = gx(1352),
-       Ux = gx.n(Px),
-       bx = gx(37004),
-       Fx = gx(56575),
-       fx = gx(56578),
-       zx = gx(1526);
- 
-     function kx(xx) {
-       return bx.g.openMobLineup(xx)
-     }
-     const sx = (0, Zx.memo)((function(xx) {
- ... (16 more removed lines; see GitHub link above)
+   39476: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => LP,
+       i: () => gP,
+       j: () => zP,
+       k: () => vP,
+       l: () => jP,
+       o: () => HP,
+       p: () => pP,
+       q: () => xP,
+       s: () => yP
+     });
+     const AP = 30,
+       fP = 4;
+     let sP = 0,
+       SP = [],
+ ... (135 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L339-L365` → after: `L692-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L692-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/249.js#L692-L698) · [Before (L339-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/249.js#L339-L365)

```diff
-         }))), [px]),
-         sx = function(xx) {
-           const [px, gx] = (0, Zx.useState)([]);
-           return (0, Zx.useEffect)((() => {
-             gx(xx.map((() => !1)));
-             const px = xx.map(((xx, px) => {
-               let {
-                 showAfterMs: Zx
-               } = xx;
-               return window.setTimeout((() => {
-                 gx((xx => xx.map(((xx, gx) => xx || gx === px))))
-               }), Zx)
-             }));
-             return () => {
-               for (const xx of px) window.clearTimeout(xx)
-             }
- ... (11 more removed lines; see GitHub link above)
+         } catch {
+           return !1
+         } finally {
+           clearTimeout(AP), JP.removeEventListener("abort", sP)
+         }
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/250.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/250.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977)

#### 1. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L4-L38` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/250.js#L4) · [Before (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/250.js#L4-L38)

```diff
-   56965: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       MobPreview: () => sx
-     });
-     var Zx = gx(74),
-       Px = gx(1352),
-       Ux = gx.n(Px),
-       bx = gx(56578),
-       Fx = gx(37004),
-       fx = gx(56575),
-       zx = gx(1526);
- 
-     function kx(xx) {
-       return Fx.g.openMob(xx)
-     }
-     const sx = (0, Zx.memo)((function(xx) {
- ... (19 more removed lines; see GitHub link above)
+   57209: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L42-L43` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/250.js#L8-L9) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/250.js#L42-L43)

```diff
-     var Zx = gx(74),
-       Px = gx(4833);
+     var AP = RP(71),
+       fP = RP(4940);
```

#### 3. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L50` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/250.js#L16) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/250.js#L50)

```diff
-         } = (0, Px.c)(xx);
+         } = (0, fP.b)(PP);
```

#### 4. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L63` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/250.js#L29) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/250.js#L63)

```diff
-   56575: (xx, px, gx) => {
+   57206: (PP, JP, RP) => {
```

#### 5. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L66-L70` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/250.js#L32-L36) · [Before (L66-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/250.js#L66-L70)

```diff
-       g: () => sx,
-       h: () => fx
-     });
-     var Zx = gx(40735),
-       Px = gx(42354);
+       h: () => gP,
+       l: () => lP
+     });
+     var AP = RP(41034),
+       fP = RP(42643);
```

#### 6. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L77-L78` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/250.js#L43-L44) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/250.js#L77-L78)

```diff
-           dP: "catmull-rom-spline",
-           point: [gx, Zx, Px + (.5 === xx ? px : 0)]
+           aP: "catmull-rom-spline",
+           point: [RP, AP, fP + (.5 === PP ? JP : 0)]
```

#### 7. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L85` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/250.js#L51) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/250.js#L85)

```diff
-         NP: 3200,
+         ZP: 3200,
```

#### 8. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L87` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/250.js#L53) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/250.js#L87)

```diff
-         IP: {
+         DP: {
```

#### 9. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L92` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/250.js#L58) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/250.js#L92)

```diff
-                 dP: "catmull-rom-spline",
+                 aP: "catmull-rom-spline",
```

#### 10. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L101` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/250.js#L67) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/250.js#L101)

```diff
-                 dP: "catmull-rom-spline",
+                 aP: "catmull-rom-spline",
```

#### 11. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L122` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/250.js#L88) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/250.js#L122)

```diff
-   37019: (xx, px, gx) => {
+   37190: (PP, JP, RP) => {
```

#### 12. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L146-L148` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/250.js#L112-L114) · [Before (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/250.js#L146-L148)

```diff
-   37012: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Ux,
+   42643: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => fP,
```

#### 13. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L151-L152` → after: `L117-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L117-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/250.js#L117-L134) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/250.js#L151-L152)

```diff
-     var Zx = gx(1887),
-       Px = gx(37019);
+     const AP = new WeakMap;
+ 
+     function fP(PP, JP) {
+       return AP.set(PP, JP), PP
+     }
+ 
+     function sP(PP) {
+       var JP;
+       return null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : null
+     }
+   },
+   37188: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => sP,
+       e: () => wP
+     });
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L158` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/250.js#L140) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/250.js#L158)

```diff
-         yaw: Px.d.store.yaw + (null !== (px = Zx.d[xx].previewYaw) && void 0 !== px ? px : 0)
+         yaw: fP.d.store.yaw + (null !== (JP = AP.c[PP].previewYaw) && void 0 !== JP ? JP : 0)
```

#### 15. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L289-L294` → after: `L271-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L271-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/250.js#L271-L276) · [Before (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/250.js#L289-L294)

```diff
-   37004: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Zx.b,
-       g: () => Zx.e
-     });
-     var Zx = gx(37012);
+   37184: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP.d,
+       i: () => AP.e
+     });
+     var AP = RP(37188);
```

#### 16. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L307` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/250.js#L289) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/250.js#L307)

```diff
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Px((() => Promise.all([gx.e(93), gx.e(126), gx.e(298), gx.e(297), gx.e(322), gx.e(323), gx.e(97), gx.e(94), gx.e(98), gx.e(320), gx.e(95), gx.e(96), gx.e(330), gx.e(324), gx.e(329), gx.e(327), gx.e(319), g … [truncated]
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new fP((() => Promise.all([RP.e(94), RP.e(127), RP.e(299), RP.e(298), RP.e(324), RP.e(325), RP.e(98), RP.e(95), RP.e(99), RP.e(322), RP.e(96), RP.e(97), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), R … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/251.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/251.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b)

#### 1. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L4)

```diff
-   39774: (xx, px, gx) => {
+   57586: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L6)

```diff
-       GiftOpening: () => bp
+       MobPreview: () => gP
```

#### 3. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L8-L9)

```diff
-     var Zx = gx(74),
-       Px = gx(1352),
+     var AP = RP(71),
+       fP = RP(1337),
```

#### 4. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L11-L27` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L11-L14) · [Before (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L11-L27)

```diff
-       bx = gx(1429),
-       Fx = gx(24),
-       fx = gx(1812),
-       zx = gx(37019),
-       kx = gx(6090),
-       sx = gx(1770),
-       ax = gx(1693),
-       wx = gx(3840),
-       Nx = gx(4364),
-       lx = gx(3831),
-       Ix = gx(1369),
-       cx = gx(5168),
-       vx = gx(1526);
-     const dx = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (1 more removed lines; see GitHub link above)
+       SP = RP(57209),
+       GP = RP(37184),
+       lP = RP(57206),
+       wP = RP(1536);
```

#### 5. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L30-L107` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L17) · [Before (L30-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L30-L107)

```diff
-       let {
-         wrap: px,
-         className: gx,
-         rootRef: Zx,
-         bodyRef: Px,
-         lidRef: bx,
-         seamRef: Fx
-       } = xx;
-       const fx = dx[px];
-       return (0, vx.jsxs)("div", {
-         className: Ux()("GiftBox", `GiftBoxWrap_${px}`, gx),
-         ref: Zx,
-         children: [(0, vx.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, vx.jsxs)("div", {
-           className: "GiftBoxBody",
- ... (62 more removed lines; see GitHub link above)
+       return GP.i.openMob(PP)
```

#### 6. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L109-L121` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L19) · [Before (L109-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L109-L121)

```diff
- 
-     function Lx(xx) {
-       var px, gx;
-       const {
-         t: Zx
-       } = (0, bx.D)(), Px = (0, hx.d)(null !== (px = xx.message) && void 0 !== px ? px : "");
-       return null === Px ? null : Zx(Px.key, {
-         name: xx.recipientName,
-         tier: null !== (gx = xx.tierLabel) && void 0 !== gx ? gx : ""
-       })
-     }
- 
-     function Tx(xx) {
+     const gP = (0, AP.memo)((function(PP) {
```

#### 7. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L123-L124` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L21-L24) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L123-L124)

```diff
-         gift: px,
-         shown: gx
+         mobType: JP,
+         variation: RP = null,
+         animation: fP = lP.l,
+         className: GP
```

#### 8. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L126-L142` → after: `L26-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L26-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L26-L34) · [Before (L126-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L126-L142)

```diff
-       const {
-         t: Zx
-       } = (0, bx.D)(), Px = Lx(px);
-       return (0, vx.jsxs)("div", {
-         className: Ux()("GiftOpeningCard", {
-           GiftOpeningCardShown: gx
-         }),
-         children: [(0, vx.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: ox(Zx, px.items)
-         }), null !== Px && (0, vx.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
-           children: Px
-         }), (0, vx.jsx)("div", {
-           className: "GiftOpeningFrom SmallTextLight",
-           children: px.senderName
- ... (1 more removed lines; see GitHub link above)
+       const gP = (0, AP.useRef)(null),
+         jP = (0, AP.useMemo)((() => ({
+           mobType: JP,
+           variation: RP,
+           animation: fP
+         })), [JP, RP, fP]);
+       return (0, SP.e)(gP, IP, jP), (0, wP.jsx)("div", {
+         className: sP()("MobPreview", GP),
+         ref: gP
```

#### 9. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L144-L625` → after: `L36-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L36-L43) · [Before (L144-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L144-L625)

```diff
-     }
- 
-     function Cx(xx) {
-       let {
-         gift: px
-       } = xx;
-       const gx = Lx(px);
-       return null === gx ? null : (0, vx.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${gx}"`
-       })
-     }
- 
-     function Hx(xx) {
-       let {
-         gift: px,
- ... (466 more removed lines; see GitHub link above)
+     }))
+   },
+   57209: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => sP
+     });
+     var AP = RP(71),
+       fP = RP(4940);
```

#### 10. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L628-L640` → after: `L46-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L46-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L46-L54) · [Before (L628-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L628-L640)

```diff
-       return Gx(14, gx, ((gx, Zx) => {
-         gx.fillStyle = px, gx.fillRect(0, 0, Zx, Zx), gx.fillStyle = xx, gx.fillRect(0, 0, Zx, .35 * Zx)
-       }))
-     }
- 
-     function ix(xx, px) {
-       return Gx(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, px, ((px, gx) => {
-         const Zx = gx / 2;
-         px.fillStyle = xx, px.beginPath();
-         for (let xx = 0; xx < 10; xx++) {
-           const gx = xx % 2 === 0 ? Zx : .45 * Zx,
-             Px = -Math.PI / 2 + xx * Math.PI / 5;
-           px.lineTo(Zx + Math.cos(Px) * gx, Zx + Math.sin(Px) * gx)
+       const sP = (0, AP.useRef)(null),
+         {
+           width: SP,
+           height: GP
+         } = (0, fP.b)(PP);
+       (0, AP.useEffect)((() => {
+         const RP = JP(PP.current);
+         return sP.current = RP, () => {
+           RP.close(), sP.current = null
```

#### 11. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L642-L643` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L56-L60) · [Before (L642-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L642-L643)

```diff
-         px.closePath(), px.fill()
-       }))
+       }), [PP, JP]), (0, AP.useEffect)((() => {
+         SP <= 0 || GP <= 0 || sP.current.resize(SP, GP)
+       }), [SP, GP]), (0, AP.useEffect)((() => {
+         sP.current.show(RP)
+       }), [RP])
```

#### 12. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L647-L881` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L73-L78) · [Before (L647-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L647-L881)

```diff
-       return Gx(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, px, ((px, gx) => {
-         const Zx = px.createRadialGradient(gx / 2, gx / 2, 0, gx / 2, gx / 2, gx / 2);
-         Zx.addColorStop(0, "rgba(255,255,255,1)"), Zx.addColorStop(.25, xx), Zx.addColorStop(1, "rgba(0,0,0,0)"), px.fillStyle = Zx, px.fillRect(0, 0, gx, gx)
-       }))
-     }
-     const mx = {
-       classic: xx => [Sx("#e63946", xx), Sx("#ffffff", xx), Sx("#ffd166", xx), Sx("#2a9d8f", xx), ix("#ffd166", xx, 14)],
-       blocks: xx => [ux("#6abe30", "#8a5a33", xx), ux("#8a5a33", "#6d4426", xx), ux("#9da3a6", "#7b8083", xx), ux("#7ff3f0", "#3fb7c0", xx)],
-       sweater: xx => [rx("#ffffff", xx, 18), rx("#dff3ff", xx, 12), ix("#ffffff", xx, 12)],
-       festive: xx => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((px => function(xx, px) {
-         return Gx(26, px, ((px, gx) => {
-           px.font = `${Math.round(.8*gx)}px sans-serif`, px.textAlign = "center", px.textBaseline = "middle", px.fillText(xx, gx / 2, gx / 2 + .05 * gx)
-         }))
-       }(px, xx)))
-     };
-     const Ex = {
- ... (219 more removed lines; see GitHub link above)
+       let [RP, AP, fP] = PP;
+       return [0, .5, 1].map((PP => ({
+         timeFraction: PP,
+         rotation: {
+           aP: "catmull-rom-spline",
+           point: [RP, AP, fP + (.5 === PP ? JP : 0)]
```

#### 13. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L883` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L80) · [Before (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L883)

```diff
-       }
+       })))
```

#### 14. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L892-L1002` → after: `L83-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L83-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L83-L110) · [Before (L892-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L892-L1002)

```diff
-     function bp(xx) {
-       let {
-         request: px
-       } = xx;
-       const {
-         t: gx
-       } = (0, bx.D)(), {
-         userContext: Px
-       } = (0, Ix.c)(), {
-         gift: dx,
-         preview: hx
-       } = px, {
-         isTouchScreen: nx
-       } = (0, Fx.p)(["isTouchScreen"]), ox = function(xx) {
-         var px;
-         const gx = Wx.g.find((px => px.id === xx));
- ... (95 more removed lines; see GitHub link above)
+     function SP(PP, JP, RP) {
+       return {
+         ZP: 3200,
+         loop: !0,
+         DP: {
+           Root: {
+             timeline: [0, .5, 1].map((PP => ({
+               timeFraction: PP,
+               position: {
+                 aP: "catmull-rom-spline",
+                 point: [0, .5 === PP ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((PP => ({
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1017-L1148` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L113) · [Before (L1017-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1017-L1148)

```diff
-       }), [Ox]);
-       const Fp = () => {
-           (0, qx.d)(px)
-         },
-         fp = () => {
-           var xx;
-           hx || (0, fx.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${Xx}:${Jx}`
-           }), null === (xx = Rx.current) || void 0 === xx || xx.skip()
-         },
-         zp = Sx || ix || mx,
-         kp = "arrive" === Jx || "wait" === Jx || "charge" === Jx,
-         sp = "charge" === Jx || "reveal" === Jx || "card" === Jx || "wait" === Jx && zp,
-         ap = {
-           "--gift-tier": Mx[Lx]
- ... (116 more removed lines; see GitHub link above)
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1151` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L122) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1151)

```diff
-   37019: (xx, px, gx) => {
+   37190: (PP, JP, RP) => {
```

#### 17. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1175` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L146) · [Before (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1175)

```diff
-   39799: (xx, px, gx) => {
+   37188: (PP, JP, RP) => {
```

#### 18. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1177-L1180` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L148-L149) · [Before (L1177-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1177-L1180)

```diff
-       e: () => Ux,
-       i: () => zx,
-       m: () => bx,
-       p: () => Fx
+       d: () => sP,
+       e: () => wP
```

#### 19. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1182-L1183` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L151-L152) · [Before (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1182-L1183)

```diff
-     var Zx = gx(757),
-       Px = gx(3009);
+     var AP = RP(1918),
+       fP = RP(37190);
```

#### 20. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1186` → after: `L155-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L155-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L155-L159) · [Before (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1186)

```diff
-       return xx === (0, Px.g)().pM ? (0, Px.g)().rM : xx
+       var JP;
+       return {
+         ...fP.d.store,
+         yaw: fP.d.store.yaw + (null !== (JP = AP.c[PP].previewYaw) && void 0 !== JP ? JP : 0)
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1190-L1195` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L163-L165) · [Before (L1190-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1190-L1195)

```diff
-       const gx = Ux(px);
-       return String(gx) === String(xx.rM) ? xx.rM : gx
-     }
- 
-     function Fx(xx) {
-       return !(0, Zx.P)(xx) && Ux(xx) === (0, Px.g)().rM
+       PP instanceof Promise ? PP.then(JP).catch((PP => {
+         console.error("Couldn't open the preview", PP)
+       })) : JP(PP)
```

#### 22. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1244-L1248` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L169-L170) · [Before (L1244-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1244-L1248)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new fx.m, this._howl = (0, Fx.countDecodesAs)(new Ux.Howl({
-           src: [...(0, Zx.w)(xx).src],
-           pool: 15
-         }), "sound"), this._howl.once("loaderror", (() => {
-           this._loadFailed = !0
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, SP(PP, (PP => {
+           this.closed ? PP.close() : (this.opened = PP, null !== this.size && PP.resize(this.size.width, this.size.height), null !== this.view && PP.show(this.view))
```

#### 23. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1251-L1315` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L173-L175) · [Before (L1251-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1251-L1315)

```diff
-       play() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const px = this._howl.play(bx.c);
-         xx && this._howl.loop(!0, px);
-         let gx = 1;
-         this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), px);
-         const Zx = {
-           stop: () => {
-             var xx;
-             return null === (xx = this.liveHowl()) || void 0 === xx || xx.stop(px), Zx
-           },
-           fade: (xx, gx, Px) => {
-             var Ux;
-             return null === (Ux = this.liveHowl()) || void 0 === Ux || Ux.fade(xx, gx, Px, px), Zx
-           },
-           rate: xx => {
- ... (49 more removed lines; see GitHub link above)
+       show(PP) {
+         var JP;
+         this.view = PP, null === (JP = this.opened) || void 0 === JP || JP.show(PP)
```

#### 24. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1317-L1318` → after: `L177-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L177-L182) · [Before (L1317-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1317-L1318)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+       resize(PP, JP) {
+         var RP;
+         this.size = {
+           width: PP,
+           height: JP
+         }, null === (RP = this.opened) || void 0 === RP || RP.resize(PP, JP)
```

#### 25. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1320-L1321` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L184-L186) · [Before (L1320-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1320-L1321)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       close() {
+         var PP;
+         this.closed = !0, null === (PP = this.opened) || void 0 === PP || PP.close(), this.opened = null
```

#### 26. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1323-L1325` → after: `L188-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L188-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L188-L197) · [Before (L1323-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1323-L1325)

```diff
-       unloadOnceIdle() {
-         (0, bx.e)(this._howl, (() => {
-           this._unloaded = !0
+     }
+     class lP {
+       constructor(PP) {
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(PP).then((PP => PP.ready)), SP(PP, (PP => {
+           if (this.closed) PP.close();
+           else {
+             this.opened = PP, null !== this.size && PP.resize(...this.size);
+             for (const [JP, RP] of this.cosmetics) PP.setCosmetic(JP, RP);
+             null !== this.armour && PP.setArmour(this.armour), this.still && PP.setStill(!0), this.parked && PP.setParked(!0)
+           }
```

#### 27. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1328-L1329` → after: `L200-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L200-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L200-L245) · [Before (L1328-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1328-L1329)

```diff
-       setGlobalVolume(xx) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", xx), this._howl.volume(xx)
+       get dev() {
+         return this.opened.dev
+       }
+       isReady() {
+         var PP, JP;
+         return null !== (PP = null === (JP = this.opened) || void 0 === JP ? void 0 : JP.isReady()) && void 0 !== PP && PP
+       }
+       setCosmetic(PP, JP) {
+         var RP;
+         this.cosmetics.set(PP, JP), null === (RP = this.opened) || void 0 === RP || RP.setCosmetic(PP, JP)
+       }
+       setNametag(PP) {
+         var JP;
+         null === (JP = this.opened) || void 0 === JP || JP.setNametag(PP)
+       }
+       playEmote(PP) {
+ ... (30 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1331-L1358` → after: `L247-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L247-L249) · [Before (L1331-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1331-L1358)

```diff
-       _setPannerAttr(xx) {
-         let {
-           id: px,
-           coneInnerAngle: gx = 360,
-           coneOuterAngle: Zx = 360,
-           coneOuterGain: Px = 0,
-           distanceModel: Ux = "inverse",
-           maxDistance: bx = 1e3,
-           panningModel: Fx = "HRTF",
-           refDistance: fx = wx.h,
-           rolloffFactor: zx = 1
-         } = xx;
-         const kx = this.liveHowl();
-         if (null === kx) return;
-         kx.pannerAttr({
-           coneOuterAngle: Zx
- ... (12 more removed lines; see GitHub link above)
+       close() {
+         var PP;
+         this.closed = !0, null === (PP = this.opened) || void 0 === PP || PP.close(), this.opened = null
```

#### 29. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1363-L1366` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L254) · [Before (L1363-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1363-L1366)

```diff
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Ix.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Nx.m.subscribe("appManagerUpdated|soundVolume", (xx => {
-           const px = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const gx of px) gx.setGlobalVolume(xx)
-         }))
+         this.host = null, this.makeDefault = null
```

#### 30. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1368-L1408` → after: `L256-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L256-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L256-L265) · [Before (L1368-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1368-L1408)

```diff
-       play(xx, px) {
-         var gx;
-         let Ux, bx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (gx = (0, ax.g)()) || void 0 === gx ? void 0 : gx.rM,
-           Fx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wx.d,
-           fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : wx.h,
-           kx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var Nx;
-         (0, ax.g)() ? Ux = !!Array.isArray(bx) || (0, zx.e)(bx) !== (null === (Nx = (0, ax.g)()) || void 0 === Nx ? void 0 : Nx.rM): Ux = !1;
-         const lx = (0, Zx.l)(xx),
-           cx = this.loadSound(Ux ? this.spatialSounds : this.stereoSounds, xx);
-         if (!Ux) {
-           const xx = cx.play(kx);
-           return xx.setRelativeVolume(px), xx
-         }
-         const vx = (0, ax.g)(),
-           dx = Array.isArray(bx) ? bx : vx.ZH.Qq(bx),
- ... (25 more removed lines; see GitHub link above)
+       setHost(PP) {
+         this.host = PP
+       }
+       setDefaultHost(PP) {
+         this.makeDefault = PP
+       }
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 31. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1410-L1412` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L267) · [Before (L1410-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1410-L1412)

```diff
-         return hx = cx.play(kx), hx.setRelativeVolume(px), hx.setPannerAttr({
-           refDistance: fx
-         }), hx.setPosition([dx[0], dx[1] + Px.f.hc * Px.f.playerEyeToHeightRatio, dx[2]]), !kx && (0, qx.h)() && (0, qx.f)(lx, xx, dx[0] - Yx[0], dx[2] - Yx[2]), hx
+         return this.host
```

#### 32. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1414-L1417` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L269-L270) · [Before (L1414-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1414-L1417)

```diff
-       preload(xx) {
-         const px = (0, Zx.r)(xx) ? [xx] : (0, Zx.z)(xx);
-         if (0 === px.length) throw new Error(`Invalid sound name ${xx} (no sound has it or starts with it)`);
-         for (const gx of px) this.loadSound(this.stereoSounds, gx)
+       openMob(PP) {
+         return new GP(this.current().openMob(PP))
```

#### 33. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1419-L1435` → after: `L272-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L272-L273) · [Before (L1419-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1419-L1435)

```diff
-       preloadAtIdle(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dx.d;
-         const gx = xx.filter((xx => !this.idlePreloads.has(xx)));
-         for (const Px of gx) this.idlePreloads.add(Px);
-         const Zx = this.idlePreloadGeneration;
-         (0, vx.b)(gx, {
-           ...px,
-           Fx: () => Zx !== this.idlePreloadGeneration,
-           fetchFile: xx => {
-             this.idlePreloads.delete(xx);
-             try {
-               return this.preload(xx), Promise.resolve()
-             } catch (px) {
-               return Promise.reject(px)
-             }
-           }
- ... (1 more removed lines; see GitHub link above)
+       openPet(PP) {
+         return new GP(this.current().openPet(PP))
```

#### 34. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1437-L1445` → after: `L275-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L275-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L275-L310) · [Before (L1437-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1437-L1445)

```diff
-       loadSound(xx, px) {
-         const gx = xx[px];
-         if (gx) return gx;
-         const Px = this.makeSound(xx, px);
-         for (const bx of null !== (Ux = (0, Zx.s)(px)) && void 0 !== Ux ? Ux : []) {
-           var Ux;
-           xx[bx] || this.makeSound(xx, bx)
-         }
-         return Px
+       openMobLineup(PP) {
+         return new GP(this.current().openMobLineup(PP))
+       }
+       client() {
+         return this.current().client
+       }
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
+       }
+       openCharacter(PP, JP) {
+         return new lP(this.current().openCharacter(PP, JP))
+       }
+     }
+   },
+   37184: (PP, JP, RP) => {
+     RP.d(JP, {
+ ... (20 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1447-L1450` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L312-L313) · [Before (L1447-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1447-L1450)

```diff
-       makeSound(xx, px) {
-         (0, dx.f)(px);
-         const gx = new Lx(px);
-         return gx.setGlobalVolume(lx.e.get("soundVolume")), xx[px] = gx, gx
+       openPet(PP) {
+         return this.mobScene.run((JP => JP.openPetPreview(PP)))
```

#### 36. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1452-L1453` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L315-L316) · [Before (L1452-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1452-L1453)

```diff
-       freeSoundsAfterGame() {
-         (0, Yx.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       openMobLineup(PP) {
+         return this.mobScene.run((JP => JP.openMobLineupPreview(PP)))
```

#### 37. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L1455-L1457` → after: `L318-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/251.js#L318-L319) · [Before (L1455-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/251.js#L1455-L1457)

```diff
-       freeSounds() {
-         for (const xx of [this.stereoSounds, this.spatialSounds])
-           for (const [px, gx] of Object.entries(xx)) !cx.d.has((0, Zx.l)(px)) && gx.loaded() && (gx.unloadOnceIdle(), delete xx[px])
+       openCharacter(PP, JP) {
+         return this.characterScene.run((RP => RP.openCharacterPreview(PP, JP)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/252.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/252.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f)

#### 1. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L4)

```diff
-   39770: (xx, px, gx) => {
+   39994: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L6)

```diff
-       default: () => gp
+       GiftOpening: () => SJ
```

#### 3. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L8-L12` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L8-L27) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L8-L12)

```diff
-     var Zx = gx(74);
-     const Px = "newPlayerDeal",
-       Ux = 36e5,
-       bx = [4, 12, 20, 20, 30];
-     const Fx = 12 * Ux;
+     var AP = RP(71),
+       fP = RP(1337),
+       sP = RP.n(fP),
+       SP = RP(1442),
+       GP = RP(16),
+       lP = RP(1826),
+       wP = RP(37190),
+       IP = RP(6166),
+       gP = RP(1784),
+       jP = RP(1706),
+       vP = RP(3825),
+       yP = RP(4400),
+       zP = RP(3816),
+       pP = RP(1357),
+       xP = RP(5290),
+       LP = RP(1536);
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L15` → after: `L30-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L30-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L30-L93) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L15)

```diff
-       return xx - Fx
+       let {
+         wrap: JP,
+         className: RP,
+         rootRef: AP,
+         bodyRef: fP,
+         lidRef: SP,
+         seamRef: GP
+       } = PP;
+       const lP = HP[JP];
+       return (0, LP.jsxs)("div", {
+         className: sP()("GiftBox", `GiftBoxWrap_${JP}`, RP),
+         ref: AP,
+         children: [(0, LP.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, LP.jsxs)("div", {
+           className: "GiftBoxBody",
+ ... (48 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L18-L20` → after: `L99-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L99-L109) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L18-L20)

```diff
-     function zx(xx, px, gx) {
-       const Zx = fx(gx);
-       return px >= Zx && px < gx && (null === xx.lastShownAt || xx.lastShownAt < Zx)
+     function hP(PP, JP) {
+       const [RP] = JP.cosmeticPacks;
+       return void 0 !== RP ? (0, TP.f)(RP) : JP.superDays > 0 ? PP("paymentHistory:superRankDays", {
+         count: JP.superDays
+       }) : JP.hyperDays > 0 ? PP("paymentHistory:hyperRankDays", {
+         count: JP.hyperDays
+       }) : void 0 !== JP.seasonPassLevel ? PP("paymentHistory:seasonPassLevel", {
+         level: JP.seasonPassLevel
+       }) : PP("paymentHistory:premiumCurrency", {
+         count: JP.premiumCurrency
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L23` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L112-L113) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L23)

```diff
-     function kx(xx, px) {
+     function aP(PP) {
+       var JP, RP;
```

#### 7. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L25-L31` → after: `L115-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L115-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L115-L120) · [Before (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L25-L31)

```diff
-         arrival: gx,
-         now: Zx,
-         endsAt: Px,
-         playedOnDevice: Fx
-       } = px;
-       return !(Zx >= Px || !Fx) && (!(!zx(xx, Zx, Px) && 0 !== xx.shownCount && null !== xx.lastShownAt) || "open" === gx && Zx - xx.lastShownAt >= (fx = xx.shownCount, bx[Math.min(Math.max(fx, 1), bx.length) - 1] * Ux));
-       var fx
+         t: AP
+       } = (0, SP.A)(), fP = (0, DP.e)(null !== (JP = PP.message) && void 0 !== JP ? JP : "");
+       return null === fP ? null : AP(fP.key, {
+         name: PP.recipientName,
+         tier: null !== (RP = PP.tierLabel) && void 0 !== RP ? RP : ""
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L63-L65` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L125-L126) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L63-L65)

```diff
-         shownView: px,
-         close: gx,
-         shownAt: Px
+         gift: JP,
+         shown: RP
```

#### 9. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L69-L86` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L130) · [Before (L69-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L69-L86)

```diff
-       } = (0, Xx.D)(), bx = (0, Bx.K)(), {
-         purchaseUnderWay: Fx,
-         notice: fx,
-         needsLogin: zx,
-         buyPack: kx
-       } = (0, Kx.g)("popup", (() => {
-         gx(!1)
-       })), sx = null === bx;
-       (0, Zx.useEffect)((() => {
-         sx && gx(!1)
-       }), [sx, gx]);
-       const ax = null !== bx && void 0 !== bx ? bx : px;
-       (0, Zx.useLayoutEffect)((() => {
-         Px.current = performance.now()
-       }), [Px]);
-       const wx = xx => {
- ... (2 more removed lines; see GitHub link above)
+       } = (0, SP.A)(), fP = aP(JP);
```

#### 10. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L88` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L132-L134) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L88)

```diff
-         className: "NewPlayerDealPopup",
+         className: sP()("GiftOpeningCard", {
+           GiftOpeningCardShown: RP
+         }),
```

#### 11. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L90-L91` → after: `L136-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L136-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L136-L140) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L90-L91)

```diff
-           className: "NewPlayerDealPopupTitle",
-           children: Ux("newPlayerDeal:title")
+           className: "GiftOpeningItem SmallTextBold",
+           children: hP(AP, JP.items)
+         }), null !== fP && (0, LP.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
+           children: fP
```

#### 12. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L93-L125` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L142-L143) · [Before (L93-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L93-L125)

```diff
-           className: "NewPlayerDealPopupSub",
-           children: Ux("newPlayerDeal:samePrice")
-         }), (0, Wx.jsx)(Jx.d, {
-           className: "NewPlayerDealClockBig",
-           endsAt: ax.endsAt,
-           children: (0, Wx.jsx)("span", {
-             className: "NewPlayerDealClockLimit",
-             children: Ux("newPlayerDeal:limit")
-           })
-         }), (0, Wx.jsx)(Jx.e, {
-           view: ax,
-           needsLogin: zx,
-           busy: Fx,
-           highlight: null,
-           lit: !0,
-           limitBelow: !1,
- ... (17 more removed lines; see GitHub link above)
+           className: "GiftOpeningFrom SmallTextLight",
+           children: JP.senderName
```

#### 13. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L132-L133` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L150) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L132-L133)

```diff
-         arm: px,
-         children: gx
+         gift: JP
```

#### 14. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L135-L137` → after: `L152-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L152-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L152-L156) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L135-L137)

```diff
-       return (0, Zx.useEffect)((() => {
-         (0, Bx.C)(!0)
-       }), []), (0, Bx.L)(px, "popup"), gx
+       const RP = aP(JP);
+       return null === RP ? null : (0, LP.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${RP}"`
+       })
```

#### 15. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L141-L143` → after: `L160-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L160-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L160-L216) · [Before (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L141-L143)

```diff
-       let px = null;
-       const gx = {
-         current: 1 / 0
+       let {
+         gift: JP,
+         preview: RP,
+         analyticsValue: AP,
+         onReplay: fP,
+         onClose: sP
+       } = PP;
+       const {
+         t: wP
+       } = (0, SP.A)(), {
+         gameState: IP
+       } = (0, GP.q)(["gameState"]), vP = !RP && JP.items.cosmeticPacks.length > 0 && !(0, GP.i)(IP);
+       return (0, LP.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [RP && (0, LP.jsxs)(gP.c, {
+           className: "GiftOpeningButton",
+ ... (41 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L145-L154` → after: `L218-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L218-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L218-L359) · [Before (L145-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L145-L154)

```diff
-       let Zx = () => {};
-       Yx.NotificationProvider.showCustomPopup({
-         body: Px => (Zx = Px, (0, Wx.jsx)(Ox, {
-           arm: xx.arm,
-           children: (0, Wx.jsx)(tx, {
-             shownView: xx,
-             close: xx => {
-               px ??= xx, Px()
-             },
-             shownAt: gx
+ 
+     function oP(PP, JP) {
+       return "sting" === PP ? OP[JP] : rP[PP]
+     }
+ 
+     function NP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         mP.d.play(oP(PP, JP), XP[PP]).rate(Math.pow(2, 2 * RP / 12))
+       } catch (AP) {
+         console.warn("[gift-opening] a sound failed to play", AP)
+       }
+     }
+     const cP = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class FP {
+       constructor(PP, JP) {
+ ... (126 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L156-L165` → after: `L361-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L361-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L361-L551) · [Before (L156-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L156-L165)

```diff
-         })),
-         middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
-         middleScreenPopupClassName: "NewPlayerDealPopupPanel",
-         dismiss: () => {
-           (0, Qx.h)(gx.current, performance.now()) || Zx()
-         },
-         unlockPointerKey: "NewPlayerDealPopup"
-       }).getResult().then((gx => {
-         (0, Bx.C)(!1), !1 !== px && "notificationTornDown" !== gx && (0, Bx.z)("new_player_deal.close", (0, Qx.b)(xx.arm, "popup"))
-       }))
+         })), GP.push({
+           opacity: 1,
+           transform: "translate(-50%, -50%) scale(1.3)"
+         }), this.animate(this.parts.seam, GP, {
+           duration: fP,
+           easing: "linear"
+         });
+         const lP = this.parts.box.querySelector(".GiftBoxCracks");
+         lP && this.animate(lP, [{
+           opacity: 0
+         }, {
+           opacity: 1
+         }], {
+           duration: fP,
+           easing: "steps(3, end)"
+         });
+ ... (175 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L167-L170` → after: `L553-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L553-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L553-L598) · [Before (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L167-L170)

```diff
-     const Mx = 2500,
-       Gx = 6e4;
-     const Sx = 500,
-       ux = 6e4;
+     var kP = RP(4568);
+     const qP = {
+       2: 500,
+       3: 1200
+     };
+     const eP = {
+       1: {
+         arriveMs: 450,
+         wobbles: [5, 9],
+         chargeMs: 500,
+         hitStopMs: 80,
+         revealAt: 700,
+         cardAt: 1050,
+         buttonsAt: 2400,
+         burstParticles: 50,
+         flashAlpha: .25,
+ ... (30 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L173-L179` → after: `L601-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L601-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L601-L620) · [Before (L173-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L173-L179)

```diff
-       const px = Date.now() + ux;
-       return new Promise((gx => {
-         const Zx = () => {
-           xx() ? (0, Lx.f)() || Yx.NotificationProvider.hasPopup() || (0, ox.j)() || (0, Bx.n)() || null !== wx.e.get("openEverythingMenuName") ? Date.now() > px ? gx(!1) : setTimeout(Zx, Sx) : gx(!0) : gx(!1)
-         };
-         Zx()
-       }))
+       const JP = eP[PP];
+       return {
+         ...JP,
+         burstAt: JP.chargeMs + JP.hitStopMs
+       }
+     }
+     const KP = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
+ 
+     function BP(PP, JP, RP) {
+       const AP = document.createElement("canvas"),
+         fP = Math.ceil(PP * JP);
+       AP.width = fP, AP.height = fP;
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L186-L187` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L624-L626) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L186-L187)

```diff
-       var gx;
-       return (null === (gx = Ex) || void 0 === gx ? void 0 : gx.accountId) === px && Ex.shownCount === xx.shownCount
+       return BP(16, JP, ((JP, RP) => {
+         JP.fillStyle = PP, JP.fillRect(.3 * RP, 0, .4 * RP, RP)
+       }))
```

#### 21. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L191-L220` → after: `L630-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L630-L632) · [Before (L191-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L191-L220)

```diff
-       return !!jx(px, gx) && (Ex = null, (0, Bx.t)(gx), Vx(xx), !0)
-     }
-     async function Ax(xx, px, gx, Zx) {
-       if (mx) return !1;
-       let Px;
-       mx = !0;
-       try {
-         Px = await async function(xx) {
-           const {
-             newPlayerDeal: px,
-             counted: gx
-           } = await (0, dx.postJsonWithMetricsCookiesAndJsonResponse)(`${vx.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: xx
-           }, {
-             retries: 1
-           });
- ... (14 more removed lines; see GitHub link above)
+       return BP(14, RP, ((RP, AP) => {
+         RP.fillStyle = JP, RP.fillRect(0, 0, AP, AP), RP.fillStyle = PP, RP.fillRect(0, 0, AP, .35 * AP)
+       }))
```

#### 22. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L224-L298` → after: `L635-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L635-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L635-L642) · [Before (L224-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L224-L298)

```diff
-     function pp(xx, px, gx, Px, Ux) {
-       var bx;
-       const {
-         gameState: Fx
-       } = (0, wx.p)(["gameState"]), ax = "landingPage" === Fx, {
-         pointing: Nx
-       } = (0, nx.j)(), lx = (0, Zx.useRef)(Nx);
-       lx.current = Nx;
-       const Ix = (0, Zx.useRef)(xx);
-       Ix.current = xx;
-       const vx = (0, Zx.useRef)(px);
-       vx.current = px;
-       const dx = (0, Zx.useRef)(gx);
-       dx.current = gx;
-       const [Yx, ox] = (0, Zx.useState)(null), Lx = (0, Zx.useRef)(0), Tx = (0, Zx.useRef)(0), Cx = (0, Zx.useRef)(!1), Hx = (0, Zx.useCallback)((xx => {
-         "open" === function(xx) {
- ... (59 more removed lines; see GitHub link above)
+     function MP(PP, JP) {
+       return BP(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, JP, ((JP, RP) => {
+         const AP = RP / 2;
+         JP.fillStyle = PP, JP.beginPath();
+         for (let PP = 0; PP < 10; PP++) {
+           const RP = PP % 2 === 0 ? AP : .45 * AP,
+             fP = -Math.PI / 2 + PP * Math.PI / 5;
+           JP.lineTo(AP + Math.cos(fP) * RP, AP + Math.sin(fP) * RP)
```

#### 23. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L300` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L644-L645) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L300)

```diff
-       }), [Yx, ex, Px])
+         JP.closePath(), JP.fill()
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L303-L392` → after: `L648-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L648-L652) · [Before (L303-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L303-L392)

```diff
-     function gp() {
-       const {
-         userContext: xx
-       } = (0, Cx.c)(), px = (0, Nx.usePurchasesAllowed)(), [gx, Ux] = (0, Zx.useState)(ex.m);
-       (0, Zx.useEffect)((() => (Ux((0, ex.m)()), (0, ex.o)(Ux))), []);
-       const bx = (0, Bx.e)(xx);
-       ! function(xx, px, gx) {
-         const [Ux, bx] = (0, Zx.useState)(0);
-         (0, Zx.useEffect)((() => {
-           if (!px || null === xx) return;
-           if (null !== gx) return void(0, Bx.B)(xx, (0, ex.g)());
-           if (null !== (0, Bx.j)(xx)) return;
-           let Zx, Ux = !1;
-           return (0, Ix.getBillingClient)().getOfferings(Px).then((px => {
-             let {
-               offering: gx
- ... (74 more removed lines; see GitHub link above)
+     function UP(PP, JP) {
+       return BP(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, JP, ((JP, RP) => {
+         const AP = JP.createRadialGradient(RP / 2, RP / 2, 0, RP / 2, RP / 2, RP / 2);
+         AP.addColorStop(0, "rgba(255,255,255,1)"), AP.addColorStop(.25, PP), AP.addColorStop(1, "rgba(0,0,0,0)"), JP.fillStyle = AP, JP.fillRect(0, 0, RP, RP)
+       }))
```

#### 25. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L394-L411` → after: `L654-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L654-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L654-L697) · [Before (L394-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L394-L411)

```diff
-   },
-   37028: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Nx,
-       e: () => Ix
-     });
-     gx(37036);
-     var Zx = gx(74),
-       Px = gx(1352),
-       Ux = gx.n(Px),
-       bx = gx(1429),
-       Fx = gx(1770),
-       fx = gx(4161),
-       zx = gx(1693),
-       kx = gx(3840),
-       sx = gx(4477),
- ... (2 more removed lines; see GitHub link above)
+     const tP = {
+       classic: PP => [QP("#e63946", PP), QP("#ffffff", PP), QP("#ffd166", PP), QP("#2a9d8f", PP), MP("#ffd166", PP, 14)],
+       blocks: PP => [CP("#6abe30", "#8a5a33", PP), CP("#8a5a33", "#6d4426", PP), CP("#9da3a6", "#7b8083", PP), CP("#7ff3f0", "#3fb7c0", PP)],
+       sweater: PP => [UP("#ffffff", PP, 18), UP("#dff3ff", PP, 12), MP("#ffffff", PP, 12)],
+       festive: PP => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((JP => function(PP, JP) {
+         return BP(26, JP, ((JP, RP) => {
+           JP.font = `${Math.round(.8*RP)}px sans-serif`, JP.textAlign = "center", JP.textBaseline = "middle", JP.fillText(PP, RP / 2, RP / 2 + .05 * RP)
+         }))
+       }(JP, PP)))
+     };
+     const bP = {
+       classic: {
+         gravity: 1e3,
+         speed: [380, 760],
+         lifeMs: [1e3, 1500],
+         drag: .35,
+ ... (28 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L414-L426` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L700-L701) · [Before (L414-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L414-L426)

```diff
-       let {
-         endsAt: px,
-         className: gx,
-         children: Zx
-       } = xx;
-       return (0, wx.jsxs)("span", {
-         className: Ux()("NewPlayerDealClock", gx),
-         children: [(0, wx.jsx)(zx.b, {
-           name: "hourglass"
-         }), (0, wx.jsx)(fx.g, {
-           toTime: px
-         }), Zx]
-       })
+       let [JP, RP] = PP;
+       return JP + Math.random() * (RP - JP)
```

#### 27. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L430-L490` → after: `L705-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L705-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L705-L765) · [Before (L430-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L430-L490)

```diff
-       let {
-         offered: px,
-         needsLogin: gx,
-         busy: Zx,
-         highlight: Px,
-         lit: fx,
-         onBuy: zx
-       } = xx;
-       const {
-         t: Nx
-       } = (0, bx.D)(), {
-         pack: lx
-       } = px, Ix = (0, sx.g)(px.package);
-       return (0, wx.jsxs)("div", {
-         className: Ux()("NewPlayerDealPack", {
-           NewPlayerDealPackHighlight: Px
- ... (45 more removed lines; see GitHub link above)
+       return PP[Math.floor(Math.random() * PP.length)]
+     }
+     class uP {
+       constructor(PP, JP) {
+         var RP, AP, fP;
+         this.canvas = PP, this.options = JP, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const JP = Math.min(PP - this.lastAt, 50);
+           this.lastAt = PP, this.spawnLingering(JP), this.step(JP), this.draw();
+           const RP = PP < this.embersUntil || PP < this.rainUntil;
+           this.frame = this.particles.length > 0 || RP ? requestAnimationFrame(this.cg) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = PP.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, JP.phone ? 1.5 : 2), this.sprites = (RP = JP.wrap, AP = KP[JP.tier], fP = this.scale, {
+           burst: tP[RP](fP),
+           spark: UP(AP, fP),
+           rain: [MP("#ffc83d", fP, 16), QP("#ffc83d", fP), QP("#fff1b8", fP)]
+         }), this.resize()
+       }
+ ... (45 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L492-L493` → after: `L767-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L767-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L767-L885) · [Before (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L492-L493)

```diff
-         })]
-       })
+         }
+       }
+       burst(PP, JP, RP, AP) {
+         const fP = bP[this.options.wrap];
+         for (let sP = 0; sP < this.count(RP); sP++) {
+           const RP = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             sP = VP(fP.speed);
+           this.add({
+             sprite: EP(this.sprites.burst),
+             x: PP + 30 * (Math.random() - .5),
+             y: JP,
+             vx: Math.cos(RP) * sP,
+             vy: Math.sin(RP) * sP,
+             gravity: fP.gravity,
+             drag: fP.drag,
+             spin: 14 * (Math.random() - .5),
+ ... (103 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L498-L504` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L896) · [Before (L498-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L498-L504)

```diff
-         view: px,
-         needsLogin: gx,
-         busy: Px,
-         highlight: Fx,
-         lit: fx = !1,
-         limitBelow: zx = !0,
-         onBuy: kx
+         request: JP
```

#### 30. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L508-L515` → after: `L900-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L900-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L900-L1121) · [Before (L508-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L508-L515)

```diff
-       } = (0, bx.D)();
-       return (0, wx.jsxs)("div", {
-         className: Ux()("NewPlayerDealPacks", px.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [px.packs.map(((xx, px) => (0, wx.jsxs)(Zx.Fragment, {
-           children: [px > 0 && (0, wx.jsx)("div", {
-             className: "NewPlayerDealDivider",
-             "aria-hidden": !0,
-             children: (0, wx.jsx)("i", {})
+       } = (0, SP.A)(), {
+         userContext: fP
+       } = (0, pP.e)(), {
+         gift: HP,
+         preview: DP
+       } = JP, {
+         isTouchScreen: TP
+       } = (0, GP.q)(["isTouchScreen"]), hP = function(PP) {
+         var JP;
+         const RP = kP.j.find((JP => JP.id === PP));
+         return null !== (JP = null === RP || void 0 === RP ? void 0 : RP.id) && void 0 !== JP ? JP : "classic"
+       }(HP.wrap), aP = (OP = HP.gems) >= qP[3] ? 3 : OP >= qP[2] ? 2 : 1;
+       var OP;
+       const rP = `${hP}:t${aP}`,
+         [XP] = (0, AP.useState)((() => function(PP, JP) {
+           const [RP] = PP.cosmeticPacks;
+ ... (206 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L517-L523` → after: `L1123-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1123-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L1123-L1132) · [Before (L517-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L517-L523)

```diff
-             offered: xx,
-             needsLogin: gx,
-             busy: Px,
-             highlight: Fx === xx.pack.packageId,
-             lit: fx,
-             onBuy: () => {
-               kx(xx)
+             gift: HP,
+             shown: "card" === NP || "done" === NP
+           }), "done" !== NP && (0, LP.jsx)("button", {
+             type: "button",
+             className: "GiftOpeningTap",
+             "data-pad-default-focus": !0,
+             "aria-label": RP("giftOpening:tapToOpen"),
+             onClick: () => {
+               var PP;
+               ("wait" !== NP || wJ) && (null === (PP = EP.current) || void 0 === PP || PP.tap())
```

#### 32. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L526-L532` → after: `L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L1149) · [Before (L526-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L526-L532)

```diff
-         }, xx.pack.packageId))), zx && (0, wx.jsx)("div", {
-           className: "NewPlayerDealUnder",
-           children: (0, wx.jsx)("span", {
-             className: "NewPlayerDealLimit",
-             children: sx("newPlayerDeal:limit")
-           })
-         })]
+         })
```

#### 33. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L536` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L1153) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L536)

```diff
-   37045: (xx, px, gx) => {
+   37190: (PP, JP, RP) => {
```

#### 34. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L539` → after: `L1181-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1181-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L1181-L1182) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L539)

```diff
-       g: () => ox
+       e: () => SP,
+       i: () => GP
```

#### 35. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L541-L559` → after: `L1184-L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1184-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L1184-L1185) · [Before (L541-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L541-L559)

```diff
-     gx(37036);
-     var Zx = gx(4244),
-       Px = gx(1812),
-       Ux = gx(4239),
-       bx = gx(4280),
-       Fx = gx(4306),
-       fx = gx(4259),
-       zx = gx(1429),
-       kx = gx(1648),
-       sx = gx(1369),
-       ax = gx(1770),
-       wx = gx(1693),
-       Nx = gx(3840),
-       lx = gx(4191),
-       Ix = gx(4137),
-       cx = gx(4144),
- ... (3 more removed lines; see GitHub link above)
+     var AP = RP(766),
+       fP = RP(3016);
```

#### 36. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L561-L565` → after: `L1187-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1187-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L1187-L1188) · [Before (L561-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L561-L565)

```diff
-     function qx(xx, px) {
-       null !== xx && (0, Ix.m)(xx) || ((0, Px.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${px.pack.packageId}`
-       }), null !== xx && (0, Ix.q)(xx), hx(px.pack.gems))
+     function sP(PP) {
+       return PP === (0, fP.h)().uC ? (0, fP.h)().gM : PP
```

#### 37. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L568-L576` → after: `L1191-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1191-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L1191-L1193) · [Before (L568-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L568-L576)

```diff
-     function hx(xx) {
-       kx.NotificationProvider.showCustomPopup({
-         body: px => (0, dx.jsx)(nx, {
-           gems: xx,
-           close: px
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
+     function SP(PP, JP) {
+       const RP = sP(JP);
+       return String(RP) === String(PP.gM) ? PP.gM : RP
```

#### 38. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L580-L603` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L1197) · [Before (L580-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L580-L603)

```diff
-       let {
-         gems: px,
-         close: gx
-       } = xx;
-       const {
-         t: Zx
-       } = (0, zx.D)();
-       return (0, dx.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, dx.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, dx.jsx)(wx.b, {
-             name: "circle-check"
-           }), (0, dx.jsx)(Nx.d, {
-             amount: px
-           }), (0, dx.jsx)("span", {
- ... (8 more removed lines; see GitHub link above)
+       return !(0, AP.J)(PP) && sP(PP) === (0, fP.h)().gM
```

#### 39. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L606-L651` → after: `L1201-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1201-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L1201-L1408) · [Before (L606-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L606-L651)

```diff
-     function ox(xx) {
-       let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const {
-         userContext: gx
-       } = (0, sx.c)(), Px = (xx, gx) => {
-         px(), (0, Ux.d)(xx, gx, {
-           newPlayerDeal: !0
-         })
-       }, {
-         purchaseUnderWay: Fx,
-         notice: zx,
-         buy: kx
-       } = (0, bx.b)(Px), ax = (0, fx.usePageBillingEligible)(gx), wx = (0, cx.m)(), Nx = null === wx ? !ax : wx.guest && !gx.isLoggedIn();
-       return {
-         purchaseUnderWay: Fx,
-         notice: zx,
- ... (30 more removed lines; see GitHub link above)
+     function wP() {
+       return (0, fP.h)().physics[lP][1]
+     }
+   },
+   4e4: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => YP
+     });
+     var AP = RP(40004),
+       fP = RP(898),
+       sP = RP(6921),
+       SP = RP(40009),
+       GP = RP(40015),
+       lP = RP(40080),
+       wP = RP(40022),
+       IP = RP(467),
+ ... (192 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L653-L654` → after: `L1410-L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1410-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L1410-L1445) · [Before (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L653-L654)

```diff
-             }(xx, gx, Ux)
-           })) : Nx ? Px(Ux.pack.packageId, null) : qx((0, Ix.e)(gx), Ux)
+             })) return hP
+         }
+         return DP = xP.play(IP), DP.setRelativeVolume(JP), DP.setPannerAttr({
+           refDistance: lP
+         }), DP.setPosition([HP[0], HP[1] + fP.d.nx * fP.d.playerEyeToHeightRatio, HP[2]]), !IP && (0, nP.g)() && (0, nP.e)(zP, PP, HP[0] - ZP[0], HP[2] - ZP[2]), DP
+       }
+       preload(PP) {
+         const JP = (0, AP.q)(PP) ? [PP] : (0, AP.y)(PP);
+         if (0 === JP.length) throw new Error(`Invalid sound name ${PP} (no sound has it or starts with it)`);
+         for (const RP of JP) this.loadSound(this.stereoSounds, RP)
+       }
+       preloadAtIdle(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HP.b;
+         const RP = PP.filter((PP => !this.idlePreloads.has(PP)));
+         for (const fP of RP) this.idlePreloads.add(fP);
+         const AP = this.idlePreloadGeneration;
+ ... (20 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L658-L659` → after: `L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/252.js#L1462) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/252.js#L658-L659)

```diff
-   },
-   37036: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/253.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/253.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db)

#### 1. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L4` → after: `L4-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L4-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/253.js#L4-L395) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/253.js#L4)

```diff
-   37048: (xx, px, gx) => {
+   39991: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => RJ
+     });
+     var AP = RP(71);
+     const fP = "newPlayerDeal",
+       sP = 36e5,
+       SP = [4, 12, 20, 20, 30];
+     const GP = 12 * sP;
+ 
+     function lP(PP) {
+       return PP - GP
+     }
+ 
+     function wP(PP, JP, RP) {
+       const AP = lP(RP);
+ ... (376 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L6` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/253.js#L397-L398) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/253.js#L6)

```diff
-       b: () => Zx
+       d: () => yP,
+       g: () => pP
```

#### 3. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8-L9` → after: `L400-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L400-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/253.js#L400-L659) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/253.js#L8-L9)

```diff
-     const Zx = 10
-   }
+     RP(37202);
+     var AP = RP(71),
+       fP = RP(1337),
+       sP = RP.n(fP),
+       SP = RP(1442),
+       GP = RP(1784),
+       lP = RP(4194),
+       wP = RP(1706),
+       IP = RP(3825),
+       gP = RP(4502),
+       jP = RP(2876),
+       vP = RP(1536);
+ 
+     function yP(PP) {
+       let {
+         endsAt: JP,
+ ... (244 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/254.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/254.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6)

#### 1. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/254.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/254.js#L2)

```diff
- export const ids = [253, 254];
+ export const ids = [254];
```

#### 2. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/254.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/254.js#L4)

```diff
-   39685: (xx, px, gx) => {
+   37218: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L6-L243` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/254.js#L6) · [Before (L6-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/254.js#L6-L243)

```diff
-       d: () => Ix,
-       f: () => wx,
-       h: () => lx
-     });
-     var Zx = gx(1352),
-       Px = gx.n(Zx),
-       Ux = gx(39709),
-       bx = gx(39707),
-       Fx = gx(39726),
-       fx = gx(1429),
-       zx = gx(39691),
-       kx = gx(39722),
-       sx = gx(1526);
- 
-     function ax(xx) {
-       let {
- ... (222 more removed lines; see GitHub link above)
+       e: () => AP
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/255.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/255.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c)

#### 1. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/255.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/255.js#L2)

```diff
- export const ids = [253, 255];
+ export const ids = [254, 255];
```

#### 2. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/255.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/255.js#L4)

```diff
-   45076: (xx, px, gx) => {
+   39909: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L9-L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/255.js#L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/255.js#L9-L10)

```diff
-     gx(45081);
-     var Zx = gx(1352),
+     var AP = RP(1337),
```

#### 4. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L12-L32` → after: `L12-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L12-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/255.js#L12-L23) · [Before (L12-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/255.js#L12-L32)

```diff
-       Ux = gx(1429),
-       bx = gx(39691),
-       Fx = gx(45067),
-       fx = gx(39722),
-       zx = gx(45085),
-       kx = gx(1526);
- 
-     function sx() {
-       const {
-         t: xx
-       } = (0, Ux.D)();
-       return (0, kx.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: xx("achievements:unverifiedHint"),
-         children: xx("achievements:unverified")
-       })
- ... (5 more removed lines; see GitHub link above)
+       sP = RP(4063),
+       SP = RP(39921),
+       GP = RP(39937),
+       lP = RP(1442),
+       wP = RP(39917),
+       IP = RP(39930),
+       gP = RP(1536);
+ 
+     function jP(PP) {
+       let {
+         achievementKey: JP,
+         unlockedAt: RP
```

#### 5. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L37-L70` → after: `L28-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L28-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/255.js#L28-L46) · [Before (L37-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/255.js#L37-L70)

```diff
-       } = (0, Ux.D)(), bx = Zx.code, Fx = (0, zx.g)(px);
-       return (0, kx.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, kx.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === Fx.length ? gx("achievements:creatorGamesEmpty") : gx("achievements:creatorGamesNotice")
-         }), Fx.map((xx => (0, kx.jsxs)("section", {
-           className: Px()("AchievementCreatorGame", {
-             Current: xx.current
-           }),
-           children: [(0, kx.jsxs)("div", {
-             className: "AchievementCreatorGameHeading",
-             children: [(0, kx.jsx)("span", {
-               className: "AchievementCreatorGameName",
-               children: xx.name
-             }), (0, kx.jsx)(sx, {}), (0, kx.jsx)("span", {
- ... (18 more removed lines; see GitHub link above)
+       } = (0, lP.A)(), GP = (0, sP.i)(JP), jP = SP.g.getDefinition(JP);
+       if (!GP || !jP) return null;
+       const vP = null === RP ? jP.title : `${jP.title}\n${AP("achievements:unlockedOn",{date:(0,IP.c)(fP.code,RP)})}`;
+       return (0, gP.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: vP,
+         children: (0, gP.jsx)(wP.b, {
+           scope: GP.scope,
+           id: GP.name,
+           locked: !1
+         })
+       })
+     }
+ 
+     function vP(PP) {
+       var JP;
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L74-L86` → after: `L50-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L50-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/255.js#L50-L157) · [Before (L74-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/255.js#L74-L86)

```diff
-       } = (0, Ux.D)();
-       return 0 === (0, zx.g)(px).length ? null : (0, kx.jsxs)("section", {
-         className: "AchievementCreatorGamesSection",
-         children: [(0, kx.jsx)("h3", {
-           className: "AchievementCreatorGamesSectionTitle",
-           children: gx("achievements:creatorGames")
-         }), (0, kx.jsx)(ax, {
-           snapshot: px
-         })]
-       })
-     }
- 
-     function Nx(xx) {
+       } = (0, lP.A)(), sP = null === RP.achKey ? null : SP.g.getDefinition(RP.achKey);
+       if (null !== RP.achKey && !sP) return null;
+       const GP = null !== RP.achKey ? (0, gP.jsx)(jP, {
+         achievementKey: RP.achKey,
+         unlockedAt: RP.achUnlockedAt
+       }) : (0, gP.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: fP("achievements:secretTitle"),
+         children: (0, gP.jsx)(yP, {
+           scope: RP.achScope
+         })
+       });
+       return AP ? (0, gP.jsx)("button", {
+         type: "button",
+         className: "RecentAchievementButton",
+         "aria-label": null !== (JP = null === sP || void 0 === sP ? void 0 : sP.title) && void 0 !== JP ? JP : fP("achievements:secretTitle"),
+ ... (92 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L93` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/255.js#L164-L166) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/255.js#L93)

```diff
-       } = (0, Ux.D)(), zx = null === px.unlockedAt;
+       } = (0, fP.A)();
+       if (!AP.d && 0 === RP.achShowcase.length) return null;
+       const gP = (0, AP.l)(null !== (JP = RP.achXp) && void 0 !== JP ? JP : 0);
```

#### 8. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L95-L120` → after: `L168-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L168-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/255.js#L168-L178) · [Before (L95-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/255.js#L95-L120)

```diff
-         className: Px()("AchievementRow", {
-           Locked: zx
-         }),
-         children: [(0, kx.jsx)(bx.e, {
-           className: "AchievementRowIcon",
-           scope: px.scope,
-           id: px.id,
-           locked: zx
-         }), (0, kx.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, kx.jsx)("span", {
-             className: "AchievementRowTitle",
-             children: px.title
-           }), (0, kx.jsx)("span", {
-             className: "AchievementRowDescription",
-             children: px.description
- ... (10 more removed lines; see GitHub link above)
+         className: "ProfileCardAchievements",
+         children: [AP.d && (0, IP.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, GP.Q)(lP, wP.code, gP),
+           style: {
+             color: (0, AP.h)(gP.level)
+           },
+           children: [(0, IP.jsx)(sP.b, {
+             name: "trophy"
+           }), lP("achievements:accountLevel", {
+             level: gP.level.toLocaleString(wP.code)
```

#### 9. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L126` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/255.js#L187) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/255.js#L126)

```diff
-   45048: (xx, px, gx) => {
+   39945: (PP, JP, RP) => {
```

#### 10. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L128-L160` → after: `L189-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L189-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/255.js#L189-L238) · [Before (L128-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/255.js#L128-L160)

```diff
-       b: () => fx,
-       c: () => Fx
-     });
-     var Zx = gx(39699),
-       Px = gx(1429),
-       Ux = gx(39722),
-       bx = gx(1526);
- 
-     function Fx(xx) {
-       return `AchievementDifficulty-${xx}`
-     }
- 
-     function fx(xx) {
-       let {
-         difficulty: px,
-         labelShown: gx = !0
- ... (17 more removed lines; see GitHub link above)
+       c: () => jP,
+       e: () => lP,
+       f: () => gP,
+       h: () => wP,
+       k: () => SP,
+       l: () => GP
+     });
+     var AP = RP(39921),
+       fP = RP(4067),
+       sP = RP(4063);
+ 
+     function SP(PP) {
+       return PP.achRecent.length > 0 || PP.achSets.some((PP => PP.achUnlocked > 0))
+     }
+ 
+     function GP(PP, JP) {
+ ... (34 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L163` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/255.js#L241) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/255.js#L163)

```diff
-   39691: (xx, px, gx) => {
+   37218: (PP, JP, RP) => {
```

#### 12. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L1077-L1078` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/255.js#L246) · [Before (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/255.js#L1077-L1078)

```diff
-   },
-   45081: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/256.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/256.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f)

#### 1. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L2)

```diff
- export const ids = [253, 256];
+ export const ids = [254, 256];
```

#### 2. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L4-L11` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L4-L10) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L4-L11)

```diff
-   54529: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       GameAchievementsPanel: () => Bx,
-       default: () => Hx
-     });
-     gx(39682);
-     var Zx = gx(74),
-       Px = gx(1352),
+   45535: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => vP,
+       e: () => gP
+     });
+     RP(45539);
+     var AP = RP(1337),
```

#### 3. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L13-L34` → after: `L12-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L12-L19) · [Before (L13-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L13-L34)

```diff
-       bx = gx(1333),
-       Fx = gx(39707),
-       fx = gx(45010),
-       zx = gx(1429),
-       kx = gx(45e3),
-       sx = gx(1770),
-       ax = gx(1693),
-       wx = gx(45019),
-       Nx = gx(45067),
-       lx = (gx(45081), gx(39699)),
-       Ix = gx(39691),
-       cx = gx(45048),
-       vx = gx(45059),
-       dx = gx(45074),
-       Yx = gx(39722),
-       qx = gx(1526);
- ... (6 more removed lines; see GitHub link above)
+       sP = RP(1442),
+       SP = RP(39917),
+       GP = RP(45524),
+       lP = RP(39930),
+       wP = RP(45545),
+       IP = RP(1536);
+ 
+     function gP() {
```

#### 4. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L37-L44` → after: `L22-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L22-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L22-L28) · [Before (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L37-L44)

```diff
-       } = (0, zx.D)(), Px = (0, Yx.m)(Zx, px);
-       return null !== Px && (0, qx.jsx)("span", {
-         className: Ux()("AchievementProgressNote", gx),
-         title: Zx("achievements:progressLimitDetail"),
-         children: Px
-       })
-     }
-     var nx = gx(45035);
+       } = (0, sP.A)();
+       return (0, IP.jsx)("span", {
+         className: "AchievementUnverifiedBadge",
+         title: PP("achievements:unverifiedHint"),
+         children: PP("achievements:unverified")
+       })
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L48-L49` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L32) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L48-L49)

```diff
-         view: px,
-         context: gx
+         snapshot: JP
```

#### 6. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L54-L56` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L37) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L54-L56)

```diff
-       } = (0, zx.D)(), bx = null === px.unlockedAt, Fx = (0, Yx.i)(Zx, px), fx = bx || px.toClaim ? (0, Yx.M)(Zx, Px.code, px.xp) : null, kx = gx.rarities.get(px.key), sx = (0, vx.m)(Zx, Px.code, px, Date.now()), wx = null === gx.claims && px.scope !== lx.hb ? Zx("achievements:cl … [truncated]
-         game: (0, Yx.r)(Zx, px.scope)
-       }) : Zx("achievements:toClaimTag");
+       } = (0, sP.A)(), SP = AP.code, GP = (0, wP.e)(JP);
```

#### 7. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L58` → after: `L39-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L39-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L39-L95) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L58)

```diff
-         className: Ux()("AchievementRow", (0, cx.c)(px.difficulty), {
+         className: "AchievementCreatorGames",
+         children: [(0, IP.jsx)("p", {
+           className: "AchievementCreatorGamesNotice",
+           children: 0 === GP.length ? RP("achievements:creatorGamesEmpty") : RP("achievements:creatorGamesNotice")
+         }), GP.map((PP => (0, IP.jsxs)("section", {
+           className: fP()("AchievementCreatorGame", {
+             Current: PP.current
+           }),
+           children: [(0, IP.jsxs)("div", {
+             className: "AchievementCreatorGameHeading",
+             children: [(0, IP.jsx)("span", {
+               className: "AchievementCreatorGameName",
+               children: PP.name
+             }), (0, IP.jsx)(gP, {}), (0, IP.jsx)("span", {
+               className: "AchievementCreatorGameCount",
+               children: null === PP.total ? RP("achievements:creatorUnlockedCount", {
+ ... (41 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L61` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L98) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L61)

```diff
-         children: [(0, qx.jsx)(Ix.e, {
+         children: [(0, IP.jsx)(SP.b, {
```

#### 9. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L65-L66` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L102) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L65-L66)

```diff
-           locked: bx,
-           hidden: px.hidden
+           locked: wP
```

#### 10. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L69-L84` → after: `L105-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L105-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L105-L108) · [Before (L69-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L69-L84)

```diff
-           children: [(0, qx.jsxs)("div", {
-             className: "AchievementRowHeading",
-             children: [(0, qx.jsxs)("span", {
-               className: "AchievementRowTitle",
-               children: [(0, Yx.B)(Zx, px), px.tier && (0, qx.jsx)("span", {
-                 className: "AchievementRowTier",
-                 title: (0, Yx.u)(Zx, px.tier),
-                 children: `${(0,nx.D)(px.tier.index)}/${(0,nx.D)(px.tier.count)}`
-               })]
-             }), null !== fx && (0, qx.jsx)("span", {
-               className: "AchievementRowXp",
-               children: fx
-             }), (0, qx.jsx)(cx.b, {
-               difficulty: px.difficulty
-             })]
-           }), Fx && (0, qx.jsx)("span", {
+           children: [(0, IP.jsx)("span", {
+             className: "AchievementRowTitle",
+             children: JP.title
+           }), (0, IP.jsx)("span", {
```

#### 11. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L86-L88` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L110) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L86-L88)

```diff
-             children: Fx
-           }), (0, qx.jsx)(hx, {
-             view: px
+             children: JP.description
```

#### 12. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L94` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L116) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L94)

```diff
-             }), !bx && (0, qx.jsx)("span", {
+             }), null !== JP.unlockedAt && (0, IP.jsx)("span", {
```

#### 13. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L120` → after: `L142-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L142-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L142-L313) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L120)

```diff
-         secrets: px
+         difficulty: JP,
+         labelShown: RP = !0
+       } = PP;
+       const {
+         t: lP
+       } = (0, fP.A)(), wP = AP.i.indexOf(JP) + 1;
+       return (0, SP.jsxs)("span", {
+         className: `AchievementDifficultyPips ${GP(JP)}`,
+         children: [(0, SP.jsx)("span", {
+           className: "AchievementDifficultyPipRow",
+           "aria-hidden": !0,
+           children: AP.i.map(((PP, JP) => (0, SP.jsx)("span", {
+             className: JP < wP ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
+           }, PP)))
+         }), (0, SP.jsx)("span", {
+           className: RP ? "AchievementDifficultyLabel" : "VisuallyHidden",
+ ... (156 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L125` → after: `L318-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L318-L321) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L125)

```diff
-       } = (0, zx.D)();
+       } = (0, sP.A)(), wP = GP("achievements:progress", {
+         value: JP.toLocaleString(lP.code),
+         target: RP.toLocaleString(lP.code)
+       });
```

#### 15. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L127-L139` → after: `L323-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L323-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L323-L572) · [Before (L127-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L127-L139)

```diff
-         className: "AchievementRow Locked AchievementSecretsRow",
-         children: [(0, qx.jsx)(Ix.e, {
-           className: "AchievementRowIcon",
-           scope: px[0].scope,
-           id: px[0].id,
-           locked: !0,
-           hidden: !0
-         }), (0, qx.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, qx.jsx)("span", {
-             className: "AchievementRowTitle",
-             children: 1 === px.length ? gx("achievements:secretCountOne") : gx("achievements:secretCountMany", {
-               count: px.length.toLocaleString(Zx.code)
+         className: fP()("AchievementProgress", {
+           Compact: AP
+         }),
+         children: [(0, SP.jsx)("div", {
+           className: "AchievementProgressBar",
+           role: "progressbar",
+           "aria-valuemin": 0,
+           "aria-valuemax": RP,
+           "aria-valuenow": JP,
+           "aria-valuetext": wP,
+           children: (0, SP.jsx)("div", {
+             className: "AchievementProgressBarFill",
+             style: {
+               width: `${Math.min(100,100*JP/RP)}%`
+             }
+           })
+ ... (234 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L141-L149` → after: `L574-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L574-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L574-L583) · [Before (L141-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L141-L149)

```diff
-           }), (0, nx.m)(px).map((xx => {
-             let [px, Px] = xx;
-             return (0, qx.jsx)("span", {
-               className: "AchievementRowDescription",
-               children: 1 === Px ? gx("achievements:secretHint", {
-                 hint: px
-               }) : gx("achievements:secretHintShared", {
-                 hint: px,
-                 count: Px.toLocaleString(Zx.code)
+           }), (0, WP.jsxs)("div", {
+             className: "NotificationToastText",
+             title: null !== DP && void 0 !== DP ? DP : void 0,
+             children: [(0, WP.jsx)("div", {
+               className: "NotificationToastName",
+               children: zP
+             }), [pP, xP].map(((PP, JP) => PP && (0, WP.jsx)("div", {
+               className: "NotificationToastStatus",
+               children: (0, WP.jsx)("span", {
+                 children: PP
```

#### 17. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L151-L248` → after: `L585-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L585-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L585-L599) · [Before (L151-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L151-L248)

```diff
-             }, px)
-           }))]
-         })]
-       })
-     }
-     var Tx = gx(39735);
-     const Cx = 6;
- 
-     function Hx(xx) {
-       var px;
-       let {
-         gameNameWithVariation: gx,
-         inEventPanel: Zx
-       } = xx;
-       const Px = function(xx) {
-           var px;
- ... (82 more removed lines; see GitHub link above)
+             }, JP)))]
+           }), (0, WP.jsx)(HP.e, {
+             action: gP ? {
+               label: SP("achievements:toastShow"),
+               answersToY: !0,
+               analyticsClick: {
+                 id: "achievements.toast_show",
+                 value: "click"
+               },
+               onClick: () => {
+                 NP(RP), sP()
+               }
+             } : null,
+             showKeys: fP,
+             hide: sP
```

#### 18. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L251` → after: `L602-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L602-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L602-L715) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L251)

```diff
-       })
+       },
+       isClaimable: PP => oP(PP, SP.achievementClientState.getSnapshot()),
+       show: NP
+     });
+     const FP = new class {
+       constructor(PP) {
+         this.options = PP, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
+       }
+       attach(PP) {
+         const JP = [PP.onUnlock((PP => {
+           this.push(PP)
+         })), PP.onBackfill((PP => {
+           this.pushBackfill(PP)
+         })), PP.onClaimed((PP => {
+           this.pushClaimed(PP)
+         })), PP.subscribe((() => {
+ ... (98 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L254` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L718) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L254)

```diff
-   37048: (xx, px, gx) => {
+   45476: (PP, JP, RP) => {
```

#### 20. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L256` → after: `L720-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L720-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L720-L1080) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L256)

```diff
-       b: () => Zx
+       c: () => gP,
+       d: () => wP,
+       g: () => vP
+     });
+     var AP = RP(71),
+       fP = RP(45433);
+ 
+     function sP(PP) {
+       let {
+         achRarities: JP
+       } = PP;
+       return new Map(Object.entries(JP).map((PP => {
+         let [JP, {
+           achPercent: RP,
+           achTier: AP
+         }] = PP;
+ ... (345 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L259` → after: `L1083-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/256.js#L1083-L1084) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/256.js#L259)

```diff
-   }
+   },
+   45539: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/257.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/257.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558)

#### 1. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L2)

```diff
- export const ids = [257, 652];
+ export const ids = [254, 257];
```

#### 2. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L4)

```diff
-   56532: (xx, px, gx) => {
+   55252: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L6)

```diff
-       CharacterCustomisationUI: () => zp
+       GameAchievementsPanel: () => mP,
+       default: () => WP
```

#### 4. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L8-L14` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L9-L11) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L8-L14)

```diff
-     var Zx = gx(74),
-       Px = gx(3618),
-       Ux = gx(5566),
-       bx = gx(5539),
-       Fx = gx(1369),
-       fx = gx(1376),
-       zx = gx(1352),
+     RP(39906);
+     var AP = RP(71),
+       fP = RP(1337),
```

#### 5. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L16-L135` → after: `L13-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L13-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L13-L28) · [Before (L16-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L16-L135)

```diff
-       sx = gx(792),
-       ax = gx(734),
-       wx = gx(730),
-       Nx = gx(1429),
-       lx = gx(2935),
-       Ix = gx(1887),
-       cx = gx(4117),
-       vx = gx(4121),
-       dx = gx(2942),
-       Yx = gx(4415),
-       qx = gx(2473),
-       hx = gx(1770),
-       nx = gx(2861),
-       ox = gx(3795),
-       Lx = gx(24),
-       Tx = gx(4197),
- ... (104 more removed lines; see GitHub link above)
+       SP = RP(1316),
+       GP = RP(39921),
+       lP = RP(45458),
+       wP = RP(1442),
+       IP = RP(45442),
+       gP = RP(1784),
+       jP = RP(1706),
+       vP = RP(45476),
+       yP = RP(45524),
+       zP = (RP(45539), RP(4067)),
+       pP = RP(39917),
+       xP = RP(45504),
+       LP = RP(45518),
+       HP = RP(45527),
+       ZP = RP(39930),
+       nP = RP(1536);
```

#### 6. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L139-L142` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L32-L33) · [Before (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L139-L142)

```diff
-         wornOutfit: px,
-         onApply: gx,
-         onOverwrite: Px,
-         onDelete: Ux
+         view: JP,
+         className: RP
```

#### 7. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L146-L244` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L37-L41) · [Before (L146-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L146-L244)

```diff
-       } = (0, Nx.D)(), {
-         accountId: fx,
-         data: zx
-       } = (0, Tx.g)(Xx, !1), {
-         userContext: sx
-       } = (0, Fx.c)();
- 
-       function ax(xx) {
-         var gx;
-         return (0, vx.b)(null !== (gx = Xx.getState().data) && void 0 !== gx ? gx : [], px, xx) ? (Hx.f.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }), !1) : (Xx.save(xx, px), !0)
-       }
-       return (0, Zx.useEffect)((() => {
-         Xx.ensureLoaded()
-       }), []), null === zx || fx !== sx.whamm ? null : (0, ix.jsxs)("div", {
- ... (83 more removed lines; see GitHub link above)
+       } = (0, wP.A)(), fP = (0, ZP.s)(AP, JP);
+       return null !== fP && (0, nP.jsx)("span", {
+         className: sP()("AchievementProgressNote", RP),
+         title: AP("achievements:progressLimitDetail"),
+         children: fP
```

#### 8. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L250-L255` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L48-L49) · [Before (L250-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L250-L255)

```diff
-         RP: px,
-         AP: gx,
-         missingRanks: Zx,
-         playerRanks: Px,
-         canBuy: Ux,
-         closePopup: bx
+         view: JP,
+         context: RP
```

#### 9. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L258-L320` → after: `L52-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L52-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L52-L114) · [Before (L258-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L258-L320)

```diff
-         t: Fx
-       } = (0, Nx.D)(), fx = (0, ox.u)(Date.now()), zx = wx.m.find((xx => Px.includes(xx.rank))), kx = Fx((void 0 === zx ? fx : (0, ox.n)(zx.id)).nameKey), {
-         title: sx,
-         subtitle: lx,
-         textOpts: Ix,
-         soldRankUnlocks: cx
-       } = function(xx, px, gx, Zx) {
-         const Px = xx.find((xx => !(0, wx.g)(wx.m, xx)));
-         if (void 0 === Px) return {
-           title: gx.unlockWithKey,
-           soldRankUnlocks: !0
-         };
-         if ("youtuber" === Px) return {
-           title: "homePage:youtuberCape",
-           subtitle: "homePage:youtuberCapeHow",
-           textOpts: {
- ... (47 more removed lines; see GitHub link above)
+         t: AP,
+         selectedLanguage: fP
+       } = (0, wP.A)(), SP = null === JP.unlockedAt, GP = (0, ZP.l)(AP, JP), lP = SP || JP.toClaim ? (0, ZP.P)(AP, fP.code, JP.xp) : null, IP = RP.rarities.get(JP.key), gP = (0, LP.g)(AP, fP.code, JP, Date.now()), vP = null === RP.claims && JP.scope !== zP.nb ? AP("achievements:cl … [truncated]
+         game: (0, ZP.A)(AP, JP.scope)
+       }) : AP("achievements:toClaimTag");
+       return (0, nP.jsxs)("div", {
+         className: sP()("AchievementRow", (0, xP.e)(JP.difficulty), {
+           Locked: SP
+         }),
+         children: [(0, nP.jsx)(pP.b, {
+           className: "AchievementRowIcon",
+           scope: JP.scope,
+           id: JP.id,
+           locked: SP,
+           hidden: JP.hidden
+         }), (0, nP.jsxs)("div", {
+ ... (47 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L348` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L120) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L348)

```diff
-         gets: px
+         secrets: JP
```

#### 11. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L351-L371` → after: `L123-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L123-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L123-L153) · [Before (L351-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L351-L371)

```diff
-         t: gx
-       } = (0, Nx.D)();
-       return (0, ix.jsx)("div", {
-         className: "CharCustomisationGetTriedOn",
-         children: px.map((xx => {
-           let {
-             kind: px,
-             pack: Zx
-           } = xx;
-           return (0, ix.jsxs)(hx.p, {
-             className: "CharCustomisationGetPiece",
-             onClick: () => {
-               (0, Qx.j)(Zx, "triedOnGet")
-             },
-             children: [(0, ix.jsx)(tx.b, {
-               name: "store"
- ... (5 more removed lines; see GitHub link above)
+         t: RP,
+         selectedLanguage: AP
+       } = (0, wP.A)();
+       return (0, nP.jsxs)("div", {
+         className: "AchievementRow Locked AchievementSecretsRow",
+         children: [(0, nP.jsx)(pP.b, {
+           className: "AchievementRowIcon",
+           scope: JP[0].scope,
+           id: JP[0].id,
+           locked: !0,
+           hidden: !0
+         }), (0, nP.jsxs)("div", {
+           className: "AchievementRowBody",
+           children: [(0, nP.jsx)("span", {
+             className: "AchievementRowTitle",
+             children: 1 === JP.length ? RP("achievements:secretCountOne") : RP("achievements:secretCountMany", {
+ ... (15 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L374-L384` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L156-L157) · [Before (L374-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L374-L384)

```diff
-     var Pp = gx(4098);
- 
-     function Up(xx) {
-       let {
-         locked: px,
-         children: gx
-       } = xx;
-       return px ? (0, ix.jsx)(bp, {
-         children: gx
-       }) : gx
-     }
+     var YP = RP(39941);
+     const iP = 6;
```

#### 13. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L389` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L162-L163) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L389)

```diff
-         children: gx
+         gameNameWithVariation: RP,
+         inEventPanel: AP
```

#### 14. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L391-L398` → after: `L165-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L165-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L165-L170) · [Before (L391-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L391-L398)

```diff
-       const {
-         t: Zx
-       } = (0, Nx.D)(), {
-         userContext: Px
-       } = (0, Fx.c)(), Ux = null !== (px = Px.dailyDrop) && void 0 !== px && px.hidden ? Zx("dailyDrop:lockedFromHidden") : Zx("dailyDrop:lockedFrom");
-       return (0, ix.jsx)(Gx.h, {
-         tooltipInner: (0, ix.jsx)(ix.Fragment, {
-           children: Ux
+       const fP = function(PP) {
+           var JP;
+           return null !== (JP = GP.g.getAchievementSetsForGame((0, SP.f)(PP, !0))[0]) && void 0 !== JP ? JP : null
+         }(RP),
+         sP = (0, YP.f)(fP && {
+           achScope: fP.scope
```

#### 15. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L400-L401` → after: `L172-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L172-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L172-L177) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L400-L401)

```diff
-         children: gx
-       })
+         wP = "loaded" === sP.status ? sP.response : null;
+       return fP && null !== (null === wP || void 0 === wP ? void 0 : wP.achView) && (0, lP.h)(null !== (JP = null === wP || void 0 === wP ? void 0 : wP.achReleasedScopes) && void 0 !== JP ? JP : lP.e.releasedSets, fP.scope) ? (0, nP.jsx)(mP, {
+         set: fP,
+         response: wP,
+         inEventPanel: AP
+       }) : null
```

#### 16. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L406-L409` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L182-L184) · [Before (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L406-L409)

```diff
-         pack: px,
-         ownedPacks: gx,
-         showStoreLink: Zx = !1,
-         children: Px
+         set: JP,
+         response: RP,
+         inEventPanel: fP
```

#### 17. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L412-L416` → after: `L187-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L187-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L187-L212) · [Before (L412-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L412-L416)

```diff
-         t: Ux
-       } = (0, Nx.D)(), bx = Dx.c[px].purchasable && !gx.includes(px) && Dx.n.includes(px), Fx = Qx.l[px];
-       return (0, ix.jsxs)("div", {
-         className: kx()("CosmeticPackGroup", {
-           CosmeticPackGroupLocked: bx
+         t: SP,
+         selectedLanguage: GP
+       } = (0, wP.A)(), [zP, pP] = (0, AP.useState)(!1), xP = (0, AP.useMemo)((() => function(PP) {
+         var JP, RP, AP, fP, sP, SP, GP, wP;
+         return (0, IP.c)({
+           hasRecord: null !== PP,
+           releasedScopes: null !== (JP = null === PP || void 0 === PP ? void 0 : PP.achReleasedScopes) && void 0 !== JP ? JP : lP.e.releasedSets,
+           scopes: [],
+           rewardScopes: [],
+           unlocks: null !== (RP = null === PP || void 0 === PP || null === (AP = PP.achOwnSet) || void 0 === AP ? void 0 : AP.achUnlocks) && void 0 !== RP ? RP : {},
+           claims: null !== (fP = null === PP || void 0 === PP || null === (sP = PP.achOwnSet) || void 0 === sP ? void 0 : sP.achClaims) && void 0 !== fP ? fP : {},
+           counters: null !== (SP = null === PP || void 0 === PP || null === (GP = PP.achOwnSet) || void 0 === GP ? void 0 : GP.achCounters) && void 0 !== SP ? SP : {},
+           showcase: null !== (wP = null === PP || void 0 === PP ? void 0 : PP.achView.achShowcase) && void 0 !== wP ? wP : [],
+           creatorGames: [],
+           creatorSet: null,
+           companions: {}
+ ... (10 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L418-L427` → after: `L214-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L214-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L214-L230) · [Before (L418-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L418-L427)

```diff
-         children: [Fx && (0, ix.jsx)(Fx, {}), (0, ix.jsxs)("div", {
-           className: "CosmeticPackGroupLabel",
-           children: [(0, ix.jsx)("span", {
-             className: "CosmeticPackGroupLabelName",
-             children: (0, pp.g)(px)
-           }), (bx || Zx) && (0, ix.jsxs)(hx.D, {
-             onClick: () => {
-               bx ? (0, Qx.j)(px) : (0, nx.p)({
-                 mode: "self",
-                 source: "characterCustomisation"
+         children: (0, nP.jsxs)("div", {
+           className: "GameAchievementsPanelCard",
+           children: [(0, nP.jsxs)("div", {
+             className: "GameAchievementsPanelHeader",
+             children: [(0, nP.jsxs)("h2", {
+               className: "GameAchievementsPanelTitle",
+               children: [(0, nP.jsx)(jP.b, {
+                 name: "trophy"
+               }), SP("achievements:tab")]
+             }), null !== RP && DP.total > 0 && (0, nP.jsx)(yP.b, {
+               value: DP.unlocked,
+               target: DP.total,
+               compact: !0
+             }), null === RP && DP.total > 0 && (0, nP.jsx)("span", {
+               className: "GameAchievementsPanelCount",
+               children: SP("achievements:gameToEarn", {
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L991-L1039` → after: `L234-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L234-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L234-L239) · [Before (L991-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L991-L1039)

```diff
-             className: "CharCustomisationPreviewColumn",
-             children: [wp ? (0, ix.jsx)("div", {
-               className: "CharCustomisationPreview CharCustomisationPreviewFallback",
-               children: (0, ix.jsx)(Sx.c, {
-                 cosmetics: {
-                   ...kp.current,
-                   ...ex
-                 }
-               })
-             }) : (0, ix.jsx)(yx.CharacterPreview, {
-               ref: ap,
-               forcedCosmetics: ex,
-               dk: bp.id,
-               emotePlaySeq: bp.seq,
-               nametag: Bp,
-               onReady: () => {
- ... (33 more removed lines; see GitHub link above)
+             className: "GameAchievementsPanelList",
+             children: [(zP ? HP : HP.slice(0, iP)).map((PP => (0, nP.jsx)(hP, {
+               view: PP,
+               context: YP
+             }, PP.key))), zP && ZP.length > 0 && (0, nP.jsx)(aP, {
+               secrets: ZP
```

#### 20. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L1074-L1076` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L251) · [Before (L1074-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L1074-L1076)

```diff
-       } catch (Ux) {
-         console.warn("Failed to log the character preview's failure", Ux)
-       }
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L1289` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L254) · [Before (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L1289)

```diff
-   37055: (xx, px, gx) => {
+   37218: (PP, JP, RP) => {
```

#### 22. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L1291` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L256) · [Before (L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L1291)

```diff
-       c: () => bx
+       e: () => AP
```

#### 23. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L1293-L1335` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/257.js#L258) · [Before (L1293-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/257.js#L1293-L1335)

```diff
-     var Zx = gx(2406),
-       Px = gx(1834);
-     const Ux = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
-       }
-       save(xx, px) {
-         xx !== this.userContext && this.sendHeld(), this.userContext = xx;
-         for (const [Zx, Px] of px) this.pending.set(Zx, Px);
-         if (null !== this.timer) return;
-         const gx = this.lastSentAt + 1100 - Date.now();
-         gx <= 0 ? this.send(xx) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), gx), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
- ... (27 more removed lines; see GitHub link above)
+     const AP = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/258.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/258.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d)

#### 1. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L2)

```diff
- export const ids = [258];
+ export const ids = [258, 654];
```

#### 2. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L4-L8)

```diff
-   37102: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Fx,
-       e: () => Ux,
-       f: () => Px
+   57163: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       CharacterCustomisationUI: () => xJ
```

#### 3. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L10` → after: `L8-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L8-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L8-L131) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L10)

```diff
-     let Zx = "/";
+     var AP = RP(71),
+       fP = RP(3609),
+       sP = RP(5666),
+       SP = RP(5632),
+       GP = RP(1357),
+       lP = RP(1364),
+       wP = RP(1337),
+       IP = RP.n(wP),
+       gP = RP(795),
+       jP = RP(752),
+       vP = RP(741),
+       yP = RP(445),
+       zP = RP(1442),
+       pP = RP(2951),
+       xP = RP(1918),
+       LP = RP(4154),
+ ... (108 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13` → after: `L134-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L134-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L134-L226) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L13)

```diff
-       Zx = xx
+       let {
+         wornOutfit: JP,
+         onApply: RP
+       } = PP;
+       const {
+         t: fP
+       } = (0, zP.A)(), {
+         accountId: sP,
+         data: SP
+       } = (0, NP.j)(eP, !1), {
+         userContext: lP
+       } = (0, GP.e)();
+ 
+       function wP(PP) {
+         var RP;
+         (0, HP.d)(null !== (RP = eP.getState().data) && void 0 !== RP ? RP : [], JP, PP) ? FP.i.showMessage({
+ ... (77 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L17` → after: `L233-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L233-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L233-L237) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L17)

```diff
-       return Zx
+       (0, MP.o)({
+         mode: "self",
+         source: "characterCustomisation",
+         openItem: "superRank"
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L19-L38` → after: `L239-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L239-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L239-L285) · [Before (L19-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L19-L38)

```diff
-     let bx = !1;
-     async function Fx(xx, px) {
-       if (!bx) {
-         bx = !0;
-         try {
-           const [{
-             reloadBloxd: Zx
-           }, {
-             NotificationProvider: Px
-           }] = await Promise.all([Promise.resolve().then((() => gx(2157))), Promise.resolve().then((() => gx(1648)))]);
-           if (!xx || !0 === await Px.showPromptPopup({
-               title: "Unsaved changes",
-               subtitle: "Exit and lose your unsaved changes?",
-               confirmText: "Exit",
-               destructive: !0,
-               cancelText: "Cancel",
- ... (4 more removed lines; see GitHub link above)
+ 
+     function tP(PP) {
+       let {
+         YA: JP,
+         iA: RP,
+         missingRanks: AP,
+         playerRanks: fP,
+         canBuy: sP,
+         closePopup: SP
+       } = PP;
+       const {
+         t: GP
+       } = (0, zP.A)(), lP = (0, TP.r)(Date.now()), wP = vP.n.find((PP => fP.includes(PP.rank))), IP = GP((void 0 === wP ? lP : (0, TP.l)(wP.id)).nameKey), {
+         title: gP,
+         subtitle: yP,
+         textOpts: pP,
+ ... (31 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L40-L41` → after: `L287-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L287-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L287-L313) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L40-L41)

```diff
-         bx = !1
-       }
+       }(AP, fP, lP, IP), LP = sP && xP;
+       return (0, KP.jsx)(CP.j, {
+         className: "RankLockedCosmeticPopup",
+         title: gP,
+         subtitle: yP,
+         textOpts: pP,
+         confirm: LP ? {
+           text: "general:getItNow",
+           onClick: () => {
+             SP(), UP()
+           }
+         } : {
+           text: "general:ok",
+           onClick: SP
+         },
+         cancel: LP ? {
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L43-L54` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L315-L316) · [Before (L43-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L43-L54)

```diff
-   },
-   44844: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => kx,
-       h: () => bx,
-       j: () => fx,
-       m: () => Ux,
-       o: () => Fx,
-       s: () => zx
-     });
-     let Zx = null,
-       Px = null;
+     var bP = RP(37227),
+       VP = RP(4127);
```

#### 9. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L57-L59` → after: `L319-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L319-L320) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L57-L59)

```diff
-       return Zx = xx, Px = null, Fx(px), () => {
-         Zx === xx && (Zx = null, Px = null)
-       }
+       const RP = (0, pP.j)(PP, JP);
+       return void 0 === (null === RP || void 0 === RP ? void 0 : RP.colourGroup) ? null : `${RP.cosmeticPack}_${PP}_${RP.colourGroup}`
```

#### 10. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L62-L64` → after: `L323-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L323-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L323-L328) · [Before (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L62-L64)

```diff
-     function bx() {
-       return null === Px ? null : {
-         ...Px
+     function uP(PP, JP) {
+       const RP = new Set,
+         AP = new Set;
+       for (const fP of Object.keys(pP.f[PP])) {
+         const sP = EP(PP, fP);
+         null !== sP && ((0, VP.t)(PP, fP, JP) ? AP : RP).add(sP)
```

#### 11. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L68` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L333) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L68)

```diff
-     function Fx(xx) {
+     function PJ(PP, JP, RP) {
```

#### 12. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L70-L72` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L335-L338) · [Before (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L70-L72)

```diff
-       null !== (px = Zx) && void 0 !== px && px(xx) && (Px = {
-         ...xx
-       })
+       const fP = (0, pP.j)(PP, JP);
+       if (void 0 === (null === fP || void 0 === fP ? void 0 : fP.colourGroup)) return null;
+       const sP = null === (AP = YP.e[fP.cosmeticPack].colourGroups) || void 0 === AP ? void 0 : AP[fP.colourGroup];
+       return !0 !== (null === sP || void 0 === sP ? void 0 : sP.showSwatchSelector) || RP.has(EP(PP, JP)) ? null : sP
```

#### 13. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L75-L81` → after: `L341-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L341-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L341-L344) · [Before (L75-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L75-L81)

```diff
-     function fx() {
-       return "undefined" === typeof location ? null : function(xx) {
-         const px = new URLSearchParams(xx).get("renderDistanceMax");
-         if (null === px || !/^\d{1,2}$/.test(px)) return null;
-         const gx = Number(px);
-         return gx >= 1 && gx <= 64 ? gx : null
-       }(location.search)
+     function JJ(PP, JP, RP, AP) {
+       const fP = (0, pP.m)(PP, JP),
+         sP = (0, iP.L)(PP, JP, RP);
+       return !(fP.purchasable && !sP && !AP) && (fP.clientSelectable || sP)
```

#### 14. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L84-L87` → after: `L347-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L347-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L347-L371) · [Before (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L84-L87)

```diff
-     function zx(xx, px) {
-       return null === px ? xx : {
-         horizontal: Math.min(xx.horizontal, px),
-         vertical: xx.vertical
+     function RJ(PP, JP, RP, AP) {
+       const fP = uP(PP, JP),
+         sP = [],
+         SP = Object.keys(pP.f[PP]).sort(((JP, RP) => {
+           var AP, fP, sP, SP;
+           return (null !== (AP = null === (fP = (0, pP.j)(PP, JP)) || void 0 === fP ? void 0 : fP.clientIdx) && void 0 !== AP ? AP : 0) - (null !== (sP = null === (SP = (0, pP.j)(PP, RP)) || void 0 === SP ? void 0 : SP.clientIdx) && void 0 !== sP ? sP : 0)
+         }));
+       for (const lP of SP) {
+         var GP;
+         if (!JJ(PP, lP, JP, RP)) continue;
+         const SP = PJ(PP, lP, fP),
+           wP = (0, pP.g)(lP);
+         if (null === SP || !wP) {
+           sP.push({
+             iA: lP,
+             hasColours: !1
+ ... (9 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L91-L103` → after: `L377-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L377-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L377-L382) · [Before (L91-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L91-L103)

```diff
-     function kx(xx, px) {
-       return null === px ? xx : zx(null !== xx && void 0 !== xx ? xx : {
-         horizontal: 1 / 0,
-         vertical: 1 / 0
-       }, px)
-     }
-   },
-   44865: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Px,
-       f: () => Ux
-     });
-     let Zx = null;
+     function fJ(PP, JP, RP) {
+       const fP = (0, AP.useRef)(null),
+         sP = (0, AP.useRef)(new Map),
+         SP = (0, AP.useRef)(null),
+         GP = (0, AP.useRef)(null),
+         [lP, wP] = (0, AP.useState)(new Set);
```

#### 16. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L105-L108` → after: `L384-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L384-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L384-L446) · [Before (L105-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L105-L108)

```diff
-     function Px(xx, px) {
-       Zx = {
-         conn: xx,
-         reason: px
+       function IP() {
+         null !== GP.current && (cancelAnimationFrame(GP.current), GP.current = null)
+       }
+ 
+       function gP(PP, JP, RP) {
+         if (0 === RP) return void(GP.current = null);
+         const AP = fP.current,
+           sP = AP.scrollTop;
+         AP.scrollTop += PP.getBoundingClientRect().top - AP.getBoundingClientRect().top;
+         const SP = AP.scrollTop === sP ? JP + 1 : 0;
+         GP.current = SP > 2 ? null : requestAnimationFrame((() => {
+           gP(PP, SP, RP - 1)
+         }))
+       }
+       return (0, AP.useEffect)((() => {
+         if (AJ) return;
+ ... (47 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L113-L115` → after: `L454-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L454-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L454-L543) · [Before (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L113-L115)

```diff
-       var px;
-       const gx = (null === (px = Zx) || void 0 === px ? void 0 : px.conn) === xx ? Zx.reason : null;
-       return Zx = null, gx
+       let {
+         emotes: JP,
+         equippedEmoteIds: RP,
+         ownedPacks: AP,
+         onUpdateLoadout: fP,
+         onEmoteSelected: sP,
+         onEquipPreviewSkin: SP
+       } = PP;
+       const {
+         t: GP
+       } = (0, zP.A)(), lP = new Set(RP), wP = RP.length >= gP.k;
+       return (0, KP.jsxs)(KP.Fragment, {
+         children: [!1, (0, KP.jsxs)("div", {
+           className: "EmoteLoadoutSummary",
+           children: [(0, KP.jsx)("span", {
+             className: "EmoteLoadoutSummaryText SmallTextBold",
+ ... (74 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L130-L131` → after: `L546-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L546-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L546-L587) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L130-L131)

```diff
-     function Fx() {
-       return Px
+     function wJ(PP) {
+       var JP;
+       let {
+         YA: RP,
+         iA: AP,
+         colourGroup: fP,
+         onPickColour: sP
+       } = PP;
+       const SP = null === (JP = (0, pP.g)(AP)) || void 0 === JP ? void 0 : JP[1].toString(),
+         GP = fP.colours.map(((PP, JP) => ({
+           colour: PP,
+           index: JP
+         }))).sort(((PP, JP) => PP.colour.order - JP.colour.order));
+       return (0, KP.jsxs)("div", {
+         className: "CharCustomisationPiecePanel",
+         children: [(0, KP.jsx)(OP.b, {
+ ... (26 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L134-L135` → after: `L611-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L611-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L611-L631) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L134-L135)

```diff
-     function fx() {
-       return Ux
+     function vJ(PP) {
+       let {
+         get: {
+           kind: JP,
+           pack: RP
+         }
+       } = PP;
+       const {
+         t: AP
+       } = (0, zP.A)();
+       return (0, KP.jsxs)(DP.G, {
+         className: "CharCustomisationGet",
+         onClick: () => {
+           (0, IJ.l)(RP, "triedOnGet")
+         },
+         children: [(0, KP.jsx)(OP.b, {
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L139-L140` → after: `L636-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L636-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L636-L642) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L139-L140)

```diff
-       Px = xx, Ux++, (0, Zx.b)();
-       for (const px of bx) px()
+       let {
+         locked: JP,
+         children: RP
+       } = PP;
+       return JP ? (0, KP.jsx)(pJ, {
+         children: RP
+       }) : RP
```

#### 21. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L144` → after: `L646-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L646-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L646-L660) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L144)

```diff
-       bx.add(xx)
+       var JP;
+       let {
+         children: RP
+       } = PP;
+       const {
+         t: AP
+       } = (0, zP.A)(), {
+         userContext: fP
+       } = (0, GP.e)(), sP = null !== (JP = fP.dailyDrop) && void 0 !== JP && JP.hidden ? AP("dailyDrop:lockedFromHidden") : AP("dailyDrop:lockedFrom");
+       return (0, KP.jsx)(GJ.g, {
+         tooltipInner: (0, KP.jsx)(KP.Fragment, {
+           children: sP
+         }),
+         children: RP
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L147-L150` → after: `L1073-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1073-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L1073-L1075) · [Before (L147-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L147-L150)

```diff
-   44917: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Ux,
-       f: () => Px
+   57170: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       CharacterPreview: () => xP
```

#### 23. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L152-L155` → after: `L1077-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1077-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L1077-L1086) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L152-L155)

```diff
-     let Zx = {
-       fire: () => {},
-       close: () => {}
-     };
+     var AP = RP(71),
+       fP = RP(4940),
+       sP = RP(795),
+       SP = RP(4154),
+       GP = RP(37190),
+       lP = RP(37184),
+       wP = RP(4890),
+       IP = RP(4500),
+       gP = RP(1556),
+       jP = RP(1536);
```

#### 24. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L157-L158` → after: `L1088-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1088-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L1088-L1103) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L157-L158)

```diff
-     function Px(xx) {
-       Zx = xx
+     function vP(PP, JP, RP) {
+       let {
+         framing: AP,
+         owner: fP
+       } = RP;
+       try {
+         (0, gP.logClientErrorFromEveryPage)(JP, {
+           site: "characterPreview",
+           step: PP,
+           framing: AP,
+           owner: fP,
+           client: lP.i.client()
+         })
+       } catch (sP) {
+         console.warn("Failed to log the character preview's failure", sP)
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L161-L162` → after: `L1354-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1354-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/258.js#L1354-L1361) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/258.js#L161-L162)

```diff
-     function Ux() {
-       return Zx
+     function SP(PP, JP) {
+       for (const [RP, AP] of JP) PP.setPlayerCosmetics(RP, AP);
+       if (null === AP.gameBridge.latest("connectedGame").websocketUrl) sP.save(PP, JP);
+       else
+         for (const [RP, fP] of JP) AP.gameBridge.send("updateMyCosmetic", {
+           YA: RP,
+           iA: fP
+         })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 1. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/259.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/259.js#L4)

```diff
-   37138: (xx, px, gx) => {
+   37289: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/259.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/259.js#L6-L7)

```diff
-       b: () => Px,
-       d: () => Ux
+       e: () => GP,
+       f: () => sP,
+       i: () => fP
```

#### 3. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L9` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/259.js#L10-L14) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/259.js#L9)

```diff
-     var Zx = gx(5294);
+     let AP = "/";
+ 
+     function fP(PP) {
+       AP = PP
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L12-L20` → after: `L17-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L17-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/259.js#L17-L40) · [Before (L12-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/259.js#L12-L20)

```diff
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const xx = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const px = new BroadcastChannel(Zx.l);
-         px.postMessage({
-           stored: xx
-         }), px.close()
-       } catch {
-         return null
+       return AP
+     }
+     let SP = !1;
+     async function GP(PP, JP) {
+       if (!SP) {
+         SP = !0;
+         try {
+           const [{
+             reloadBloxd: AP
+           }, {
+             NotificationProvider: fP
+           }] = await Promise.all([Promise.resolve().then((() => RP(2160))), Promise.resolve().then((() => RP(1658)))]);
+           if (!PP || !0 === await fP.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L26-L47` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/259.js#L139-L140) · [Before (L26-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/259.js#L26-L47)

```diff
-       const px = "object" === typeof xx && null !== xx ? xx.stored : null;
-       return "string" === typeof px ? px : null
-     }
-   },
-   37132: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => bx,
-       g: () => Px,
-       k: () => Ux
-     });
-     var Zx = gx(5294);
-     async function Px(xx, px, gx) {
-       let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const Ux = bx(await xx.getItem(Zx.f, px));
-       if (null === Ux || Px()) return null;
-       const Fx = await xx.getItem(Zx.h, px);
- ... (6 more removed lines; see GitHub link above)
+       fP = PP, sP++, (0, AP.d)();
+       for (const JP of SP) JP()
```

#### 6. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L51-L53` → after: `L144-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L144-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/259.js#L144-L158) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/259.js#L51-L53)

```diff
-       return (0, Zx.u)() ? Promise.resolve(null) : Px(xx, !1, (xx => {
-         console.error("Error removing temporary texture pack: ", xx)
-       }), Zx.u)
+       SP.add(PP)
+     }
+   },
+   45356: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => sP,
+       g: () => fP
+     });
+     let AP = {
+       fire: () => {},
+       close: () => {}
+     };
+ 
+     function fP(PP) {
+       AP = PP
```

#### 7. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L56-L457` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/259.js#L161-L162) · [Before (L56-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/259.js#L56-L457)

```diff
-     function bx(xx) {
-       if ("object" !== typeof xx || null === xx) return null;
-       const px = xx.metaData;
-       return "object" !== typeof px || null === px || "string" !== typeof px.id ? null : xx
-     }
-   },
-   58033: (xx, px, gx) => {
-     function Zx(xx) {
-       return null === xx.gameSource ? "player" : "customGame"
-     }
-     gx.d(px, {
-       b: () => Ux,
-       d: () => lx,
-       g: () => Nx,
-       i: () => Zx
-     });
- ... (386 more removed lines; see GitHub link above)
+     function sP() {
+       return AP
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/260.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/260.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073)

#### 1. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/260.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/260.js#L4)

```diff
-   37161: (xx, px, gx) => {
+   37329: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L6-L16` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/260.js#L6-L7) · [Before (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/260.js#L6-L16)

```diff
-       d: () => lx,
-       e: () => Nx,
-       f: () => cx,
-       g: () => bx,
-       j: () => Fx,
-       m: () => Ux,
-       n: () => Ix,
-       p: () => ax,
-       s: () => wx,
-       t: () => fx,
-       w: () => sx
+       b: () => fP,
+       c: () => sP
```

#### 3. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L18-L104` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/260.js#L9-L13) · [Before (L18-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/260.js#L18-L104)

```diff
-     const Zx = 1179937895,
-       Px = 1313821514;
-     class Ux extends Error {
-       constructor(xx) {
-         super(`GLB refused: it ${xx}`), this.reason = xx, this.name = "GlbRefused"
-       }
-     }
-     class bx extends Error {
-       constructor(xx) {
-         super(xx), this.name = "GlbError"
-       }
-     }
-     class Fx extends bx {
-       constructor(xx, px, gx) {
-         super(`fetching ${xx} failed: ${0===px?gx:`${px} ${gx}`}`), this.status = px
-       }
- ... (71 more removed lines; see GitHub link above)
+     var AP = RP(5418);
+ 
+     function fP() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const PP = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
```

#### 4. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L106-L237` → after: `L15-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/260.js#L15-L18) · [Before (L106-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/260.js#L106-L237)

```diff
-         return await px.arrayBuffer()
-       } catch (gx) {
-         if (gx instanceof TypeError) throw new Fx(xx, 0, `its download was cut off: ${gx.message}`);
-         throw gx
-       }
-     }
-     const Nx = {
-         5120: "i8",
-         5121: "u8",
-         5122: "i16",
-         5123: "u16",
-         5125: "u32",
-         5126: "f32"
-       },
-       lx = {
-         5120: 1,
- ... (116 more removed lines; see GitHub link above)
+         const JP = new BroadcastChannel(AP.k);
+         JP.postMessage({
+           stored: PP
+         }), JP.close()
```

#### 5. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L244-L246` → after: `L145-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L145-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/260.js#L145-L292) · [Before (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/260.js#L244-L246)

```diff
-       var Zx, Px;
-       if (null === (Zx = null === (Px = xx.extensionsUsed) || void 0 === Px ? void 0 : Px.includes("KHR_draco_mesh_compression")) || void 0 === Zx || !Zx) return null;
-       for (const lx of null !== (Ux = xx.meshes) && void 0 !== Ux ? Ux : []) {
+       const AP = Object.entries(pP(PP) ? PP : {}),
+         fP = AP.filter((PP => {
+           let [, RP] = PP;
+           return !JP(RP)
+         }));
+       if (fP.length > 0) {
+         const PP = fP.map((PP => {
+           let [JP] = PP;
+           return JP
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${RP} files that name another site: ${PP.join(", ")}`)
+       }
+       return Object.fromEntries(AP.filter((PP => {
+         let [, RP] = PP;
+         return JP(RP)
+       })))
+ ... (132 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L248-L283` → after: `L294-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L294-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/260.js#L294-L306) · [Before (L248-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/260.js#L248-L283)

```diff
-         for (const Zx of lx.primitives) {
-           var bx, Fx, fx, zx, kx, ax;
-           const Px = null === (bx = Zx.extensions) || void 0 === bx ? void 0 : bx.KHR_draco_mesh_compression;
-           if ("object" !== typeof Px || null === Px) continue;
-           const Ux = null === (Fx = xx.bufferViews) || void 0 === Fx ? void 0 : Fx[Px.bufferView];
-           if (null === px || void 0 === Ux) return wx;
-           const lx = null !== (fx = Ux.byteOffset) && void 0 !== fx ? fx : 0,
-             Ix = sx(px.subarray(lx, lx + Ux.byteLength));
-           if (null === Ix && !gx) continue;
-           const cx = null !== (zx = xx.accessors) && void 0 !== zx ? zx : [],
-             vx = null === (kx = cx[Zx.attributes.POSITION]) || void 0 === kx ? void 0 : kx.count,
-             dx = void 0 === Zx.indices ? 0 : null === (ax = cx[Zx.indices]) || void 0 === ax ? void 0 : ax.count;
-           if (null === Ix || void 0 === vx || void 0 === dx || 3 * Ix.faces !== dx || Ix.vertices > vx) return wx;
-           if (gx && Ix.minor < 2) return Nx
-         }
-       }
- ... (20 more removed lines; see GitHub link above)
+         const AP = null === (RP = this.confirmGamePack) || void 0 === RP ? void 0 : RP.failed;
+         if (void 0 === AP) return !1;
+         try {
+           return await AP(PP, JP)
+         } catch (JP) {
+           return this.host.warn(`the texture pack failure prompt of ${PP} failed: the pack is skipped`, JP), !1
+         }
+       }
+       async readPlayerPack() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== PP && this.ownAnnouncements.delete(PP)) return;
+         await this.ready;
+         const JP = this.ownChanges;
```

#### 7. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L285-L292` → after: `L308-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L308-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/260.js#L308-L413) · [Before (L285-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/260.js#L285-L292)

```diff
-         if (fx.startsWith("data:")) try {
-           const xx = new Uint8Array((0, Px.p)(fx));
-           if (px = (0, Zx.b)(xx), null === px) {
-             const {
-               json: gx,
-               bin: Zx
-             } = (0, Px.w)(xx);
-             px = ax(gx, Zx, Ux)
+         try {
+           RP = await this.host.store.getItem(SP.c, !0)
+         } catch (fP) {
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", fP)
+         }
+         if (this.Yy || this.ownChanges !== JP) return;
+         const AP = xP(RP);
+         (0, jP.c)(AP, this.playerPack) || (this.ownChanges++, this.setOwn(AP), this.onGamePack || this.change({
+           pack: AP,
+           gameSource: null
+         }, !1))
+       }
+       joinedWithout() {
+         this.picks++
+       }
+       dispose() {
+ ... (90 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L294-L307` → after: `L415-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L415-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/260.js#L415-L457) · [Before (L294-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/260.js#L294-L307)

```diff
-         } catch {
-           px = "is not a binary glTF 2.0 file"
-         } else px = "loads data from outside the file";
-         px && (bx[Fx] = px, gx && console.warn(Ix(xx, Fx, px)))
-       }
-       return bx
-     }
- 
-     function vx(xx, px) {
-       const gx = Object.keys(px);
-       if (0 === gx.length) return null;
-       if (1 === gx.length) return Ix(xx, gx[0], px[gx[0]]);
-       const Zx = gx.map((xx => `"${xx}" ${px[xx]}`)).join("; ");
-       return `Texture pack "${xx}": ${gx.length} models were not loaded (${Zx}). The default models are used instead.`
+         }
+       }
+     }
+     async function zP(PP, JP, RP) {
+       const AP = (0, lP.b)(await RP.fetchPack(JP));
+       if (null !== AP) return {
+         pack: AP,
+         key: JP
+       };
+       const fP = await RP.packKey(PP);
+       if (null === fP) return null;
+       const sP = (0, lP.b)(await RP.fetchPack(fP));
+       if (null === sP) throw new Error(`no texture pack at ${fP}`);
+       return {
+         pack: sP,
+         key: fP
+ ... (27 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 1. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/261.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/261.js#L4)

```diff
-   37152: (xx, px, gx) => {
+   37339: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L8` → after: `L7-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/261.js#L7-L16) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/261.js#L8)

```diff
-       f: () => Bx
+       f: () => yP,
+       i: () => xP,
+       l: () => SP,
+       o: () => GP,
+       p: () => sP,
+       r: () => pP,
+       u: () => jP,
+       v: () => vP,
+       x: () => lP,
+       y: () => gP
```

#### 3. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L10` → after: `L18-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L18-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/261.js#L18-L111) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/261.js#L10)

```diff
-     var Zx = gx(37161);
+     const AP = 1179937895,
+       fP = 1313821514;
+     class sP extends Error {
+       constructor(PP) {
+         super(`GLB refused: it ${PP}`), this.reason = PP, this.name = "GlbRefused"
+       }
+     }
+     class SP extends Error {
+       constructor(PP) {
+         super(PP), this.name = "GlbError"
+       }
+     }
+     class GP extends SP {
+       constructor(PP, JP, RP) {
+         super(`fetching ${PP} failed: ${0===JP?RP:`${JP} ${RP}`}`), this.status = JP
+       }
+ ... (78 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L12-L21` → after: `L113-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L113-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/261.js#L113-L118) · [Before (L12-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/261.js#L12-L21)

```diff
-         fileBytes: 4194304,
-         vertices: 65535,
-         indices: 196608,
-         accessorElements: 196608,
-         primitives: 64,
-         nodes: 128,
-         meshes: 64,
-         materials: 8,
-         images: 8,
-         imageSide: 1024
+         5120: "i8",
+         5121: "u8",
+         5122: "i16",
+         5123: "u16",
+         5125: "u32",
+         5126: "f32"
```

#### 5. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L24-L39` → after: `L121-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L121-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/261.js#L121-L126) · [Before (L24-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/261.js#L24-L39)

```diff
-         items: 1024,
-         perFile: 1024,
-         surfaces: 256,
-         few: 64,
-         bounds: 16,
-         attributeMembers: 32
-       },
-       bx = 1048576,
-       Fx = "is not a binary glTF 2.0 file",
-       fx = "loads data from outside the file",
-       zx = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
-       kx = {
-         POSITION: "VEC3",
-         NORMAL: "VEC3",
-         TEXCOORD_0: "VEC2",
-         COLOR_0: "VEC4"
+         5120: 1,
+         5121: 1,
+         5122: 2,
+         5123: 2,
+         5125: 4,
+         5126: 4
```

#### 6. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L42-L43` → after: `L129-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L129-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/261.js#L129-L135) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/261.js#L42-L43)

```diff
-         type: "VEC2",
-         componentTypes: [5126, 5121, 5123]
+         SCALAR: 1,
+         VEC2: 2,
+         VEC3: 3,
+         VEC4: 4,
+         MAT2: 4,
+         MAT3: 9,
+         MAT4: 16
```

#### 7. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L45-L48` → after: `L137-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L137-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/261.js#L137-L171) · [Before (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/261.js#L45-L48)

```diff
-       ax = {
-         TANGENT: {
-           type: "VEC4",
-           componentTypes: [5126]
+       xP = [
+         ["POSITION", "position"],
+         ["NORMAL", "normal"],
+         ["TANGENT", "tangent"],
+         ["TEXCOORD_0", "uv"],
+         ["TEXCOORD_1", "uv2"],
+         ["TEXCOORD_2", "uv3"],
+         ["TEXCOORD_3", "uv4"],
+         ["TEXCOORD_4", "uv5"],
+         ["TEXCOORD_5", "uv6"],
+         ["COLOR_0", "color"]
+       ]
+   },
+   37331: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       packDisplayName: () => zP,
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L50-L116` → after: `L173-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L173-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/261.js#L173-L240) · [Before (L50-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/261.js#L50-L116)

```diff
-         TEXCOORD_1: sx,
-         TEXCOORD_2: sx,
-         TEXCOORD_3: sx,
-         TEXCOORD_4: sx,
-         TEXCOORD_5: sx
-       },
-       wx = new Set(Zx.f.map((xx => {
-         let [px] = xx;
-         return px
-       }))),
-       Nx = {
-         1: "line",
-         2: "line loop",
-         3: "line strip",
-         5: "triangle strip",
-         6: "triangle fan"
- ... (51 more removed lines; see GitHub link above)
+         fP = () => {
+           if (RP + 4 > PP.byteLength) throw new RangeError("past the stream");
+           const AP = JP.getUint32(RP, !0);
+           return RP += 4, AP
+         },
+         gP = () => {
+           let PP = 0;
+           for (let JP = 0; JP < 35; JP += 7) {
+             const RP = AP();
+             if (PP += (127 & RP) * 2 ** JP, 0 === (128 & RP)) return PP
+           }
+           throw new RangeError("varint too long")
+         };
+       try {
+         for (let PP = 0; PP < sP.length; PP++)
+           if (AP() !== sP.charCodeAt(PP)) return null;
+ ... (52 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L121-L124` → after: `L245-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L245-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/261.js#L245-L299) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/261.js#L121-L124)

```diff
-       const Ux = null === (Zx = xx.bufferViews) || void 0 === Zx ? void 0 : Zx[gx];
-       if (!Ux || !px || 0 !== Ux.buffer) return null;
-       const bx = null !== (Px = Ux.byteOffset) && void 0 !== Px ? Px : 0;
-       return !dx(bx) || !dx(Ux.byteLength) || bx + Ux.byteLength > px.byteLength ? null : px.subarray(bx, bx + Ux.byteLength)
+       if (null === (AP = null === (fP = PP.extensionsUsed) || void 0 === fP ? void 0 : fP.includes("KHR_draco_mesh_compression")) || void 0 === AP || !AP) return null;
+       for (const zP of null !== (sP = PP.meshes) && void 0 !== sP ? sP : []) {
+         var sP;
+         for (const AP of zP.primitives) {
+           var SP, GP, lP, wP, IP, jP;
+           const fP = null === (SP = AP.extensions) || void 0 === SP ? void 0 : SP.KHR_draco_mesh_compression;
+           if ("object" !== typeof fP || null === fP) continue;
+           const sP = null === (GP = PP.bufferViews) || void 0 === GP ? void 0 : GP[fP.bufferView];
+           if (null === JP || void 0 === sP) return vP;
+           const zP = null !== (lP = sP.byteOffset) && void 0 !== lP ? lP : 0,
+             pP = gP(JP.subarray(zP, zP + sP.byteLength));
+           if (null === pP && !RP) continue;
+           const xP = null !== (wP = PP.accessors) && void 0 !== wP ? wP : [],
+             LP = null === (IP = xP[AP.attributes.POSITION]) || void 0 === IP ? void 0 : IP.count,
+             HP = void 0 === AP.indices ? 0 : null === (jP = xP[AP.indices]) || void 0 === jP ? void 0 : jP.count;
+           if (null === pP || void 0 === LP || void 0 === HP || 3 * pP.faces !== HP || pP.vertices > LP) return vP;
+ ... (39 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L128-L395` → after: `L303-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L303-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/261.js#L303-L307) · [Before (L128-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/261.js#L128-L395)

```diff
-       var gx, Px, Ux;
-       const bx = Zx.n[px.type],
-         Fx = Zx.d[px.componentType];
-       if (!bx || !Fx || !Number.isInteger(px.count) || px.count < 0) return !1;
-       if (void 0 === px.bufferView) return !0;
-       const fx = null === (gx = xx.bufferViews) || void 0 === gx ? void 0 : gx[px.bufferView],
-         zx = null !== (Px = px.byteOffset) && void 0 !== Px ? Px : 0;
-       if (!fx || !dx(zx) || zx % Fx !== 0) return !1;
-       const kx = bx * Fx,
-         sx = null !== (Ux = fx.byteStride) && void 0 !== Ux ? Ux : kx;
-       if (sx < kx) return !1;
-       return (0 === px.count ? 0 : zx + sx * (px.count - 1) + kx) <= fx.byteLength
-     }
- 
-     function Bx(xx) {
-       return xx > Px.fileBytes ? `is ${(xx/bx).toFixed(1)} MiB (the limit is ${Px.fileBytes/bx} MiB)` : null
- ... (252 more removed lines; see GitHub link above)
+       const RP = Object.keys(JP);
+       if (0 === RP.length) return null;
+       if (1 === RP.length) return pP(PP, RP[0], JP[RP[0]]);
+       const AP = RP.map((PP => `"${PP}" ${JP[PP]}`)).join("; ");
+       return `Texture pack "${PP}": ${RP.length} models were not loaded (${AP}). The default models are used instead.`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4-L15` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/262.js#L4-L8) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/262.js#L4-L15)

```diff
-   37166: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       animatedBlockTextures: () => fx,
-       armourAtlasUrl: () => bx,
-       averageColors: () => zx,
-       blockAtlasUrls: () => Ux,
-       blockAtlasWidth: () => Zx,
-       buildHash: () => sx,
-       builtTextureIndexFingerprint: () => kx,
-       imagesPerAtlas: () => Px,
-       outputHash: () => ax,
-       rotatedBlockTextures: () => Fx
+   37337: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => rP,
+       f: () => OP,
+       g: () => mP
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L17-L20` → after: `L10-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L10-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/262.js#L10-L40) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/262.js#L17-L20)

```diff
-     const Zx = 8,
-       Px = [256, 256, 256, 256, 256, 256, 130],
-       Ux = [gx(37170), gx(37173), gx(37175), gx(37179), gx(37186), gx(37188), gx(37196)],
-       bx = gx(37203),
+     var AP = RP(37339);
+     const fP = {
+         fileBytes: 4194304,
+         vertices: 65535,
+         indices: 196608,
+         accessorElements: 196608,
+         primitives: 64,
+         nodes: 128,
+         meshes: 64,
+         materials: 8,
+         images: 8,
+         imageSide: 1024
+       },
+       sP = {
+         items: 1024,
+         perFile: 1024,
+ ... (15 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L22-L305` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/262.js#L42-L43) · [Before (L22-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/262.js#L22-L305)

```diff
-         "alloy_kiln_top[rot[1": gx(37209),
-         "alloy_kiln_top[rot[2": gx(37216),
-         "alloy_kiln_top[rot[3": gx(37221),
-         "alloy_kiln_top[rot[4": gx(37230),
-         "auto_bench_top[rot[1": gx(37239),
-         "auto_bench_top[rot[2": gx(37247),
-         "auto_bench_top[rot[3": gx(37254),
-         "auto_bench_top[rot[4": gx(37261),
-         "belt_tunnel_exit_top[rot[1": gx(37265),
-         "belt_tunnel_exit_top[rot[2": gx(37270),
-         "belt_tunnel_exit_top[rot[3": gx(37279),
-         "belt_tunnel_exit_top[rot[4": gx(37283),
-         "belt_tunnel_top[rot[1": gx(37290),
-         "belt_tunnel_top[rot[2": gx(37294),
-         "belt_tunnel_top[rot[3": gx(37298),
-         "belt_tunnel_top[rot[4": gx(37306),
- ... (268 more removed lines; see GitHub link above)
+         type: "VEC2",
+         componentTypes: [5126, 5121, 5123]
```

#### 4. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L308-L537` → after: `L46-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L46-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/262.js#L46-L54) · [Before (L308-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/262.js#L308-L537)

```diff
-         "Active Radar2": gx(38761),
-         "Active Radar3": gx(38770),
-         "Active Radar4": gx(38776),
-         "Active Radar5": gx(38779),
-         "Active Radar|meta|rot22": gx(38761),
-         "Active Radar|meta|rot23": gx(38770),
-         "Active Radar|meta|rot24": gx(38776),
-         "Active Radar|meta|rot25": gx(38779),
-         "Active Radar|meta|rot32": gx(38761),
-         "Active Radar|meta|rot33": gx(38770),
-         "Active Radar|meta|rot34": gx(38776),
-         "Active Radar|meta|rot35": gx(38779),
-         "Active Radar|meta|rot42": gx(38761),
-         "Active Radar|meta|rot43": gx(38770),
-         "Active Radar|meta|rot44": gx(38776),
-         "Active Radar|meta|rot45": gx(38779),
- ... (214 more removed lines; see GitHub link above)
+         TANGENT: {
+           type: "VEC4",
+           componentTypes: [5126]
+         },
+         TEXCOORD_1: gP,
+         TEXCOORD_2: gP,
+         TEXCOORD_3: gP,
+         TEXCOORD_4: gP,
+         TEXCOORD_5: gP
```

#### 5. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L540-L10028` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/262.js#L61-L65) · [Before (L540-L10028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/262.js#L540-L10028)

```diff
-         Unloaded: [
-           [244, 0, 255],
-           [0, 0, 0]
-         ],
-         Dirt: [
-           [133, 98, 77],
-           [139, 102, 80],
-           [127, 92, 74]
-         ],
-         "Messy Dirt": [
-           [123, 87, 59],
-           [129, 90, 62],
-           [118, 81, 57]
-         ],
-         "Grass Block": [
-           [93, 141, 53],
- ... (9473 more removed lines; see GitHub link above)
+         1: "line",
+         2: "line loop",
+         3: "line strip",
+         5: "triangle strip",
+         6: "triangle fan"
```

#### 6. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L10030-L11103` → after: `L67-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L67-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/262.js#L67-L396) · [Before (L10030-L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/262.js#L10030-L11103)

```diff
-       kx = "fe6dab3",
-       sx = "356092826fea8082f19c56d59f785baa2c21bbe0f4352c2a85155528bafd236a",
-       ax = "65a12c8a64dfb60e8541d9aad43def76b1d1edc856a60ebfbefcc9203d6a5d23"
-   },
-   38761: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABFElEQVR42tWVsQrCQAyG+ziCqBR9J8FNF0FxFJ0ddHEsjoKbm+DsO1W+QsIlUlu5Q3RISf/+10v+JHfZbLEuscl0aUzwjMfpMSo3l3453ncqwwerCLABVkXPGBjfKgKrPAEsEYFAwsDCgDWLxjQbCfxyXnRVB3ww1QHA … [truncated]
-   },
-   38770: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABDElEQVR42q1VvQrCMBDu4wiiUvSdBDddBMVRdHbQxbE4Cm5ugrPvFPkqF+7Say7EDNeQy0e/n6NptdrsHWqx3IqifoXH/DwQdXiM3e0z+wGARmPXjEShh7MWAHQIwJvSAVEKU2SSTROwbobta4mC9j4HNI73iTs9ay8S … [truncated]
-   },
-   38776: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABFElEQVR42tVVMQrCQBDMcwRRCfonwU4bQbEUrS20sQyWgp2dYO2fInMwy+4aL4YcosUcd5shmZ1MNtlssS6ByXRpwHqGZbzvlJtLvzw9RgHYoxYIYOOwKnoGqOFaIgKe6QmoBQKEaGFasHRR22YtYV50A3BrgGfxAcXt … [truncated]
-   },
-   38779: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABDUlEQVR42q1VuwrCQBDM5wiiEvSfBDttBMVStLbQxjJYCnZ2grX/dDIHc9x7w+WKTcjusDszS+6aze6oEKv13gnmGzwev4U6vaZqeR05oQFAo3joJk4gh5oGAO0D0LU/IDtCJNlLpghA+203Nq35bXzAB8ld3q06P2c6 … [truncated]
-   },
- ... (1058 more removed lines; see GitHub link above)
+       zP = 5126;
+ 
+     function pP(PP) {
+       return PP.toLocaleString("en-US")
+     }
+ 
+     function xP(PP, JP, RP) {
+       return PP > JP ? `has ${pP(PP)} ${RP} (the limit is ${pP(JP)})` : null
+     }
+ 
+     function LP(PP, JP) {
+       return Number.isInteger(PP) && PP >= 0 && PP < (null !== JP && void 0 !== JP ? JP : 0)
+     }
+ 
+     function HP(PP) {
+       return Number.isInteger(PP) && PP >= 0
+ ... (314 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/263.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/263.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2)

#### 1. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/263.js#L4)

```diff
-   39158: (xx, px, gx) => {
+   37343: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L6` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/263.js#L6-L15) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/263.js#L6)

```diff
-       WasmTextureWorker: () => vx
+       animatedBlockTextures: () => lP,
+       armourAtlasUrl: () => SP,
+       averageColors: () => wP,
+       blockAtlasUrls: () => sP,
+       blockAtlasWidth: () => AP,
+       buildHash: () => gP,
+       builtTextureIndexFingerprint: () => IP,
+       imagesPerAtlas: () => fP,
+       outputHash: () => jP,
+       rotatedBlockTextures: () => GP
```

#### 3. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L8-L326` → after: `L17-L11103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L17-L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/263.js#L17-L11103) · [Before (L8-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/263.js#L8-L326)

```diff
-     var Zx = gx(742),
-       Px = gx(5242),
-       Ux = gx(39163),
-       bx = gx.n(Ux);
- 
-     function Fx() {
-       return bx()('(()=>{var xx={d:(px,gx)=>{for(var Zx in gx)xx.o(gx,Zx)&&!xx.o(px,Zx)&&Object.defineProperty(px,Zx,{enumerable:!0,get:gx[Zx]})},o:(xx,px)=>Object.prototype.hasOwnProperty.call(xx,px),r:xx=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(x … [truncated]
-     }
-     var fx = gx(39169),
-       zx = gx(5271),
-       kx = gx(5285),
-       sx = gx(5281),
-       ax = gx(5248);
- 
-     function wx(xx) {
-       return "" === xx ? [] : xx.split("\0")
- ... (303 more removed lines; see GitHub link above)
+     const AP = 8,
+       fP = [256, 256, 256, 256, 256, 256, 130],
+       sP = [RP(37346), RP(37351), RP(37354), RP(37357), RP(37363), RP(37371), RP(37373)],
+       SP = RP(37380),
+       GP = {
+         "alloy_kiln_top[rot[1": RP(37386),
+         "alloy_kiln_top[rot[2": RP(37388),
+         "alloy_kiln_top[rot[3": RP(37391),
+         "alloy_kiln_top[rot[4": RP(37400),
+         "auto_bench_top[rot[1": RP(37403),
+         "auto_bench_top[rot[2": RP(37411),
+         "auto_bench_top[rot[3": RP(37420),
+         "auto_bench_top[rot[4": RP(37424),
+         "belt_tunnel_exit_top[rot[1": RP(37431),
+         "belt_tunnel_exit_top[rot[2": RP(37434),
+         "belt_tunnel_exit_top[rot[3": RP(37440),
+ ... (11071 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 1. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L5-L8` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/264.js#L4-L11) · [Before (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/264.js#L5-L8)

```diff
-   43596: (xx, px, gx) => {
-     function Zx() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
+   39385: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       WasmTextureWorker: () => LP
+     });
+     var AP = RP(759),
+       fP = RP(5357),
+       sP = RP(39393),
+       SP = RP.n(sP);
```

#### 2. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L10-L11` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/264.js#L13-L14) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/264.js#L10-L11)

```diff
-     function Px(xx) {
-       return xx instanceof Uint8Array && (!Zx() || !Buffer.isBuffer(xx))
+     function GP() {
+       return SP()('(()=>{var PP={d:(JP,RP)=>{for(var AP in RP)PP.o(RP,AP)&&!PP.o(JP,AP)&&Object.defineProperty(JP,AP,{enumerable:!0,get:RP[AP]})},o:(PP,JP)=>Object.prototype.hasOwnProperty.call(PP,JP),r:PP=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(P … [truncated]
```

#### 3. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/264.js#L23) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/264.js#L15)

```diff
-       return xx instanceof ArrayBuffer
+       return "" === PP ? [] : PP.split("\0")
```

#### 4. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19-L44` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/264.js#L27-L28) · [Before (L19-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/264.js#L19-L44)

```diff
-       return !!Zx() && Buffer.isBuffer(xx)
-     }
-     var Fx = gx(43598).e,
-       fx = gx(43603).c,
-       zx = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     px.d = function(xx) {
-       if (!Px(xx) && !Ux(xx) && !bx(xx)) throw new TypeError(zx);
-       var px = !1,
-         gx = !1;
-       Px(xx) ? px = !0 : Ux(xx) && (gx = !0, xx = new Uint8Array(xx));
-       var Zx, Fx, kx, sx = new fx(xx),
-         ax = sx.maxCompressedLength();
-       if (px ? (Zx = new Uint8Array(ax), kx = sx.compressToBuffer(Zx)) : gx ? (Zx = new ArrayBuffer(ax), Fx = new Uint8Array(Zx), kx = sx.compressToBuffer(Fx)) : (Zx = Buffer.alloc(ax), kx = sx.compressToBuffer(Zx)), !Zx.slice) {
-         var wx = new Uint8Array(Array.prototype.slice.call(Zx, 0, kx));
-         if (px) return wx;
-         if (gx) return wx.buffer;
- ... (10 more removed lines; see GitHub link above)
+       if ("" !== PP)
+         for (const JP of PP.split("\n")) console.error(JP)
```

#### 5. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L48-L57` → after: `L32-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L32-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/264.js#L32-L72) · [Before (L48-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/264.js#L48-L57)

```diff
-       return xx[px] + (xx[px + 1] << 8) + (xx[px + 2] << 16) + (xx[px + 3] << 24)
-     }
- 
-     function Ux(xx, px, gx) {
-       return xx[px] === xx[gx] && xx[px + 1] === xx[gx + 1] && xx[px + 2] === xx[gx + 2] && xx[px + 3] === xx[gx + 3]
-     }
- 
-     function bx(xx, px, gx, Zx, Px) {
-       return gx <= 60 ? (Zx[Px] = gx - 1 << 2, Px += 1) : gx < 256 ? (Zx[Px] = 240, Zx[Px + 1] = gx - 1, Px += 2) : (Zx[Px] = 244, Zx[Px + 1] = gx - 1 & 255, Zx[Px + 2] = gx - 1 >>> 8, Px += 3),
-         function(xx, px, gx, Zx, Px) {
+       return async function(PP, JP) {
+         const RP = Object.keys(PP),
+           AP = [],
+           fP = new Map,
+           sP = new Uint32Array(RP.length);
+         for (const [SP, GP] of RP.entries()) {
+           const {
+             url: JP
+           } = PP[GP];
+           fP.has(JP) || (fP.set(JP, AP.length), AP.push(JP)), sP[SP] = fP.get(JP)
+         }
+         return {
+           sources: await JP(AP),
+           names: RP.join("\0"),
+           sourceOfName: sP
+         }
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L59-L60` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/264.js#L74-L76) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/264.js#L59-L60)

```diff
-           for (Ux = 0; Ux < Px; Ux++) gx[Zx + Ux] = xx[px + Ux]
-         }(xx, px, Zx, Px, gx), Px + gx
+           return (0, jP.f)(null !== (JP = RP.get(PP)) && void 0 !== JP ? JP : PP)
+         })))
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L63-L64` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/264.js#L79-L81) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/264.js#L63-L64)

```diff
-     function Fx(xx, px, gx, Zx) {
-       return Zx < 12 && gx < 2048 ? (xx[px] = 1 + (Zx - 4 << 2) + (gx >>> 8 << 5), xx[px + 1] = 255 & gx, px + 2) : (xx[px] = 2 + (Zx - 1 << 2), xx[px + 1] = 255 & gx, xx[px + 2] = gx >>> 8, px + 3)
+     function pP(PP, JP) {
+       const RP = IP.k.from(PP, JP ? IP.j.Optional : IP.j.Error);
+       return RP.code !== IP.j.Fetch && RP.code !== IP.j.Error && (0, wP.e)(RP.message), RP
```

#### 8. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L67-L69` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/264.js#L84-L85) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/264.js#L67-L69)

```diff
-     function fx(xx, px, gx, Zx) {
-       for (; Zx >= 68;) px = Fx(xx, px, gx, 64), Zx -= 64;
-       return Zx > 64 && (px = Fx(xx, px, gx, 60), Zx -= 60), Fx(xx, px, gx, Zx)
+     function xP(PP) {
+       return PP.message ? new Error(`the texture worker failed: ${PP.message}`) : new IP.k(IP.j.Load, "the texture worker failed to start")
```

#### 9. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L71-L98` → after: `L87-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L87-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/264.js#L87-L192) · [Before (L71-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/264.js#L71-L98)

```diff
- 
-     function zx(xx, px, Fx, zx, kx) {
-       for (var sx = 1; 1 << sx <= Fx && sx <= 14;) sx += 1;
-       var ax = 32 - (sx -= 1);
-       "undefined" === typeof gx[sx] && (gx[sx] = new Uint16Array(1 << sx));
-       var wx, Nx = gx[sx];
-       for (wx = 0; wx < Nx.length; wx++) Nx[wx] = 0;
-       var lx, Ix, cx, vx, dx, Yx, qx, hx, nx, ox, Lx = px + Fx,
-         Tx = px,
-         Cx = px,
-         Hx = !0;
-       if (Fx >= 15)
-         for (lx = Lx - 15, cx = Zx(Px(xx, px += 1), ax); Hx;) {
-           Yx = 32, vx = px;
-           do {
-             if (Ix = cx, qx = Yx >>> 5, Yx += 1, vx = (px = vx) + qx, px > lx) {
- ... (12 more removed lines; see GitHub link above)
+     class LP {
+       constructor(PP) {
+         this.worker = PP, this.failure = void 0, this.abandonStep = null, PP.addEventListener("error", (PP => {
+           PP.preventDefault(), this.failure ??= xP(PP)
+         }))
+       }
+       static async generateRequired(PP, JP, RP, sP) {
+         let SP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : IP.c,
+           wP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const jP = (0, lP.o)();
+         if (null !== jP) throw pP(new IP.k(IP.j.Load, jP), !1);
+         let vP;
+         const xP = new AbortController;
+         try {
+           vP = new LP(function() {
+             try {
+ ... (90 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L100-L103` → after: `L194-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L194-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/264.js#L194-L202) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/264.js#L100-L103)

```diff
-             Nx[Zx(Px(xx, px - 1), ax)] = px - 1 - Tx, dx = Tx + Nx[ox = Zx(Px(xx, px), ax)], Nx[ox] = px - Tx
-           } while (Ux(xx, px, dx));
-           if (!Hx) break;
-           cx = Zx(Px(xx, px += 1), ax)
+             return RP
+           }(TP, hP.imagesPerAtlas.length)), yP(YP), {
+             assets: hP,
+             layerCap: aP,
+             worker: vP
+           }
+         } catch (ZP) {
+           var HP;
+           throw xP.abort(), null === (HP = vP) || void 0 === HP || HP.terminate(), pP(ZP, !1)
```

#### 11. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L105` → after: `L204-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L204-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/264.js#L204-L279) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/264.js#L105)

```diff
-       return Cx < Lx && (kx = bx(xx, Cx, Lx - Cx, zx, kx)), kx
+       }
+       async generateOptional() {
+         let PP;
+         try {
+           PP = await this.request({
+             type: "optional"
+           }, [])
+         } catch (JP) {
+           throw pP(JP, !0)
+         } finally {
+           this.terminate()
+         }
+         return yP(PP.warnings),
+           function(PP) {
+             let {
+               blocks: JP,
+ ... (60 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L108-L109` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/264.js#L282-L283) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/264.js#L108-L109)

```diff
-     function kx(xx) {
-       this.array = xx
+     function HP(PP, JP) {
+       return JP > 0 ? `${PP}, its module's memory ${Math.round(JP/2**20)} MiB` : PP
```

#### 13. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L128-L134` → after: `L286-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L286-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/264.js#L286-L294) · [Before (L128-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/264.js#L128-L134)

```diff
-   43598: (xx, px) => {
-     var gx = [0, 255, 65535, 16777215, 4294967295];
- 
-     function Zx(xx, px, gx, Zx, Px) {
-       var Ux;
-       for (Ux = 0; Ux < Px; Ux++) gx[Zx + Ux] = xx[px + Ux]
-     }
+   39411: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP,
+       h: () => fP,
+       k: () => sP,
+       o: () => SP
+     });
+     const AP = 1024,
+       fP = 1024 * AP;
```

#### 14. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L136-L138` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/264.js#L296-L297) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/264.js#L136-L138)

```diff
-     function Px(xx, px, gx, Zx) {
-       var Px;
-       for (Px = 0; Px < Zx; Px++) xx[px + Px] = xx[px - gx + Px]
+     function sP(PP) {
+       return 2 ** Math.floor(Math.log2(Math.max(1, PP / fP)))
```

#### 15. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L142` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/264.js#L301) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/264.js#L142)

```diff
-       this.array = xx, this.pos = 0
+       return (PP / fP).toFixed(1)
```

#### 16. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L178` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/264.js#L304) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/264.js#L178)

```diff
-   39163: xx => {
+   39393: PP => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 1. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4-L10` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/265.js#L5) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/265.js#L4-L10)

```diff
-   45278: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       default: () => Ux
-     });
-     var Zx = gx(39163),
-       Px = gx.n(Zx);
- 
+   43952: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L12` → after: `L7-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/265.js#L7-L133) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/265.js#L12)

```diff
-       return Px()('/*! For license information please see replayMoments.worker.39d39cc0.worker.js.LICENSE.txt */\n(()=>{var xx={12:(xx,px,gx)=>{var Zx=gx(17),Px=gx(36);xx.exports={Protocol:Zx.Service,assemble:Zx.assembleProtocol},Px.copyOwnProperties(Zx,xx.exports)},17:(xx,px,gx) … [truncated]
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
+ 
+     function fP(PP) {
+       return PP instanceof Uint8Array && (!AP() || !Buffer.isBuffer(PP))
+     }
+ 
+     function sP(PP) {
+       return PP instanceof ArrayBuffer
+     }
+ 
+     function SP(PP) {
+       return !!AP() && Buffer.isBuffer(PP)
+     }
+     var GP = RP(43958).c,
+       lP = RP(43966).d,
+ ... (111 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L15` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/265.js#L178) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/265.js#L15)

```diff
-   39163: xx => {
+   39393: PP => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/266.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/266.js#L4)

```diff
-   56946: (xx, px, gx) => {
+   45713: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/266.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/266.js#L6-L7)

```diff
-       loadGlbAsset: () => Tp,
-       loadGlbTree: () => Lp
+       default: () => sP
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L9-L21` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/266.js#L8) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/266.js#L9-L21)

```diff
-     var Zx = gx(41539),
-       Px = gx(825),
-       Ux = gx(1449);
- 
-     function bx(xx) {
-       return (0, Px.isThroughDiscordProxy)() ? `https://${Ux.d.discordDomain}/${xx.href}` : xx.href
-     }
-     const Fx = {
-       scriptUrl: bx(new gx.U(gx(56949))),
-       wasmBinaryUrl: bx(new gx.U(gx(56955)))
-     };
-     var fx = gx(3032),
-       zx = gx(39163),
+     var AP = RP(39393),
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L25-L1031` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/266.js#L12) · [Before (L25-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/266.js#L25-L1031)

```diff
-       return kx()('(()=>{class xx extends Error{}function px(px,gx){const Zx=px._malloc(gx);if(0===Zx)throw new xx(`Draco: the decoder\'s heap refused ${gx} bytes`);return Zx}function gx(gx,Zx,Px,Ux){let bx=null,Fx=null,fx=null;try{bx=new gx.Decoder,Fx=new gx.DecoderBuffer,Fx.Ini … [truncated]
-     }
-     var ax = gx(110),
-       wx = gx(5940),
-       Nx = gx(1012);
-     const lx = 2;
-     const Ix = 1e3;
-     let cx = null,
-       vx = null;
-     const dx = [],
-       Yx = [];
-     let qx = 0;
-     const hx = {
-       decodes: 0,
-       workersStarted: 0,
-       mostWorkers: 0
- ... (991 more removed lines; see GitHub link above)
+       return fP()('/*! For license information please see replayMoments.worker.993c2edc.worker.js.LICENSE.txt */\n(()=>{var PP={16:(PP,JP,RP)=>{var AP=RP(19),fP=RP(35);PP.exports={Protocol:AP.Service,assemble:AP.assembleProtocol},fP.copyOwnProperties(AP,PP.exports)},19:(PP,JP,RP) … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1059` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/266.js#L15) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/266.js#L1059)

```diff
-   39163: xx => {
+   39393: PP => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/267.js#L4)

```diff
-   56957: (xx, px, gx) => {
+   57566: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/267.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/267.js#L6)

```diff
-       default: () => Ux
+       loadGlbAsset: () => YJ,
+       loadGlbTree: () => aJ
```

#### 3. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L8` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/267.js#L9-L21) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/267.js#L8)

```diff
-     var Zx = gx(39163),
+     var AP = RP(41835),
+       fP = RP(832),
+       sP = RP(1462);
+ 
+     function SP(PP) {
+       return (0, fP.isThroughDiscordProxy)() ? `https://${sP.d.discordDomain}/${PP.href}` : PP.href
+     }
+     const GP = {
+       scriptUrl: SP(new RP.U(RP(57571))),
+       wasmBinaryUrl: SP(new RP.U(RP(57575)))
+     };
+     var lP = RP(3042),
+       wP = RP(39393),
```
