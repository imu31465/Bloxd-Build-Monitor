# Changed — Bundle Modifications Report (Part 010 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `10 / 82` (**321** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 009](part-009.md) · [Part 011 →](part-011.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/183.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/183.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad)

#### 9. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L59-L60` → after: `L3274-L3392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR3274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L3274-L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/183.js#L3274-L3392) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/183.js#L59-L60)

```diff
-       d: () => Es,
-       f: () => os,
+       e: () => Sb
+     });
+     var Yb = Qb(73),
+       Vb = Qb(1729),
+       Hb = Qb(1569);
+     const Sb = (0, Yb.forwardRef)((function(bb, Lb) {
+       let {
+         icon: Qb,
+         title: Yb,
+         sub: Sb,
+         expanded: rb,
+         onClick: fb
+       } = bb;
+       return (0, Hb.jsxs)("button", {
+         ref: Lb,
+         type: "button",
+ ... (103 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L63` → after: `L3499-L3684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR3499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L3499-L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/183.js#L3499-L3684) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/183.js#L63)

```diff
-     })
+     });
+     var Yb = Qb(2457);
+     const Vb = "controllerPadShopOpen",
+       Hb = bb => Yb.p.includes(bb),
+       Sb = bb => Object.values(bb).some((bb => !1 !== bb.canBuy && !bb.isRewardedAd)),
+       rb = (bb, Lb, Qb) => {
+         var Yb, Vb, Sb, rb;
+         const fb = bb.filter((bb => !Hb(bb))),
+           mb = null !== Lb && bb.includes(Lb) ? Lb : null;
+         return null !== mb && !Hb(mb) && Qb(mb) ? mb : null !== (Yb = null !== (Vb = null !== (Sb = null !== (rb = fb.find(Qb)) && void 0 !== rb ? rb : fb[0]) && void 0 !== Sb ? Sb : mb) && void 0 !== Vb ? Vb : bb[0]) && void 0 !== Yb ? Yb : null
+       },
+       fb = bb => bb.userInput || bb.isRewardedAd || "boolean" === typeof bb.isSelected ? null : JSON.stringify([bb.image, bb.cost, bb.currency, bb.amount, bb.customTitle, bb.buyButtonText, bb.description, bb.canBuy])
+   },
+   11051: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => mb,
+ ... (170 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/184.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/184.js` (83 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e)

#### 1. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L4-L39` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L4) · [Before (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L4-L39)

```diff
-   11012: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Os,
-       f: () => hs,
-       j: () => xs,
-       n: () => ps,
-       r: () => zs,
-       u: () => qs
-     });
-     var ks = ts(14),
-       os = ts(2344),
-       Es = ts(1717),
-       Ps = ts(1705);
-     const Os = ss => {
-         var Cs, ts;
-         return (0, Ps.m)() && null !== (Cs = null === (ts = (0, Es.d)()) || void 0 === ts ? void 0 : ts.getGlyphForNoaAction(ss)) && void 0 !== Cs ? Cs : null
- ... (20 more removed lines; see GitHub link above)
+   11112: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L44-L45` → after: `L15-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L15-L21) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L44-L45)

```diff
-       k: () => ps,
-       o: () => Ds
+       i: () => Tb,
+       m: () => Sb,
+       n: () => lb,
+       p: () => Ab,
+       t: () => sb,
+       u: () => rb,
+       y: () => ab
```

#### 3. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L47-L57` → after: `L23-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L23-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L23-L29) · [Before (L47-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L47-L57)

```diff
-     var ks = ts(380),
-       os = ts(3507),
-       Es = ts(40240),
-       Ps = ts(40589);
-     class Os {
-       constructor(ss, Cs) {
-         this.pose = ss, this.nodes = void 0, this.nodes = ss.boneNames.map((ss => Cs.get(ss)))
-       }
-       write(ss) {
-         this.pose.pose(ss), (0, Ps.m)(this.pose, this.nodes)
-       }
+     var Yb = Qb(11104);
+     const Vb = 6,
+       Hb = 4,
+       Sb = ["HudMove-inventory", "HudLocked-inventory"];
+ 
+     function rb(bb) {
+       return bb.contains("TouchHotbar") && !bb.contains("TouchHotbarKeysAbove") && !Sb.some((Lb => bb.contains(Lb)))
```

#### 4. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L61-L62` → after: `L33-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L33-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L33-L48) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L61-L62)

```diff
-       ss.unfreezeWorldMatrix();
-       for (const Cs of ss.getChildren()) zs(Cs)
+       let {
+         left: Lb,
+         right: Qb,
+         height: Yb,
+         rowTop: Sb,
+         besideBottom: rb,
+         obstacles: fb
+       } = bb;
+       const mb = fb.filter((bb => bb.left < Qb + Vb && bb.right > Lb - Vb));
+       let Ab = rb;
+       for (let Vb = 0; Vb <= mb.length; Vb++) {
+         const bb = mb.filter((bb => bb.top < Ab + Hb && bb.bottom > Ab - Yb - Hb));
+         if (0 === bb.length) break;
+         Ab = Math.min(...bb.map((bb => bb.top))) - Hb
+       }
+       return Ab === rb ? null : Math.ceil(Sb - Ab)
```

#### 5. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L64` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L50-L51) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L64)

```diff
-     async function hs(ss, Cs, ts, ks) {
+ 
+     function mb(bb) {
```

#### 6. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L66-L67` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L53-L56) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L66-L67)

```diff
-         keepTransforms: os,
-         backFaceCulling: Ps
+         start: Lb,
+         end: Qb,
+         width: Yb,
+         zoneRight: Hb
```

#### 7. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L69-L79` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L58-L59) · [Before (L69-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L69-L79)

```diff
-       const Os = await (0, Es.e)(Cs, ss),
-         hs = (0, Es.c)(null !== ts && void 0 !== ts ? ts : Cs, ss, void 0, Ps);
-       (0, Es.f)(Os, hs, {
-         keepTransforms: os,
-         backFaceCulling: Ps,
-         onProcessedMesh: Cs => {
-           ss.zOs(Cs, !1), Cs.isVisible = !1
-         }
-       });
-       for (const Es of Os.rootNodes) zs(Es);
-       return Os
+       const Sb = Math.max(0, Math.floor(Qb - Lb - Yb));
+       return null === Hb ? 0 : Math.min(Sb, Math.max(0, Math.ceil(Hb + Vb - Lb)))
```

#### 8. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L82-L83` → after: `L62-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L62-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L62-L68) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L82-L83)

```diff
-     function ps(ss, Cs) {
-       for (const ts of [ss, ...ss.getChildMeshes()]) "isVisible" in ts && (ts.isVisible = Cs)
+     function Ab(bb) {
+       var Lb;
+       const Qb = bb.querySelector(".JoystickZone"),
+         Yb = null === Qb || void 0 === Qb ? void 0 : Qb.getBoundingClientRect();
+       if (!Qb || !Yb || 0 === Yb.width) return null;
+       const Vb = null === (Lb = Qb.parentElement) || void 0 === Lb ? void 0 : Lb.getBoundingClientRect();
+       return Vb && Vb.width > 0 ? Math.min(Yb.right, Vb.left + Vb.width * Fb) : Yb.right
```

#### 9. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L87-L89` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L73) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L87-L89)

```diff
-       const Cs = new Map;
-       for (const ts of ss.getNodes()) Cs.set(ts.name, ts);
-       return Cs
+       return Array.from(bb.children).filter((bb => !bb.classList.contains("HotBarRow")))
```

#### 10. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L93-L214` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L77-L82) · [Before (L93-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L93-L214)

```diff
-       ps(ss, !0), (0, Es.k)(ss, Cs.overlayColour), ts.attachTransformNode(ss, ks, ts.getNamedNode(ks, Cs.destNode))
-     }
-     class qs {
-       constructor(ss, Cs, ts) {
-         this.fT = ss, this.thinInstMgr = Cs, this.zN = ts, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
-       }
-       loadModel(ss, Cs, ts) {
-         const ks = (0, Es.d)(ss, Cs);
-         return ks in this.modelCache || (this.modelCache[ks] = (async () => {
-           try {
-             const ks = xs(await hs(this.fT, ss, Cs, {
-                 keepTransforms: void 0 !== ts,
-                 backFaceCulling: !1
-               })),
-               os = void 0 === ts ? null : (0, Ps.g)(ts, (ss => {
-                 const Cs = ks.get(ss);
- ... (106 more removed lines; see GitHub link above)
+       let Vb = bb;
+       for (let Hb = 0; Hb < Lb.length; Hb++) {
+         const bb = Qb(Vb),
+           Hb = Lb.filter((Lb => Lb.left < bb.right && Lb.right > bb.left && Lb.top < bb.bottom && Lb.bottom > bb.top));
+         if (0 === Hb.length) break;
+         Vb = Yb(Math.min(...Hb.map((bb => bb.top))))
```

#### 11. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L219-L324` → after: `L88-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L88-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L88-L98) · [Before (L219-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L219-L324)

```diff
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       return new Ds.pH(ss[0] * Cs, ss[1] * Cs, ss[2] * Cs)
-     }
-     class bs {
-       constructor(ss, Cs) {
-         this.fT = ss, this.scale = Cs, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promi … [truncated]
-       }
-       async setPet(ss) {
-         var Cs;
-         this.petName = ss, null === (Cs = this.shownPet) || void 0 === Cs || Cs.node.wG(!1), this.shownPet = null;
-         const ts = (0, us.h)(ss);
-         if (!ts) return;
-         let ks;
-         try {
-           ks = await this.petNode(ts.model)
-         } catch {
- ... (90 more removed lines; see GitHub link above)
+       return function(bb) {
+         const Lb = [],
+           Qb = (bb, Yb) => {
+             const Vb = bb.getBoundingClientRect();
+             if (Vb.width > 0 && Vb.height > 0) Lb.push(bb);
+             else if (Yb < 2)
+               for (const Lb of Array.from(bb.children)) Qb(Lb, Yb + 1)
+           };
+         for (const Yb of bb) Qb(Yb, 0);
+         return Lb
+       }(wb(bb).flatMap((bb => bb.classList.contains("AuraBarWrapper") ? [] : bb.classList.contains("BottomScreenStatBarList") ? Array.from(bb.children) : [bb]))).filter((bb => !bb.matches(Tb)))
```

#### 12. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L326-L328` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L100-L101) · [Before (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L326-L328)

```diff
-     var cs = ts(43954),
-       Ks = ts(43967),
-       Rs = ts(43986);
+     const Tb = "[data-over-keys]",
+       kb = 8;
```

#### 13. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L330-L342` → after: `L103-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L103-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L103-L115) · [Before (L330-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L330-L342)

```diff
-     function Ls(ss) {
-       const Cs = [],
-         ts = [],
-         ks = [],
-         os = [],
-         Es = void 0 !== ss.width ? ss.width : void 0 !== ss.size ? ss.size : 1,
-         Ps = void 0 !== ss.height ? ss.height : void 0 !== ss.size ? ss.size : 1,
-         Os = 0 === ss.sideOrientation ? 0 : ss.sideOrientation || Ks.e.DEFAULTSIDE,
-         zs = Es / 2,
-         hs = Ps / 2;
-       ts.push(-zs, -hs, 0), ks.push(0, 0, -1), os.push(0, Rs.b ? 1 : 0), ts.push(zs, -hs, 0), ks.push(0, 0, -1), os.push(1, Rs.b ? 1 : 0), ts.push(zs, hs, 0), ks.push(0, 0, -1), os.push(1, Rs.b ? 0 : 1), ts.push(-zs, hs, 0), ks.push(0, 0, -1), os.push(0, Rs.b ? 0 : 1), Cs.push(0) … [truncated]
-       const ps = new Ks.e;
-       return ps.indices = Cs, ps.positions = ts, ps.normals = ks, ps.uvs = os, ps
+     function ib(bb, Lb, Qb) {
+       const Yb = (bb.top + bb.bottom) / 2;
+       let Vb = bb.bottom;
+       for (let Sb = 0; Sb <= Lb.length; Sb++) {
+         const Qb = Vb - (bb.bottom - bb.top),
+           Hb = Lb.filter((Lb => Lb.left < bb.right && Lb.right > bb.left && Lb.top < Vb + kb && Lb.bottom > Qb));
+         if (0 === Hb.length) break;
+         const Sb = Hb.reduce(((bb, Lb) => Lb.top < bb.top ? Lb : bb));
+         if (Sb.top < Yb && Sb.bottom < bb.bottom) return 0;
+         Vb = Sb.top - kb
+       }
+       const Hb = Math.ceil(bb.bottom - Vb);
+       return bb.top - Hb < Qb ? 0 : Hb
```

#### 14. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L346-L410` → after: `L119-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L119-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L119-L132) · [Before (L346-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L346-L410)

```diff
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const ks = new cs.b(ss, ts);
-       Cs.sideOrientation = cs.b._GetDefaultSideOrientation(Cs.sideOrientation), ks._originalBuilderSideOrientation = Cs.sideOrientation;
-       return Ls(Cs).applyToMesh(ks, Cs.updatable), Cs.sourcePlane && (ks.translate(Cs.sourcePlane.normal, -Cs.sourcePlane.d), ks.setDirection(Cs.sourcePlane.normal.scale(-1))), ks
-     }
-     let Us = !1;
-     Us || (Us = !0, Ks.e.CreatePlane = Ls, cs.b.CreatePlane = (ss, Cs, ts, ks, os) => gs(ss, {
-       size: Cs,
-       width: Cs,
-       height: Cs,
-       sideOrientation: os,
-       updatable: ks
-     }, ts));
-     var ys = ts(44707),
-       Ws = ts(44692),
- ... (49 more removed lines; see GitHub link above)
+       const Lb = bb.querySelector(".BottomMiddleElements"),
+         Qb = Lb ? Array.from(Lb.querySelectorAll(Tb)) : [];
+       if (0 === Qb.length || bb.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
+       const Vb = Array.from(bb.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(Yb.h).filter((bb => null !== bb));
+       for (const Yb of Qb) {
+         const bb = Yb.getBoundingClientRect(),
+           Lb = parseFloat(Yb.style.getPropertyValue("--over-keys-lift")) || 0,
+           Qb = bb.width > 0 ? ib({
+             left: bb.left,
+             top: bb.top + Lb,
+             right: bb.right,
+             bottom: bb.bottom + Lb
+           }, Vb, 0) : 0;
+         Qb !== Lb && (0 === Qb ? Yb.style.removeProperty("--over-keys-lift") : Yb.style.setProperty("--over-keys-lift", `${Qb}px`))
```

#### 15. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L413-L445` → after: `L135-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L135-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L135-L139) · [Before (L413-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L413-L445)

```diff
-     var es = ts(110),
-       Ns = ts(42341);
-     const ms = Is.c - .05;
-     class sC {
-       constructor(ss, Cs, ts) {
-         this.camera = ss, this.scale = Cs, this.pitch = ts, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
-       }
-       get rise() {
-         return this.nametagRise
-       }
-       wear(ss, Cs) {
-         this.worn.set(ss, Cs), this.raise()
-       }
-       setFits(ss) {
-         this.fits = ss, this.raise()
-       }
- ... (17 more removed lines; see GitHub link above)
+ 
+     function lb(bb, Lb) {
+       var Qb;
+       const Yb = null === (Qb = bb.querySelector(":scope > .AuraBarWrapper")) || void 0 === Qb ? void 0 : Qb.getBoundingClientRect();
+       return (Yb && Yb.height > 0 ? Yb.top : Lb) - Hb
```

#### 16. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L447-L459` → after: `L141-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L141-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L141-L162) · [Before (L447-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L447-L459)

```diff
-     var CC = ts(40237),
-       tC = (ts(44649), ts(44041), ts(44658), ts(36605)),
-       kC = ts(38885),
-       oC = ts(44719);
-     let EC, PC, OC, zC, hC, pC, xC, DC, qC, fC, HC, TC, MC;
-     const wC = 8.33,
-       XC = document.createElement("canvas");
-     async function AC() {
-       await new Promise((ss => {
-         setTimeout((() => {
-           ss()
-         }), 100)
-       }))
+     const Nb = ".BottomScreenMessage, [data-passing-over-row]";
+ 
+     function sb(bb, Lb, Qb, Yb, Vb) {
+       const Hb = bb => bb.map((bb => bb.getBoundingClientRect())),
+         Sb = fb({
+           ...Qb,
+           obstacles: Hb(Qb.obstacles.filter((bb => !bb.matches(Nb))))
+         }),
+         rb = Lb.ownerDocument.defaultView,
+         mb = `${null===rb||void 0===rb?void 0:rb.innerWidth}x${null===rb||void 0===rb?void 0:rb.innerHeight}:${Yb}:${Math.round(Qb.rowTop)}`,
+         Ab = bb.get(Lb),
+         Fb = (null === Ab || void 0 === Ab ? void 0 : Ab.at) === mb ? (wb = Ab.rise, Xb = Sb, null === wb ? Xb : null === Xb ? wb : Math.max(wb, Xb)) : Sb;
+       var wb, Xb;
+       const Gb = fb({
+         ...Qb,
+         besideBottom: null === Fb ? Qb.besideBottom : Qb.rowTop - Fb,
+ ... (6 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L464-L476` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L165-L167) · [Before (L464-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L464-L476)

```diff
-     function uC(ss, Cs) {
-       if (!zC) return;
-       const Ps = (0, os.e)();
-       if (Ps.HZ(!1), ks.b.Player.meshApi.updatePlayerCosmetic(Ps.RY, xC, ss, Cs, !0), TC.wear(ss, Cs), "cape" === ss)
-         if (Cs === Es.e) hC.wG(!1);
-         else {
-           hC.wG(!0);
-           hC.material.diffuseTexture = new Ts.e(ts(41995)(`./cape_${Cs}.png`), hC.JY(), {
-             invertY: !1,
-             samplingMode: Ts.e.NEAREST_NEAREST_MIPLINEAR
-           })
-         }
-       "pet" === ss ? SC.pet = fC.setPet(Cs) : "aura" === ss ? SC.aura = fC.setAura(Cs) : SC[ss] = qC.update(ss, Cs)
+     function xb(bb, Lb, Qb, Yb) {
+       var Vb;
+       return (null === Lb || void 0 === Lb ? void 0 : Lb.shift) !== Qb.shift && bb.style.setProperty(Yb.shift, `${Qb.shift}px`), (null === Lb || void 0 === Lb ? void 0 : Lb.rise) !== Qb.rise && zb(bb, Yb.riseClass, Yb.rise, Qb.rise), (null !== (Vb = null === Lb || void 0 === Lb ? … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L479-L481` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L170-L171) · [Before (L479-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L479-L481)

```diff
-     function nC(ss, Cs) {
-       const [ts, ks] = (0, kC.g)(ss, Cs, window.devicePixelRatio);
-       EC.setSize(Math.max(ts, Math.floor(ss)), Math.max(ks, Math.floor(Cs)))
+     function zb(bb, Lb, Qb, Yb) {
+       bb.classList.toggle(Lb, null !== Yb), null === Yb ? bb.style.removeProperty(Qb) : bb.style.setProperty(Qb, `${Yb}px`)
```

#### 19. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L483-L567` → after: `L173-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L173-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L173-L194) · [Before (L483-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L483-L567)

```diff
-     let vC = 0;
-     class lC {
-       constructor(ss, Cs) {
-         var ts;
-         this.framing = Cs, this.ready = MC, this.dev = {
-           canvas: () => XC,
-           captureFrame: ss => (0, oC.e)((() => this.closed ? null : XC), (ss => {
-             const Cs = OC.onAfterRenderObservable.addOnce(ss);
-             return () => {
-               OC.onAfterRenderObservable.remove(Cs)
-             }
-           }), ss),
-           isolateHead(ss) {
-             const Cs = pC.getNodeNames(xC);
-             for (let ts = 0; ts < Cs.length; ts++) "HeadMesh" !== Cs[ts] && "__root__" !== Cs[ts] && "TorsoNode" !== Cs[ts] && pC.setNodeEnabled(xC, ts, !1);
-             if (ss) {
- ... (69 more removed lines; see GitHub link above)
+   },
+   11120: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => fb,
+       h: () => Ab
+     });
+     var Yb = Qb(11112);
+     const Vb = new WeakMap,
+       Hb = new WeakMap,
+       Sb = new WeakMap,
+       rb = new WeakMap,
+       fb = "(orientation: portrait) and (max-width: 600px)";
+ 
+     function mb(bb, Lb) {
+       const Qb = bb.getBoundingClientRect();
+       if (0 === Qb.width) return null;
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L572-L580` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L199) · [Before (L572-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L572-L580)

```diff
-       let {
-         yaw: Cs,
-         pitch: ts,
-         radius: ks,
-         target: os
-       } = ss;
-       TC.orbit((() => {
-         PC.alpha = Cs, PC.beta = ts, ks && (PC.radius = ks), os && PC.target.set(os[0], os[1], os[2])
-       }))
+       Fb(bb) && Fb(bb)
```

#### 21. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L583-L586` → after: `L202-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L202-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L202-L227) · [Before (L583-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L583-L586)

```diff
-     function GC(ss, Cs) {
-       return ss.appendChild(XC), EC || function() {
-         EC = new hs.d(XC, !0, {
-           preserveDrawingBuffer: !0
+     function Fb(bb) {
+       var Lb, Qb, Ab;
+       const Fb = bb.documentElement.classList;
+       if (!Fb.contains("TouchHotbar") || !Fb.contains("TouchHotbarKeysAbove") || Yb.m.some((bb => Fb.contains(bb))) || !1 !== (null === (Lb = bb.defaultView) || void 0 === Lb || null === (Qb = Lb.matchMedia) || void 0 === Qb ? void 0 : Qb.call(Lb, fb).matches)) return !1;
+       const wb = bb.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
+         Xb = null === wb || void 0 === wb ? void 0 : wb.closest(".BottomMiddleElements"),
+         Gb = null === wb || void 0 === wb ? void 0 : wb.parentElement,
+         Tb = null === Gb || void 0 === Gb ? void 0 : Gb.querySelector(".HotBarGameItemsContainer");
+       if (!wb || !Xb || !Gb || !Tb || Xb.classList.contains("TouchInventoryOpen") || wb.querySelector("[data-pressing]")) return !1;
+       const kb = mb(wb, Fb),
+         ib = Sb.get(Xb),
+         ab = {
+           shift: 0,
+           rise: null
+         };
+       let lb = 0;
+ ... (10 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L588-L633` → after: `L229-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L229-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L229-L247) · [Before (L588-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L588-L633)

```diff
-         const ss = (0, os.e)();
-         EC.hOs = ss.CD.engine.hOs, OC = new ps.e(EC), OC.clearColor = new fs.d(0, 0, 0, 0), OC.ambientColor = new fs.Color3(1, 1, 1), PC = new xs.c("aM", 0, 0, 1, Ds.pH.Zero(), OC), PC.attachControl(XC, !0), PC.panningSensibility = 0, TC = new sC(PC, wC, tC.b.player.pitch), MC =  … [truncated]
-           zC = Cs.meshApi, hC = Cs.capeMesh, pC = ss.CD.oN, xC = (0, ks.g)("Player", wC, !0, !0), pC.setPosition(xC, 0, -wC, 0);
-           const ts = pC.getNamedNode(xC, "BodyMesh");
-           pC.attachTransformNode(hC, xC, ts), pC.set(xC, "aOpacity", 1), pC.h_(xC, "aOpacity", 1), qC = new ws.e(OC, pC, xC), fC = new bs(OC, wC), HC = new ds(OC, wC), DC = new Ms.AnimatorState, DC.mD = ss, DC.thinInstMgr = pC, DC.zN = xC, DC.XPs = pC.RPs(xC, 0), DC.modelLifeform … [truncated]
-           const os = hC.P_().boundingBox;
-           hC.position.y = ((24 - os.maximum.y + os.minimum.y) / 2 - 1 / 32) / wC, hC.position.z = -1 / wC, hC.rotationQuaternion = null;
-           const Es = Math.PI / 18,
-             Ps = os.maximum.y / wC;
-           hC.rotation.x = Es;
-           const Os = Math.cos(Es),
-             zs = Math.sin(Es);
-           hC.position.y += Ps * (1 - Os) + 0 * zs, hC.position.z -= Ps * zs + 0 * (1 - Os);
-           const hs = new Hs.StandardMaterial("capeMaterial", hC.JY());
-           hC.material = hs;
-           const ps = new fs.Color3(1, 1, 1);
- ... (30 more removed lines; see GitHub link above)
+         const rb = Gb.getBoundingClientRect().top,
+           fb = (0, Yb.n)(Xb, rb),
+           mb = (0, Yb.C)(Xb).filter((bb => !bb.classList.contains("BottomScreenMessage"))),
+           Ab = (null !== (Nb = null === ib || void 0 === ib ? void 0 : ib.shift) && void 0 !== Nb ? Nb : 0) === ab.shift,
+           wb = (bb, Vb) => {
+             const Hb = Lb.left + Vb;
+             return (0, Yb.t)(bb, Xb, {
+               left: Hb,
+               right: Hb + Qb,
+               height: Sb,
+               rowTop: rb,
+               besideBottom: fb,
+               obstacles: mb
+             }, `${Math.round(Lb.left)}+${Vb}:${Math.round(Qb)}x${Math.round(Sb)}`, Ab)
+           };
+         if (ab.rise = wb(Vb, ab.shift), 0 !== ab.shift && (Fb.contains("HudMove-shop") || Fb.contains("HudMove-bag"))) {
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L635-L648` → after: `L249-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L249-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L249-L254) · [Before (L635-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L635-L648)

```diff
-     }(0, ks.h)(Ds.g, qs), (0, Ds.k)({
-       disableUnusedSpecularTerm: ks.d,
-       isLightingDisabled: ss => ss instanceof xs.StandardMaterial && ss.disableLighting
-     });
-     var fs = ts(41877);
-     class Hs extends((0, ks.e)(fs.e)) {}(0, ks.h)(fs.e, Hs);
-     var Ts = ts(41988),
-       Ms = ts(40285),
-       ws = ts(41232),
-       Xs = ts(40386);
-     class As extends((0, ks.e)(Ts.d)) {}(0, ks.h)(Ts.d, As);
-     class Ss extends((0, ks.e)(Ms.d)) {}(0, ks.h)(Ms.d, Ss);
-     class us extends((0, ks.e)(ws.p)) {}(0, ks.h)(ws.p, us);
-     class ns extends((0, ks.e)(Xs.b)) {}(0, ks.h)(Xs.b, ns)
+       return Sb.set(Xb, ab), (null !== (Ab = rb.get(Xb)) && void 0 !== Ab ? Ab : 0) !== lb && (0 === lb ? Xb.style.removeProperty("--touch-keys-above-moved-drop") : Xb.style.setProperty("--touch-keys-above-moved-drop", `${lb}px`), rb.set(Xb, lb)), (0, Yb.K)(Xb, ib, ab, {
+         shift: "--touch-keys-above-shift",
+         riseClass: "KeysAboveUp",
+         rise: "--touch-keys-above-rise"
+       })
+     }
```

#### 24. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L650` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L256) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L650)

```diff
-   36431: (ss, Cs, ts) => {
+   11098: (bb, Lb, Qb) => {
```

#### 25. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L652` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L258-L259) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L652)

```diff
-       c: () => Es
+       b: () => gb,
+       f: () => Mb
```

#### 26. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L654` → after: `L261-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L261-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L261-L272) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L654)

```diff
-     var ks = ts(1544);
+     var Yb = Qb(73),
+       Vb = Qb(30),
+       Hb = Qb(11082),
+       Sb = Qb(3961),
+       rb = Qb(11104),
+       fb = Qb(5472),
+       mb = Qb(1395),
+       Ab = Qb(11112),
+       Fb = Qb(11120);
+     const wb = 8,
+       Xb = 10,
+       Gb = 6.5;
```

#### 27. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L656-L658` → after: `L274-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L274-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L274-L303) · [Before (L656-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L656-L658)

```diff
-     function os() {
-       var ss, Cs;
-       return null !== (ss = null === (Cs = screen.orientation) || void 0 === Cs ? void 0 : Cs.type) && void 0 !== ss ? ss : innerWidth > innerHeight ? "landscape" : "portrait"
+     function Tb(bb) {
+       var Lb, Qb, Yb, Vb;
+       const Hb = bb.querySelector(".BottomMiddleElements"),
+         Sb = null === Hb || void 0 === Hb || null === (Lb = Hb.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === Lb ? void 0 : Lb.getBoundingClientRect();
+       if (!Hb || !Sb || 0 === Sb.width || Hb.classList.contains("TouchInventoryOpen")) return;
+       const fb = null === (Qb = Hb.querySelector(":scope > .AuraBarWrapper")) || void 0 === Qb ? void 0 : Qb.getBoundingClientRect(),
+         mb = parseFloat(null !== (Yb = null === (Vb = bb.defaultView) || void 0 === Vb ? void 0 : Vb.getComputedStyle(bb.documentElement).fontSize) && void 0 !== Yb ? Yb : "") || 16,
+         Fb = [...(0, Ab.C)(Hb), ...Array.from(Hb.querySelectorAll(Ab.i)), ...Array.from(Hb.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((bb => bb.classList.contains("TouchInventoryKey") ? (0, rb.h)(bb) : bb.getBoundingClientRect())).filter((bb => null !== b … [truncated]
+         Tb = fb && fb.height > 0 ? null : function(bb) {
+           let {
+             slotsLeft: Lb,
+             slotsRight: Qb,
+             slotsTop: Yb,
+             reach: Vb,
+             minRoom: Hb,
+             boxes: Sb
+ ... (14 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L660-L688` → after: `L305-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L305-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L305-L330) · [Before (L660-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L660-L688)

```diff
-     const Es = new class {
-       constructor() {
-         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
-           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
-         }
-       }
-       isHeld() {
-         return this.holding && os() !== this.heldOrientation && (this.holding = !1), this.holding
-       }
-       hold() {
-         this.heldOrientation = os(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
-           this.holding && (0, ks.mH)(new Error("Game view size held for 60 s"))
-         }), 6e4)
-       }
-       release() {
-         clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
- ... (13 more removed lines; see GitHub link above)
+     var kb = Qb(11127);
+ 
+     function ib(bb) {
+       var Lb, Qb, Yb, Vb;
+       let Hb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lb => (0, Ab.G)({
+         ...bb,
+         ...Lb
+       });
+       if (bb.shopMoved) {
+         const Lb = (0, Ab.O)({
+             start: bb.slotsLeft,
+             end: bb.slotsRight,
+             width: bb.width,
+             zoneRight: bb.zoneRight
+           }),
+           Qb = bb.slotsLeft + Lb;
+ ... (10 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L691-L694` → after: `L333-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L333-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L333-L372) · [Before (L691-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L691-L694)

```diff
-       onRelease(ss) {
-         return this.resizers.add(ss), () => {
-           this.resizers.delete(ss)
-         }
+       const Sb = null !== (Lb = bb.endLift) && void 0 !== Lb ? Lb : 0,
+         rb = Math.min(null !== (Qb = bb.roomWidth) && void 0 !== Qb ? Qb : bb.width, bb.width),
+         fb = Math.min(null !== (Yb = bb.roomHeight) && void 0 !== Yb ? Yb : bb.height, bb.height),
+         mb = Sb > 0 || rb !== bb.width || fb !== bb.height,
+         Fb = {
+           overSlots: !1,
+           left: bb.endRight - rb,
+           right: bb.endRight,
+           height: fb,
+           besideBottom: bb.endBottom,
+           judge: mb
+         },
+         wb = function(bb, Lb, Qb, Yb) {
+           const Vb = Ab.e;
+           return Nb(bb, Lb, Qb, Yb, bb.touchKeys, Vb, (bb => ({
+             left: Lb.left - Vb,
+ ... (24 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L706-L730` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L377) · [Before (L706-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L706-L730)

```diff
-       return ss.getContext("2d", Cs)
-     }
-     ts.d(Cs, {
-       d: () => os,
-       g: () => ks
-     })
-   },
-   44719: (ss, Cs, ts) => {
-     function ks(ss, Cs, ts) {
-       return new Promise((ks => {
-         const os = setTimeout((() => {
-             Es(), ks(null)
-           }), ts),
-           Es = Cs((() => {
-             clearTimeout(os);
-             const Cs = ss();
- ... (9 more removed lines; see GitHub link above)
+       return null === Lb ? null : Math.min(Lb, Math.max(0, Math.floor(bb.rowTop - bb.height)))
```

#### 31. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L744-L747` → after: `L380-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L380-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L380-L388) · [Before (L744-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L744-L747)

```diff
-     function Es(ss, Cs, ts) {
-       let [Es, Ps] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, Cs], Os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ks, zs = Math.min(Number.isFinite(ts) && ts > 0 ? ts : 1, os);
-       const hs = Math.max(0, Es, ss) * Math.max(0, Ps, Cs) * zs * zs;
-       return hs > Os && (zs *= Math.sqrt(Os / hs)), [Math.max(1, Math.floor(Math.max(0, ss) * zs)), Math.max(1, Math.floor(Math.max(0, Cs) * zs))]
+     function lb(bb, Lb, Qb, Yb) {
+       var Vb;
+       const Hb = Lb.right - Math.max(bb.width, sb);
+       return Nb(bb, Lb, Qb, Yb, null !== (Vb = bb.keyFaces) && void 0 !== Vb ? Vb : [], Ab.g, (Qb => ({
+         left: Hb,
+         top: Qb - Math.max(bb.height, sb),
+         right: Lb.right,
+         bottom: Qb
+       })))
```

#### 32. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L761-L762` → after: `L391-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L391-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L391-L400) · [Before (L761-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L761-L762)

```diff
-     function Ps() {
-       return Es
+     function Nb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+       return (0, Ab.H)(Qb, Vb, (Qb => Sb(null === Qb ? Lb.besideBottom : bb.rowTop - Qb)), (Qb => {
+         var Vb;
+         const Sb = Qb - Hb;
+         return null !== (Vb = Yb({
+           ...Lb,
+           besideBottom: Sb,
+           judge: !0
+         })) && void 0 !== Vb ? Vb : Math.ceil(bb.rowTop - Sb)
+       }))
```

#### 33. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L766` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L408) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L766)

```diff
-       ss !== Es && (Es = ss, ks.j.vx(os, ss))
+       Jb(bb) && Jb(bb), (0, Fb.h)(bb), (0, kb.e)(bb), (0, Ab.y)(bb), Tb(bb)
```

#### 34. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L769-L775` → after: `L411-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L411-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L411-L481) · [Before (L769-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L769-L775)

```diff
-     function zs(ss, Cs) {
-       return null !== ss && null !== Cs && ss > Cs
-     }
-   },
-   39015: (ss, Cs, ts) => {
-     function ks() {
-       return ts(39020)
+     function Jb(bb) {
+       var Lb, Qb, Yb;
+       const Vb = bb.documentElement.classList;
+       if (!(0, Ab.u)(Vb) || Vb.contains("HudMove-shop") && (null === (Lb = bb.defaultView) || void 0 === Lb || null === (Qb = Lb.matchMedia) || void 0 === Qb || !Qb.call(Lb, mb.d).matches)) return !1;
+       const Hb = bb.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
+         Sb = null === Hb || void 0 === Hb ? void 0 : Hb.parentElement,
+         rb = null === Hb || void 0 === Hb ? void 0 : Hb.closest(".BottomMiddleElements"),
+         fb = null === rb || void 0 === rb ? void 0 : rb.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
+       if (!Hb || !Sb || !rb || !fb || rb.classList.contains("TouchInventoryOpen")) return !1;
+       const Fb = Hb.getBoundingClientRect(),
+         wb = function(bb, Lb) {
+           var Qb;
+           const Yb = Lb.querySelector(".BagKey");
+           if (bb.documentElement.classList.contains("TouchHotbarHasBag") && Yb) {
+             const bb = Lb.getBoundingClientRect(),
+               Qb = Yb.offsetHeight,
+ ... (55 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L778-L779` → after: `L484-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L484-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L484-L488) · [Before (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L778-L779)

```diff
-     function os() {
-       return ts(39022)
+     function eb(bb) {
+       return Array.from(bb.querySelectorAll(Kb)).flatMap((bb => {
+         const Lb = bb.firstElementChild ? (0, rb.e)(bb) : null;
+         return Lb && Lb.right > Lb.left && Lb.bottom > Lb.top ? [Lb] : []
+       }))
```

#### 36. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L783` → after: `L493-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L493-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L493-L555) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L783)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(ss)
+       return Array.from(bb.querySelectorAll(Kb)).flatMap((bb => {
+         const Lb = bb.getBoundingClientRect();
+         return Lb.width > 0 && Lb.height > 0 ? [(0, Hb.k)(Lb)] : []
+       }))
+     }
+ 
+     function Mb(bb, Lb, Qb) {
+       (0, Yb.useLayoutEffect)((() => {
+         var Lb;
+         const Yb = null === (Lb = bb.current) || void 0 === Lb ? void 0 : Lb.closest(".BottomMiddleElements");
+         if (!Yb || Qb) return;
+         const Hb = new ResizeObserver((() => {
+           Gb(!1)
+         }));
+         let rb = "";
+         const mb = new MutationObserver((bb => {
+ ... (47 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L791` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L558) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L791)

```diff
-   44663: (ss, Cs, ts) => {
+   11127: (bb, Lb, Qb) => {
```

#### 38. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L795` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L561) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L795)

```diff
-       h: () => Ns
+       g: () => Gb
```

#### 39. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L797-L811` → after: `L563-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L563-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L563-L642) · [Before (L797-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L797-L811)

```diff
-     var ks = ts(43819),
-       os = ts(44666),
-       Es = ts(44707),
-       Ps = ts(44674),
-       Os = ts(40893),
-       zs = ts(40896),
-       hs = ts(40899),
-       ps = ts(40902),
-       xs = ts(40360),
-       Ds = ts(40323),
-       qs = ts(40328),
-       fs = ts(44678),
-       Hs = ts(40304),
-       Ts = ts(40317),
-       Ms = ts(40294);
+     var Yb = Qb(11082),
+       Vb = Qb(11112),
+       Hb = Qb(11120),
+       Sb = Qb(5961);
+     const rb = 36;
+ 
+     function fb(bb, Lb, Qb, Hb) {
+       var Sb, rb;
+       let fb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Vb.e;
+       if (!Lb) return {
+         x: 0,
+         y: 0
+       };
+       const mb = {
+         left: Lb.left - fb,
+         top: Lb.top - fb,
+ ... (64 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L814-L818` → after: `L645-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L645-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L645-L654) · [Before (L814-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L814-L818)

```diff
-       return Object.assign((function(ss, ts, ks, os) {
-         return Cs(this.featureState, ss, ts, ks, os)
-       }), {
-         Kx: ss
-       })
+       var Qb;
+       const Yb = `${Lb.x},${Lb.y}`;
+       if ((null !== (Qb = Ab.get(bb)) && void 0 !== Qb ? Qb : "0,0") !== Yb) {
+         Ab.set(bb, Yb);
+         for (const [Qb, Vb] of [
+             [Fb[0], 0 === Lb.x ? "" : `${Lb.x}px`],
+             [Fb[1], 0 === Lb.y ? "" : `${Lb.y}px`],
+             [Fb[2], "0,0" === Yb ? "" : "1"]
+           ]) "" === Vb ? bb.style.removeProperty(Qb) : bb.style.setProperty(Qb, Vb)
+       }
```

#### 41. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L822-L833` → after: `L659-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L659-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L659-L710) · [Before (L822-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L822-L833)

```diff
-       const Cs = class extends fs.b {
-           constructor(Cs, ts) {
-             const ks = (0, Ts.kb)(Cs),
-               os = ks && (0, Ts.z)(ks, ss.name);
-             for (var Es = arguments.length, Ps = new Array(Es > 2 ? Es - 2 : 0), Os = 2; Os < Es; Os++) Ps[Os - 2] = arguments[Os];
-             super(Cs, ss.name, ss.priority, os ? os.defines : ss.defines(...Ps), !1), this.featureState = void 0, this.featureState = ts, this._pluginManager._addPlugin(this), this._enable(!0), (0, Ts.D)(this._material, ss, this.featureState, this._pluginDefineNames)
-           }
-           getClassName() {
-             return ss.className
-           }
-           isCompatible(ss) {
-             return ss === Ms.d.GLSL || ss === Ms.d.WGSL
+       const {
+         classList: Lb,
+         style: Qb
+       } = bb, Yb = Lb.contains("Resting") || Lb.contains("AutorunHome");
+       return [Lb.contains("Resting"), Yb, Qb.display, Qb.width, Yb ? Qb.transform : "" !== Qb.transform].join("|")
+     }
+ 
+     function Tb(bb) {
+       var Lb;
+       const Qb = bb.documentElement.classList,
+         Yb = bb.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
+         Ab = null === Yb || void 0 === Yb ? void 0 : Yb.closest(".BottomMiddleElements"),
+         Fb = null !== Ab && void 0 !== Ab ? Ab : bb.querySelector(".BottomMiddleElements"),
+         Gb = bb.defaultView,
+         Tb = (0, Vb.u)(Qb) && !Qb.contains("HudMove-shop");
+       if (!Yb || !Ab || !Gb || !Qb.contains("TouchHotbar") || !Tb && (!Qb.contains("TouchHotbarKeysAbove") || !0 !== (null === (Lb = Gb.matchMedia) || void 0 === Lb ? void 0 : Lb.call(Gb, Hb.d).matches)) || "hidden" === getComputedStyle(Yb).visibility) return void(Fb && wb(Fb, {
+ ... (36 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L835-L845` → after: `L712-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L712-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L712-L732) · [Before (L835-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L835-L845)

```diff
-         },
-         ts = (0, Hs.i)(ss);
-       for (const [ks, os] of Object.entries(Hs.b)) {
-         const Es = ss[ks];
-         if (Es) {
-           const ss = ts[ks];
-           Object.defineProperty(Cs.prototype, os, {
-             value: ws(Es, ss),
-             writable: !0,
-             configurable: !0
-           })
+         }(Qb, fb) : null;
+         if (mb) return mb;
+         if ("drawn" === rb) {
+           var Ab;
+           const bb = (null !== (Ab = Qb.querySelector(".JoystickBase")) && void 0 !== Ab ? Ab : Qb).getBoundingClientRect();
+           return bb.width > 0 ? {
+             left: bb.left,
+             top: bb.top,
+             right: bb.right,
+             bottom: bb.bottom
+           } : null
+         }
+         const Fb = parseFloat(Qb.style.width);
+         if (!(Fb > 0)) return null;
+         const wb = fb.left + .15 * Lb.innerWidth,
+           Xb = fb.top + .5 * Lb.innerHeight;
+ ... (5 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L850-L853` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L815) · [Before (L850-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L850-L853)

```diff
-     class As extends(Xs(Os.d)) {}
-     var Ss = ts(43406),
-       us = ts(44681),
-       ns = ts(44683);
+     const Xb = `.TouchInventoryKey, .TouchSprintKey, ${Sb.e}`;
```

#### 44. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L855-L867` → after: `L817-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L817-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L817-L832) · [Before (L855-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L855-L867)

```diff
-     function vs(ss, Cs, ts) {
-       return (0, ns.h)(ts, Cs.urls, (() => async function(ss, Cs, ts) {
-         const {
-           width: ks
-         } = ss[0].getSize(), os = ss.map(((ss, ts) => {
-           var os;
-           const Es = Math.round(ss.getSize().height / ks),
-             Ps = null === Cs || void 0 === Cs ? void 0 : Cs[ts];
-           return {
-             pixels: Ps && Ps.byteLength === ks * ks * Es * 4 ? Ps : null !== (os = ls.get(ss.getInternalTexture())) && void 0 !== os ? os : ss._readPixelsSync(),
-             layers: Es
-           }
-         })), Es = Math.min(ts.zH().getCaps().texture2DArrayMaxLayerCount, 256), Os = (0, ns.e)(os, ks, Es).map((ss => {
+     function Gb(bb, Lb) {
+       const Qb = Lb.map((Lb => {
+         const Qb = bb.ownerDocument.createElement("div");
+         return Qb.className = `TouchSlotProbe TouchSlot${Lb}`, {
+           slot: Lb,
+           probe: Qb
+         }
+       }));
+       bb.append(...Qb.map((bb => {
+         let {
+           probe: Lb
+         } = bb;
+         return Lb
+       })));
+       try {
+         const Yb = Qb.map((bb => {
```

#### 45. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L869-L870` → after: `L834-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L834-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L834-L835) · [Before (L869-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L869-L870)

```diff
-             pixels: Cs,
-             layers: os
+             slot: Lb,
+             probe: Qb
```

#### 46. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L873-L874` → after: `L838-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L838-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L838-L839) · [Before (L873-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L873-L874)

```diff
-             atlas: new us.c(Cs, ks, ks, os, Ss.d.TEXTUREFORMAT_RGBA, ts, !0, !1, Ps.e.NEAREST_NEAREST_MIPLINEAR),
-             layers: os
+             slot: Lb,
+             face: Ab(Qb)
```

#### 47. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L877-L894` → after: `L842-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L842-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L842-L865) · [Before (L877-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L877-L894)

```diff
-         return ss.forEach(((ss, Cs) => {
-           const ks = ss.getInternalTexture();
-           ls.has(ks) || (! function(ss, Cs) {
-             const ts = Cs.createRawTexture(new Uint8Array(4), 1, 1, Ss.d.TEXTUREFORMAT_RGBA, !1, !1, Ps.e.NEAREST_SAMPLINGMODE);
-             ss._hardwareTexture.release(), Cs.unbindAllTextures(), ts._swapAndDie(ss, !1)
-           }(ks, ts.zH()), ls.set(ks, os[Cs].pixels))
-         })), Os
-       }(ss, Cs.pixels, ts)))
-     }
-     const ls = new WeakMap;
-     var Vs = ts(40909);
-     class Gs extends(Xs(zs.g)) {
-       constructor(ss, Cs) {
-         super(ss, Cs), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Cs.textures.map((ss => ss.mirror)), Cs.useWebGL2 && !Cs.imagesPerAtlas.length && Cs.textureAtlases.splice(0, Cs.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ss … [truncated]
-           ss.onLoadObservable.add((ss => {
-             this.setTextureArrayData(ss, Cs).catch((ss => {
- ... (2 more removed lines; see GitHub link above)
+         if (Yb.every((bb => {
+             let {
+               face: Lb
+             } = bb;
+             return null === Lb
+           }))) return null;
+         const Vb = [...bb.querySelectorAll(":scope > .TouchKeyHit")].filter((bb => bb.classList.contains("BoostKey") || !Lb.some((Lb => bb.classList.contains(`TouchSlot${Lb}`))))).map(wb),
+           Sb = [...bb.ownerDocument.querySelectorAll(Xb)].map(Fb);
+         return function(bb, Lb) {
+           const Qb = [...Lb],
+             Yb = [],
+             Vb = [];
+           for (const {
+               face: rb,
+               slot: mb
+             }
+ ... (8 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L896-L908` → after: `L867-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L867-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L867-L872) · [Before (L896-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L896-L908)

```diff
-         })), (0, Vs.n)(Cs, ss.shaderLanguage)
-       }
-       async setTextureArrayData(ss, Cs) {
-         const ts = this.featureState,
-           {
-             width: ks,
-             height: os
-           } = ss.getSize(),
-           Es = this._material.shaderLanguage;
-         if (!ts.useWebGL2) return void(0, Vs.i)(this._material, ts, Cs, ks, Math.round(os / ks), Es);
-         if (this.loaded.add(Cs), this.loaded.size < this.mirrors.length) return;
-         const Ps = await vs(this.mirrors, ts.sources, this._material.JY());
-         (0, Vs.e)(this._material, ts, Ps, ks, Es)
+         }(Yb, [...Vb, ...Sb].filter((bb => null !== bb)))
+       } finally {
+         for (const {
+             probe: bb
+           }
+           of Qb) bb.remove()
```

#### 49. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L911-L922` → after: `L875-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L875-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L875-L928) · [Before (L911-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L911-L922)

```diff
-     var as = ts(44690),
-       Fs = ts(43860),
-       Bs = ts(40163),
-       bs = ts(44692),
-       cs = ts(43967),
-       Ks = ts(43852),
-       Rs = ts(44637),
-       Ls = ts(40556),
-       gs = ts(44699);
-     class Us extends as.e {
-       getData() {
-         return null
+ 
+     function Tb(bb, Lb) {
+       const [Qb, Hb] = (0, Yb.useState)((() => (0, rb.l)(bb)));
+       return (0, Yb.useLayoutEffect)((() => {
+         var Qb;
+         const Yb = Lb.current;
+         if (!Yb) return;
+         const fb = (0, rb.l)(bb),
+           Ab = () => {
+             const bb = Gb(Yb, fb);
+             Hb((Lb => {
+               const Qb = null !== bb && void 0 !== bb ? bb : Lb.length === fb.length ? Lb : fb;
+               return Qb.join() === Lb.join() ? Lb : Qb
+             }))
+           };
+         Ab(), window.addEventListener("resize", Ab);
+ ... (38 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L924-L926` → after: `L930-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L930-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L930-L948) · [Before (L924-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L924-L926)

```diff
-       _rebuild() {}
-       restore() {
-         super._rebuild()
+     }
+ 
+     function Hb(bb) {
+       return 0 === bb.length ? null : bb.reduce(((bb, Lb) => ({
+         left: Math.min(bb.left, Lb.left),
+         top: Math.min(bb.top, Lb.top),
+         right: Math.max(bb.right, Lb.right),
+         bottom: Math.max(bb.bottom, Lb.bottom)
+       })))
+     }
+ 
+     function Sb(bb, Lb) {
+       const Qb = Math.max(0, (Lb - (bb.right - bb.left)) / 2),
+         Yb = Math.max(0, (Lb - (bb.bottom - bb.top)) / 2);
+       return {
+         left: bb.left - Qb,
+ ... (3 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L929-L953` → after: `L951-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L951-L965) · [Before (L929-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L929-L953)

```diff
-     const ys = {
-       Mesh: bs.b,
-       TransformNode: Rs.c,
-       lx: as.e,
-       VertexBuffer: as.h,
-       BoundingInfo: Fs.b,
-       pH: Bs.pH,
-       ArenaBuffer: Us,
-       SubMesh: Ks.d,
-       VertexData: cs.e,
-       MirroredGeometry: gs.e,
-       meshFromArrays: gs.i,
-       plainMeshFromArrays: gs.j
-     };
-     (0, Ls.f)(ys);
-     var Ws = ts(40400);
- ... (9 more removed lines; see GitHub link above)
+ 
+     function rb(bb, Lb) {
+       return Lb.x >= bb.left && Lb.x <= bb.right && Lb.y >= bb.top && Lb.y <= bb.bottom
+     }
+ 
+     function fb(bb, Lb, Qb) {
+       let Yb = null,
+         Hb = 1 / 0;
+       for (const {
+           id: Vb,
+           box: Sb
+         }
+         of Lb) {
+         const Lb = (Sb.right - Sb.left) * (Sb.bottom - Sb.top);
+         rb(Sb, bb) && Lb < Hb && (Hb = Lb, Yb = Vb)
```

#### 52. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L955-L956` → after: `L967-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L967-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L967-L977) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L955-L956)

```diff
-       dispose(ss) {
-         (0, Ws.k)(this._material), super.dispose(ss)
+       if (null !== Yb) return Yb;
+       let fb = 1 / 0;
+       for (const {
+           id: mb,
+           box: Ab
+         }
+         of Lb) {
+         if (!rb(Sb(Ab, Qb), bb)) continue;
+         const Lb = Vb(Ab),
+           Hb = Math.hypot(bb.x - Lb.x, bb.y - Lb.y);
+         Hb < fb && (fb = Hb, Yb = mb)
```

#### 53. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L960-L976` → after: `L982-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L982-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L982-L987) · [Before (L960-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L960-L976)

```diff
-     function rs(ss, Cs) {
-       if (!(Cs instanceof ks.StandardMaterial) || Cs.specularTexture) return;
-       const {
-         r: ts,
-         g: os,
-         b: Es
-       } = Cs.specularColor;
-       0 === ts && 0 === os && 0 === Es && (ss.SPECULARTERM = !1)
-     }(0, ps.e)({
-       disableUnusedSpecularTerm: rs
-     });
-     var Zs = ts(40335),
-       Qs = ts(40562);
-     const Is = new RegExp(`^#define ${hs.b}\\s*$`, "m");
-     class Ys extends(Xs(hs.h)) {
-       constructor(ss, Cs) {
- ... (1 more removed lines; see GitHub link above)
+     function mb(bb, Lb, Qb) {
+       return {
+         left: Qb.left,
+         top: Qb.top,
+         right: bb - Qb.right,
+         bottom: Lb - Qb.bottom
```

#### 54. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L978-L991` → after: `L989-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L989-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L989-L995) · [Before (L978-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L978-L991)

```diff
-       prewarmDitherTwins(ss) {
-         const Cs = new WeakSet;
-         ss.onEffectCreatedObservable.add((ts => {
-           let {
-             effect: ks,
-             subMesh: os
-           } = ts;
-           if (this.featureState.prewarmingDither || Cs.has(ks)) return;
-           Cs.add(ks);
-           const Es = null === os || void 0 === os ? void 0 : os.getMesh();
-           Es && !Is.test(ks.defines) && ss.JY().onAfterRenderObservable.addOnce((() => {
-             this.prewarmDither(Es) || Cs.delete(ks)
-           }))
-         }))
+     }
+ 
+     function Ab(bb, Lb, Qb, Yb) {
+       const Vb = (bb, Lb, Qb) => Math.max(Math.min(Lb, 0), Math.min(Math.max(Qb, 0), bb));
+       return {
+         x: Vb(Lb, Yb.left - bb.left, Yb.right - bb.right),
+         y: Vb(Qb, Yb.top - bb.top, Yb.bottom - bb.bottom)
```

#### 55. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L993-L1002` → after: `L997-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L997-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L997-L1005) · [Before (L993-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L993-L1002)

```diff
-       prewarmDither(ss) {
-         if (this.Nf || ss.gR()) return !1;
-         const Cs = new Ks.d(0, 0, 0, 0, 0, ss, void 0, !1, !1);
-         this.featureState.prewarmingDither = !0;
-         try {
-           this._material.isReadyForSubMesh(ss, Cs)
-         } finally {
-           this.featureState.prewarmingDither = !1
-         }
-         return null !== Cs.effect
+     }
+ 
+     function Fb(bb, Lb, Qb, Yb, Vb) {
+       const Hb = bb.dx * Yb + Lb,
+         Sb = bb.dy * Vb + Qb,
+         rb = bb => Math.max(-1, Math.min(1, bb));
+       return {
+         dx: rb(Hb / Yb),
+         dy: rb(Sb / Vb)
```

#### 56. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1004-L1005` → after: `L1007-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1007-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1007-L1021) · [Before (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1004-L1005)

```diff
-       dispose(ss) {
-         this.Nf = !0, super.dispose(ss)
+     }
+ 
+     function wb(bb, Lb, Qb, Yb) {
+       return Lb <= 0 || Qb <= 0 ? 1 : Math.max(.05, Math.min(1, bb / Lb, Yb / Qb))
+     }
+ 
+     function Xb(bb, Lb, Qb) {
+       return Math.min(bb.right, Lb.right) - Math.max(bb.left, Lb.left) > Qb && Math.min(bb.bottom, Lb.bottom) - Math.max(bb.top, Lb.top) > Qb
+     }
+ 
+     function Gb(bb, Lb) {
+       const Qb = (bb, Lb, Qb, Yb) => Lb - bb > Yb - Qb ? Qb - bb > Lb - Yb ? Yb - Lb : Qb - bb : bb < Qb ? Qb - bb : Lb > Yb ? Yb - Lb : 0;
+       return {
+         x: Qb(bb.left, bb.right, Lb.left, Lb.right),
+         y: Qb(bb.top, bb.bottom, Lb.top, Lb.bottom)
```

#### 57. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1008-L1009` → after: `L1024-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1024-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1024-L1032) · [Before (L1008-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1008-L1009)

```diff
-     class ds extends(Xs(xs.b)) {}
-     const es = new Map;
+ 
+     function Tb(bb, Lb, Qb) {
+       return Xb(bb, {
+         left: 0,
+         top: 0,
+         right: Lb,
+         bottom: Qb
+       }, 0)
+     }
```

#### 58. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1012` → after: `L1035-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1035-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1035-L1044) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1012)

```diff
-       es.set(ss, Cs)
+       let {
+         avoid: Qb = null,
+         bounds: Yb = null
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, Vb = 0, Hb = 1 / 0;
+       return bb.forEach(((bb, Sb) => {
+         const rb = Lb.filter((Lb => Xb(bb, Lb, 0))).length,
+           fb = null !== Yb && (bb.left < Yb.left || bb.top < Yb.top || bb.right > Yb.right || bb.bottom > Yb.bottom),
+           mb = rb + (Qb && Xb(bb, Qb, 0) ? 1e3 : 0) + (fb ? 1e6 : 0);
+         mb < Hb && (Vb = Sb, Hb = mb)
+       })), Vb
```

#### 59. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1014-L1017` → after: `L1046-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1046-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1046-L1080) · [Before (L1014-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1014-L1017)

```diff
-     Ns(Os.d, As), Ns(zs.g, Gs), Ns(hs.h, Ys), Ns(ps.g, is), Ns(xs.b, ds), (0, Ds.c)({
-       create: (ss, Cs) => {
-         const ts = new ks.StandardMaterial(ss.name, Cs);
-         return (0, Zs.o)(ss, ts), ts.detailMap._pluginDefineNames
+   },
+   11077: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       A: () => wb,
+       D: () => Fb,
+       b: () => rb,
+       c: () => Nb,
+       d: () => lb,
+       h: () => ab,
+       i: () => fb,
+       l: () => Gb,
+       p: () => Ab,
+       q: () => xb,
+       s: () => sb,
+       u: () => mb,
+       w: () => Xb
+ ... (19 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1019-L1020` → after: `L1082-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1082-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1082-L1088) · [Before (L1019-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1019-L1020)

```diff
-       write: (ss, Cs, ts) => {
-         (0, Zs.W)(ss.mirror, Cs, ts)
+       Sb = bb => Vb.z.filter((Lb => Hb[Lb] === bb)),
+       rb = new Set(Sb("cluster")),
+       fb = new Set(Sb("inventory")),
+       mb = bb => "inventory" === bb || fb.has(bb),
+       Ab = bb => {
+         const Lb = Hb[bb];
+         return void 0 === Lb ? [] : [Lb, ...Ab(Lb)]
```

#### 61. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1022-L1025` → after: `L1090-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1090-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1090-L1114) · [Before (L1022-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1022-L1025)

```diff
-       addFeature: (ss, Cs, ts) => {
-         const ks = es.get(Cs.feature);
-         if (!ks) throw new Error(`${Cs.feature.name} has no plugin class (registerPluginClass)`);
-         new ks(ss.mirror, Cs.state, ...ts)
+       Fb = bb => [bb, ...Ab(bb)],
+       wb = (bb, Lb, Qb) => "bag" === bb && Lb ? Qb("inventory") ? ["inventory"] : Qb("shop") ? [bb, "shop"] : [bb] : [bb],
+       Xb = (bb, Lb, Qb, Vb) => {
+         const Hb = bb => {
+           const Hb = Lb[bb],
+             {
+               x: Sb,
+               y: rb
+             } = Hb && Vb(bb) ? (0, Yb.J)(Hb, Qb) : {
+               x: 0,
+               y: 0
+             };
+           return Hb && {
+             left: Hb.left + Sb,
+             top: Hb.top + rb,
+             right: Hb.right + Sb,
+ ... (9 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1027` → after: `L1116-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1116-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1116-L1286) · [Before (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1027)

```diff
-       texture: (ss, Cs, ts) => {
+       Gb = new Map([
+         ["cluster", rb],
+         ["inventory", fb]
+       ]),
+       Tb = ["cluster"],
+       kb = [...Tb, ...Vb.z.filter((bb => !Tb.includes(bb) && !Hb[bb]))],
+       ib = bb => [bb, ...Sb(bb).flatMap(ib)],
+       ab = kb.flatMap(ib).map((bb => ({
+         id: bb,
+         label: `hudLayout:${bb}`,
+         ...Vb.x[bb],
+         parent: Hb[bb]
+       }))),
+       lb = Object.fromEntries(ab.map((bb => [bb.id, bb]))),
+       Nb = "data-hud-el";
+ 
+ ... (155 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1029-L1034` → after: `L1288-L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1288-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1288-L1289) · [Before (L1029-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1029-L1034)

```diff
-           url: ks,
-           noMipmap: os,
-           invertY: Es,
-           samplingMode: Os,
-           data: zs,
-           sets: hs
+           id: Lb,
+           box: Hb
```

#### 64. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1036-L1038` → after: `L1291-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1291-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1291-L1344) · [Before (L1036-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1036-L1038)

```diff
-         if (!zs) {
-           const ts = new Ps.e(ks, Cs, os, Es, Os);
-           return Object.assign(ts, hs), void(0, qs.L)(ss, ts)
+         return !mb(Lb, Vb.id, Qb) && (wb(Lb) || wb(Vb.id)) && (0, Yb.o)(Hb, Vb.box, rb)
+       })) && Tb.add(Vb.id);
+       return [...Tb]
+     }
+   },
+   10871: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Vb,
+       c: () => Yb
+     });
+     const Yb = "controllerOpenKeyboard",
+       Vb = "controllerKeyboardVisible"
+   },
+   10968: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => ib,
+ ... (38 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1040-L1050` → after: `L1346-L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1346-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1346-L1367) · [Before (L1040-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1040-L1050)

```diff
-         const ps = {},
-           xs = new Promise(((ss, Cs) => {
-             ps.onLoad = ss, ps.onError = (ss, ts) => {
-               Cs(new Error(`${zs.context}: ${(null===ts||void 0===ts?void 0:ts.message)||ss||"Failed to load texture"}`))
-             }
-           })),
-           {
-             mimeType: Ds,
-             bytes: fs,
-             label: Hs
-           } = zs,
+         return Lb
+       };
+     let Tb = Gb(fb.j.getItem(Ab));
+     const kb = () => {
+       Tb = Gb(fb.j.getItem(Ab))
+     };
+     "undefined" !== typeof window && window.addEventListener("storage", (bb => {
+       bb.key !== fb.j.userKeyToStorageKey(Ab) && null !== bb.key || (kb(), rb.i.YF(Fb, Tb))
+     }));
+     const ib = () => Tb,
+       ab = bb => {
+         Tb = bb;
+         const Lb = (bb => mb.f.flatMap((Lb => {
+           const Qb = bb[Lb];
+           return void 0 === Qb ? [] : [
+             [wb[Lb], Qb]
+ ... (6 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1052-L1063` → after: `L1369-L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1369-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1369-L1371) · [Before (L1052-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1052-L1063)

```diff
-             noMipmap: os,
-             invertY: !1,
-             samplingMode: Os,
-             ...ps,
-             mimeType: Ds,
-             loaderOptions: void 0,
-             useSRGBBuffer: !1
-           },
-           Ms = new Ps.e(null, Cs, Ts);
-         Zs.p.set(Ms, xs), Object.assign(Ms, hs), Ms.updateURL(ks, fs);
-         const ws = Ms.getInternalTexture();
-         ws && (ws.label = Hs), ss.uvSet = Ms.coordinatesIndex, ss.matrix.set((0, Zs.M)(Ms)), (0, qs.L)(ss, Ms)
+             ...Tb
+           };
+         null === Yb || Yb === Qb ? delete Vb[bb] : Vb[bb] = Yb, Vb[bb] !== Tb[bb] && ab(Vb)
```

#### 67. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1065-L1077` → after: `L1373-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1373-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1373-L1379) · [Before (L1065-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1065-L1077)

```diff
-       cube: (ss, Cs, ts) => {
-         let {
-           rootUrl: ks,
-           files: Es,
-           noMipmap: Os,
-           luminance: zs
-         } = ts;
-         const {
-           samplingMode: hs
-         } = ss.sampler, ps = hs === (0, qs.z)(Os) ? null : () => {
-           (0, Zs.I)(xs, hs)
-         }, xs = new os.d(ks, Cs, null, Os, Es, ps, null, (0, qs.y)(zs));
-         xs.coordinatesMode = Ps.e.SKYBOX_MODE, (0, qs.L)(ss, xs)
+       Nb = bb => {
+         if (void 0 !== Tb[bb]) {
+           const Lb = {
+             ...Tb
+           };
+           delete Lb[bb], ab(Lb)
+         }
```

#### 68. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1079-L1094` → after: `L1381-L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1381-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1381-L1392) · [Before (L1079-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1079-L1094)

```diff
-       canvas: (ss, Cs, ts) => {
-         let {
-           width: ks,
-           height: os,
-           mipmaps: Os,
-           samplingMode: zs,
-           hasAlpha: hs = !1,
-           wrap: ps = Ps.e.CLAMP_ADDRESSMODE
-         } = ts;
-         const xs = new Es.b(Cs, {
-           width: ks,
-           height: os
-         }, ss, Os, zs);
-         xs.hasAlpha = hs, xs.wrapU = ps, xs.wrapV = ps;
-         const Ds = (0, Zs.w)(xs);
-         return (0, Zs.A)(Ds, xs), Ds
+       sb = () => {
+         Object.keys(Tb).length > 0 && ab({})
+       },
+       xb = () => (0, Hb.h)(Fb, Tb),
+       zb = () => {
+         const {
+           t: bb
+         } = (0, Sb.F)(), Lb = xb();
+         return (0, Vb.useMemo)((() => mb.f.map((Qb => {
+           var Yb;
+           return null !== (Yb = Lb[Qb]) && void 0 !== Yb ? Yb : bb(Qb)
+         }))), [bb, Lb])
```

#### 69. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1098` → after: `L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1395) · [Before (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1098)

```diff
-   44699: (ss, Cs, ts) => {
+   10961: (bb, Lb, Qb) => {
```

#### 70. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1100-L1102` → after: `L1397-L1399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1397-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1397-L1399) · [Before (L1100-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1100-L1102)

```diff
-       e: () => ps,
-       i: () => xs,
-       j: () => Ds
+       c: () => Hb,
+       f: () => Yb,
+       g: () => Vb
```

#### 71. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1104-L1176` → after: `L1401-L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1401-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1401-L1404) · [Before (L1104-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1104-L1176)

```diff
-     var ks = ts(44690),
-       os = ts(43659),
-       Es = ts(43860),
-       Ps = ts(43975),
-       Os = ts(44692),
-       zs = ts(43967),
-       hs = ts(40451);
-     class ps extends Ps.b {
-       constructor() {
-         super(...arguments), this.model = null, this.onGeometryUpdated = (ss, Cs) => {
-           this.releaseUnlessInstanced(Cs)
-         }, this.onLinked = null
-       }
-       link(ss) {
-         var Cs;
-         (0, hs.n)(ss), this.model = ss, null === (Cs = this.onLinked) || void 0 === Cs || Cs.call(this, ss)
- ... (57 more removed lines; see GitHub link above)
+     const Yb = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
+     const Vb = new class {
+         constructor() {
+           this.lastSendMs = -1 / 0
```

#### 72. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1178-L1187` → after: `L1406-L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1406-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1406-L1410) · [Before (L1178-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1178-L1187)

```diff
-         return Cs._updatable = Ps, Cs._boundingInfo = new Es.b(this.extend.minimum, this.extend.maximum), Cs.relink(), Cs
-       }
-       static mergeMeshes(ss, Cs, ts, ks, os, Es) {
-         const zs = ss[0].JY(),
-           hs = new Os.b(ss[0].name + "_merged", zs),
-           xs = new ps(Ps.b.RandomId(), zs, void 0, !1, hs);
-         try {
-           if (!Os.b.MergeMeshes(ss, Cs, ts, hs, os, Es)) return hs.dispose(), null
-         } catch (Ds) {
-           throw hs.dispose(), Ds
+         claim(bb) {
+           return !(bb - this.lastSendMs < 2e3) && (this.lastSendMs = bb, !0)
+         }
+         nextClaimMs() {
+           return this.lastSendMs + 2e3
```

#### 73. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1189` → after: `L1412-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1412-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1412-L1420) · [Before (L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1189)

```diff
-         return xs.relink(), hs
+       },
+       Hb = (bb, Lb, Qb) => {
+         if (!bb.startsWith("/")) return [];
+         const Yb = [];
+         for (let Vb = Lb.length - 1; Vb >= 0 && Yb.length < Qb; Vb--) {
+           const Qb = Lb[Vb].trim();
+           Qb.startsWith(bb) && Qb !== bb && !Yb.includes(Qb) && Yb.push(Qb)
+         }
+         return Yb
```

#### 74. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1191-L1192` → after: `L1422-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1422-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1422-L1475) · [Before (L1191-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1191-L1192)

```diff
-       removeVerticesData(ss) {
-         this.releaseUnlessInstanced(ss), super.removeVerticesData(ss)
+   },
+   11067: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => rb,
+       e: () => fb
+     });
+     var Yb = Qb(23),
+       Vb = Qb(1676),
+       Hb = Qb(111);
+     const Sb = {
+       blockMined: {
+         pattern: [18],
+         priority: 1,
+         minGapMs: 120
+       },
+       hitLanded: {
+ ... (38 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1194-L1195` → after: `L1477-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1477-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1477-L1484) · [Before (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1194-L1195)

```diff
-       dispose() {
-         this.release(), super.dispose()
+     };
+ 
+     function rb() {
+       return (0, Hb.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const fb = new class {
+       constructor(bb) {
+         this.deps = bb, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
```

#### 76. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1197` → after: `L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1486) · [Before (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1197)

```diff
-       releaseUnlessInstanced(ss) {
+       play(bb, Lb) {
```

#### 77. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1199-L1203` → after: `L1488-L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1488-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1488-L1515) · [Before (L1199-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1199-L1203)

```diff
-         ss && null !== (Cs = this.getVertexBuffer(ss)) && void 0 !== Cs && Cs.getIsInstanced() || this.release()
-       }
-       release() {
-         this.model && ((0, hs.v)(this.model), this.model = null)
-       }
+         if (!this.deps.enabled()) return;
+         const Yb = Sb[bb],
+           Vb = null !== Lb && void 0 !== Lb ? Lb : Yb.pattern;
+         if (null === Vb) return void console.warn("No vibration pattern for", bb);
+         const Hb = this.deps.now();
+         Hb - this.lastAnyAt < 40 && Yb.priority < this.playingPriority || Hb - (null !== (Qb = this.lastAt.get(bb)) && void 0 !== Qb ? Qb : -1 / 0) < Yb.minGapMs || Hb < this.playingUntil && Yb.priority < this.playingPriority || (this.lastAt.set(bb, Hb), this.lastAnyAt = Hb, this … [truncated]
+       }
+     }({
+       vibrate: bb => {
+         navigator.vibrate([...bb])
+       },
+       now: () => performance.now(),
+       enabled: () => rb() && Yb.c.get("isTouchScreen") && Yb.c.get("clientEscMenuOptions").vibration && !(0, Vb.f)()
+     })
+   },
+   11061: (bb, Lb, Qb) => {
+ ... (12 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1206-L1224` → after: `L1518-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1518-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1518-L1519) · [Before (L1206-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1206-L1224)

```diff
-     function xs(ss, Cs, ts) {
-       let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Os.b(ss, ts);
-       const os = (0, hs.j)(Cs),
-         {
-           positions: Es,
-           normals: xs,
-           uvs: Ds,
-           indices: qs,
-           named: fs = {}
-         } = Cs,
-         Hs = new zs.e;
-       Hs.positions = Es, Hs.normals = null !== xs && void 0 !== xs ? xs : null, Hs.uvs = null !== Ds && void 0 !== Ds ? Ds : null, Hs.indices = qs;
-       const Ts = new ps(Ps.b.RandomId(), ts, Hs, !1, ks);
-       for (const {
-           kind: Ps,
-           components: Os
- ... (3 more removed lines; see GitHub link above)
+     function rb(bb) {
+       bb !== Hb && (Hb = bb, Yb.i.YF(Vb, bb))
```

#### 79. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1227-L1241` → after: `L1522-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1522-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1522-L1523) · [Before (L1227-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1227-L1241)

```diff
-     function Ds(ss, Cs, ts) {
-       let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const os = new Os.b(ss, ts),
-         {
-           positions: Es,
-           normals: Ps,
-           uvs: hs,
-           indices: ps
-         } = Cs;
-       return Object.assign(new zs.e, {
-         positions: Es,
-         normals: Ps,
-         uvs: hs,
-         indices: ps
-       }).applyToMesh(os, ks), os
+     function fb(bb, Lb) {
+       return null !== bb && null !== Lb && bb > Lb
```

#### 80. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1244-L1265` → after: `L1526-L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1526-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1526-L1540) · [Before (L1244-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1244-L1265)

```diff
-   44683: (ss, Cs, ts) => {
-     function ks(ss, Cs, ts) {
-       const ks = Cs * Cs * 4,
-         os = ss[0].layers,
-         Es = os * (ss.length - 1) + ss[ss.length - 1].layers,
-         Ps = new Uint8Array(Es * ks);
-       ss.forEach(((Cs, ts) => {
-         const Es = ts + 1 < ss.length ? Math.min(Cs.layers, os) : Cs.layers;
-         Ps.set(new Uint8Array(Cs.pixels.buffer, Cs.pixels.byteOffset, Es * ks), ts * os * ks)
-       }));
-       const Os = Math.max(1, Math.min(Es, ts || Es));
-       if (Os === Es) return [{
-         pixels: Ps,
-         layers: Es
-       }];
-       const zs = [];
- ... (6 more removed lines; see GitHub link above)
+   10957: (bb, Lb, Qb) => {
+     function Yb(bb, Lb) {
+       return !bb.hidden && (Lb || !bb.isRewardedAd)
+     }
+ 
+     function Vb(bb) {
+       return "object" === typeof bb ? bb.option : bb
+     }
+ 
+     function Hb(bb, Lb) {
+       var Qb;
+       if ("dropdown" === (null === (Qb = bb.userInput) || void 0 === Qb ? void 0 : Qb.type) && "object" === typeof bb.userInput.dropdownOptions[0]) {
+         for (const Qb of bb.userInput.dropdownOptions)
+           if (Vb(Qb) === Lb) return "object" === typeof Qb ? Qb.cost : bb.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", bb, "input:", Lb)
```

#### 81. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1267` → after: `L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1542) · [Before (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1267)

```diff
-       return zs
+       return bb.cost
```

#### 82. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1276-L1289` → after: `L1546-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1546-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1546-L1548) · [Before (L1276-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1276-L1289)

```diff
-       var ks, Es;
-       const Ps = null !== (ks = os.get(ss)) && void 0 !== ks ? ks : new Map;
-       os.set(ss, Ps);
-       const Os = null !== (Es = Ps.get(Cs[0])) && void 0 !== Es ? Es : [];
-       Ps.set(Cs[0], Os);
-       const zs = Os.find((ss => ss.urls.length === Cs.length && ss.urls.every(((ss, ts) => ss === Cs[ts]))));
-       if (zs) return zs.built;
-       const hs = {
-         urls: [...Cs],
-         built: ts()
-       };
-       return Os.push(hs), hs.built.catch((() => {
-         Os.splice(Os.indexOf(hs), 1)
-       })), hs.built
+       var Yb;
+       const Vb = null !== (Yb = Qb.excludedPlayers) && void 0 !== Yb ? Yb : [Lb];
+       return bb.filter((bb => !Vb.includes(bb)))
```

#### 83. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1291-L1296` → after: `L1550-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1550-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/184.js#L1550-L1555) · [Before (L1291-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/184.js#L1291-L1296)

```diff
-   },
-   39020: (ss, Cs, ts) => {
-     ss.exports = ts.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   39022: (ss, Cs, ts) => {
-     ss.exports = ts.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+     Qb.d(Lb, {
+       d: () => Hb,
+       e: () => Vb,
+       f: () => Sb,
+       j: () => Yb
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/185.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/185.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072)

#### 1. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L4)

```diff
-   36532: (ss, Cs, ts) => {
+   40172: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L6-L1994` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L6-L12) · [Before (L6-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L6-L1994)

```diff
-       c: () => hs
-     });
-     var ks = ts(1803),
-       os = ts(1801),
-       Es = ts(2500),
-       Ps = ts(2295),
-       Os = ts(1516);
- 
-     function zs(ss) {
-       return Array.isArray(ss) ? ss.map((ss => "object" === typeof ss && "style" in ss && ss.style ? {
-         ...ss,
-         style: {
-           ...ss.style,
-           colour: void 0,
-           color: void 0
-         }
- ... (1973 more removed lines; see GitHub link above)
+       b: () => kb,
+       e: () => ab,
+       g: () => Xb,
+       k: () => Nb,
+       n: () => wb,
+       r: () => lb,
+       u: () => ib
```

#### 3. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1996-L2032` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L14-L22) · [Before (L1996-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L1996-L2032)

```diff
-     var ks = ts(49),
-       os = ts(1325),
-       Es = ts.n(os),
-       Ps = ts(42460),
-       Os = ts(39694),
-       zs = ts(1679),
-       hs = ts(36532),
-       ps = ts(2438),
-       xs = ts(2429),
-       Ds = ts(6763),
-       qs = ts(3733),
-       fs = ts(2301),
-       Hs = ts(5982),
-       Ts = ts(4159),
-       Ms = ts(1762),
-       ws = ts(1528),
- ... (21 more removed lines; see GitHub link above)
+     var Yb = Qb(36801),
+       Vb = Qb(3852),
+       Hb = Qb(3861),
+       Sb = Qb(10909),
+       rb = Qb(1804),
+       fb = Qb(39712),
+       mb = Qb(73),
+       Ab = Qb(90),
+       Fb = Qb(1569);
```

#### 4. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2035-L2036` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L25-L28) · [Before (L2035-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2035-L2036)

```diff
-       const ss = (0, ws.l)();
-       return 1 === ss.length && ss[0] === ys && ((0, ws.p)(ys), !0)
+       var bb;
+       return (0, rb.h)(Vb.h, (0, Vb.x)()), (0, Fb.jsx)(Fb.Fragment, {
+         children: null === (bb = (0, Vb.x)()) || void 0 === bb ? void 0 : bb.content
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2040` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L32) · [Before (L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2040)

```diff
-       var Cs, ts, os, Ds, qs;
+       var Lb;
```

#### 6. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2042-L2047` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L34) · [Before (L2042-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2042-L2047)

```diff
-         maps: ws,
-         myVoteWeight: Ss,
-         votes: Ws,
-         imageDir: rs,
-         mutationLabel: Qs,
-         className: Is
+         show: Qb
```

#### 7. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2049-L2204` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L36-L44) · [Before (L2049-L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2049-L2204)

```diff
-       const {
-         t: Ys
-       } = (0, us.F)(), ds = Ss > 1, es = (0, ps.c)(), Ns = !ds && es, [ms, sC] = (0, ks.useState)(null), CC = (0, Ms.g)(vs.c, Ws.getView()), {
-         isTouchScreen: tC,
-         openInGameMenuName: kC,
-         openEverythingMenuName: oC,
-         loadingOverlayVisible: EC
-       } = (0, As.j)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), PC = function(ss, Cs) {
-         const [ts, os] = (0, ks.useState)(null);
-         return (0, ks.useLayoutEffect)((() => {
-           if (!ss) return;
-           const ts = () => {
-             const ts = ss.getBoundingClientRect(),
-               ks = ss => [...document.querySelectorAll(ss.join(","))].flatMap((ss => {
-                 const Cs = ss.getBoundingClientRect(),
-                   ks = (Cs.left + Cs.right) / 2,
- ... (140 more removed lines; see GitHub link above)
+       (0, rb.h)(Vb.h, (0, Vb.x)());
+       const fb = null === (Lb = (0, Vb.x)()) || void 0 === Lb ? void 0 : Lb.menu;
+       return (0, mb.useEffect)((() => {
+         var bb;
+         Qb || (null === fb || void 0 === fb || null === (bb = fb.onClose) || void 0 === bb || bb.call(fb), (0, Hb.p)())
+       }), [Qb, fb]), (0, mb.useEffect)((() => Qb ? (0, Sb.g)(Hb.y, Hb.h) : void 0), [Qb]), (0, Fb.jsx)(Yb.d, {
+         showing: Qb,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === fb || void 0 === fb ? void 0 : fb.content
```

#### 8. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2209-L2286` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L50-L51) · [Before (L2209-L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2209-L2286)

```diff
-       let {
-         map: Cs,
-         chance: ts,
-         mine: os,
-         onVote: Ps,
-         showHeads: Os,
-         imageDir: hs,
-         mutationLabel: ps
-       } = ss;
-       const {
-         t: xs
-       } = (0, us.F)(), [qs, fs, Hs, , Ts, , , Ms, ws] = Cs, [Xs, As] = (0, ks.useState)(!1);
-       return (0, Us.jsxs)("button", {
-         type: "button",
-         className: Es()("MapVoteCard", {
-           Mine: os
- ... (62 more removed lines; see GitHub link above)
+       let Lb = Gb.get(bb);
+       return Lb || (Lb = new fb.d, Gb.set(bb, Lb)), Lb
```

#### 9. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2291` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L56) · [Before (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2291)

```diff
-         voters: Cs
+         placement: Lb = "bottom"
```

#### 10. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2293-L2302` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L58-L64) · [Before (L2293-L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2293-L2302)

```diff
-       const ts = (0, Ss.g)("players");
-       return (0, Us.jsx)("span", {
-         className: "MapVoteCardHeads",
-         children: Cs.slice(0, Ws).map((ss => {
-           var Cs;
-           const ks = null === (Cs = ts.byId[ss]) || void 0 === Cs ? void 0 : Cs.cosmetics;
-           return ks && (0, Us.jsx)(qs.b, {
-             cosmetics: ks
-           }, ss)
-         }))
+       const Qb = (0, mb.useRef)(null);
+       return (0, mb.useLayoutEffect)((() => Tb(Lb).claim(Qb.current)), [Lb]), (0, Fb.jsx)("div", {
+         ref: Qb,
+         id: `clientGameHud-${Lb}`,
+         style: {
+           display: "contents"
+         }
```

#### 11. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2323-L2364` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L69) · [Before (L2323-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2323-L2364)

```diff
-       let {
-         titleId: Cs,
-         title: ts,
-         meta: ks,
-         leading: zs,
-         className: ps,
-         children: Ds,
-         footer: qs
-       } = ss;
-       return (0, xs.jsx)(Os.c, {
-         close: hs.r,
-         togglePointerLock: !1,
-         className: "MatchBoardOverlay",
-         children: (0, xs.jsxs)("section", {
-           className: os()("MatchBoard", ps),
-           role: "dialog",
- ... (26 more removed lines; see GitHub link above)
+       return (0, fb.f)(Tb(bb))
```

#### 12. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2369-L2374` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L74-L75) · [Before (L2369-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2369-L2374)

```diff
-         columns: Cs,
-         teamStyle: ts,
-         rows: ks,
-         getRowKey: Es,
-         renderRow: Ps,
-         className: Os
+         children: Lb,
+         placement: Qb = "bottom"
```

#### 13. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2376-L2388` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L77-L78) · [Before (L2376-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2376-L2388)

```diff
-       return (0, xs.jsx)("div", {
-         className: os()("MatchBoardColumn", Os),
-         style: ts,
-         children: (0, xs.jsx)(zs.d, {
-           className: os()("MatchBoardTable", {
-             Team: void 0 !== ts
-           }),
-           columns: Cs,
-           rows: ks,
-           getRowKey: Es,
-           renderRow: Ps
-         })
-       })
+       const Yb = ib(Qb);
+       return Yb ? (0, Ab.createPortal)(Lb, Yb) : null
```

#### 14. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2391-L2423` → after: `L82-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L82-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L82-L91) · [Before (L2391-L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2391-L2423)

```diff
-     function fs(ss) {
-       let {
-         playerId: Cs,
-         name: ts,
-         mine: ks,
-         dead: Es,
-         values: Ps,
-         lead: Os,
-         note: zs,
-         style: hs
-       } = ss;
-       return (0, xs.jsxs)("tr", {
-         className: os()({
-           Mine: ks,
-           Dead: Es
-         }),
- ... (17 more removed lines; see GitHub link above)
+     function Nb() {
+       const bb = (0, fb.f)(lb);
+       return (0, Fb.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === bb ? void 0 : {
+           "--top-hud-floor": `${bb}px`
+         },
+         children: (0, Fb.jsx)(kb, {
+           placement: "topCentre"
+         })
```

#### 15. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2427` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L95) · [Before (L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2427)

```diff
-   42534: (ss, Cs, ts) => {
+   10909: (bb, Lb, Qb) => {
```

#### 16. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2429` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L97-L98) · [Before (L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2429)

```diff
-       c: () => hs
+       c: () => Hb,
+       g: () => Vb
```

#### 17. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2431-L2470` → after: `L100-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L100-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L100-L113) · [Before (L2431-L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2431-L2470)

```diff
-     var ks = ts(1325),
-       os = ts.n(ks),
-       Es = ts(1679),
-       Ps = ts(1516);
-     const Os = 19,
-       zs = 2 * Math.PI * Os;
- 
-     function hs(ss) {
-       let {
-         secondsLeft: Cs,
-         totalSeconds: ts,
-         done: ks,
-         className: hs
-       } = ss;
-       const ps = ts > 0 ? Math.min(1, Cs / ts) : 0;
-       return (0, Ps.jsxs)("div", {
- ... (24 more removed lines; see GitHub link above)
+     let Yb = null;
+     const Vb = function(bb) {
+         const Lb = {
+           cycle: bb,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return Yb = Lb, () => {
+           Yb === Lb && (Yb = null)
+         }
+       },
+       Hb = () => {
+         var bb;
+         return null !== (bb = Yb) && void 0 !== bb && bb.canCycle() ? Yb.cycle : null
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2472` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L115) · [Before (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2472)

```diff
-   42529: (ss, Cs, ts) => {
+   42309: (bb, Lb, Qb) => {
```

#### 19. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2474` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L117) · [Before (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2474)

```diff
-       c: () => Os
+       b: () => Sb
```

#### 20. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2476-L2479` → after: `L119-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L119-L121) · [Before (L2476-L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2476-L2479)

```diff
-     var ks = ts(1679),
-       os = ts(42534),
-       Es = ts(42467),
-       Ps = ts(1516);
+     var Yb = Qb(42301),
+       Vb = Qb(1569);
+     const Hb = 1.5;
```

#### 21. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2483-L2487` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L125-L127) · [Before (L2483-L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2483-L2487)

```diff
-         killerId: Cs,
-         eyebrow: ts,
-         title: Os,
-         detail: zs,
-         state: hs
+         zoom: Lb,
+         zoomInLabel: Qb,
+         zoomOutLabel: Sb
```

#### 22. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2490-L2516` → after: `L130-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L130-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L130-L146) · [Before (L2490-L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2490-L2516)

```diff
-         className: "MatchDeathKiller",
-         children: [null !== Cs && (0, Ps.jsx)("div", {
-           className: "MatchDeathHead",
-           children: (0, Ps.jsx)(Es.e, {
-             playerId: Cs
-           })
-         }), null === Cs && (0, Ps.jsx)("div", {
-           className: "MatchDeathHead MatchDeathSkull",
-           children: (0, Ps.jsx)(ks.c, {
-             name: "skull"
-           })
-         }), (0, Ps.jsxs)("div", {
-           className: "MatchDeathWho",
-           children: [ts && (0, Ps.jsx)("div", {
-             className: "MatchDeathEyebrow SmallTextBold",
-             children: ts
- ... (11 more removed lines; see GitHub link above)
+         className: "ClientGameMapZoomControls",
+         children: [(0, Vb.jsx)("button", {
+           type: "button",
+           "aria-label": Qb,
+           disabled: Lb.view.zoom >= Yb.d,
+           onClick: () => {
+             Lb.zoomBy(Hb)
+           },
+           children: "+"
+         }), (0, Vb.jsx)("button", {
+           type: "button",
+           "aria-label": Sb,
+           disabled: Lb.view.zoom <= 1,
+           onClick: () => {
+             Lb.zoomBy(1 / Hb)
+           },
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2521` → after: `L151-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L151-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L151-L175) · [Before (L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2521)

```diff
-   42467: (ss, Cs, ts) => {
+   42185: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb) {
+       var Yb;
+       const {
+         width: Vb,
+         height: Hb
+       } = Qb, Sb = null !== (Yb = bb.text) && void 0 !== Yb ? Yb : bb, rb = (Sb.x / 100 - .5) * Vb, fb = (Sb.y / 100 - .5) * Hb, mb = Vb / 2 - Lb.x;
+       if (null !== bb.text && Math.abs(rb) <= mb && fb >= Lb.top - Hb / 2 && fb <= Hb / 2 - Lb.bottom) return {
+         x: Sb.x,
+         y: Sb.y
+       };
+       const Ab = Math.min(0 === rb ? 1 / 0 : mb / Math.abs(rb), fb > 0 ? (Hb / 2 - Lb.bottom) / fb : fb < 0 ? (Lb.top - Hb / 2) / fb : 1 / 0);
+       return !Number.isFinite(Ab) || Ab < 0 ? {
+         x: 50,
+         y: 50
+       } : {
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2523-L2524` → after: `L177-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L177-L179) · [Before (L2523-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2523-L2524)

```diff
-       e: () => xs,
-       h: () => Hs,
+       d: () => Vb,
+       g: () => Yb,
+       j: () => fb,
```

#### 25. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2527-L2528` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L182) · [Before (L2527-L2528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2527-L2528)

```diff
-       n: () => qs,
-       o: () => ps
+       q: () => Fb
```

#### 26. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2530-L2536` → after: `L184-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L184-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L184-L196) · [Before (L2530-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2530-L2536)

```diff
-     var ks = ts(49),
-       os = ts(1325),
-       Es = ts.n(os),
-       Ps = ts(2418),
-       Os = ts(3733),
-       zs = ts(1469),
-       hs = ts(1516);
+     const Yb = {
+         zoom: 1,
+         x: 0,
+         y: 0
+       },
+       Vb = 12,
+       Hb = {
+         x0: 0,
+         y0: 0,
+         x1: 1,
+         y1: 1
+       },
+       Sb = .45;
```

#### 27. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2538-L2540` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L198-L199) · [Before (L2538-L2540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2538-L2540)

```diff
-     function ps() {
-       const ss = (0, Ps.g)("hiddenPlayerNames");
-       return (0, ks.useCallback)((Cs => "" === Cs ? "" : (0, zs.e)(Cs, ss)), [ss])
+     function rb(bb, Lb, Qb) {
+       return Math.min(Qb, Math.max(Lb, bb))
```

#### 28. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2543-L2551` → after: `L202-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L202-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L202-L210) · [Before (L2543-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2543-L2551)

```diff
-     function xs(ss) {
-       var Cs;
-       let {
-         playerId: ts
-       } = ss;
-       const ks = null === (Cs = (0, Ps.g)("players").byId[ts]) || void 0 === Cs ? void 0 : Cs.cosmetics;
-       return (0, hs.jsx)(Os.b, {
-         cosmetics: null !== ks && void 0 !== ks ? ks : {}
-       })
+     function fb(bb, Lb, Qb) {
+       const Yb = Math.min(1, Qb * Lb / bb),
+         Vb = Math.min(1, bb / (Qb * Lb));
+       return {
+         x0: (1 - Yb) / 2,
+         y0: (1 - Vb) / 2,
+         x1: (1 + Yb) / 2,
+         y1: (1 + Vb) / 2
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2554-L2555` → after: `L213-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L213-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L213-L217) · [Before (L2554-L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2554-L2555)

```diff
-     function Ds() {
-       return (0, Ps.d)("players", (ss => ss.localId))
+     function mb(bb, Lb, Qb, Yb) {
+       const Vb = Lb * (Yb - Qb);
+       if (Vb <= 1) return .5 - Lb * (Qb + Yb) / 2;
+       const Hb = Sb * Math.min(1, Vb - 1);
+       return rb(bb, 1 - Lb * Yb - Hb, Hb - Lb * Qb)
```

#### 30. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2558-L2559` → after: `L220-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L220-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L220-L226) · [Before (L2558-L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2558-L2559)

```diff
-     function qs() {
-       return (0, Ps.d)("connectedGame", (ss => ss.replay))
+     function Ab(bb, Lb) {
+       const Qb = rb(bb.zoom, 1, Vb);
+       return {
+         zoom: Qb,
+         x: mb(bb.x, Qb, Lb.x0, Lb.x1),
+         y: mb(bb.y, Qb, Lb.y0, Lb.y1)
+       }
```

#### 31. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2562-L2580` → after: `L229-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L229-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L229-L246) · [Before (L2562-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2562-L2580)

```diff
-     function fs(ss) {
-       let {
-         icon: Cs,
-         value: ts,
-         label: ks,
-         gold: os = !1
-       } = ss;
-       return (0, hs.jsxs)("div", {
-         className: "MatchStat",
-         children: [(0, hs.jsxs)("b", {
-           className: Es()("FullyFancyText", {
-             Gold: os
-           }),
-           children: [Cs, ts]
-         }), (0, hs.jsx)("span", {
-           className: "SmallTextBold",
- ... (3 more removed lines; see GitHub link above)
+     function Fb(bb, Lb, Qb, Yb) {
+       let Sb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Hb;
+       const fb = rb(bb.zoom * Lb, 1, Vb),
+         mb = fb / bb.zoom;
+       return Ab({
+         zoom: fb,
+         x: Qb - (Qb - bb.x) * mb,
+         y: Yb - (Yb - bb.y) * mb
+       }, Sb)
+     }
+ 
+     function wb(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hb;
+       return Ab({
+         zoom: bb.zoom,
+         x: bb.x + Lb,
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2585` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L259) · [Before (L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2585)

```diff
-         children: Cs
+         icon: Lb
```

#### 33. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2587-L2589` → after: `L261-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L261-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L261-L266) · [Before (L2587-L2589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2587-L2589)

```diff
-       return (0, hs.jsx)("div", {
-         className: "MatchResultsTitle FullyFancyText",
-         children: Cs
+       const Qb = (0, Yb.useCallback)((bb => {
+         null === bb || void 0 === bb || bb.replaceChildren((0, Vb.e)(Lb))
+       }), [Lb]);
+       return (0, Hb.jsx)("span", {
+         className: "SkyblockMapIconSlot",
+         ref: Qb
```

#### 34. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2593` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L270) · [Before (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2593)

```diff
-   42524: (ss, Cs, ts) => {
+   42187: (bb, Lb, Qb) => {
```

#### 35. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2595` → after: `L272-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L272-L273) · [Before (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2595)

```diff
-       c: () => Es
+       e: () => zb,
+       g: () => xb
```

#### 36. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2597-L2598` → after: `L275-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L275-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L275-L384) · [Before (L2597-L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2597-L2598)

```diff
-     var ks = ts(49),
-       os = ts(3865);
+     const Yb = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoAD8h2L8Cqz6T4IxLsVwyZwTb+CYAZ9imCI5Gx+cisEK73/7jYLRFcKtxqcIwzPE+BymgXwAABikVOyJwpyoAAAAAElFTkSuQmCC",
+       Vb = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUUlEQVR4nGNgIAP8x4FRwH8w+OqOim+LYyiGSLzQR8G/DipgKgy2Vvqfc+INmEZm4zQRphCniTA3wRXeFseuECQIwlfbmMEYxsfqc2KChyAAANDbei83hMJpAAAAAElFTkSuQmCC",
+       Hb = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVElEQVR4nGNgIAP8x4FRwH8QePfuFQq+dO44hmKwxOMHN1Hw4b3bMRW6unv/zznxBkwjs3GaCFOI00SYm2AKQWysCkGCILxm6TwwhvGx+pyY4CEIAG45h2BiJfmeAAAAAElFTkSuQmCC";
+     var Sb = Qb(42189);
+     const rb = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIAP8J0bs//M750GCKPg5Qgyh8OT2Vf870vxR8MntqzAVysnL/wcBmCIQAIlhVQjCMIUwPobCjAC7/+XZSSgYJIZVoZGWKlwRiI1NISwosGHSAAAPvV+9cOwRMQAAAABJRU5ErkJggg==";
+     var fb = Qb(42197);
+     var mb = Qb(42201);
+     var Ab = Qb(42204);
+     const Fb = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAf0lEQVR4nO3VsQkEIRCG0ek/MbwWbMXk4u1kOBi4bWANhA0U3oM/9zOZCAAAAAAm8lf/Nza+1+NiNym4BKfgEjxOCR6Th7ZPX9rsI2I3Q/AluAnugvOU4Fw8M6vnKnaTgkvwEFyC8/TgtniWZovdpOAS3AR3we2UYAAAAI … [truncated]
+     Qb(73);
+     const wb = Qb.p + "static/media/quest_search.b4f00072d5f134fdf189ecb8a48edc99.svg";
+     const Xb = Qb.p + "static/media/quest_talk.7d2326c7bdb6bc060cc0cde294f4fa89.svg",
+       Gb = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAANklEQVR4nGNgIBP8R8NYwX8QuH7nGRwzYFEMVwQzDcSetXgHdsXEKIIrJkYRusn4FVHdRJwAALfWRnO5uwepAAAAAElFTkSuQmCC";
+     var Tb = Qb(20521),
+       kb = Qb(22596),
+       ib = Qb(24969),
+ ... (94 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2601-L2607` → after: `L387-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L387-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L387-L397) · [Before (L2601-L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2601-L2607)

```diff
-       (0, ks.useEffect)((() => {
-         if (!ss) return;
-         const Cs = (0, os.I)(os.F);
-         return () => {
-           Cs(), (0, os.o)()
-         }
-       }), [ss])
+       return Object.hasOwn(Nb, bb) || bb.startsWith("npc_")
+     }
+ 
+     function zb(bb) {
+       var Lb;
+       const Qb = null !== (Lb = Nb[bb]) && void 0 !== Lb ? Lb : bb.startsWith("npc_") ? Sb : Gb;
+       if ("portal" !== bb) return sb(Qb, "SkyblockMapIcon");
+       const Yb = document.createElement("span");
+       Yb.className = "SkyblockMapIcon Portal";
+       const Vb = document.createElement("span");
+       return Vb.className = "SkyblockMapIconTint", Vb.style.maskImage = Vb.style.webkitMaskImage = `url("${Fb}")`, Yb.append(sb(Qb, "SkyblockMapIconLayer"), Vb, sb(Fb, "SkyblockMapIconLayer SkyblockMapIconShade")), Yb
```

#### 38. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2610` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L400) · [Before (L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2610)

```diff
-   42517: (ss, Cs, ts) => {
+   42176: (bb, Lb, Qb) => {
```

#### 39. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2612-L2613` → after: `L402-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L402-L403) · [Before (L2612-L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2612-L2613)

```diff
-       c: () => Es,
-       d: () => Ps
+       d: () => Yb,
+       e: () => Hb
```

#### 40. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2615-L2619` → after: `L405-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L405-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L405-L456) · [Before (L2615-L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2615-L2619)

```diff
-     var ks = ts(49);
-     const os = 3e3;
- 
-     function Es(ss, Cs) {
-       return ss >= Cs - os
+     const Yb = 1 / .6,
+       Vb = {
+         kind: "smokePuff"
+       };
+     class Hb {
+       constructor(bb, Lb, Qb) {
+         this.style = bb, this.capacity = Lb, this.half = Qb, this.particles = null, this.lastFrame = -1, this.hidden = !1
+       }
+       emit(bb, Lb, Qb) {
+         let Hb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
+         return Qb !== this.lastFrame && (this.lastFrame = Qb, this.hidden || (this.particles || (this.particles = bb.createParticles(function(bb, Lb) {
+           var Qb;
+           const [
+             [Hb, Sb, rb],
+             [fb, mb, Ab]
+           ] = bb.colours, [Fb, wb] = "number" === typeof bb.alpha ? [bb.alpha, bb.alpha] : bb.alpha;
+ ... (36 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2622-L2631` → after: `L466-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L466-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L466-L477) · [Before (L2622-L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2622-L2631)

```diff
-     function Ps(ss, Cs) {
-       var ts;
-       const os = (0, ks.useRef)(performance.now()),
-         Ps = (0, ks.useRef)(Cs);
-       !Cs && Ps.current && (os.current = performance.now()), Ps.current = Cs;
-       const Os = (0, ks.useRef)(null);
-       return ss && Es(ss.at, os.current) && (Os.current = {
-         diedAt: os.current,
-         wire: ss.wire
-       }), (null === (ts = Os.current) || void 0 === ts ? void 0 : ts.diedAt) === os.current ? Os.current.wire : null
+     function Hb(bb, Lb, Qb) {
+       const {
+         t: Hb
+       } = (0, Vb.F)();
+       (0, Yb.b)(15e3, Qb);
+       const Sb = Math.ceil((Lb - Date.now()) / 6e4);
+       return Sb <= 0 ? Hb(bb.rotatesSoon) : Sb < 60 ? Hb(bb.rotatesMinutes, {
+         minutes: String(Sb)
+       }) : Hb(bb.rotatesHours, {
+         hours: String(Math.floor(Sb / 60)),
+         minutes: String(Sb % 60)
+       })
```

#### 42. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2634` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L480) · [Before (L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2634)

```diff
-   42500: (ss, Cs, ts) => {
+   42331: (bb, Lb, Qb) => {
```

#### 43. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2638-L2642` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L484) · [Before (L2638-L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2638-L2642)

```diff
-     var ks = ts(49),
-       os = ts(36715),
-       Es = ts(2083);
-     const Ps = "--clientGameKillfeedOffset",
-       Os = .3;
+     var Yb = Qb(39763);
```

#### 44. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2645-L2647` → after: `L487-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L487-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L487-L520) · [Before (L2645-L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2645-L2647)

```diff
-       (0, ks.useLayoutEffect)((() => {
-         if (!ss || null === Cs) return;
-         let ts = null;
+       bb.playSound(Lb, (0, Yb.e)("rpgHandleSmallLeather"), 1, 1), bb.playSound(Lb, "chestOpen", .6, 1)
+     }
+   },
+   42297: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => rb
+     });
+     var Yb = Qb(73),
+       Vb = Qb(42301);
+     const Hb = 4,
+       Sb = .0015;
+ 
+     function rb(bb, Lb, Qb, rb) {
+       const [fb, mb] = (0, Yb.useState)(Vb.g);
+       (0, Yb.useEffect)((() => {
+         mb(Vb.g)
+ ... (18 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2649` → after: `L522-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L522-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L522-L547) · [Before (L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2649)

```diff
-             ts = ss, null === ss ? document.body.style.removeProperty(Ps) : document.body.style.setProperty(Ps, `${ss}px`)
+             bb.preventDefault();
+             const Lb = bb.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 * bb.deltaY : bb.deltaY,
+               Qb = fb(bb);
+             mb((bb => (0, Vb.q)(bb, Math.exp(-Lb * Sb), Qb.x, Qb.y, Yb())))
+           },
+           Tb = bb => {
+             "mouse" === bb.pointerType && 0 !== bb.button || (Ab.set(bb.pointerId, fb(bb)), 1 === Ab.size && (Fb = {
+               x: bb.clientX,
+               y: bb.clientY
+             }, wb = !1), Xb = 0)
+           },
+           kb = bb => {
+             const Lb = Ab.get(bb.pointerId);
+             if (!Lb) return;
+             const Sb = fb(bb);
+             if (Ab.set(bb.pointerId, Sb), 2 === Ab.size) {
+ ... (10 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2651-L2657` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L549-L550) · [Before (L2651-L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2651-L2657)

```diff
-           zs = () => {
-             var Cs;
-             const Ps = document.querySelector(".InGameUi .Killfeed");
-             if (!Ps) return void ks(null);
-             const zs = Os * (0, Es.getRemInPx)(),
-               hs = Ps.getBoundingClientRect().top - (null !== (Cs = ts) && void 0 !== Cs ? Cs : zs);
-             ks(Math.max(Math.ceil(zs), Math.ceil(ss.getBoundingClientRect().bottom + os.d - hs)))
+           ab = bb => {
+             wb && (bb.stopPropagation(), bb.preventDefault(), wb = !1)
```

#### 47. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2659-L2663` → after: `L552-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L552-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L552-L565) · [Before (L2659-L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2659-L2663)

```diff
-           hs = new ResizeObserver(zs);
-         hs.observe(ss);
-         const ps = document.querySelector(`.InGameUi .${os.f}`);
-         return ps && hs.observe(ps), zs(), window.addEventListener("resize", zs), () => {
-           hs.disconnect(), window.removeEventListener("resize", zs), ks(null)
+           lb = new ResizeObserver((() => {
+             mb((bb => (0, Vb.k)(bb, Yb())))
+           }));
+         return lb.observe(Qb), Qb.addEventListener("wheel", Gb, {
+           passive: !1
+         }), Qb.addEventListener("pointerdown", Tb), Qb.addEventListener("pointermove", kb), Qb.addEventListener("pointerup", ib), Qb.addEventListener("pointercancel", ib), Qb.addEventListener("click", ab, !0), () => {
+           lb.disconnect(), Qb.removeEventListener("wheel", Gb), Qb.removeEventListener("pointerdown", Tb), Qb.removeEventListener("pointermove", kb), Qb.removeEventListener("pointerup", ib), Qb.removeEventListener("pointercancel", ib), Qb.removeEventListener("click", ab, !0)
+         }
+       }), [bb, Lb, Qb, rb]);
+       return {
+         view: fb,
+         zoomBy: Lb => {
+           const Qb = bb.current;
+           Qb && mb((bb => (0, Vb.q)(bb, Lb, .5, .5, (0, Vb.j)(Qb.clientWidth, Qb.clientHeight, rb))))
```

#### 48. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2665` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L567) · [Before (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2665)

```diff
-       }), [ss, Cs])
+       }
```

#### 49. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2668` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L570) · [Before (L2668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2668)

```diff
-   42509: (ss, Cs, ts) => {
+   39712: (bb, Lb, Qb) => {
```

#### 50. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2670` → after: `L572-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L572-L573) · [Before (L2670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2670)

```diff
-       b: () => os
+       d: () => Vb,
+       f: () => Hb
```

#### 51. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2672` → after: `L575-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L575-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L575-L599) · [Before (L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2672)

```diff
-     var ks = ts(49);
+     var Yb = Qb(73);
+     class Vb {
+       constructor() {
+         this.value = null, this.listeners = new Set
+       }
+       set(bb) {
+         if (bb !== this.value) {
+           this.value = bb;
+           for (const bb of this.listeners) bb()
+         }
+       }
+       claim(bb) {
+         return this.set(bb), () => {
+           this.value === bb && this.set(null)
+         }
+       }
+ ... (9 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2675-L2683` → after: `L602-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L602-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L602-L605) · [Before (L2675-L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2675-L2683)

```diff
-       const [Cs, ts] = (0, ks.useReducer)((ss => ss + 1), 0);
-       (0, ks.useEffect)((() => {
-         const Cs = ss - performance.now();
-         if (0 === ss || Cs <= 0) return;
-         const ks = window.setTimeout(ts, Math.ceil(Cs));
-         return () => {
-           window.clearTimeout(ks)
-         }
-       }), [ss, Cs])
+       const [Lb, Qb] = (0, Yb.useState)((() => bb.get()));
+       return (0, Yb.useEffect)((() => (Qb(bb.get()), bb.subscribe((() => {
+         Qb(bb.get())
+       })))), [bb]), Lb
```

#### 53. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2686` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L608) · [Before (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2686)

```diff
-   42460: (ss, Cs, ts) => {
+   36869: (bb, Lb, Qb) => {
```

#### 54. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2688-L2689` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L610-L611) · [Before (L2688-L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2688-L2689)

```diff
-       b: () => ks,
-       d: () => os
+       e: () => Vb,
+       i: () => Sb
```

#### 55. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2691` → after: `L613-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L613-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L613-L838) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2691)

```diff
-     const ks = "lobbyMapVote";
+     const Yb = [{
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
+ ... (210 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2693-L2695` → after: `L840-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L840-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/185.js#L840-L853) · [Before (L2693-L2695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/185.js#L2693-L2695)

```diff
-     function os(ss, Cs) {
-       const ts = ss.reduce(((ss, Cs) => ss + Cs[5]), 0);
-       return 0 === ts ? 0 === ss.length ? 0 : Math.round(100 / ss.length) : Math.round(ss[Cs][5] / ts * 100)
+     function Sb(bb) {
+       const Lb = Math.abs(bb),
+         Qb = bb < 0 ? "-" : "";
+       for (const {
+           threshold: Yb,
+           suffix: Vb
+         }
+         of Hb)
+         if (Lb >= Yb) {
+           const bb = Lb / Yb;
+           if (bb >= 1e3) return `${Qb}${Lb.toExponential(2).replace("e+","e")}`;
+           let Hb;
+           return Hb = bb >= 100 ? Math.floor(bb).toString() : bb >= 10 ? bb.toFixed(1).replace(/\.0$/, "") : bb.toFixed(2).replace(/\.?0+$/, ""), `${Qb}${Hb}${Vb}`
+         } return `${Qb}${Lb}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/186.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/186.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f)

#### 1. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L4)

```diff
-   44640: (ss, Cs, ts) => {
+   40172: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L10` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L10-L12) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L10)

```diff
-       o: () => Ds
+       n: () => wb,
+       r: () => lb,
+       u: () => ib
```

#### 3. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L12-L22` → after: `L14-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L14-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L14-L28) · [Before (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L12-L22)

```diff
-     var ks = ts(380),
-       os = ts(3507),
-       Es = ts(40240),
-       Ps = ts(40589);
-     class Os {
-       constructor(ss, Cs) {
-         this.pose = ss, this.nodes = void 0, this.nodes = ss.boneNames.map((ss => Cs.get(ss)))
-       }
-       write(ss) {
-         this.pose.pose(ss), (0, Ps.m)(this.pose, this.nodes)
-       }
+     var Yb = Qb(36801),
+       Vb = Qb(3852),
+       Hb = Qb(3861),
+       Sb = Qb(10909),
+       rb = Qb(1804),
+       fb = Qb(39712),
+       mb = Qb(73),
+       Ab = Qb(90),
+       Fb = Qb(1569);
+ 
+     function wb() {
+       var bb;
+       return (0, rb.h)(Vb.h, (0, Vb.x)()), (0, Fb.jsx)(Fb.Fragment, {
+         children: null === (bb = (0, Vb.x)()) || void 0 === bb ? void 0 : bb.content
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L26-L29` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L32) · [Before (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L26-L29)

```diff
-       ss.unfreezeWorldMatrix();
-       for (const Cs of ss.getChildren()) zs(Cs)
-     }
-     async function hs(ss, Cs, ts, ks) {
+       var Lb;
```

#### 5. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L31-L32` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L34) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L31-L32)

```diff
-         keepTransforms: os,
-         backFaceCulling: Ps
+         show: Qb
```

#### 6. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L34-L85` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L36-L38) · [Before (L34-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L34-L85)

```diff
-       const Os = await (0, Es.e)(Cs, ss),
-         hs = (0, Es.c)(null !== ts && void 0 !== ts ? ts : Cs, ss, void 0, Ps);
-       (0, Es.f)(Os, hs, {
-         keepTransforms: os,
-         backFaceCulling: Ps,
-         onProcessedMesh: Cs => {
-           ss.zOs(Cs, !1), Cs.isVisible = !1
-         }
-       });
-       for (const Es of Os.rootNodes) zs(Es);
-       return Os
-     }
- 
-     function ps(ss, Cs) {
-       for (const ts of [ss, ...ss.getChildMeshes()]) "isVisible" in ts && (ts.isVisible = Cs)
-     }
- ... (36 more removed lines; see GitHub link above)
+       (0, rb.h)(Vb.h, (0, Vb.x)());
+       const fb = null === (Lb = (0, Vb.x)()) || void 0 === Lb ? void 0 : Lb.menu;
+       return (0, mb.useEffect)((() => {
```

#### 7. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L87-L125` → after: `L40-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L40-L45) · [Before (L87-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L87-L125)

```diff
-         const {
-           thinInstMgr: Es,
-           zN: Ps
-         } = this;
-         this.cosmeticNames[ss] = Cs;
-         const Os = this.attachmentsByType[ss];
-         if (Os)
-           for (const {
-               mesh: os,
-               destNode: hs,
-               bones: xs
-             }
-             of Os) {
-             null !== xs && (0, ks.cb)(this.shownBones, xs), ps(os, !1);
-             const ss = Es.getNamedNode(Ps, hs);
-             Es.detachTransformNodeIfFound(os, Ps, ss)
- ... (23 more removed lines; see GitHub link above)
+         Qb || (null === fb || void 0 === fb || null === (bb = fb.onClose) || void 0 === bb || bb.call(fb), (0, Hb.p)())
+       }), [Qb, fb]), (0, mb.useEffect)((() => Qb ? (0, Sb.g)(Hb.y, Hb.h) : void 0), [Qb]), (0, Fb.jsx)(Yb.d, {
+         showing: Qb,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === fb || void 0 === fb ? void 0 : fb.content
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L225-L231` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L51) · [Before (L225-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L225-L231)

```diff
-       return Cs || (Cs = ls.s[ss].loadModel(Ls().fT, !1).then((ss => (ss.wG(!1), ss)), (Cs => {
-         throw Rs.delete(ss), Cs
-       })), Rs.set(ss, Cs)), Cs
-     }
- 
-     function ys() {
-       return 2 * Gs * Math.tan(Ls().camera.fov / 2)
+       return Lb || (Lb = new fb.d, Gb.set(bb, Lb)), Lb
```

#### 9. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L237-L418` → after: `L56-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L56-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L56-L65) · [Before (L237-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L237-L418)

```diff
-         mobType: os,
-         variation: Es,
-         animation: Ps
-       } = ss, zs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, As = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const Ss = null !== (Cs = null === zs || void 0 === zs ? void 0 : zs.size) && void 0 !== Cs ? Cs : 1,
-         Gs = null !== (ts = null === zs || void 0 === zs ? void 0 : zs.cosmetics) && void 0 !== ts ? ts : [],
-         Bs = null !== (ks = null === zs || void 0 === zs ? void 0 : zs.uF) && void 0 !== ks ? ks : null;
-       let bs = !1,
-         cs = null,
-         Ks = null;
-       const {
-         engine: Rs,
-         fT: Ws
-       } = Ls(), is = Ws.onBeforeRenderObservable.add((() => {
-         var ss;
-         null === (ss = Ks) || void 0 === ss || ss.render(Rs.getDeltaTime())
- ... (166 more removed lines; see GitHub link above)
+         placement: Lb = "bottom"
+       } = bb;
+       const Qb = (0, mb.useRef)(null);
+       return (0, mb.useLayoutEffect)((() => Tb(Lb).claim(Qb.current)), [Lb]), (0, Fb.jsx)("div", {
+         ref: Qb,
+         id: `clientGameHud-${Lb}`,
+         style: {
+           display: "contents"
+         }
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L422` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L69) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L422)

```diff
-       return new Zs(ss, Ws)
+       return (0, fb.f)(Tb(bb))
```

#### 11. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L426` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L73-L78) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L426)

```diff
-       return new Qs(ss)
+       let {
+         children: Lb,
+         placement: Qb = "bottom"
+       } = bb;
+       const Yb = ib(Qb);
+       return Yb ? (0, Ab.createPortal)(Lb, Yb) : null
```

#### 12. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L429-L430` → after: `L82-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L82-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L82-L92) · [Before (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L429-L430)

```diff
-     function ds(ss) {
-       return new Zs(ss, rs)
+     function Nb() {
+       const bb = (0, fb.f)(lb);
+       return (0, Fb.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === bb ? void 0 : {
+           "--top-hud-floor": `${bb}px`
+         },
+         children: (0, Fb.jsx)(kb, {
+           placement: "topCentre"
+         })
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L433` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L95) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L433)

```diff
-   41988: (ss, Cs, ts) => {
+   36801: (bb, Lb, Qb) => {
```

#### 14. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L437-L462` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L99-L100) · [Before (L437-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L437-L462)

```diff
-     var ks = ts(40287),
-       os = ts(40382),
-       Es = ts(40370),
-       Ps = ts(40304),
-       Os = ts(40294);
- 
-     function zs(ss) {
-       return `\n\t\t\t\t${(0,Os.y)(ss,"mat2","rotate",[{name:"ang",type:"float"}],`\
-       n\ t\ t\ t\ t\ t$ {
-         (0, Os.D)(ss, "float", "s", "sin(ang)")
-       }\
-       n\ t\ t\ t\ t\ t$ {
-         (0, Os.D)(ss, "float", "c", "cos(ang)")
-       }\
-       n\ t\ t\ t\ t\ treturn $ {
-         (0, Os.q)(ss, "mat2", "c", "s", "-s", "c")
- ... (10 more removed lines; see GitHub link above)
+     var Yb = Qb(6108),
+       Vb = Qb(6116);
```

#### 15. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L465` → after: `L103-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L103-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L103-L111) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L465)

```diff
-       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Os.q)(ss,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
+       let {
+         children: Lb,
+         showing: Qb,
+         globallyUniqueKey: Hb,
+         alwaysMountChildren: Sb = !1,
+         doGameplayStartStopOnShow: rb = !0,
+         keepsMovement: fb = !1
+       } = bb;
+       return (0, Vb.c)(!0, Qb, Hb, fb), (0, Yb.b)(rb, Qb), Qb || Sb ? Lb : null
```

#### 16. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L510` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L114) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L510)

```diff
-   41877: (ss, Cs, ts) => {
+   10909: (bb, Lb, Qb) => {
```

#### 17. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L513` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L117) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L513)

```diff
-       e: () => xs
+       g: () => Vb
```

#### 18. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L515-L548` → after: `L119-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L119-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L119-L126) · [Before (L515-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L515-L548)

```diff
-     var ks = ts(40287),
-       os = ts(40370),
-       Es = ts(40294),
-       Ps = ts(40304);
-     const Os = "bloxdTextLodBias",
-       zs = [{
-         name: Os,
-         type: "float"
-       }],
-       hs = "bloxdTextSample",
-       ps = {
-         planes: -.5,
-         boards: -.5
-       },
-       xs = {
-         name: "TextSampler",
- ... (18 more removed lines; see GitHub link above)
+     let Yb = null;
+     const Vb = function(bb) {
+         const Lb = {
+           cycle: bb,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return Yb = Lb, () => {
+           Yb === Lb && (Yb = null)
```

#### 19. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L550-L575` → after: `L128-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L128-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L128-L131) · [Before (L550-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L550-L575)

```diff
-       };
-     (0, Ps.l)(xs)
-   },
-   44658: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       CapeMaterialPlugin: () => As,
-       HueTintMaterialPlugin: () => Ss,
-       LifeformMaterialPlugin: () => us,
-       OverlayMaterialPlugin: () => ns
-     });
-     var ks = ts(44663),
-       os = ts(41090);
-     class Es extends((0, ks.e)(os.b)) {}(0, ks.h)(os.b, Es);
-     var Ps = ts(40378);
-     class Os extends((0, ks.e)(Ps.f)) {}(0, ks.h)(Ps.f, Os);
-     var zs = ts(40915);
- ... (10 more removed lines; see GitHub link above)
+       },
+       Hb = () => {
+         var bb;
+         return null !== (bb = Yb) && void 0 !== bb && bb.canCycle() ? Yb.cycle : null
```

#### 20. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L592-L597` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L134-L136) · [Before (L592-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L592-L597)

```diff
-   11079: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => os,
-       h: () => Ps,
-       i: () => Os,
-       l: () => zs
+   57377: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       Smp2OnboardingUi: () => Tb
```

#### 21. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L599-L605` → after: `L138-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L138-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L138-L149) · [Before (L599-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L599-L605)

```diff
-     var ks = ts(14);
-     const os = "touchSprintChanged";
-     let Es = !0;
- 
-     function Ps() {
-       return Es
-     }
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(43082),
+       rb = Qb(30),
+       fb = Qb(40172),
+       mb = Qb(3588),
+       Ab = Qb(2556),
+       Fb = Qb(4639),
+       wb = Qb(23),
+       Xb = Qb(43073),
+       Gb = Qb(1569);
```

#### 22. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L608-L668` → after: `L152-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L152-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L152-L182) · [Before (L608-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L608-L668)

```diff
-       ss !== Es && (Es = ss, ks.j.vx(os, ss))
-     }
- 
-     function zs(ss, Cs) {
-       return null !== ss && null !== Cs && ss > Cs
-     }
-   },
-   44663: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => rs,
-       e: () => Xs,
-       h: () => Ns
-     });
-     var ks = ts(43819),
-       os = ts(44666),
-       Es = ts(44707),
- ... (45 more removed lines; see GitHub link above)
+       let {
+         store: Lb
+       } = bb;
+       const Qb = function(bb) {
+           const [Lb, Qb] = (0, Yb.useState)((() => bb.get()));
+           return (0, Yb.useEffect)((() => {
+             const Lb = rb.i.subscribe(Xb.c, (bb => {
+               Qb(bb)
+             }));
+             return Qb(bb.get()), () => {
+               rb.i.unsubscribe(Lb)
+             }
+           }), [bb]), Lb
+         }(Lb),
+         Vb = (0, Fb.e)(),
+         {
+ ... (15 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L670-L830` → after: `L184-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L184-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L184-L208) · [Before (L670-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L670-L830)

```diff
-         }
-       }
-       return Cs
-     }
-     class As extends(Xs(Os.d)) {}
-     var Ss = ts(43406),
-       us = ts(44681),
-       ns = ts(44683);
- 
-     function vs(ss, Cs, ts) {
-       return (0, ns.h)(ts, Cs.urls, (() => async function(ss, Cs, ts) {
-         const {
-           width: ks
-         } = ss[0].getSize(), os = ss.map(((ss, ts) => {
-           var os;
-           const Es = Math.round(ss.getSize().height / ks),
- ... (145 more removed lines; see GitHub link above)
+         }), Qb.reward && (0, Gb.jsxs)("div", {
+           className: "Smp2RewardCard",
+           role: "status",
+           style: {
+             "--smp2-reward-show-ms": `${Xb.f}ms`
+           },
+           children: [(0, Gb.jsx)("span", {
+             className: "Smp2RewardBurst",
+             "aria-hidden": "true"
+           }), (0, Gb.jsx)("div", {
+             className: "Smp2RewardIcon",
+             children: (0, Gb.jsx)(Ab.c, {
+               itemName: Qb.reward.icon,
+               amount: 1
+             })
+           }), (0, Gb.jsxs)("div", {
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L835-L836` → after: `L211-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L211-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L211-L247) · [Before (L835-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L835-L836)

```diff
-     function Ns(ss, Cs) {
-       es.set(ss, Cs)
+     function kb(bb) {
+       let {
+         path: Lb
+       } = bb;
+       const Qb = Lb.steps[Lb.step],
+         Yb = (0, Sb.g)(Qb);
+       return (0, Gb.jsxs)("div", {
+         className: "Smp2PathCard",
+         children: [(0, Gb.jsx)("span", {
+           className: "Smp2PathTitle",
+           children: Lb.title
+         }), (0, Gb.jsx)("div", {
+           className: "Smp2PathSegments",
+           "aria-hidden": "true",
+           children: Lb.steps.map(((bb, Qb) => (0, Gb.jsx)("span", {
+             className: Hb()("Smp2PathSegment", {
+ ... (21 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L922` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L250) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L922)

```diff
-   44699: (ss, Cs, ts) => {
+   39712: (bb, Lb, Qb) => {
```

#### 26. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L924-L926` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L252-L253) · [Before (L924-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L924-L926)

```diff
-       e: () => ps,
-       i: () => xs,
-       j: () => Ds
+       d: () => Vb,
+       f: () => Hb
```

#### 27. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L928-L935` → after: `L255-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L255-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L255-L256) · [Before (L928-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L928-L935)

```diff
-     var ks = ts(44690),
-       os = ts(43659),
-       Es = ts(43860),
-       Ps = ts(43975),
-       Os = ts(44692),
-       zs = ts(43967),
-       hs = ts(40451);
-     class ps extends Ps.b {
+     var Yb = Qb(73);
+     class Vb {
```

#### 28. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L937-L970` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L258) · [Before (L937-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L937-L970)

```diff
-         super(...arguments), this.model = null, this.onGeometryUpdated = (ss, Cs) => {
-           this.releaseUnlessInstanced(Cs)
-         }, this.onLinked = null
-       }
-       link(ss) {
-         var Cs;
-         (0, hs.n)(ss), this.model = ss, null === (Cs = this.onLinked) || void 0 === Cs || Cs.call(this, ss)
-       }
-       relink() {
-         this.release();
-         const ss = [];
-         for (const os of Object.values(this._vertexBuffers))
-           if (!os.getIsInstanced()) {
-             const {
-               byteOffset: Cs,
-               byteStride: ts,
- ... (18 more removed lines; see GitHub link above)
+         this.value = null, this.listeners = new Set
```

#### 29. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L972-L1000` → after: `L260-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L260-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L260-L263) · [Before (L972-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L972-L1000)

```diff
-       copy(ss) {
-         if (!this.model) return super.copy(ss);
-         const Cs = new ps(ss, this.JY()),
-           ts = this.DOs(void 0, !0);
-         ts && Cs.setIndices(ts);
-         let Ps = !1;
-         for (const Es in this._vertexBuffers) {
-           const ss = this._vertexBuffers[Es],
-             ts = ss.getData();
-           if (!ts) continue;
-           const Os = ss.getSize(),
-             {
-               type: zs,
-               byteOffset: hs,
-               byteStride: ps,
-               normalized: xs
- ... (13 more removed lines; see GitHub link above)
+       set(bb) {
+         if (bb !== this.value) {
+           this.value = bb;
+           for (const bb of this.listeners) bb()
```

#### 30. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L1004-L1011` → after: `L266-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L266-L268) · [Before (L1004-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L1004-L1011)

```diff
-       static mergeMeshes(ss, Cs, ts, ks, os, Es) {
-         const zs = ss[0].JY(),
-           hs = new Os.b(ss[0].name + "_merged", zs),
-           xs = new ps(Ps.b.RandomId(), zs, void 0, !1, hs);
-         try {
-           if (!Os.b.MergeMeshes(ss, Cs, ts, hs, os, Es)) return hs.dispose(), null
-         } catch (Ds) {
-           throw hs.dispose(), Ds
+       claim(bb) {
+         return this.set(bb), () => {
+           this.value === bb && this.set(null)
```

#### 31. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L1021-L1026` → after: `L271-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L271-L272) · [Before (L1021-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L1021-L1026)

```diff
-       releaseUnlessInstanced(ss) {
-         var Cs;
-         ss && null !== (Cs = this.getVertexBuffer(ss)) && void 0 !== Cs && Cs.getIsInstanced() || this.release()
-       }
-       release() {
-         this.model && ((0, hs.v)(this.model), this.model = null)
+       get() {
+         return this.value
```

#### 32. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L1028-L1045` → after: `L274-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L274-L276) · [Before (L1028-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L1028-L1045)

```diff
-     }
- 
-     function xs(ss, Cs, ts) {
-       let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Os.b(ss, ts);
-       const os = (0, hs.j)(Cs),
-         {
-           positions: Es,
-           normals: xs,
-           uvs: Ds,
-           indices: qs,
-           named: fs = {}
-         } = Cs,
-         Hs = new zs.e;
-       Hs.positions = Es, Hs.normals = null !== xs && void 0 !== xs ? xs : null, Hs.uvs = null !== Ds && void 0 !== Ds ? Ds : null, Hs.indices = qs;
-       const Ts = new ps(Ps.b.RandomId(), ts, Hs, !1, ks);
-       for (const {
- ... (2 more removed lines; see GitHub link above)
+       subscribe(bb) {
+         return this.listeners.add(bb), () => {
+           this.listeners.delete(bb)
```

#### 33. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L1099-L1113` → after: `L281-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L281-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/186.js#L281-L285) · [Before (L1099-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/186.js#L1099-L1113)

```diff
-     function Es(ss, Cs, ts) {
-       var ks, Es;
-       const Ps = null !== (ks = os.get(ss)) && void 0 !== ks ? ks : new Map;
-       os.set(ss, Ps);
-       const Os = null !== (Es = Ps.get(Cs[0])) && void 0 !== Es ? Es : [];
-       Ps.set(Cs[0], Os);
-       const zs = Os.find((ss => ss.urls.length === Cs.length && ss.urls.every(((ss, ts) => ss === Cs[ts]))));
-       if (zs) return zs.built;
-       const hs = {
-         urls: [...Cs],
-         built: ts()
-       };
-       return Os.push(hs), hs.built.catch((() => {
-         Os.splice(Os.indexOf(hs), 1)
-       })), hs.built
+     function Hb(bb) {
+       const [Lb, Qb] = (0, Yb.useState)((() => bb.get()));
+       return (0, Yb.useEffect)((() => (Qb(bb.get()), bb.subscribe((() => {
+         Qb(bb.get())
+       })))), [bb]), Lb
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/187.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/187.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3)

#### 1. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L2)

```diff
- export const ids = [187, 250];
+ export const ids = [187];
```

#### 2. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L4)

```diff
-   39289: (ss, Cs, ts) => {
+   36786: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L6)

```diff
-       d: () => Ts,
+       e: () => Hb,
```

#### 4. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L8` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L8-L10) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L8)

```diff
-       k: () => Hs
+       i: () => fb,
+       j: () => mb,
+       l: () => rb
```

#### 5. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L10-L39` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L12-L22) · [Before (L10-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L10-L39)

```diff
-     var ks = ts(1325),
-       os = ts.n(ks),
-       Es = ts(39305),
-       Ps = ts(39297),
-       Os = ts(39316),
-       zs = ts(1428),
-       hs = ts(39292),
-       ps = ts(39314),
-       xs = ts(1516);
- 
-     function Ds(ss) {
-       let {
-         achievementKey: Cs,
-         unlockedAt: ts
-       } = ss;
-       const {
- ... (14 more removed lines; see GitHub link above)
+     var Yb = Qb(111),
+       Vb = Qb(2184);
+     const Hb = ".bloxdreplay",
+       Sb = "application/octet-stream";
+ 
+     function rb() {
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Hb}`
+     }
+ 
+     function fb() {
+       return !(0, Yb.isMobileApp)()
```

#### 6. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L43-L58` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L26-L29) · [Before (L43-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L43-L58)

```diff
-       let {
-         unlock: Cs
-       } = ss;
-       const {
-         t: ts
-       } = (0, zs.F)();
-       return null !== Cs.achKey ? (0, xs.jsx)(Ds, {
-         achievementKey: Cs.achKey,
-         unlockedAt: Cs.achUnlockedAt
-       }) : (0, xs.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: ts("achievements:secretTitle"),
-         children: (0, xs.jsx)(fs, {
-           scope: Cs.achScope
-         })
-       })
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rb();
+       return (0, Vb.b)(new Blob([bb], {
+         type: Sb
+       }), Lb), Lb
```

#### 7. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L62-L70` → after: `L49-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L49-L53) · [Before (L62-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L62-L70)

```diff
-       let {
-         scope: Cs
-       } = ss;
-       return (0, xs.jsx)(hs.e, {
-         scope: Cs,
-         id: "",
-         locked: !1,
-         hidden: !0
-       })
+       Vb = bb
+     }
+ 
+     function Sb() {
+       return Vb
```

#### 8. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L74` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L178) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L74)

```diff
-       return Ps.c.getKnownKeys(ss)
+       return bb instanceof Error && rb.has(bb.message) ? bb.message : void 0
```

#### 9. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L78-L105` → after: `L182-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L182-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L182-L191) · [Before (L78-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L78-L105)

```diff
-       let {
-         showcase: Cs,
-         compact: ts = !1,
-         showsEmptySlots: ks = !1
-       } = ss;
-       const Es = Hs(Cs);
-       return (0, xs.jsx)("div", {
-         className: os()("AchievementShowcaseBanner", {
-           Compact: ts
-         }),
-         children: Array.from({
-           length: ks ? Os.h : Es.length
-         }, ((ss, Cs) => {
-           const ks = Cs < Es.length ? Es[Cs] : null,
-             Os = null === ks ? null : Ps.c.getDefinition(ks);
-           return (0, xs.jsxs)("div", {
- ... (12 more removed lines; see GitHub link above)
+       Yb.i.YF("hideBottomMessage", bb.text)
+     }
+ 
+     function Ab(bb) {
+       var Lb;
+       const Qb = null !== (Lb = bb.timeoutMs) && void 0 !== Lb ? Lb : "Error" === bb.type ? Vb : Hb;
+       Yb.i.YF("showBottomMessage", {
+         message: bb.text,
+         timeoutLength: Qb,
+         type: bb.type
```

#### 10. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L109-L112` → after: `L195-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L195-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L195-L199) · [Before (L109-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L109-L112)

```diff
-   54275: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       PlayerProfileAchievements: () => vs,
-       default: () => ns
+   39945: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Hb,
+       g: () => Sb,
+       j: () => rb
```

#### 11. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L114-L140` → after: `L201-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L201-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L201-L205) · [Before (L114-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L114-L140)

```diff
-     ts(39280);
-     var ks = ts(49),
-       os = ts(39333),
-       Es = ts(1428),
-       Ps = ts(44564),
-       Os = ts(44574),
-       zs = ts(44570),
-       hs = ts(1636),
-       ps = ts(44485),
-       xs = ts(44493),
-       Ds = ts(39328),
-       qs = ts(1516);
- 
-     function fs(ss) {
-       let {
-         player: Cs,
- ... (11 more removed lines; see GitHub link above)
+     let Yb = !1;
+     const Vb = [];
+ 
+     function Hb() {
+       return Yb
```

#### 12. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L144-L180` → after: `L209-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L209-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L209-L212) · [Before (L144-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L144-L180)

```diff
-       let {
-         name: Cs,
-         state: ts,
-         own: ks = null
-       } = ss;
-       const {
-         t: os
-       } = (0, Es.F)(), Os = (0, ps.d)(), hs = "loaded" === ts.status ? ts.response : null, Ds = (0, zs.g)(hs, ks), {
-         snapshot: fs
-       } = Ds, Hs = {
-         claims: Ds.claims,
-         saveShowcase: Ds.saveShowcase,
-         rarities: Os,
-         friends: null
-       };
-       return (0, qs.jsxs)("div", {
- ... (21 more removed lines; see GitHub link above)
+       if (Yb === bb) return !1;
+       Yb = bb;
+       for (const Lb of Vb) Lb();
+       return !0
```

#### 13. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L190-L206` → after: `L216-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L216-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L216-L239) · [Before (L190-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L190-L206)

```diff
-       let {
-         claim: Cs,
-         onClaim: ts
-       } = ss;
-       const {
-         t: ks,
-         selectedLanguage: os
-       } = (0, Es.F)(), Ps = os.code, Os = (0, Ss.i)(Cs.keys.join()), zs = Cs.keys.length, hs = zs > 0, ps = (0, ws.O)(ks, Ps, Cs.xp);
-       let xs = null;
-       if (Cs.inGames > 0) {
-         const ss = {
-           count: Cs.inGames.toLocaleString(Ps)
-         };
-         xs = null === Cs.inGameScope ? ks(hs ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", ss) : ks(hs ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...ss,
-           game: (0, ws.A)(ks, Cs.inGameScope)
- ... (1 more removed lines; see GitHub link above)
+       Vb.push(bb)
+     }
+   },
+   10920: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => rb,
+       e: () => Hb,
+       h: () => Sb,
+       l: () => fb
+     });
+     var Yb = Qb(2454);
+ 
+     function Vb() {
+       var bb, Lb;
+       return null !== (bb = null === (Lb = Yb.b.get("_spectatorHud")) || void 0 === Lb ? void 0 : Lb.watchingId) && void 0 !== bb ? bb : null
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L208-L226` → after: `L241-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L241-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L241-L246) · [Before (L208-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L208-L226)

```diff
-       return (0, qs.jsxs)("div", {
-         className: "PlayerProfileAchievementsClaim",
-         children: [zs > 0 && (0, qs.jsx)(As.h, {
-           className: "PlayerProfileAchievementsClaimButton",
-           disabled: Os.claiming,
-           onClick: () => {
-             Os.send((() => ts(Cs.keys)))
-           },
-           children: [1 === zs ? ks("achievements:profileClaimOne") : ks("achievements:profileClaimMany", {
-             count: zs.toLocaleString(Ps)
-           }), ...null === ps ? [] : [ps]].join(" \xb7 ")
-         }), Os.failed && (0, qs.jsx)("span", {
-           className: "PlayerProfileAchievementsNote",
-           children: ks("achievements:claimFailed")
-         }), null !== xs && (0, qs.jsx)("span", {
-           className: "PlayerProfileAchievementsNote",
- ... (3 more removed lines; see GitHub link above)
+     }
+ 
+     function rb(bb, Lb) {
+       if (null === bb || void 0 === bb) return !1;
+       const Qb = Vb();
+       return null === Qb ? Lb(bb) : `${bb}` === `${Qb}`
```

#### 15. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L230-L250` → after: `L250-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L250-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L250-L297) · [Before (L230-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L230-L250)

```diff
-       let {
-         player: Cs,
-         isOwnProfile: ts
-       } = ss;
-       const ks = (0, Ds.i)((0, Ds.e)(Cs));
-       return (0, qs.jsx)(vs, {
-         state: ks,
-         isOwnProfile: ts,
-         onClaim: Os.c,
-         onSeeAll: () => {
-           ! function(ss, Cs) {
-             hs.NotificationProvider.showCustomPopup({
-               body: (0, qs.jsx)(fs, {
-                 player: ss,
-                 own: Cs
-               }),
- ... (5 more removed lines; see GitHub link above)
+       let Lb = Vb();
+       return Yb.b.subscribe("_spectatorHud", (() => {
+         const Qb = Vb();
+         Qb !== Lb && (Lb = Qb, bb(Qb))
+       }))
+     }
+   },
+   40306: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Vb,
+       e: () => Yb
+     });
+     const Yb = 3,
+       Vb = {
+         recording: !1,
+         clipping: !1,
+ ... (32 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L254-L286` → after: `L301-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L301-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L301-L306) · [Before (L254-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L254-L286)

```diff
-       var Cs;
-       let {
-         state: ts,
-         isOwnProfile: ks,
-         onClaim: os,
-         onSeeAll: Ps
-       } = ss;
-       const {
-         t: Os
-       } = (0, Es.F)(), zs = "loaded" === ts.status ? ts.response.achView : void 0;
-       if (null === zs || zs && !(0, Xs.q)(zs, ks)) return null;
-       const hs = "loaded" === ts.status && ks ? ts.response.achOwnClaimable : null;
-       return (0, qs.jsxs)("section", {
-         className: "PlayerProfileAchievements",
-         children: [(0, qs.jsx)("h2", {
-           className: "PlayerProfileAchievementsTitle SmallTextBold",
- ... (17 more removed lines; see GitHub link above)
+       const Lb = new Set(bb);
+       (0, Vb.d)(Lb, Ab) || (Ab = Lb, Hb.i.YF(Sb, Ab))
+     }
+ 
+     function Tb() {
+       return Fb
```

#### 17. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L290-L359` → after: `L310-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L310-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L310-L368) · [Before (L290-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L290-L359)

```diff
-       var Cs;
-       let {
-         view: ts,
-         isOwnProfile: Os,
-         claim: zs,
-         onClaim: hs,
-         onSeeAll: ps
-       } = ss;
-       const {
-         t: xs,
-         selectedLanguage: Ds
-       } = (0, Es.F)(), [fs, Hs] = (0, ks.useState)(!1), As = (0, Ms.k)(ts.achShowcase), Ss = (0, Xs.l)(ts), ns = (0, Xs.k)(Ss.length), vs = (0, Xs.d)(ts);
-       return (0, qs.jsxs)("div", {
-         className: "PlayerProfileAchievementsBody",
-         children: [os.e && (0, qs.jsx)(Ps.b, {
-           level: (0, os.k)(null !== (Cs = ts.achXp) && void 0 !== Cs ? Cs : 0),
- ... (54 more removed lines; see GitHub link above)
+       0 === bb.size && 0 === Fb.size || (Fb = new Map(bb), Hb.i.YF(rb, Fb))
+     }
+ 
+     function ib() {
+       return wb
+     }
+ 
+     function ab(bb) {
+       bb.length === wb.size && bb.every(((bb, Lb) => wb.get(bb) === Lb)) || (wb = new Map(bb.map(((bb, Lb) => [bb, Lb]))), Hb.i.YF(fb, wb))
+     }
+ 
+     function lb(bb, Lb, Qb, Yb) {
+       if (! function(bb, Lb, Qb) {
+           return bb.size > 0 || Lb.size > 0 || Qb.size > 0
+         }(Lb, Qb, Yb)) return bb;
+       const Vb = bb => {
+ ... (43 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L362` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L371) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L362)

```diff
-   39331: (ss, Cs, ts) => {
+   40310: (bb, Lb, Qb) => {
```

#### 19. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L365-L366` → after: `L374-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L374-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L374-L389) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L365-L366)

```diff
-       g: () => zs,
-       k: () => xs,
+       f: () => Vb
+     });
+     let Yb = () => null;
+ 
+     function Vb(bb) {
+       Yb = bb
+     }
+ 
+     function Hb(bb, Lb) {
+       return Yb(bb, Lb)
+     }
+   },
+   40031: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb,
+       h: () => Tb,
```

#### 20. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L369` → after: `L392-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L392-L393) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L369)

```diff
-       q: () => Os
+       t: () => mb,
+       u: () => wb
```

#### 21. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L371-L373` → after: `L395-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L395-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L395-L398) · [Before (L371-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L371-L373)

```diff
-     var ks = ts(39297),
-       os = ts(39294),
-       Es = ts(39305);
+     var Yb = Qb(40033);
+     const Vb = "data-camera-fade",
+       Hb = "data-catches-game-presses",
+       Sb = "data-camera-fade-layer";
```

#### 22. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L376` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L401) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L376)

```diff
-       return ss.achRecent.length > 0 || ss.achSets.some((ss => ss.achUnlocked > 0))
+       return bb instanceof Element && bb.hasAttribute(Hb)
```

#### 23. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L379-L381` → after: `L405-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L405-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L405-L419) · [Before (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L379-L381)

```diff
-     function Os(ss, Cs) {
-       var ts;
-       return Cs || (null !== (ts = ss.achXp) && void 0 !== ts ? ts : 0) > 0 || Ps(ss)
+     function mb(bb) {
+       fb = bb
+     }
+ 
+     function Ab() {
+       const bb = document.createElement("div"),
+         {
+           style: Lb
+         } = bb;
+       return Lb.position = "absolute", Lb.left = "0", Lb.right = "0", Lb.pointerEvents = "none", bb
+     }
+ 
+     function Fb(bb) {
+       const Lb = Ab();
+       return Lb.style[bb] = "0", Lb.style.height = 100 * Yb.e + "%", Lb.style.background = "#000000", Lb.style.pointerEvents = "auto", wb(Lb), Lb
```

#### 24. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L385-L391` → after: `L423-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L423-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L423-L429) · [Before (L385-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L385-L391)

```diff
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ks.c;
-       const ts = [],
-         Ps = [];
-       let Os = 0;
-       for (const ks of ss) {
-         const ss = Cs.getDefinition(ks);
-         ss && (Cs.isClaimableIn(ks, []) ? (ts.push(ks), Os += (0, os.Y)(ss)) : Ps.push((0, Es.j)(ks).scope))
+       bb.setAttribute(Hb, "");
+       const Lb = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       bb.addEventListener("mousedown", Gb), bb.addEventListener("contextmenu", Xb);
+       for (const Qb of Lb) bb.addEventListener(Qb, Xb);
+       return () => {
+         bb.removeAttribute(Hb), bb.removeEventListener("mousedown", Gb), bb.removeEventListener("contextmenu", Xb);
+         for (const Qb of Lb) bb.removeEventListener(Qb, Xb)
```

#### 25. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L393-L399` → after: `L431-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L431-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L431-L460) · [Before (L393-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L393-L399)

```diff
-       if (0 === ts.length && 0 === Ps.length) return null;
-       const zs = new Set(Ps);
-       return {
-         keys: ts,
-         xp: Os,
-         inGames: Ps.length,
-         inGameScope: 1 === zs.size ? [...zs][0] : null
+     }
+ 
+     function Xb(bb) {
+       bb.preventDefault(), bb.stopPropagation()
+     }
+ 
+     function Gb(bb) {
+       Xb(bb);
+       const Lb = document.activeElement;
+       Lb instanceof HTMLElement && Lb !== document.body && Lb.blur()
+     }
+     class Tb {
+       constructor(bb) {
+         this.getContainer = bb, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
+       }
+       setFade(bb, Lb) {
+ ... (14 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L404` → after: `L537-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L537-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L537-L543) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L404)

```diff
-       return ss.achSets.filter((ss => ss.achScope !== os.cb && ss.achUnlocked > 0)).sort(((ss, Cs) => Cs.achUnlocked - ss.achUnlocked || Cs.achUnlocked / Cs.achTotal - ss.achUnlocked / ss.achTotal))
+       if (!Number.isFinite(bb)) return bb;
+       const Lb = bb - Hb * Math.floor(bb / Hb);
+       return Lb < Hb ? Lb : 0
+     }
+ 
+     function Fb(bb, Lb) {
+       return bb + fb(bb, Lb)
```

#### 27. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L409` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L547) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L409)

```diff
-       return ss > ps + 1 ? ps : ss
+       return bb < .5 ? 4 * bb * bb * bb : 1 - (-2 * bb + 2) ** 3 / 2
```

#### 28. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L413` → after: `L551-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L551-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L551-L569) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L413)

```diff
-       return ss.achRecent.filter((Cs => null === Cs.achKey || !ss.achShowcase.includes(Cs.achKey)))
+       return Math.max(-Yb, Math.min(Yb, bb))
+     }
+ 
+     function Gb(bb, Lb, Qb) {
+       const Yb = Math.cos(Lb);
+       return Qb[0] = Yb * Math.sin(bb), Qb[1] = -Math.sin(Lb), Qb[2] = Yb * Math.cos(bb), Qb
+     }
+ 
+     function Tb(bb, Lb, Qb, Yb) {
+       const Vb = Math.sqrt(bb * bb + Qb * Qb);
+       return Vb < Sb && Math.abs(Lb) < Sb || (Vb >= Sb && (Yb.heading = Math.atan2(bb, Qb)), Yb.pitch = Xb(Math.atan2(-Lb, Vb) + 0)), Yb
+     }
+ 
+     function kb(bb, Lb) {
+       return Tb(bb[0], bb[1], bb[2], Lb)
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L416` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L572) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L416)

```diff
-   11087: (ss, Cs, ts) => {
+   40518: (bb, Lb, Qb) => {
```

#### 30. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L419` → after: `L575-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L575-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L575-L577) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L419)

```diff
-       e: () => zs
+       e: () => mb,
+       i: () => Fb,
+       l: () => Ab
```

#### 31. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L421-L468` → after: `L579-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L579-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L579-L600) · [Before (L421-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L421-L468)

```diff
-     var ks = ts(12),
-       os = ts(1619),
-       Es = ts(91);
-     const Ps = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
-       },
-       damageTaken: {
-         pattern: [45],
- ... (32 more removed lines; see GitHub link above)
+     var Yb = Qb(40235);
+     const Vb = -10 * Math.PI / 180,
+       Hb = 80 * Math.PI / 180,
+       Sb = 10 * Math.PI / 180;
+     let rb = 0,
+       fb = 0;
+ 
+     function mb(bb, Lb, Qb) {
+       const Vb = Qb * Yb.d;
+       rb += bb * Vb, fb += Lb * Vb
+     }
+ 
+     function Ab(bb) {
+       bb.dragHeading = rb, bb.dragPitch = fb, rb = 0, fb = 0
+     }
+ 
+ ... (6 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L470` → after: `L602-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L602-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L602-L739) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L470)

```diff
-     };
+       update(bb) {
+         var Lb, Qb;
+         const Vb = null !== (Lb = bb.dragHeading) && void 0 !== Lb ? Lb : 0,
+           Hb = null !== (Qb = bb.dragPitch) && void 0 !== Qb ? Qb : 0;
+         if (this.framePitch = 0, !Number.isFinite(Vb) || !Number.isFinite(Hb) || 0 === Vb && 0 === Hb) return;
+         this.yaw = (0, Yb.w)(0, this.yaw + Vb);
+         const Sb = Math.max(-Math.PI, Math.min(Math.PI, this.pitch + Hb));
+         this.framePitch = Sb - this.pitch, this.pitch = Sb
+       }
+       get turned() {
+         return 0 !== this.yaw || 0 !== this.pitch
+       }
+       qD(bb) {
+         this.yaw = bb.yaw, this.pitch = bb.pitch
+       }
+       orbit(bb, Lb) {
+ ... (122 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L473` → after: `L742-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L742-L743) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L473)

```diff
-       return (0, Es.isMobile)() && "function" === typeof navigator.vibrate
+       var bb, Lb;
+       return null !== (bb = null === (Lb = screen.orientation) || void 0 === Lb ? void 0 : Lb.type) && void 0 !== bb ? bb : innerWidth > innerHeight ? "landscape" : "portrait"
```

#### 34. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L476-L477` → after: `L746-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L746-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L746-L749) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L476-L477)

```diff
-       constructor(ss) {
-         this.deps = ss, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+       constructor() {
+         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
+           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
+         }
```

#### 35. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L479-L486` → after: `L751-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L751-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L751-L752) · [Before (L479-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L479-L486)

```diff
-       play(ss, Cs) {
-         var ts;
-         if (!this.deps.enabled()) return;
-         const ks = Ps[ss],
-           os = null !== Cs && void 0 !== Cs ? Cs : ks.pattern;
-         if (null === os) return void console.warn("No vibration pattern for", ss);
-         const Es = this.deps.now();
-         Es - this.lastAnyAt < 40 && ks.priority < this.playingPriority || Es - (null !== (ts = this.lastAt.get(ss)) && void 0 !== ts ? ts : -1 / 0) < ks.minGapMs || Es < this.playingUntil && ks.priority < this.playingPriority || (this.lastAt.set(ss, Es), this.lastAnyAt = Es, this … [truncated]
+       isHeld() {
+         return this.holding && Vb() !== this.heldOrientation && (this.holding = !1), this.holding
```

#### 36. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L488-L493` → after: `L754-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L754-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L754-L883) · [Before (L488-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L488-L493)

```diff
-     }({
-       vibrate: ss => {
-         navigator.vibrate([...ss])
-       },
-       now: () => performance.now(),
-       enabled: () => Os() && ks.c.get("isTouchScreen") && ks.c.get("clientEscMenuOptions").vibration && !(0, os.d)()
+       hold() {
+         this.heldOrientation = Vb(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
+           this.holding && (0, Yb.sT)(new Error("Game view size held for 60 s"))
+         }), 6e4)
+       }
+       release() {
+         clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
+           if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
+           else {
+             this.holding = !1;
+             for (const bb of this.resizers) bb()
+           }
+         }), 1e3)
+       }
+       heldSizer(bb) {
+         let Lb = !1;
+ ... (114 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L496` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L886) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L496)

```diff
-   36629: (ss, Cs, ts) => {
+   40351: (bb, Lb, Qb) => {
```

#### 38. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L498` → after: `L888-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L888-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L888-L890) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L498)

```diff
-       e: () => ks
+       d: () => Vb,
+       h: () => Yb,
+       l: () => rb
```

#### 39. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L500` → after: `L892-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L892-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/187.js#L892-L1160) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/187.js#L500)

```diff
-     const ks = 10
+     const Yb = "Plugin|Achievements",
+       Vb = 8,
+       Hb = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+ 
+     function Sb(bb) {
+       return "object" === typeof bb && null !== bb && !Array.isArray(bb)
+     }
+ 
+     function rb(bb) {
+       return Sb(bb) && Hb.includes(bb.achKind) ? bb : (console.warn("Ignored a malformed achievements message"), null)
+     }
+   },
+   36812: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Ab,
+       e: () => wb,
+ ... (253 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/188.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/188.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071)

#### 1. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/188.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/188.js#L4)

```diff
-   42242: (ss, Cs, ts) => {
+   10951: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/188.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/188.js#L6-L7)

```diff
-       c: () => Es,
-       g: () => Ps
+       c: () => Sb
```

#### 3. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L9-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/188.js#L8-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/188.js#L9-L10)

```diff
-     var ks = ts(14);
-     let os = !1;
+     var Yb = Qb(10957),
+       Vb = Qb(745),
+       Hb = Qb(810);
```

#### 4. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L12-L13` → after: `L12-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L12-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/188.js#L12-L36) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/188.js#L12-L13)

```diff
-     function Es() {
-       return os
+     function Sb(bb) {
+       var Lb, Qb;
+       if ((0, Vb.I)(bb)) return !0;
+       const Sb = null !== (Lb = null === (Qb = Hb.siteUsedData[Hb.siteUsed]) || void 0 === Qb ? void 0 : Qb.adConfig.showRewardedAds) && void 0 !== Lb && Lb;
+       for (const Vb in bb) {
+         const Lb = bb[Vb];
+         if (null !== Lb && void 0 !== Lb && Lb.items)
+           for (const bb in Lb.items)
+             if ((0, Yb.j)(Lb.items[bb], Sb)) return !1
+       }
+       return !0
+     }
+   },
+   67996: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       getClientGameLeaderboardKey: () => Yb.s,
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L17-L216` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/188.js#L40) · [Before (L17-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/188.js#L17-L216)

```diff
-       os !== ss && (os = ss, ks.j.vx("replayViewer|videoExportChanged"))
-     }
-   },
-   39346: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => ps,
-       f: () => Os,
-       g: () => hs,
-       i: () => zs,
-       k: () => Xs
-     });
-     var ks = ts(715),
-       os = ts(2097),
-       Es = ts(6665);
-     class Ps {
-       constructor(ss, Cs) {
- ... (184 more removed lines; see GitHub link above)
+       return "object" === typeof bb ? bb.option : bb
```

#### 6. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L220-L226` → after: `L44-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L44-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/188.js#L44-L50) · [Before (L220-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/188.js#L220-L226)

```diff
-       return `camera set by ${Ps.get(ss[Cs+1])}: heading ${`${Os(ss[Cs+2])} -> ${Os(ss[Cs+4])}`} deg, pitch ${`${Os(ss[Cs+3])} -> ${Os(ss[Cs+5])}`} deg, at ${ss[Cs].toFixed(1)} ms`
-     }
-     var hs = ts(39346);
-     const ps = 2;
- 
-     function xs(ss) {
-       return Number.isFinite(ss) ? String(Math.round(10 * ss) / 10) : String(ss)
+       var Qb;
+       if ("dropdown" === (null === (Qb = bb.userInput) || void 0 === Qb ? void 0 : Qb.type) && "object" === typeof bb.userInput.dropdownOptions[0]) {
+         for (const Qb of bb.userInput.dropdownOptions)
+           if (Vb(Qb) === Lb) return "object" === typeof Qb ? Qb.cost : bb.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", bb, "input:", Lb)
+       }
+       return bb.cost
```

#### 7. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L229-L230` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/188.js#L53-L56) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/188.js#L229-L230)

```diff
-     function Ds(ss) {
-       return Number.isFinite(ss) ? ss.toFixed(1) : String(ss)
+     function Sb(bb, Lb, Qb) {
+       var Yb;
+       const Vb = null !== (Yb = Qb.excludedPlayers) && void 0 !== Yb ? Yb : [Lb];
+       return bb.filter((bb => !Vb.includes(bb)))
```

#### 8. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L780-L818` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/188.js#L60-L63) · [Before (L780-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/188.js#L780-L818)

```diff
-       e: () => Ds
-     });
-     const ks = "ue:",
-       os = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
-       Es = "[A-Za-z0-9]{1,24}",
-       Ps = 15,
-       Os = new RegExp(`^${Es}$`);
-     new RegExp(`^${ks}(${[...os,"other"].join("|")}):(?:n|k(${Es})|b(0|[1-9][0-9]?)):([01])([01])$`);
- 
-     function zs(ss, Cs, ts, Es, zs) {
-       const hs = "string" === typeof ss && os.includes(ss) ? ss : "other";
-       let ps = "n";
-       return "string" === typeof Cs ? ps = Os.test(Cs) ? `k${Cs}` : "n" : "number" === typeof ts && Number.isInteger(ts) && ts >= 0 && ts <= Ps && (ps = `b${ts}`), `${ks}${hs}:${ps}:${Es?1:0}${zs?1:0}`
-     }
-     var hs = ts(2018),
-       ps = ts(2086);
- ... (23 more removed lines; see GitHub link above)
+       e: () => Vb,
+       f: () => Sb,
+       j: () => Yb
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/189.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/189.js` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63)

#### 1. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4-L12` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L4) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4-L12)

```diff
-   42268: (ss, Cs, ts) => {
-     function ks(ss) {
-       return !(!ss.lobbyLeaderboardInfo && !ss.lobbyManage)
-     }
-     ts.d(Cs, {
-       b: () => ks
-     })
-   },
-   42196: (ss, Cs, ts) => {
+   11011: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L14` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L6-L11) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L14)

```diff
-       d: () => Es
+       e: () => rb,
+       f: () => mb,
+       h: () => Fb,
+       k: () => Ab,
+       l: () => fb,
+       n: () => Xb
```

#### 3. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L16-L31` → after: `L13-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L13-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L13-L35) · [Before (L16-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L16-L31)

```diff
-     var ks = ts(14),
-       os = ts(2380);
- 
-     function Es(ss) {
-       let {
-         taskId: Cs,
-         progress: ts
-       } = ss;
-       const ks = os.e.get("_tasks");
-       null !== ks && void 0 !== ks && ks[Cs] && os.e.apply({
-         _tasks: {
-           ...ks,
-           [Cs]: {
-             ...ks[Cs],
-             progress: ts
-           }
+     var Yb = Qb(30),
+       Vb = Qb(2412),
+       Hb = Qb(1763),
+       Sb = Qb(1744);
+     const rb = bb => {
+         var Lb, Qb;
+         return (0, Sb.m)() && null !== (Lb = null === (Qb = (0, Hb.d)()) || void 0 === Qb ? void 0 : Qb.getGlyphForNoaAction(bb)) && void 0 !== Lb ? Lb : null
+       },
+       fb = "controllerGlyph:",
+       mb = bb => {
+         var Lb, Qb;
+         return null !== (Lb = null === (Qb = (0, Hb.d)()) || void 0 === Qb ? void 0 : Qb.getPadGlyphIconName(bb)) && void 0 !== Lb ? Lb : `${fb}xbox/${bb}`
+       },
+       Ab = bb => bb.startsWith(fb),
+       Fb = bb => {
+         var Lb, Qb;
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L33-L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L37) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L33-L37)

```diff
-       })
-     }
-     ks.j.subscribe("clientTaskProgress", (ss => {
-       Es(ss)
-     }))
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L39)

```diff
-   42150: (ss, Cs, ts) => {
+   45215: (bb, Lb, Qb) => {
```

#### 6. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L43` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L44-L45) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L43)

```diff
-       m: () => ot
+       m: () => Xb,
+       p: () => Tb
```

#### 7. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L45-L54` → after: `L47-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L47-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L47-L53) · [Before (L45-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L45-L54)

```diff
-     var ks = ts(2785),
-       os = ts(692),
-       Es = ts(831),
-       Ps = ts(715),
-       Os = ts(21),
-       zs = ts(2808),
-       hs = ts(2908),
-       ps = ts(2869),
-       xs = ts(380);
-     const Ds = new WeakMap;
+     var Yb = Qb(424),
+       Vb = Qb(2891),
+       Hb = Qb(134),
+       Sb = Qb(40620),
+       rb = Qb(40850),
+       fb = Qb(40710),
+       mb = Qb(41086);
```

#### 8. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L57-L135` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L56) · [Before (L57-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L57-L135)

```diff
-         let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
-           rqs: !0
-         };
-         this.callbacks = Cs, this.options = ts, this.fPs = void 0, this.sessionId = void 0, this.vG = [], this.Zqs = !1, this.Nf = !1, this.Qqs = void 0, this.nG = 0, this.Shs = 0, this.Jqs = (ss, Cs) => {
-           if (this.Nf) return;
-           const ts = Number(ss);
-           this.Zqs ? this.Iqs(ts, Cs) : this.vG.push({
-             id: ts,
-             payload: Cs
-           })
-         }, this.dispose = () => {
-           this.Nf || (this.Nf = !0, Ds.delete(this), this.vG.length = 0, this.Qqs())
-         }, this.fPs = ss, this.sessionId = ss.sessionId, Ds.set(this, []), this.Qqs = this.Yqs()
-       }
-       dqs(ss) {
-         this.Qqs(), this.fPs = ss, this.sessionId = ss.sessionId, this.nG = 0, this.Shs = 0, this.Qqs = this.Yqs()
- ... (63 more removed lines; see GitHub link above)
+         this.pose = bb, this.nodes = void 0, this.nodes = bb.boneNames.map((bb => Lb.get(bb)))
```

#### 9. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L137-L138` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L58-L59) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L137-L138)

```diff
-       EM() {
-         this.dispose(), this.fPs.EM()
+       get lengthSeconds() {
+         return this.pose.clip.lengthSeconds
```

#### 10. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L140-L141` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L61-L63) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L140-L141)

```diff
-       leave() {
-         this.dispose(), this.fPs.leave()
+       write(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.pose.pose(bb, Lb), (0, mb.p)(this.pose, this.nodes)
```

#### 11. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L144-L169` → after: `L66-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L66-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L66-L86) · [Before (L144-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L144-L169)

```diff
-     let fs = 0;
-     var Hs = ts(2814);
-     class Ts extends qs {
-       constructor(ss) {
-         super(ss, {
-           sfs: () => ((0, Os.q)(!0) && (0, ks.sG)(), !Os.o),
-           Nqs: (ss, Cs) => {
-             var ts;
-             null === (ts = (0, zs.e)()) || void 0 === ts || ts.NH(ss, Cs)
-           }
-         }, {
-           rqs: !1
-         }), (0, Hs.h)(ss)
-       }
-       lG(ss, Cs) {
-         return !!(0, Hs.l)((0, Hs.e)(), this.fPs, ss, Cs) && (this.Cfs(), !0)
- ... (10 more removed lines; see GitHub link above)
+ 
+     function Fb(bb) {
+       bb.unfreezeWorldMatrix();
+       for (const Lb of bb.getChildren()) Fb(Lb)
+     }
+     async function wb(bb, Lb, Qb, Yb) {
+       let {
+         keepTransforms: Vb,
+         backFaceCulling: Hb
+       } = Yb;
+       const Sb = await (0, fb.k)(Lb, bb),
+         rb = (0, fb.e)(null !== Qb && void 0 !== Qb ? Qb : Lb, bb, void 0, Hb);
+       (0, fb.l)(Sb, rb, {
+         keepTransforms: Vb,
+         backFaceCulling: Hb,
+         onProcessedMesh: Lb => {
+ ... (5 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L181-L216` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L89-L90) · [Before (L181-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L181-L216)

```diff
-     function Vs(ss, Cs, ts) {
-       const ks = function(ss) {
-           const Cs = new Int32Array(ss.length * ls.h);
-           return ss.forEach(((ss, ts) => {
-             const ks = ts * ls.h;
-             if (4 === ss.length) {
-               const [ts, os, Es, Ps] = ss;
-               Cs.set([ts, os, Es, ts, os, Es, Ps], ks)
-             } else {
-               const [ts, os, Es, Ps, Os, zs, hs] = ss;
-               Cs.set([ts, Es, Os, os, Ps, zs, hs], ks)
-             }
-           })), Cs
-         }(ts),
-         os = (Cs, ts, ks, os) => {
-           ss.setBlockNoMulti(Cs, ts, ks, os, !0)
- ... (20 more removed lines; see GitHub link above)
+     function Xb(bb, Lb) {
+       for (const Qb of [bb, ...bb.getChildMeshes()]) "isVisible" in Qb && (Qb.isVisible = Lb)
```

#### 13. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L220` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L94-L96) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L220)

```diff
-       ss.oPs = new Set, ss.OPs = new Set, ss.EPs = new Set, ss.zPs = new Set, ss.PPs = [], ss.hPs = [], ss.f4 = new Set, ss.uC = [], ss.K4 = []
+       const Lb = new Map;
+       for (const Qb of bb.getNodes()) Lb.set(Qb.name, Qb);
+       return Lb
```

#### 14. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L222-L317` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L98-L100) · [Before (L222-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L222-L317)

```diff
-     class as {
-       constructor(ss) {
-         this.mD = ss
-       }
-       register(ss) {
-         const Cs = this.mD,
-           ts = (0, zs.c)();
-         ss.oM(hs._, (ss => {
-           Cs.OD.oPs.add(ss), Cs.OD.OPs.delete(ss)
-         })), ss.oM(hs.db, (ss => {
-           Cs.OD.OPs.add(ss), Cs.OD.oPs.delete(ss)
-         })), ss.oM(hs.Yd, (ss => {
-           Cs.OD.OPs.delete(ss), Cs.OD.oPs.delete(ss)
-         })), ss.oM(hs.cb, (ss => {
-           Cs.OD.EPs.add(ss), Cs.OD.zPs.delete(ss)
-         })), ss.oM(hs.jb, (ss => {
- ... (80 more removed lines; see GitHub link above)
+ 
+     function Tb(bb, Lb, Qb, Yb) {
+       Xb(bb, !0), (0, fb.t)(bb, Lb.overlayColour), Qb.attachTransformNode(bb, Yb, Qb.getNamedNode(Yb, Lb.destNode))
```

#### 15. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L325-L326` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L103-L104) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L325-L326)

```diff
-       constructor(ss, Cs) {
-         this.mD = ss, this.setUpQueuedEntity = Cs
+       constructor(bb, Lb, Qb) {
+         this.hT = bb, this.thinInstMgr = Lb, this.p_ = Qb, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
```

#### 16. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L328-L403` → after: `L106-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L106-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L106-L124) · [Before (L328-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L328-L403)

```diff
-       register(ss) {
-         const Cs = this.mD,
-           ts = (0, zs.c)();
-         ss.oM(hs.Y, (ss => {
-           let {
-             Qo: Cs,
-             Jo: ts
-           } = ss;
-           this.setUpQueuedEntity(Cs), Cs = (0, Bs.b)(Cs), (0, zs.c)().client.gameRecorder.recordBulletShot(Cs, ts), Ms.j.vx(`bulletShot|${Cs}`, {
-             bulletDirections: ts
-           })
-         })), ss.oM(hs.mc, (ss => {
-           let {
-             ro: Cs,
-             Zo: ts
-           } = ss;
- ... (60 more removed lines; see GitHub link above)
+       loadModel(bb) {
+         const {
+           modelGlb: Lb,
+           texture: Qb,
+           animation: Yb
+         } = bb, Vb = (0, fb.h)(Lb, Qb);
+         return Vb in this.modelCache || (this.modelCache[Vb] = (async () => {
+           try {
+             const Vb = Gb(await wb(this.hT, Lb, Qb, (0, rb.e)(bb))),
+               Hb = void 0 === Yb ? null : (0, mb.i)(Yb, (bb => {
+                 const Lb = Vb.get(bb);
+                 return Lb ? (0, mb.h)(Lb) : null
+               }));
+             return {
+               nodesByName: Vb,
+               bones: null === Hb ? null : new Ab(Hb, Vb)
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L405-L463` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L126) · [Before (L405-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L405-L463)

```diff
-         })), ss.oM(hs.Mc, (ss => {
-           let {
-             dE: ts,
-             eE: ks,
-             NE: os
-           } = ss;
-           (0, Fs.d)(Cs).setHealthFrac((0, Bs.b)(ts), os), Ms.j.vx("lifeformHealthChanged", {
-             eId: (0, Bs.b)(ts),
-             eE: ks,
-             NE: os
-           })
-         })), ss.oM(hs.U, (ss => {
-           let {
-             ls: ts,
-             Vs: ks
-           } = ss;
- ... (43 more removed lines; see GitHub link above)
+         })()), this.modelCache[Vb]
```

#### 18. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L465-L477` → after: `L128-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L128-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L128-L146) · [Before (L465-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L465-L477)

```diff
-       register(ss) {
-         const Cs = this.mD,
-           ts = (0, zs.c)();
-         ss.oM(hs.Xc, (ss => {
-           let {
-             eId: ts,
-             settings: ks
-           } = ss;
-           (0, Zs.e)(ts);
-           for (const Cs in ks)(0, Zs.c)(ts, Cs, ks[Cs]);
-           if ("canSee" in ks && Cs.jF.Vos(ts, "hidingMeshManager")) {
-             const ss = Cs.jF.getState(ts, "hidingMeshManager");
-             ss.canSee = (0, Qs.d)("canSee", ks.canSee), ss._forceUpdate = !0
+       async update(bb, Lb) {
+         var Qb;
+         const {
+           thinInstMgr: Hb,
+           p_: Sb
+         } = this;
+         this.cosmeticNames[bb] = Lb;
+         const rb = this.attachmentsByType[bb];
+         if (rb)
+           for (const {
+               mesh: Vb,
+               destNode: mb,
+               bones: Ab,
+               walkPosed: Fb
+             }
+             of rb) {
+ ... (3 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L479-L525` → after: `L148-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L148-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L148-L168) · [Before (L479-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L479-L525)

```diff
-         })), ss.oM(hs.P, (ss => {
-           let {
-             ss: ts,
-             Cs: ks,
-             animationScript: os,
-             ks: Es,
-             os: Ps,
-             Es: Os,
-             Ps: hs
-           } = ss;
-           ts = (0, Bs.b)(ts);
-           const ps = null === os && null !== Os ? (0, Ls.d)(Os, hs) : os;
-           (0, zs.c)().client.gameRecorder.recordAnimateEntity(ts, ks, ps, Es, Ps), (0, Fs.d)(Cs).animations.animateEntity(ts, ks, os, Es, Ps, Os, hs), null !== os || ts === Cs.RY && ks === gs.c.Emote && (0, zs.c)().client.cameraController.endTemporaryThirdPerson()
-         })), ss.oM(hs.qe, (ss => {
-           (0, Is.c)(ss)
-         })), ss.oM(hs.ud, (ss => {
- ... (31 more removed lines; see GitHub link above)
+         this.attachmentsByType[bb] = [];
+         const fb = (0, Vb.k)(bb, Lb);
+         if (null !== fb && void 0 !== fb && null !== (Qb = fb.attachments) && void 0 !== Qb && Qb.length)
+           for (const Yb of fb.attachments) {
+             let Qb;
+             try {
+               Qb = await this.loadModel(Yb)
+             } catch {
+               continue
+             }
+             if (this.cosmeticNames[bb] !== Lb) return;
+             const Vb = Qb.nodesByName.get(Yb.modelNode);
+             Vb ? (Tb(Vb, Yb, Hb, Sb), this.attachmentsByType[bb].push({
+               mesh: Vb,
+               modelGlb: Yb.modelGlb,
+               destNode: Yb.destNode,
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L530-L531` → after: `L197-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L197-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L197-L227) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L530-L531)

```diff
-     var ds = ts(40873),
-       es = ts(40830);
+   },
+   45288: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       openCharacterPreview: () => oL
+     });
+     var Yb = Qb(41683),
+       Vb = Qb(2962),
+       Hb = Qb(717),
+       Sb = Qb(40692),
+       rb = Qb(2896),
+       fb = Qb(40680),
+       mb = Qb(43994),
+       Ab = Qb(44275),
+       Fb = Qb(45190),
+       wb = Qb(40620),
+       Xb = Qb(44442),
+ ... (15 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L534` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L230-L231) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L534)

```diff
-         this.mD = ss
+         this.node = bb, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
+         for (const Lb of bb.getChildTransformNodes()) this.nodesByName.set(Lb.name, Lb), this.rests.set(Lb.name, (0, eb.h)(Lb))
```

#### 22. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L536-L541` → after: `L233-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L233-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L233-L247) · [Before (L536-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L536-L541)

```diff
-       register(ss) {
-         const Cs = this.mD,
-           ts = (0, zs.c)();
- 
-         function ks() {
-           return Cs.jF.HEs(Cs.RY)
+       play(bb, Lb) {
+         const Qb = this.clip(bb);
+         Qb && (Qb.pose.pose(Lb), (0, eb.p)(Qb.pose, Qb.nodes))
+       }
+       clip(bb) {
+         let Lb = this.clips.get(bb);
+         if (void 0 === Lb) {
+           const Qb = (0, eb.i)(bb, (bb => {
+             var Lb;
+             return null !== (Lb = this.rests.get(bb)) && void 0 !== Lb ? Lb : null
+           }));
+           Lb = Qb && {
+             pose: Qb,
+             nodes: Qb.boneNames.map((bb => this.nodesByName.get(bb)))
+           }, this.clips.set(bb, Lb)
```

#### 23. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L543-L653` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L249) · [Before (L543-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L543-L653)

```diff
-         ss.oM(hs.vc, (ss => {
-           let {
-             eo: ts,
-             mo: ks,
-             jo: os,
-             sE: Es,
-             CE: Ps,
-             tE: Os,
-             kE: zs,
-             oE: hs,
-             EE: ps
-           } = ss;
-           if (!Cs.jF.Vos(ts, "itemState")) return void(0, ds.j)(Cs, ts, [Ps, Os, zs], ks, {
-             amount: os,
-             attributes: JSON.parse(Es),
-             oE: hs,
- ... (95 more removed lines; see GitHub link above)
+         return Lb
```

#### 24. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L656-L663` → after: `L252-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L252-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L252-L256) · [Before (L656-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L656-L663)

```diff
-     var ms = ts(8381),
-       sC = ts(40683),
-       CC = ts(416),
-       tC = ts.n(CC),
-       kC = ts(5963),
-       oC = ts(40762),
-       EC = ts(41350),
-       PC = ts(40674);
+ 
+     function Mb(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       return new wb.jG(bb[0] * Lb, bb[1] * Lb, bb[2] * Lb)
+     }
```

#### 25. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L666` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L259) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L666)

```diff
-         this.mD = ss, this.setUpQueuedEntity = Cs
+         this.hT = bb, this.scale = Lb, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promi … [truncated]
```

#### 26. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L668-L784` → after: `L261-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L261-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L261-L309) · [Before (L668-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L668-L784)

```diff
-       register(ss) {
-         const Cs = this.mD,
-           ts = (0, zs.c)();
-         ss.oM(hs.pf, (ss => {
-           let {
-             oC: ts,
-             PC: os,
-             OC: Es,
-             zC: Ps
-           } = ss;
-           const Os = [os, Es, Ps];
-           Cs.jF.setPosition(Cs.RY, Os), (0, ks.sendColyMessage)(hs.Rg, {
-             Az: ts,
-             Sz: kC.g
-           }), Ms.j.vx("localPlayerTeleported", {
-             pos: Os,
- ... (101 more removed lines; see GitHub link above)
+       async setPet(bb) {
+         var Lb;
+         this.petName = bb, null === (Lb = this.shownPet) || void 0 === Lb || Lb.node.NK(!1), this.shownPet = null;
+         const Qb = (0, xb.h)(bb);
+         if (!Qb) return;
+         let Yb;
+         try {
+           Yb = await this.petNode(Qb.model)
+         } catch {
+           return
+         }
+         this.petName === bb && (Yb.node.NK(!0), this.shownPet = Yb)
+       }
+       setAura(bb) {
+         const Lb = (0, xb.e)(bb);
+         return bb === this.auraName && Lb === this.auraTuning || (this.auraName = bb, this.auraTuning = Lb, this.auraDrawn = this.showAura(bb, Lb)), this.auraDrawn
+ ... (33 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L787` → after: `L312-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L312-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L312-L363) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L787)

```diff
-     }
+       writePose(bb) {
+         var Lb;
+         if (!this.shownPet) return;
+         const Qb = (0, xb.h)(this.petName),
+           {
+             scale: Yb
+           } = this;
+         if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, Qb);
+         const [Vb, Hb, Sb] = Qb.followOffset, {
+           node: rb
+         } = this.shownPet;
+         rb.position.set(Vb * Yb, (Hb + (0, zb.h)(Qb, bb) - 1) * Yb, Sb * Yb), rb.rotation.y = Qb.yawOffset, rb.gF.sYb(Qb.scale * Yb), null !== (Lb = Qb.clips) && void 0 !== Lb && Lb.fly && this.shownPet.play(Qb.clips.fly, bb)
+       }
+       isolatePet() {
+         this.petIsolated = !0
+       }
+ ... (36 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L789-L792` → after: `L365-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L365-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L365-L377) · [Before (L789-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L789-L792)

```diff
-     function zC(ss, Cs, ts, ks, os) {
-       let Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       if (!ss.jF.fEs(ss.RY)) return console.log("Got resync inven but don't have inven component"), void Cs.acknowledge(ks);
-       Es && console.error("Had to sync inven"), Cs.Fks(ks, os) && ts.vx("chestToggleFromServer", !1, !0), ts.vx("syncedInvenFromServer")
+     function Ob(bb) {
+       const Lb = [],
+         Qb = [],
+         Yb = [],
+         Vb = [],
+         Hb = void 0 !== bb.width ? bb.width : void 0 !== bb.size ? bb.size : 1,
+         Sb = void 0 !== bb.height ? bb.height : void 0 !== bb.size ? bb.size : 1,
+         rb = 0 === bb.sideOrientation ? 0 : bb.sideOrientation || Ib.c.DEFAULTSIDE,
+         fb = Hb / 2,
+         mb = Sb / 2;
+       Qb.push(-fb, -mb, 0), Yb.push(0, 0, -1), Vb.push(0, Eb.d ? 1 : 0), Qb.push(fb, -mb, 0), Yb.push(0, 0, -1), Vb.push(1, Eb.d ? 1 : 0), Qb.push(fb, mb, 0), Yb.push(0, 0, -1), Vb.push(1, Eb.d ? 0 : 1), Qb.push(-fb, mb, 0), Yb.push(0, 0, -1), Vb.push(0, Eb.d ? 0 : 1), Lb.push(0) … [truncated]
+       const Ab = new Ib.c;
+       return Ab.indices = Lb, Ab.positions = Qb, Ab.normals = Yb, Ab.uvs = Vb, Ab
```

#### 29. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L801-L842` → after: `L381-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L381-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L381-L385) · [Before (L801-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L801-L842)

```diff
-       const Cs = ss.OD;
-       let ts = 0,
-         os = -1,
-         Ps = -1 / 0,
-         Os = null,
-         zs = !0;
-       const ps = () => {
-         if (++ts % 10 !== 0) return;
-         const ps = (0, ks.getLastReceivedPacketId)();
-         if (ps <= os) return;
-         const [xs, Ds, qs] = ss.jF.cV(ss.RY), fs = ! function(ss) {
-           var Cs;
-           let ts = null === (Cs = ss.jF.eEs(ss.RY)) || void 0 === Cs ? void 0 : Cs.Zf;
-           if (void 0 === ts) return !1;
-           const ks = new Set;
-           for (; void 0 !== ts && !ks.has(ts);) {
- ... (26 more removed lines; see GitHub link above)
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Yb = new jb.b(bb, Qb);
+       Lb.sideOrientation = jb.b._GetDefaultSideOrientation(Lb.sideOrientation), Yb._originalBuilderSideOrientation = Lb.sideOrientation;
+       return Ob(Lb).applyToMesh(Yb, Lb.updatable), Lb.sourcePlane && (Yb.translate(Lb.sourcePlane.normal, -Lb.sourcePlane.d), Yb.setDirection(Lb.sourcePlane.normal.scale(-1))), Yb
```

#### 30. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L844-L849` → after: `L387-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L387-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L387-L450) · [Before (L844-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L844-L849)

```diff
-     var HC = ts(42194),
-       TC = ts(1839),
-       MC = ts(4506),
-       wC = ts(2194),
-       XC = ts(4686),
-       AC = ts(6638);
+     let hb = !1;
+     hb || (hb = !0, Ib.c.CreatePlane = Ob, jb.b.CreatePlane = (bb, Lb, Qb, Yb, Vb) => Bb(bb, {
+       size: Lb,
+       width: Lb,
+       height: Lb,
+       sideOrientation: Vb,
+       updatable: Yb
+     }, Qb));
+     var tb = Qb(45284),
+       Cb = Qb(45277),
+       qb = Qb(39200),
+       ub = Qb(39215),
+       cb = Qb(39291),
+       yb = Qb(42533),
+       Wb = Qb(42558),
+       Db = Qb(42538);
+ ... (48 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L852` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L453) · [Before (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L852)

```diff
-         this.mD = ss, this.gameNameWithVariation = Cs, this.connectionResume = ts, this.stopChunkReports = () => {}, this.replayResume = null
+         this.camera = bb, this.scale = Lb, this.pitch = Qb, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
```

#### 32. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L854-L855` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L455-L456) · [Before (L854-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L854-L855)

```diff
-       clearUiRequestsAndQTEs() {
-         AC.c.reset(), (0, hC.d)()
+       get rise() {
+         return this.nametagRise
```

#### 33. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L857-L881` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L458-L459) · [Before (L857-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L857-L881)

```diff
-       startChunkReports() {
-         const ss = function(ss) {
-             let Cs = null,
-               ts = -1 / 0,
-               os = null;
-             const Es = () => {
-                 os = null;
-                 const Es = Math.ceil(ss.wZ[0]),
-                   Ps = Math.ceil(ss.wZ[1]);
-                 Cs && Cs[0] === Es && Cs[1] === Ps || (Cs = [Es, Ps], ts = performance.now(), (0, ks.sendColyMessage)(hs.Ag, {
-                   KO: Es,
-                   RO: Ps
-                 }))
-               },
-               Ps = () => {
-                 null === os && (os = setTimeout(Es, Math.max(0, ts + 250 - performance.now())))
- ... (9 more removed lines; see GitHub link above)
+       wear(bb, Lb) {
+         this.worn.set(bb, Lb), this.raise()
```

#### 34. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L883-L884` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L461-L462) · [Before (L883-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L883-L884)

```diff
-       restartChunkStreaming() {
-         (0, oC.k)(this.mD, (0, zs.c)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - HC.c)), this.startChunkReports()
+       setFits(bb) {
+         this.fits = bb, this.raise()
```

#### 35. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L886-L2772` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L464-L465) · [Before (L886-L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L886-L2772)

```diff
-       register(ss) {
-         const Cs = this.mD,
-           ts = (0, zs.c)();
-         ss.oM(hs.Tc, (ss => {
-           ws.e.applyNewClientOptions(ss)
-         })), ss.oM(hs.qd, (ss => {
-           MC.d.onReceiveColyseusPing(ss)
-         })), ss.oM(hs.Ke, (ss => {
-           let {
-             key: Cs,
-             value: ts
-           } = ss;
-           (0, Xs.setCookie)(this.gameNameWithVariation, Cs, ts)
-         })), ss.oM(hs.Re, (ss => {
-           Ms.j.vx("setDiscordReportKey", ss)
-         })), (0, ks.onGameResetOnce)((() => {
- ... (1871 more removed lines; see GitHub link above)
+       orbit(bb) {
+         this.raiseTo(0), bb(), this.raise()
```

#### 36. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L2774-L2779` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L467) · [Before (L2774-L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L2774-L2779)

```diff
-       click() {
-         this.clicks.enqueue(Date.now());
-         const ss = Date.now() - this.storeForMs;
-         for (; this.clicks.size > 0 && this.clicks.peek() < ss;) this.clicks.dequeue()
-       }
-       getNumClicksInMs(ss) {
+       raise() {
```

#### 37. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L2781-L2864` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L469) · [Before (L2781-L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L2781-L2864)

```diff
-         return this.clicks.forEach((ts => {
-           ts > Date.now() - ss && Cs++
-         })), Cs
-       }
-       getMaxClickSeparationInMs(ss) {
-         if (0 === this.clicks.size) return this.storeForMs;
-         let Cs = 0,
-           ts = Date.now() - ss;
-         this.clicks.forEach((ks => {
-           ks < Date.now() - ss || (Cs = Math.max(Cs, Math.abs(ks - ts)), ts = ks)
-         }));
-         const ks = Math.abs(Date.now() - ts);
-         return Math.max(Cs, ks)
-       }
-     }
-     class vs {
- ... (68 more removed lines; see GitHub link above)
+         for (const [Qb, Yb] of this.worn) {
```

#### 38. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L2866-L3772` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L471) · [Before (L2866-L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L2866-L3772)

```diff
-           return null !== (ks = (0, as.c)().client) && void 0 !== ks && ks.isReplayMode() ? function(ss) {
-             return ss in EC
-           }(ss) && PC() ? ts(Cs) : void 0 : ts(Cs)
-         }))
-       }
-     }
-     const zC = 5e3,
-       hC = 1;
-     let pC, xC = hC,
-       DC = 0;
-     const qC = !0;
-     let fC = qC;
-     Ms.e.subscribe("_ignoreBasicBoards", (ss => {
-       fC = ss
-     })), (0, ks.onGameReset)((() => {
-       fC = qC
- ... (891 more removed lines; see GitHub link above)
+           bb = Math.max(bb, null !== (Lb = (0, Zb.b)(nb.d[Qb], Yb)) && void 0 !== Lb ? Lb : 0)
```

#### 39. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3774-L3840` → after: `L473-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L473-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L473-L479) · [Before (L3774-L3840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L3774-L3840)

```diff
-         of ts) void 0 === Es || Ts(os) || Ps.c.delete(Es);
-       for (const {
-           playerId: Es,
-           settings: Ps
-         }
-         of ks)
-         if (Ts(Es)) Hs(Es, Ps);
-         else
-           for (const ss in Ps)(0, os.g)(Es, ss, Ps[ss]);
-       (Cs.length > 0 || ts.length > 0) && Os.j.vx("playerRosterChanged", hs.ids())
-     }
- 
-     function Hs(ss) {
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hs.getSettings(ss);
-       if (Cs) {
-         (0, os.e)(ss);
- ... (51 more removed lines; see GitHub link above)
+         this.nametagRise = this.fits ? Math.max(0, bb / 64 + .1 - vb) : 0, this.raiseTo(this.nametagRise * this.scale)
+       }
+       raiseTo(bb) {
+         const {
+           fov: Lb
+         } = this.camera, Qb = this.pitch, Yb = bb => Math.cos(Qb) + Math.sin(Qb) * Math.tan(Qb - Math.PI / 2 + bb), Vb = (bb - this.applied) / (Yb(Lb / 2) - Yb(-Lb / 2));
+         this.camera.radius += Vb, this.camera.target.y -= Vb * Yb(-Lb / 2), this.applied = bb
```

#### 40. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3854-L3865` → after: `L482-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L482-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L482-L516) · [Before (L3854-L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L3854-L3865)

```diff
- 
-     function ns(ss, Cs) {
-       const ts = ss.CD.JY(),
-         os = ts.zH(),
-         Es = os.getRenderWidth(),
-         Ps = os.getRenderHeight();
-       Ss.width = Es, Ss.height = Ps;
-       const Os = ss.CD.nPs(),
-         ps = Os ? As.Bks(Os.eye[0], Os.eye[1], Os.eye[2]) : ss.CD.camera.globalPosition;
-       zs.Bks(ps.x + 10 * Cs[0], ps.y + 10 * Cs[1], ps.z + 10 * Cs[2]);
-       const xs = Os ? ks.Matrix.FromArrayToRef(Os.viewProjectionMatrix, 0, ws) : ts.getTransformMatrix();
-       return ks.pH.ProjectToRef(zs, Ms, xs, Ss, hs), hs.z < 0 || hs.z > 1 ? null : (fs.x = hs.x / Es * 100, fs.y = hs.y / Ps * 100, fs)
+     var db = Qb(42058),
+       bL = Qb(41358);
+     const LL = (0, bL.m)(bL.e, db.v);
+     class QL {
+       constructor(bb, Lb) {
+         this.animator = bb, this.attachments = Lb, this.walk = null, this.cycle = 0, this.shown = !1
+       }
+       set(bb) {
+         bb !== this.walk && (this.release(), this.walk = bb, this.cycle = 0)
+       }
+       write(bb) {
+         const {
+           walk: Lb,
+           animator: Qb
+         } = this;
+         null !== Lb && (Qb.isAnimationPlaying(fb.h.Emote) ? this.release() : (this.cycle = (this.cycle + bb * LL) % 1, Lb.bodyPose(Qb).apply(Qb, Lb.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(Lb, this.cycle, 1), this.shown = !0))
+ ... (19 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3869` → after: `L522-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L522-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L522-L533) · [Before (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L3869)

```diff
-       return us(ss, as(ss, Cs))
+       if (!FL) return;
+       const Sb = (0, Vb.i)();
+       if (Sb.rU(!1), Yb.b.Player.meshApi.updatePlayerCosmetic(Sb.i_, GL, bb, Lb, !0), lL.wear(bb, Lb), "cape" === bb)
+         if (Lb === Hb.f) wL.NK(!1);
+         else {
+           wL.NK(!0);
+           wL.material.diffuseTexture = new kb.c(Qb(42485)(`./cape_${Lb}.png`), wL.N_(), {
+             invertY: !1,
+             samplingMode: kb.c.NEAREST_NEAREST_MIPLINEAR
+           })
+         }
+       "walk" !== bb ? "pet" === bb ? gL.pet = iL.setPet(Lb) : "aura" === bb ? gL.aura = iL.setAura(Lb) : gL[bb] = kL.update(bb, Lb) : sL.set((0, YL.c)(Lb))
```

#### 42. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3873-L3876` → after: `L537-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L537-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L537-L628) · [Before (L3873-L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L3873-L3876)

```diff
-       const ts = ns(ss, as(ss, Cs));
-       return ts && {
-         x: ts.x,
-         y: ts.y
+       const [Qb, Yb] = (0, SL.h)(bb, Lb, window.devicePixelRatio);
+       fL.setSize(Math.max(Qb, Math.floor(bb)), Math.max(Yb, Math.floor(Lb)))
+     }
+     let KL = 0;
+     class pL {
+       constructor(bb, Lb) {
+         var Qb;
+         this.framing = Lb, this.ready = NL, this.dev = {
+           canvas: () => zL,
+           captureFrame: bb => (0, rL.b)((() => this.closed ? null : zL), (bb => {
+             const Lb = AL.onAfterRenderObservable.addOnce(bb);
+             return () => {
+               AL.onAfterRenderObservable.remove(Lb)
+             }
+           }), bb),
+           isolateHead(bb) {
+ ... (76 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3881-L3897` → after: `L633-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L633-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L633-L641) · [Before (L3881-L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L3881-L3897)

```diff
-       var Cs, ts;
-       return 1 / (null !== (Cs = null === (ts = ss.CD.nPs()) || void 0 === ts ? void 0 : ts.projectionMatrix[0]) && void 0 !== Cs ? Cs : ss.CD.JY().activeCamera.getProjectionMatrix().m[0])
-     }
- 
-     function Gs(ss, Cs, ts) {
-       const ks = ss.CD.nPs(),
-         os = ks ? ks.worldMatrix : ss.CD.JY().activeCamera.getWorldMatrix().m,
-         Es = ss.Hq;
-       for (let Ps = 0; Ps < 3; Ps++) Cs[Ps] = os[12 + Ps] + Es[Ps], ts[Ps] = os[8 + Ps];
-       Ps().normalize(ts, ts)
-     }
- 
-     function as(ss, Cs) {
-       const ts = ss.Hq,
-         ks = ss.CD.nPs(),
-         os = ks ? As.Bks(ks.eye[0], ks.eye[1], ks.eye[2]) : ss.CD.camera.globalPosition;
- ... (1 more removed lines; see GitHub link above)
+       let {
+         yaw: Lb,
+         pitch: Qb,
+         radius: Yb,
+         target: Vb
+       } = bb;
+       lL.orbit((() => {
+         mL.alpha = Lb, mL.beta = Qb, Yb && (mL.radius = Yb), Vb && mL.target.set(Vb[0], Vb[1], Vb[2])
+       }))
```

#### 44. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3901` → after: `L645-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L645-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L645-L669) · [Before (L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L3901)

```diff
-       return (0, Os.i)(ss, Cs, Os.e, (0, Os.p)())
+       return bb.appendChild(zL), fL || function() {
+         fL = new mb.e(zL, !0, {
+           preserveDrawingBuffer: !0
+         });
+         const bb = (0, Vb.i)();
+         fL.Irb = bb.eF.engine.Irb, AL = new Ab.c(fL), AL.clearColor = new Gb.c(0, 0, 0, 0), AL.ambientColor = new Gb.Color3(1, 1, 1), mL = new Fb.b("ri", 0, 0, 1, wb.jG.Zero(), AL), mL.attachControl(zL, !0), mL.panningSensibility = 0, lL = new Rb(mL, xL, HL.c.player.pitch), NL =  … [truncated]
+           FL = Lb.meshApi, wL = Lb.capeMesh, XL = bb.eF.e_, GL = (0, Yb.i)("Player", xL, !0, !0), XL.setPosition(GL, 0, -xL, 0);
+           const Qb = XL.getNamedNode(GL, "BodyMesh");
+           XL.attachTransformNode(wL, GL, Qb), XL.set(GL, "aOpacity", 1), XL.w6(GL, "aOpacity", 1), kL = new ab.b(AL, XL, GL), iL = new ob(AL, xL), aL = new Ub(AL, xL), TL = new ib.AnimatorState, TL.gw = bb, TL.thinInstMgr = XL, TL.p_ = GL, TL.ESb = XL.RSb(GL, 0), TL.modelLifeform … [truncated]
+           const Vb = wL.W9().boundingBox;
+           wL.position.y = ((24 - Vb.maximum.y + Vb.minimum.y) / 2 - 1 / 32) / xL, wL.position.z = -1 / xL, wL.rotationQuaternion = null;
+           const Hb = Math.PI / 18,
+             Sb = Vb.maximum.y / xL;
+           wL.rotation.x = Hb;
+           const rb = Math.cos(Hb),
+             fb = Math.sin(Hb);
+ ... (9 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3904-L3906` → after: `L672-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L672-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L672-L677) · [Before (L3904-L3906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L3904-L3906)

```diff
-   42161: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ds
+   45227: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       CapeMaterialPlugin: () => Nb,
+       HueTintMaterialPlugin: () => sb,
+       LifeformMaterialPlugin: () => xb,
+       OverlayMaterialPlugin: () => zb
```

#### 46. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3908-L3966` → after: `L679-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L679-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L679-L691) · [Before (L3908-L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L3908-L3966)

```diff
-     var ks = ts(831),
-       os = ts(416),
-       Es = ts.n(os),
-       Ps = ts(39378),
-       Os = ts(39381),
-       zs = ts(2808);
-     const hs = ks.f.yM * ks.f.playerEyeToHeightRatio,
-       ps = 250,
-       xs = 1.1,
-       Ds = new class {
-         constructor() {
-           this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
-         }
-         add(ss, Cs) {
-           this.entities.set(ss, Cs)
-         }
- ... (43 more removed lines; see GitHub link above)
+     var Yb = Qb(45233),
+       Vb = Qb(41601);
+     class Hb extends((0, Yb.c)(Vb.d)) {}(0, Yb.f)(Vb.d, Hb);
+     var Sb = Qb(40857);
+     class rb extends((0, Yb.c)(Sb.d)) {}(0, Yb.f)(Sb.d, rb);
+     var fb = Qb(41442);
+     class mb extends((0, Yb.c)(fb.g)) {}(0, Yb.f)(fb.g, mb);
+     var Ab = Qb(40872),
+       Fb = Qb(44453),
+       wb = Qb(40868);
+     class Xb extends((0, Yb.c)(wb.f)) {
+       constructor(bb, Lb, Qb) {
+         super(bb, Lb, Qb), (0, Ab.j)(bb)
```

#### 47. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3968-L3999` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L693-L694) · [Before (L3968-L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L3968-L3999)

```diff
-   },
-   39173: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => zs
-     });
-     var ks = ts(11156),
-       os = ts(8403),
-       Es = ts(39182);
-     const Ps = {
-         seat: "seat_timeout",
-         socket_unopened: "socket_timeout_unopened",
-         socket: "socket_timeout"
-       },
-       Os = {
-         seat: "seat_lost",
-         socket_unopened: "socket_unopened",
- ... (16 more removed lines; see GitHub link above)
+       dispose(bb) {
+         (0, Ab.n)(this._material), super.dispose(bb)
```

#### 48. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4001` → after: `L696-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L696-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L696-L709) · [Before (L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4001)

```diff
-     }
+     }(0, Yb.f)(wb.f, Xb), (0, wb.h)({
+       disableUnusedSpecularTerm: Yb.b,
+       isLightingDisabled: bb => bb instanceof Fb.StandardMaterial && bb.disableLighting
+     });
+     var Gb = Qb(42371);
+     class Tb extends((0, Yb.c)(Gb.f)) {}(0, Yb.f)(Gb.f, Tb);
+     var kb = Qb(42478),
+       ib = Qb(40756),
+       ab = Qb(41714),
+       lb = Qb(40866);
+     class Nb extends((0, Yb.c)(kb.b)) {}(0, Yb.f)(kb.b, Nb);
+     class sb extends((0, Yb.c)(ib.e)) {}(0, Yb.f)(ib.e, sb);
+     class xb extends((0, Yb.c)(ab.l)) {}(0, Yb.f)(ab.l, xb);
+     class zb extends((0, Yb.c)(lb.c)) {}(0, Yb.f)(lb.c, zb)
```

#### 49. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4003` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L711) · [Before (L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4003)

```diff
-   11156: (ss, Cs, ts) => {
+   36726: (bb, Lb, Qb) => {
```

#### 50. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4005-L4011` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L713) · [Before (L4005-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4005-L4011)

```diff
-       c: () => Es,
-       f: () => zs,
-       i: () => Ps,
-       m: () => ps,
-       o: () => xs,
-       s: () => qs,
-       v: () => Ds
+       b: () => Hb
```

#### 51. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4013-L4028` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L715) · [Before (L4013-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4013-L4028)

```diff
-     var ks = ts(831),
-       os = ts(6071);
- 
-     function Es(ss) {
-       return Ps(ss) === ks.b.gameOrPluginOnPlayerAuthRejected.code
-     }
- 
-     function Ps(ss) {
-       return "object" === typeof ss && null !== ss ? ss.code : void 0
-     }
-     const Os = new Set([ks.b.failedConnectionArgs.code, ks.b.failedConnectionArgs2.code, ks.b.failedConnectionArgs4.code, ks.b.failedConnectionArgs5.code]);
- 
-     function zs(ss) {
-       return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && Os.has(ss.code)
-     }
-     let hs = 0;
+     var Yb = Qb(1594);
```

#### 52. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4031-L4040` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L718-L719) · [Before (L4031-L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4031-L4040)

```diff
-       return hs++, 1 === hs ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
-     }
- 
-     function xs(ss) {
-       var Cs;
-       return null !== (Cs = Object.keys(os.e).find((Cs => os.e[Cs] === ss))) && void 0 !== Cs ? Cs : null
-     }
- 
-     function Ds(ss) {
-       return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+       var bb, Lb;
+       return null !== (bb = null === (Lb = screen.orientation) || void 0 === Lb ? void 0 : Lb.type) && void 0 !== bb ? bb : innerWidth > innerHeight ? "landscape" : "portrait"
```

#### 53. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4042-L4046` → after: `L721-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L721-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L721-L756) · [Before (L4042-L4046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4042-L4046)

```diff
-     const qs = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+     const Hb = new class {
+       constructor() {
+         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
+           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
+         }
+       }
+       isHeld() {
+         return this.holding && Vb() !== this.heldOrientation && (this.holding = !1), this.holding
+       }
+       hold() {
+         this.heldOrientation = Vb(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
+           this.holding && (0, Yb.sT)(new Error("Game view size held for 60 s"))
+         }), 6e4)
+       }
+       release() {
+         clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
+ ... (20 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4049` → after: `L759-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L759-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L759-L777) · [Before (L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4049)

```diff
-   42187: (ss, Cs, ts) => {
+   45290: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb) {
+       return new Promise((Yb => {
+         const Vb = setTimeout((() => {
+             Hb(), Yb(null)
+           }), Qb),
+           Hb = Lb((() => {
+             clearTimeout(Vb);
+             const Lb = bb();
+             Yb(null === Lb ? null : function(bb) {
+               if (0 === bb.width || 0 === bb.height) return null;
+               const Lb = document.createElement("canvas");
+               Lb.width = bb.width, Lb.height = bb.height;
+               const Qb = Lb.getContext("2d");
+               return Qb ? (Qb.drawImage(bb, 0, 0), Lb) : null
+             }(Lb))
+ ... (3 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4053-L4059` → after: `L787-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L787-L788) · [Before (L4053-L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4053-L4059)

```diff
-     var ks = ts(380),
-       os = ts(103),
-       Es = ts(12),
-       Ps = ts(1610),
-       Os = ts(1619),
-       zs = ts(1839),
-       hs = ts(39560);
+     const Yb = 4e5,
+       Vb = 2;
```

#### 56. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4061-L4069` → after: `L790-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L790-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L790-L793) · [Before (L4061-L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4061-L4069)

```diff
-     function ps(ss) {
-       let {
-         Ss: Cs,
-         vs: ts
-       } = ss;
-       const ps = null !== Cs && void 0 !== Cs ? Cs : (0, Os.b)().gameNameWithVariation;
-       (0, ks.y)(ps) && ((0, hs.k)(), (0, Ps.$)((() => {
-         console.log("Received matchmaking order from game server to game", Cs), (0, Es.g)("inGameReplay"), (0, zs.navigatePreserveSearch)((0, os.b)(ps, null !== ts && void 0 !== ts ? ts : void 0))
-       }), "video_start"))
+     function Hb(bb, Lb, Qb) {
+       let [Hb, Sb] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [bb, Lb], rb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Yb, fb = Math.min(Number.isFinite(Qb) && Qb > 0 ? Qb : 1, Vb);
+       const mb = Math.max(0, Hb, bb) * Math.max(0, Sb, Lb) * fb * fb;
+       return mb > rb && (fb *= Math.sqrt(rb / mb)), [Math.max(1, Math.floor(Math.max(0, bb) * fb)), Math.max(1, Math.floor(Math.max(0, Lb) * fb))]
```

#### 57. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4072` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L796) · [Before (L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4072)

```diff
-   42185: (ss, Cs, ts) => {
+   11061: (bb, Lb, Qb) => {
```

#### 58. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4077` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L801) · [Before (L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4077)

```diff
-       k: () => xs
+       j: () => fb
```

#### 59. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4079-L4083` → after: `L803-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L803-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L803-L805) · [Before (L4079-L4083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4079-L4083)

```diff
-     var ks = ts(2347),
-       os = ts(14),
-       Es = ts(1636),
-       Ps = ts(1469);
-     const Os = new Map;
+     var Yb = Qb(30);
+     const Vb = "touchSprintChanged";
+     let Hb = !0;
```

#### 60. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4085-L4089` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L807-L808) · [Before (L4085-L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4085-L4089)

```diff
-     function zs(ss, Cs) {
-       os.j.vx("newUiRequest", {
-         id: ss,
-         clientParameters: Cs
-       }, !0)
+     function Sb() {
+       return Hb
```

#### 61. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4093-L4101` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L812) · [Before (L4093-L4101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4093-L4101)

```diff
-       os.j.vx("removeUiRequest", ss, !0);
-       const Cs = Os.get(ss);
-       Cs && (Cs.tearDownNotification(), Os.delete(ss))
-     }
- 
-     function ps() {
-       os.j.vx("clearUiRequests");
-       for (const ss of Os.values()) ss.tearDownNotification();
-       Os.clear()
+       bb !== Hb && (Hb = bb, Yb.i.YF(Vb, bb))
```

#### 62. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4104-L4120` → after: `L815-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L815-L816) · [Before (L4104-L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4104-L4120)

```diff
-     function xs(ss, Cs, ts, os) {
-       const zs = "string" === typeof Cs ? {
-           translationKey: Cs
-         } : Cs,
-         hs = Es.NotificationProvider.showPromptPopup({
-           title: zs.translationKey,
-           textOpts: {
-             title: (0, Ps.f)(zs.params, ks.gameBridge.latest("hiddenPlayerNames"))
-           },
-           confirmText: "general:yes",
-           cancelText: "general:no",
-           destructive: ts,
-           unlockPointerKey: "uiRequestPopup"
-         });
-       Os.set(ss, hs), hs.getResult().then((Cs => {
-         Os.delete(ss), "notificationTornDown" !== Cs && os(Cs)
- ... (1 more removed lines; see GitHub link above)
+     function fb(bb, Lb) {
+       return null !== bb && null !== Lb && bb > Lb
```

#### 63. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4123` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L819) · [Before (L4123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4123)

```diff
-   39182: (ss, Cs, ts) => {
+   45233: (bb, Lb, Qb) => {
```

#### 64. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4127-L4128` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L823) · [Before (L4127-L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4127-L4128)

```diff
-       d: () => Ps,
-       e: () => os
+       f: () => nb
```

#### 65. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4130` → after: `L825-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L825-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L825-L847) · [Before (L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4130)

```diff
-     var ks = ts(831);
+     var Yb = Qb(44453),
+       Vb = Qb(45239),
+       Hb = Qb(45284),
+       Sb = Qb(45242),
+       rb = Qb(41415),
+       fb = Qb(41420),
+       mb = Qb(41424),
+       Ab = Qb(41432),
+       Fb = Qb(40841),
+       wb = Qb(40806),
+       Xb = Qb(40811),
+       Gb = Qb(45250),
+       Tb = Qb(40775),
+       kb = Qb(40792),
+       ib = Qb(40765);
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4133-L4136` → after: `L850-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L850-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L850-L874) · [Before (L4133-L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4133-L4136)

```diff
-       const Cs = ss.endsWith(ks.l);
-       return {
-         text: (Cs ? ss.slice(0, -ks.l.length) : ss) || null,
-         dropsCache: Cs
+       const Lb = class extends Gb.c {
+           constructor(Lb, Qb) {
+             const Yb = (0, kb.cb)(Lb),
+               Vb = Yb && (0, kb.z)(Yb, bb.name);
+             for (var Hb = arguments.length, Sb = new Array(Hb > 2 ? Hb - 2 : 0), rb = 2; rb < Hb; rb++) Sb[rb - 2] = arguments[rb];
+             super(Lb, bb.name, bb.priority, Vb ? Vb.defines : bb.defines(...Sb), !1), this.featureState = void 0, this.featureState = Qb, this._pluginManager._addPlugin(this), this._enable(!0), (0, kb.B)(this._material, bb, this.featureState, this._pluginDefineNames)
+           }
+           getClassName() {
+             return bb.className
+           }
+           isCompatible(bb) {
+             return bb === ib.d.GLSL || bb === ib.d.WGSL
+           }
+         },
+         Qb = (0, Tb.g)(bb);
+       for (const [Yb, Vb] of Object.entries(Tb.b)) {
+ ... (9 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4139` → after: `L878-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L878-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L878-L881) · [Before (L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4139)

```diff
-     const Es = "Either your internet isn't working or this is a bug.";
+     class Nb extends(lb(rb.b)) {}
+     var sb = Qb(43994),
+       xb = Qb(45254),
+       zb = Qb(45262);
```

#### 68. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4141-L4143` → after: `L883-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L883-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L883-L985) · [Before (L4141-L4143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4141-L4143)

```diff
-     function Ps(ss, Cs) {
-       const ts = zs(ss);
-       return null !== ts.name && "" === ks.b[ts.name].text && null !== Cs ? Cs : ts.reason
+     function Pb(bb, Lb, Qb) {
+       return (0, zb.e)(Qb, Lb.urls, (() => async function(bb, Lb, Qb) {
+         const {
+           width: Yb
+         } = bb[0].getSize(), Vb = bb.map(((bb, Qb) => {
+           var Vb;
+           const Hb = Math.round(bb.getSize().height / Yb),
+             Sb = null === Lb || void 0 === Lb ? void 0 : Lb[Qb];
+           return {
+             pixels: Sb && Sb.byteLength === Yb * Yb * Hb * 4 ? Sb : null !== (Vb = gb.get(bb.getInternalTexture())) && void 0 !== Vb ? Vb : bb._readPixelsSync(),
+             layers: Hb
+           }
+         })), Hb = Math.min(Qb.MG().getCaps().texture2DArrayMaxLayerCount, 256), rb = (0, zb.b)(Vb, Yb, Hb).map((bb => {
+           let {
+             pixels: Lb,
+             layers: Vb
+ ... (87 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4147-L4158` → after: `L988-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L988-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L988-L989) · [Before (L4147-L4158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4147-L4158)

```diff
-     function zs(ss) {
-       var Cs;
-       let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const os = null !== (Cs = Object.keys(ks.b).find((Cs => ks.b[Cs].code === ss))) && void 0 !== Cs ? Cs : null;
-       if (null === os) return {
-         code: ss,
-         name: os,
-         reason: null !== ts && void 0 !== ts ? ts : `${Es}\nCode: ${ss}`,
-         canReconnect: !1,
-         automaticallyReconnect: !1,
-         requiresRefresh: !1
-       };
+     function ub(bb, Lb) {
+       if (!(Lb instanceof Yb.StandardMaterial) || Lb.specularTexture) return;
```

#### 70. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4160-L4169` → after: `L991-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L991-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L991-L1033) · [Before (L4160-L4169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4160-L4169)

```diff
-         text: Ps,
-         canReconnect: zs = !1
-       } = ks.b[os], hs = ss === ks.b.outdatedVersion.code || ss === ks.b.loadRecaptchaError.code;
-       return {
-         code: ss,
-         name: os,
-         reason: "" !== Ps ? Ps : null !== ts && void 0 !== ts ? ts : ss === ks.b.gameOrPluginKick.code ? Os : `Code: ${ss}`,
-         canReconnect: zs,
-         automaticallyReconnect: ss === ks.b.customGameUpdated.code || ss === ks.b.duplicateLobbyNameError.code,
-         requiresRefresh: hs
+         r: Qb,
+         g: Vb,
+         b: Hb
+       } = Lb.specularColor;
+       0 === Qb && 0 === Vb && 0 === Hb && (bb.SPECULARTERM = !1)
+     }(0, Ab.f)({
+       disableUnusedSpecularTerm: ub
+     });
+     var cb = Qb(40822),
+       yb = Qb(41069);
+     const Wb = new RegExp(`^#define ${mb.c}\\s*$`, "m");
+     class Db extends(lb(mb.e)) {
+       constructor(bb, Lb) {
+         super(bb, Lb), this.lG = !1, Lb.ditherOnlyWhileFading && (yb.d.add(bb), this.prewarmDitherTwins(bb))
+       }
+       prewarmDitherTwins(bb) {
+ ... (27 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4173` → after: `L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L1128) · [Before (L4173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4173)

```diff
-   42179: (ss, Cs, ts) => {
+   45280: (bb, Lb, Qb) => {
```

#### 72. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4177` → after: `L1134-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1134-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L1134-L1141) · [Before (L4177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4177)

```diff
-     class ks {
+     var Yb = Qb(45270),
+       Vb = Qb(44258),
+       Hb = Qb(44495),
+       Sb = Qb(44617),
+       rb = Qb(45277),
+       fb = Qb(44613),
+       mb = Qb(40919);
+     class Ab extends Sb.b {
```

#### 73. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4179` → after: `L1143-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1143-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L1143-L1145) · [Before (L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4179)

```diff
-         this.members = new Map
+         super(...arguments), this.model = null, this.onGeometryUpdated = (bb, Lb) => {
+           this.releaseUnlessInstanced(Lb)
+         }, this.onLinked = null
```

#### 74. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4181-L4198` → after: `L1147-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1147-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L1147-L1169) · [Before (L4181-L4198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4181-L4198)

```diff
-       apply(ss) {
-         const Cs = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const ks of ss.VC) {
-           let ss = this.members.get(ks.aC);
-           if (ss || (ss = {
-               name: null,
-               settings: {}
-             }, this.members.set(ks.aC, ss), Cs.added.push(ks.aC)), null !== ks.FC && (ss.name = ks.FC), null !== ks.BC || ks.bC.length > 0) {
-             const ts = null === ks.BC ? {} : JSON.parse(ks.BC);
-             Object.assign(ss.settings, ts);
-             for (const Cs of ks.bC) delete ss.settings[Cs], ts[Cs] = void 0;
-             Cs.settingChanges.push({
- ... (2 more removed lines; see GitHub link above)
+       link(bb) {
+         var Lb;
+         (0, mb.n)(bb), this.model = bb, null === (Lb = this.onLinked) || void 0 === Lb || Lb.call(this, bb)
+       }
+       relink() {
+         this.release();
+         const bb = [];
+         for (const Vb of Object.values(this._vertexBuffers))
+           if (!Vb.getIsInstanced()) {
+             const {
+               byteOffset: Lb,
+               byteStride: Qb,
+               type: Yb,
+               normalized: Hb
+             } = Vb;
+             bb.push({
+ ... (7 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4200-L4208` → after: `L1171-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1171-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L1171-L1206) · [Before (L4200-L4208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4200-L4208)

```diff
-           }
-         }
-         for (const ks of ss.cC) {
-           const ss = this.members.get(ks);
-           var ts;
-           if (ss) this.members.delete(ks), Cs.removed.push({
-             playerId: ks,
-             name: null !== (ts = ss.name) && void 0 !== ts ? ts : void 0
-           })
+           } const Lb = this._indices.length ? this._indices : null,
+           {
+             minimum: Qb,
+             maximum: Yb
+           } = this.extend;
+         this.link(new mb.e(bb, Lb, this.getTotalVertices(), new Float64Array(Qb.hrb()), new Float64Array(Yb.hrb())))
+       }
+       copy(bb) {
+         if (!this.model) return super.copy(bb);
+         const Lb = new Ab(bb, this.N_()),
+           Qb = this.trb(void 0, !0);
+         Qb && Lb.setIndices(Qb);
+         let Sb = !1;
+         for (const Hb in this._vertexBuffers) {
+           const bb = this._vertexBuffers[Hb],
+             Qb = bb.getData();
+ ... (20 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4210-L4213` → after: `L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L1208) · [Before (L4210-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4210-L4213)

```diff
-         return Cs
-       }
-       has(ss) {
-         return this.members.has(ss)
+         return Lb._updatable = Sb, Lb._boundingInfo = new Hb.b(this.extend.minimum, this.extend.maximum), Lb.relink(), Lb
```

#### 77. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4215-L4216` → after: `L1210-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1210-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L1210-L1219) · [Before (L4215-L4216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4215-L4216)

```diff
-       ids() {
-         return [...this.members.keys()]
+       static mergeMeshes(bb, Lb, Qb, Yb, Vb, Hb) {
+         const fb = bb[0].N_(),
+           mb = new rb.d(bb[0].name + "_merged", fb),
+           Fb = new Ab(Sb.b.RandomId(), fb, void 0, !1, mb);
+         try {
+           if (!rb.d.MergeMeshes(bb, Lb, Qb, mb, Vb, Hb)) return mb.dispose(), null
+         } catch (wb) {
+           throw mb.dispose(), wb
+         }
+         return Fb.relink(), mb
```

#### 78. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4218-L4220` → after: `L1221-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1221-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L1221-L1222) · [Before (L4218-L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4218-L4220)

```diff
-       getName(ss) {
-         var Cs, ts;
-         return null !== (Cs = null === (ts = this.members.get(ss)) || void 0 === ts ? void 0 : ts.name) && void 0 !== Cs ? Cs : void 0
+       removeVerticesData(bb) {
+         this.releaseUnlessInstanced(bb), super.removeVerticesData(bb)
```

#### 79. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4222-L4224` → after: `L1224-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1224-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L1224-L1225) · [Before (L4222-L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4222-L4224)

```diff
-       getSettings(ss) {
-         var Cs;
-         return null === (Cs = this.members.get(ss)) || void 0 === Cs ? void 0 : Cs.settings
+       dispose() {
+         this.release(), super.dispose()
```

#### 80. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4226` → after: `L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L1227) · [Before (L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4226)

```diff
-       getSetting(ss, Cs) {
+       releaseUnlessInstanced(bb) {
```

#### 81. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4228` → after: `L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L1229) · [Before (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4228)

```diff
-         return null === (ts = this.members.get(ss)) || void 0 === ts ? void 0 : ts.settings[Cs]
+         bb && null !== (Lb = this.getVertexBuffer(bb)) && void 0 !== Lb && Lb.getIsInstanced() || this.release()
```

#### 82. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4230-L4231` → after: `L1231-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1231-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L1231-L1232) · [Before (L4230-L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4230-L4231)

```diff
-       clear() {
-         this.members.clear()
+       release() {
+         this.model && ((0, mb.u)(this.model), this.model = null)
```

#### 83. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4235` → after: `L1274-L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1274-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L1274-L1298) · [Before (L4235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4235)

```diff
-   42200: (ss, Cs, ts) => {
+   45262: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb) {
+       const Yb = Lb * Lb * 4,
+         Vb = bb[0].layers,
+         Hb = Vb * (bb.length - 1) + bb[bb.length - 1].layers,
+         Sb = new Uint8Array(Hb * Yb);
+       bb.forEach(((Lb, Qb) => {
+         const Hb = Qb + 1 < bb.length ? Math.min(Lb.layers, Vb) : Lb.layers;
+         Sb.set(new Uint8Array(Lb.pixels.buffer, Lb.pixels.byteOffset, Hb * Yb), Qb * Vb * Yb)
+       }));
+       const rb = Math.max(1, Math.min(Hb, Qb || Hb));
+       if (rb === Hb) return [{
+         pixels: Sb,
+         layers: Hb
+       }];
+       const fb = [];
+ ... (9 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4238` → after: `L1301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L1301) · [Before (L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4238)

```diff
-       c: () => os
+       e: () => Hb
```

#### 85. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4240` → after: `L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L1303) · [Before (L4240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4240)

```diff
-     const ks = ["description", "label"];
+     const Vb = new WeakMap;
```

#### 86. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4242-L4247` → after: `L1305-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L1305-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/189.js#L1305-L1319) · [Before (L4242-L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/189.js#L4242-L4247)

```diff
-     function os(ss) {
-       const Cs = ss.type;
-       return {
-         type: Cs,
-         params: ss[Cs]
-       }
+     function Hb(bb, Lb, Qb) {
+       var Yb, Hb;
+       const Sb = null !== (Yb = Vb.get(bb)) && void 0 !== Yb ? Yb : new Map;
+       Vb.set(bb, Sb);
+       const rb = null !== (Hb = Sb.get(Lb[0])) && void 0 !== Hb ? Hb : [];
+       Sb.set(Lb[0], rb);
+       const fb = rb.find((bb => bb.urls.length === Lb.length && bb.urls.every(((bb, Qb) => bb === Lb[Qb]))));
+       if (fb) return fb.built;
+       const mb = {
+         urls: [...Lb],
+         built: Qb()
+       };
+       return rb.push(mb), mb.built.catch((() => {
+         rb.splice(rb.indexOf(mb), 1)
+       })), mb.built
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/190.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/190.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f)

#### 1. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L4` → after: `L4-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L4-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/190.js#L4-L95) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/190.js#L4)

```diff
-   36664: (ss, Cs, ts) => {
+   36823: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Fb
+     });
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(1852),
+       Sb = Qb(1845),
+       rb = Qb(2572),
+       fb = Qb(2367),
+       mb = Qb(1569);
+ 
+     function Ab(bb) {
+       return Array.isArray(bb) ? bb.map((bb => "object" === typeof bb && "style" in bb && bb.style ? {
+         ...bb,
+         style: {
+ ... (76 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L11-L21` → after: `L1794-L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1794-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/190.js#L1794-L1803) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/190.js#L11-L21)

```diff
-     var ks = ts(49),
-       os = ts(392),
-       Es = ts(3846),
-       Ps = ts(1766),
-       Os = ts(1679),
-       zs = ts(1428),
-       hs = ts(12),
-       ps = ts(36670),
-       xs = ts(36679),
-       Ds = ts(36706);
-     const qs = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(1729),
+       rb = Qb(37009),
+       fb = Qb(40198),
+       mb = Qb(23),
+       Ab = Qb(1477),
+       Fb = Qb(1569);
+     const wb = 10;
```

#### 3. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L23-L47` → after: `L1805-L1832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1805-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/190.js#L1805-L1832) · [Before (L23-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/190.js#L23-L47)

```diff
-     function fs(ss, Cs) {
-       const ts = 0 === ss.kills ? null : Cs(1 === ss.kills && ss.finalKill ? "postMatch:potgFinalKill" : qs[Math.min(ss.kills, qs.length - 1)]);
-       if (0 === ss.beds) return null !== ts && void 0 !== ts ? ts : "";
-       if (null === ts) return 1 === ss.beds ? Cs("postMatch:potgBedBreak") : Cs("postMatch:potgBedBreaks", {
-         count: String(ss.beds)
-       });
-       const ks = 1 === ss.beds ? Cs("postMatch:potgBedBreakJoined") : Cs("postMatch:potgBedBreaks", {
-         count: String(ss.beds)
-       });
-       return Cs("postMatch:potgKillsAndBeds", {
-         kills: ts,
-         beds: ks
-       })
-     }
-     var Hs = ts(36709),
-       Ts = ts(1762),
- ... (9 more removed lines; see GitHub link above)
+     function Xb(bb) {
+       let {
+         waiting: Lb,
+         startsAt: Qb,
+         children: Vb
+       } = bb;
+       const [Hb, Sb] = (0, Yb.useState)(null), [fb, mb] = (0, Yb.useState)(null), {
+         top: Ab
+       } = (0, rb.m)(Hb, fb);
+       return (0, Fb.jsx)("div", {
+         ref: mb,
+         className: "LobbyStatusContainer",
+         style: null === Ab ? void 0 : {
+           top: Ab
+         },
+         children: (0, Fb.jsxs)("div", {
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L49-L56` → after: `L1834-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1834-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/190.js#L1834-L1904) · [Before (L49-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/190.js#L49-L56)

```diff
-     function Vs(ss, Cs) {
-       (0, ks.useLayoutEffect)((() => {
-         const ts = ss.current;
-         if (!Cs || null === ts) return;
-         const ks = new ResizeObserver((() => {
-           Ps()
-         }));
-         let os = [];
+     function Gb(bb) {
+       let {
+         waiting: Lb,
+         startsAt: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Ab.F)(), Vb = (0, fb.h)(Lb ? 0 : Qb);
+       return (0, Fb.jsxs)("div", {
+         className: "LobbyCountdown",
+         children: [Lb && (0, Fb.jsx)("span", {
+           className: "LobbyCountdownLabel",
+           children: Yb("clientGameLobby:waiting")
+         }), !Lb && (0, Fb.jsxs)(Fb.Fragment, {
+           children: [(0, Fb.jsx)("span", {
+             className: "LobbyCountdownLabel",
+ ... (55 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L58-L59` → after: `L1906-L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L1906-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/190.js#L1906-L1957) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/190.js#L58-L59)

```diff
-         function Es(ss) {
-           return ss.map((ss => document.querySelector(ss))).filter((ss => null !== ss))
+     function ib(bb) {
+       let {
+         count: Lb,
+         max: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Ab.F)();
+       return (0, Fb.jsxs)("span", {
+         className: "LobbyPlayers",
+         children: [(0, Fb.jsx)(Sb.b, {
+           name: "user-group"
+         }), Yb("clientGameLobby:players", {
+           count: Lb,
+           max: Qb
+         })]
+ ... (36 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L62-L91` → after: `L2001-L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L2001-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/190.js#L2001-L2071) · [Before (L62-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/190.js#L62-L91)

```diff
-         function Ps() {
-           var ss;
-           const Cs = function() {
-               const ss = Es(ns),
-                 Cs = [...ss, ...Es(vs)];
-               for (const ts of Cs) os.includes(ts) || ks.observe(ts);
-               for (const ts of os) Cs.includes(ts) || ks.unobserve(ts);
-               return os = Cs, ss
-             }(),
-             Ps = ts.offsetParent;
-           if (ts.style.removeProperty(Ss), ts.removeAttribute(ls), null === Ps) return;
-           const Os = ts.getBoundingClientRect(),
-             zs = Ps.getBoundingClientRect(),
-             hs = function(ss, Cs, ts) {
-               const ks = Cs.filter((Cs => Cs.height > 0 && Cs.left < ss.right && Cs.right > ss.left));
-               let os = ss.top,
- ... (14 more removed lines; see GitHub link above)
+     function fb(bb) {
+       return new rb((bb => {
+         Hb.i.YF(Sb, bb, !0)
+       }), bb)
+     }
+   },
+   43002: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => mL
+     });
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(42960),
+       rb = Qb(40172),
+       fb = Qb(1729),
+ ... (55 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L93-L98` → after: `L2073-L2077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR2073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L2073-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/190.js#L2073-L2077) · [Before (L93-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/190.js#L93-L98)

```diff
-         ks.observe(ts);
-         const Os = document.querySelector(us);
-         null !== Os && ks.observe(Os), Ps();
-         const zs = setInterval(Ps, 1e3);
-         window.addEventListener("resize", Ps);
-         const hs = (0, As.l)(ws.g, Ps);
+       }), [Vb, Lb]), (0, Yb.useEffect)((() => {
+         if (!mb) return;
+         const bb = setTimeout((() => {
+           Ab(!1)
+         }), pb.d);
```

#### 8. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L100` → after: `L2079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/190.js#L2079) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/190.js#L100)

```diff
-           ks.disconnect(), clearInterval(zs), window.removeEventListener("resize", Ps), hs(), ts.style.removeProperty(Ss), ts.removeAttribute(ls)
+           clearTimeout(bb)
```

#### 9. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L102` → after: `L2081-L2107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR2081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L2081-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/190.js#L2081-L2107) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/190.js#L102)

```diff
-       }), [ss, Cs])
+       }), [mb, bb]);
+       const Xb = wb || void 0 !== bb && null !== bb && "open" !== bb[0];
+       (0, Yb.useEffect)((() => {
+         Xb && mb && Ab(!1)
+       }), [Xb, mb]), (0, Yb.useEffect)((() => {
+         null === Fb && fb(!1)
+       }), [Fb]);
+       return {
+         maps: Fb,
+         adding: wb || mb,
+         pickerOpen: rb && null !== Fb,
+         setPickerOpen: fb,
+         buy: bb => {
+           const [Yb, Vb, rb] = bb;
+           (async function(bb, Lb, Qb) {
+             const Yb = Kb(bb);
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L110-L111` → after: `L2111-L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR2111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L2111-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/190.js#L2111-L2130) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/190.js#L110-L111)

```diff
-       as = ss;
-       for (const Cs of Fs) Cs()
+       let {
+         name: Lb,
+         src: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, xb.F)();
+       return (0, Ob.jsxs)("div", {
+         className: "MapAddConfirmCard",
+         children: [(0, Ob.jsx)("img", {
+           alt: "",
+           src: Qb
+         }), (0, Ob.jsx)("div", {
+           className: "MapAddConfirmName",
+           children: Lb
+         }), (0, Ob.jsx)("div", {
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L114-L132` → after: `L2133-L2140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR2133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L2133-L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/190.js#L2133-L2140) · [Before (L114-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/190.js#L114-L132)

```diff
-     function bs() {
-       const ss = Ls(),
-         Cs = function() {
-           const [ss, Cs] = (0, ks.useState)(as);
-           return (0, ks.useEffect)((() => {
-             const ss = () => {
-               Cs(as)
-             };
-             return Fs.add(ss), ss(), () => {
-               Fs.delete(ss)
-             }
-           }), []), ss
-         }(),
-         ts = (0, Hs.k)(),
-         os = (0, ps.c)(),
-         {
- ... (3 more removed lines; see GitHub link above)
+     function ub(bb) {
+       let {
+         price: Lb
+       } = bb;
+       return (0, Ob.jsxs)("span", {
+         className: "MapAddPrice",
+         children: [(0, Ob.jsx)(ob.h, {}), Lb]
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L135` → after: `L2143-L2148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR2143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L2143-L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/190.js#L2143-L2148) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/190.js#L135)

```diff
-     function cs() {
+     function cb(bb) {
+       let {
+         adding: Lb,
+         price: Qb,
+         onOpen: Yb
+       } = bb;
```

#### 13. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L137-L158` → after: `L2150-L2163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR2150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L2150-L2163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/190.js#L2150-L2163) · [Before (L137-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/190.js#L137-L158)

```diff
-         isTouchScreen: ss,
-         openEverythingMenuName: Cs
-       } = (0, hs.j)(["isTouchScreen", "openEverythingMenuName"]);
-       return !ss && null !== Cs && Cs !== os.l.SHOP
-     }
-     const Ks = (0, ks.memo)((function() {
-       const ss = bs(),
-         Cs = cs(),
-         ts = null !== ss && !Cs,
-         os = (0, ks.useRef)(null);
-       return Vs(os, ts), ts ? (0, Gs.jsx)("div", {
-         ref: os,
-         className: "MatchReplayCardStandalone",
-         children: (0, Gs.jsx)(gs, {
-           offer: ss,
-           escHint: !0,
- ... (6 more removed lines; see GitHub link above)
+         t: Vb
+       } = (0, xb.F)();
+       return (0, Ob.jsxs)("button", {
+         type: "button",
+         className: "MapAddHeaderButton",
+         disabled: Lb,
+         ...(0, zb.f)(Yb, "pointerup"),
+         children: [(0, Ob.jsx)(fb.b, {
+           name: "plus"
+         }), Vb(Lb ? "mapPick:adding" : "mapPick:addMapShort"), !Lb && (0, Ob.jsx)(ub, {
+           price: Qb
+         })]
+       })
+     }
```

#### 14. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L160-L173` → after: `L2165-L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR2165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L2165-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/190.js#L2165-L2202) · [Before (L160-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/190.js#L160-L173)

```diff
-     function Rs() {
-       const ss = bs(),
-         Cs = cs(),
-         {
-           crosshairGameView: ts
-         } = (0, hs.j)(["crosshairGameView"]);
-       return null === ss || !Cs || ts ? null : (0, Gs.jsx)("div", {
-         className: "MatchReplayMenuRow",
-         children: (0, Gs.jsx)(gs, {
-           offer: ss,
-           close: () => {
-             Bs(ss.key)
-           }
-         })
+     function yb(bb) {
+       let {
+         maps: Lb,
+         imageDir: Qb,
+         onPick: Yb,
+         onBack: Vb
+       } = bb;
+       const {
+         t: Hb
+       } = (0, xb.F)();
+       return (0, Ob.jsxs)("div", {
+         className: "MapAddPicker",
+         children: [(0, Ob.jsxs)("div", {
+           className: "MapVoteHeader MapAddPickerHeader",
+           children: [(0, Ob.jsx)("span", {
+             className: "MapVoteTitle",
+ ... (22 more added lines; see GitHub link above)
```
