# Changed — Bundle Modifications Report (Part 033 / 099)

- **Updated at**: `2026-12-24T01:04 JST`
- **Part**: `33 / 99` (**320** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 032](part-032.md) · [Part 034 →](part-034.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 32. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1217-L1255` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/287.js#L228) · [Before (L1217-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/287.js#L1217-L1255)

```diff
-       let {
-         killerId: mk,
-         eyebrow: Gk,
-         title: Jk,
-         detail: dk,
-         state: Zk
-       } = kk;
-       return (0, Hk.jsxs)(hk.c, {
-         level: 3,
-         surface: "panel",
-         className: "MatchDeathKiller",
-         children: [null !== mk && (0, Hk.jsx)("div", {
-           className: "MatchDeathHead",
-           children: (0, Hk.jsx)(xk.e, {
-             playerId: mk
-           })
- ... (23 more removed lines; see GitHub link above)
+       return !iG(VV, XV.d.HiddenByDefault) && void 0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1276-L1281` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/287.js#L231) · [Before (L1276-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/287.js#L1276-L1281)

```diff
-     function jk() {
-       const kk = (0, xk.l)("hiddenPlayerNames");
-       return (0, Qk.useCallback)((mk => "" === mk ? "" : (0, dk.f)(mk, kk)), [kk])
-     }
- 
-     function Mk(kk) {
+     function IG(VV, GV, FV, kV) {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1283-L1293` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/287.js#L233-L234) · [Before (L1283-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/287.js#L1283-L1293)

```diff
-       let {
-         playerId: Gk
-       } = kk;
-       const Qk = null === (mk = (0, xk.l)("players").byId[Gk]) || void 0 === mk ? void 0 : mk.cosmetics;
-       return (0, Zk.jsx)(Hk.c, {
-         cosmetics: null !== Qk && void 0 !== Qk ? Qk : {}
-       })
-     }
- 
-     function nk() {
-       return (0, xk.j)("players", (kk => kk.localId))
+       const lV = null !== (iV = uV(VV)) && void 0 !== iV ? iV : 0;
+       return 0 !== (lV & XV.d.DisabledInPublicLobbies) && GV || 0 !== (lV & XV.d.DisabledInProduction) && !0 || !FV || !kV && 0 !== (lV & XV.d.DevOnly)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1297-L1436` → after: `L239-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L239-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/287.js#L239-L248) · [Before (L1297-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/287.js#L1297-L1436)

```diff
-       return (0, xk.j)("connectedGame", (kk => kk.replay))
-     }
- 
-     function Xk(kk) {
-       let {
-         icon: mk,
-         value: Gk,
-         label: Qk,
-         gold: hk = !1,
-         surface: xk
-       } = kk;
-       return (0, Zk.jsxs)(Jk.c, {
-         level: 2,
-         surface: xk,
-         className: "MatchStat",
-         children: [(0, Zk.jsxs)("b", {
- ... (124 more removed lines; see GitHub link above)
+       if (null === dG) {
+         const VV = KV.split(XV.w),
+           GV = new Map,
+           FV = new XV.A(fV);
+         let kV = 0,
+           iV = 0;
+         for (; !FV.done;) {
+           kV += (0, XV.P)(FV.next());
+           const lV = FV.next();
+           GV.set(kV, Object.freeze(VV.slice(iV, iV + lV))), iV += lV
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1438-L1493` → after: `L250-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L250-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/287.js#L250-L252) · [Before (L1438-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/287.js#L1438-L1493)

```diff
-       }), [kk, mk, Gk])
-     }
-   },
-   65466: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => hk
-     });
-     var Qk = Gk(68);
- 
-     function hk(kk) {
-       const [mk, Gk] = (0, Qk.useReducer)((kk => kk + 1), 0);
-       (0, Qk.useEffect)((() => {
-         const mk = kk - performance.now();
-         if (0 === kk || mk <= 0) return;
-         const Qk = window.setTimeout(Gk, Math.ceil(mk));
-         return () => {
- ... (40 more removed lines; see GitHub link above)
+         dG = GV
+       }
+       return dG
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L31` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L8) · [Before (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L31)

```diff
-   39146: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       MAX_BLOCK_ID: () => Qk,
-       armourReductionOf: () => Wk,
-       clipSizeOf: () => Nk,
-       creativeAltNames: () => Mm,
-       creativeCategoryOf: () => hm,
-       creativeItemCategories: () => Jk,
-       creativeItemCategoryIcons: () => dk,
-       creativeItemIds: () => mm,
-       dashImpulseOf: () => Vk,
-       descriptionOf: () => bk,
-       displayNameOf: () => Kk,
-       dropsNothing: () => yk,
-       enchantmentPerksOf: () => sk,
-       gunTypeOf: () => Ak,
- ... (12 more removed lines; see GitHub link above)
+   41500: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => qV,
+       d: () => AV,
+       g: () => cV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L33-L62` → after: `L10-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L10-L26) · [Before (L33-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L33-L62)

```diff
-     const Qk = 11222,
-       hk = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       ck = "Wb8%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$FF9IV9]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
-       xk = "S-$SW$$R&$bN2$`c'$MU$$DJ5$+$YV3$)$'$)$4$)$X*$I6$-$%$%$RJ6$GK6$%%%$]5$b7$cN9$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$`E6$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%_S;$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$ … [truncated]
-       Hk = "Crafting Table|Cauldron|Sign|One-Way Glass|Bowl Of Cranberries|Root Flounder Fish|Gray Directional Arrow|Light Gray Directional Arrow|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|C … [truncated]
-       Jk = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       dk = {
-         building: "Stone Bricks",
-         colours: "Magenta Wool",
-         nature: "Grass Block",
-         decoration: "Lantern",
-         utility: "Workbench",
-         tools: "Iron Pickaxe",
-         combat: "Iron Sword",
-         food: "Apple",
-         mobs: "Pig Spawn Orb",
- ... (14 more removed lines; see GitHub link above)
+     var kV = FV(41492),
+       iV = FV(6476),
+       lV = FV(41509),
+       fV = FV(6482);
+     const KV = new(FV(41513).d)(new URL(FV.p + FV.u(43), FV.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var yV = FV(1173),
+       IV = FV(116);
+     const dV = 3e4,
+       XV = 1e4;
+     let MV = null,
+       LV = !1,
+       jV = 0;
+     const RV = new Map;
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L64-L71` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L28-L29) · [Before (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L64-L71)

```diff
-     function ek(kk, mk, Gk) {
-       const Qk = nk(kk);
-       let hk = null,
-         ck = [];
-       return kk => {
-         const xk = Qk(kk);
-         if (0 !== xk) return null === hk && (hk = mk.split(jk.u), ck = new Array(hk.length)), ck[xk - 1] ??= Gk(hk[xk - 1])
-       }
+     function gV() {
+       return !LV && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, IV.isWebKit)()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L75` → after: `L33-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L33-L38) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L75)

```diff
-       return kk
+       var GV;
+       LV || console.warn(`[loading-character] pictures are taken on the page, as their worker ${VV}`), LV = !0, null === (GV = MV) || void 0 === GV || GV.then((VV => {
+         VV.terminate()
+       }), (() => {})), MV = null;
+       for (const FV of RV.values()) FV("failed");
+       RV.clear()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L78-L79` → after: `L41-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L41-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L41-L61) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L78-L79)

```diff
-     function Uk(kk) {
-       return kk === jk.g ? null : (0, jk.I)(kk)
+     function wV() {
+       return MV ??= (async () => {
+         const VV = await async function() {
+           return await KV.ready(), KV.start()
+         }(), GV = new Promise(((GV, FV) => {
+           VV.onmessage = FV => {
+             var kV;
+             let {
+               data: iV
+             } = FV;
+             "started" !== iV.type ? "failed" !== iV.type ? (null === (kV = RV.get(iV.id)) || void 0 === kV || kV(iV.url), RV.delete(iV.id)) : YV(`failed a picture (${iV.message})`) : GV(VV)
+           }, VV.onerror = VV => {
+             VV.preventDefault();
+             const GV = VV.message || "its script did not load or run";
+             YV(`stopped (${GV})`), FV(new Error(GV))
+           }
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L81-L85` → after: `L63-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L63-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L63-L69) · [Before (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L81-L85)

```diff
-     const gk = ek("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       lk = ek("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$*T+$*($,TM%#%$+##$ … [truncated]
-       pk = new Map,
-       qk = new Map;
-     let Ck = -1;
+     const oV = 480,
+       OV = {
+         page: "bloxd-figure-picture-page",
+         snapshot: "bloxd-figure-picture-snapshot",
+         worker: "bloxd-figure-picture-worker",
+         keep: "bloxd-figure-picture-keep"
+       };
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L87-L90` → after: `L71-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L71-L77) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L87-L90)

```diff
-     function Rk(kk, mk, Gk) {
-       Ck !== (0, Zk.j)() && (Ck = (0, Zk.j)(), pk.clear(), qk.clear());
-       let Qk = kk.get(mk);
-       return void 0 === Qk && (Qk = Gk(), void 0 !== Qk && kk.set(mk, Qk)), Qk
+     function tV(VV, GV) {
+       try {
+         performance.measure(VV, {
+           start: GV,
+           end: performance.now()
+         })
+       } catch {}
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L108-L112` → after: `L81-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L81-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L81-L88) · [Before (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L108-L112)

```diff
-       const mk = gk(kk);
-       return null !== mk ? mk : Rk(pk, kk, (() => {
-         const mk = (0, Zk.f)(kk);
-         return void 0 === mk ? void 0 : (0, jk.N)(mk)
-       }))
+       const GV = Math.min(VV.width, Math.round(VV.height * iV.f));
+       return {
+         canvas: VV,
+         x: Math.round((VV.width - GV) / 2),
+         width: GV,
+         y: 0,
+         height: VV.height
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L115-L119` → after: `L91-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L91-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L91-L186) · [Before (L115-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L115-L119)

```diff
-     function bk(kk) {
-       const mk = lk(kk);
-       return null !== mk ? mk : Rk(qk, kk, (() => {
-         var mk;
-         return null !== (mk = (0, jk.M)(Kk(kk))) && void 0 !== mk ? mk : void 0
+     function AV(VV, GV, FV, iV) {
+       return new Promise((lV => {
+         let KV = !1;
+         const dV = iV => {
+           (0, kV.c)((() => {
+             if (!GV() || !VV.isConnected) return void lV();
+             const kV = qV(VV),
+               MV = TV(kV);
+             if (null === MV) return void lV();
+             if ("tX" === FV.wanted(MV.height)) return FV.tX(), void lV();
+             const oV = (0, fV.j)(),
+               AV = () => {
+                 iV > 1 && GV() ? dV(iV - 1) : lV()
+               },
+               pV = VV => {
+                 const GV = performance.now();
+ ... (80 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L124` → after: `L191-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L191-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L191-L200) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L124)

```diff
-       return Pk(kk)
+       let {
+         width: GV,
+         height: FV
+       } = VV;
+       if (GV <= 0 || FV <= 0) return null;
+       const kV = Math.min(1, oV / FV);
+       return {
+         width: Math.max(1, Math.round(GV * kV)),
+         height: Math.max(1, Math.round(FV * kV))
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L128` → after: `L204-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L204-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L204-L217) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L128)

```diff
-       return Lk(kk)
+       const GV = TV(VV);
+       if (null === GV) return null;
+       const {
+         canvas: FV,
+         x: kV,
+         width: iV,
+         y: fV,
+         height: KV
+       } = VV, yV = document.createElement("canvas");
+       yV.width = GV.width, yV.height = GV.height;
+       const IV = yV.getContext("2d", {
+         willReadFrequently: !0
+       });
+       return IV ? (IV.drawImage(FV, kV, fV, iV, KV, 0, 0, yV.width, yV.height), (0, lV.d)(IV.getImageData(0, 0, yV.width, yV.height).data) ? yV.toDataURL("image/webp", .85) : null) : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L130` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L219-L220) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L130)

```diff
- 
+   },
+   41509: (VV, GV, FV) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L132` → after: `L222-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L222-L224) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L132)

```diff
-       return ik(kk)
+       for (let GV = 3; GV < VV.length; GV += 4)
+         if (0 !== VV[GV]) return !0;
+       return !1
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L136` → after: `L239-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L239-L243) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L136)

```diff
-       return Ik(kk)
+       var GV;
+       return {
+         ...iV.e.store,
+         yaw: iV.e.store.yaw + (null !== (GV = kV.b[VV].previewYaw) && void 0 !== GV ? GV : 0)
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L139-L140` → after: `L246-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L246-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L246-L249) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L139-L140)

```diff
-     function Vk(kk) {
-       return Tk(kk)
+     function fV(VV, GV) {
+       VV instanceof Promise ? VV.then(GV).catch((VV => {
+         console.error("Couldn't open the preview", VV)
+       })) : GV(VV)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L142-L144` → after: `L251-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L251-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L251-L424) · [Before (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L142-L144)

```diff
- 
-     function zk(kk) {
-       return vk(kk)
+     class KV {
+       constructor(VV) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, fV(VV, (VV => {
+           this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(this.size.width, this.size.height), null !== this.view && VV.show(this.view))
+         }))
+       }
+       show(VV) {
+         var GV;
+         this.view = VV, null === (GV = this.opened) || void 0 === GV || GV.show(VV)
+       }
+       resize(VV, GV) {
+         var FV;
+         this.size = {
+           width: VV,
+           height: GV
+         }, null === (FV = this.opened) || void 0 === FV || FV.resize(VV, GV)
+ ... (158 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L148` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L428) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L148)

```diff
-       return Sk(kk)
+       return kV.c.openMobLineup(VV)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L151-L152` → after: `L464-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L464-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L464-L469) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L151-L152)

```diff
-     function yk(kk) {
-       return 0 !== Dk(kk)
+     function wV() {
+       0 === IV && (XV = !1, MV = !1, LV = null, jV = !1), IV++;
+       let VV = !1;
+       return () => {
+         VV || (VV = !0, IV--)
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L155-L156` → after: `L472-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L472-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L472-L484) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L155-L156)

```diff
-     function Fk(kk) {
-       return ak(kk)
+     function oV() {
+       var VV;
+       let GV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iV,
+         FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       IV + dV.length === 0 && (XV = !1);
+       const kV = {
+         fps: GV,
+         costAware: null !== (VV = FV.costAware) && void 0 !== VV && VV
+       };
+       return kV.costAware && !dV.some(aV) && (gV = []), dV.push(kV), () => {
+         const VV = dV.indexOf(kV);
+         VV >= 0 && dV.splice(VV, 1)
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L160` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L488) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L160)

```diff
-       return 0 !== uk(kk)
+       VV && !MV && (MV = !0, LV = performance.now())
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L163-L167` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L491-L492) · [Before (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L163-L167)

```diff
-     function rk(kk) {
-       const mk = wk(kk);
-       if (void 0 === mk || mk.startsWith(jk.t)) return null === mk || void 0 === mk ? void 0 : mk.slice(jk.t.length);
-       const Gk = (0, Zk.f)(kk);
-       return void 0 === Gk ? void 0 : `${Gk}${jk.u}${mk}`
+     function tV() {
+       return LV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L171-L172` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L496) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L171-L172)

```diff
-       var mk;
-       return null !== (mk = Ek(kk)) && void 0 !== mk ? mk : Mk
+       jV = VV
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L189-L203` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L504) · [Before (L189-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L189-L203)

```diff
-       const mk = mm(),
-         Gk = function() {
-           if (null === Gm) {
-             const kk = new Map,
-               mk = new jk.y(ck);
-             let Gk = 0;
-             for (; !mk.done;) Gk += (0, jk.Q)(mk.next()), kk.set(Gk, kk.size);
-             Gm = kk
-           }
-           return Gm
-         }();
-       return kk.some((kk => Gk.has(mk[kk]))) ? kk.sort(((kk, Qk) => {
-         var hk, ck;
-         return (null !== (hk = Gk.get(mk[kk])) && void 0 !== hk ? hk : 0) - (null !== (ck = Gk.get(mk[Qk])) && void 0 !== ck ? ck : 0)
-       })) : kk
+       XV = VV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L206-L207` → after: `L507-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L507-L508) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L206-L207)

```diff
-     function hm(kk) {
-       return Yk(kk)
+     function cV() {
+       return IV > 0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L210-L212` → after: `L511-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L511-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L511-L518) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L210-L212)

```diff
-     function cm(kk, mk) {
-       var Gk;
-       return 0 !== ((null !== (Gk = Ok(kk)) && void 0 !== Gk ? Gk : 0) & mk)
+     function pV(VV) {
+       if ((0, kV.b)(VV), IV + dV.length > 0) {
+         const GV = BV() ? gV.length < yV ? 0 : Math.min(...gV) : 0;
+         if (XV || VV - RV < function(VV, GV) {
+             return Math.max(1e3 / VV, fV * GV)
+           }(Math.min(IV > 0 ? iV : 1 / 0, ...dV.map((VV => VV.fps))), GV) - lV) return !1
+       }
+       return RV = VV, !0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L216` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L522) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L216)

```diff
-       return cm(kk, jk.e.OnlyInSearch)
+       return VV.costAware
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L219-L220` → after: `L525-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L525-L526) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L219-L220)

```diff
-     function Hm(kk) {
-       return cm(kk, jk.e.OnlyInCategory)
+     function BV() {
+       return 0 === IV && dV.length > 0 && dV.every(aV)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L223-L224` → after: `L529-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L529-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L529-L535) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L223-L224)

```diff
-     function Jm(kk) {
-       return cm(kk, jk.e.DevOnly)
+     function mV() {
+       const VV = {
+         draws: 0,
+         costMs: 0,
+         maxMs: 0
+       };
+       return YV.push(VV), () => (YV = YV.filter((GV => GV !== VV)), VV)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L228` → after: `L539-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L539-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L539-L541) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L228)

```diff
-       return !cm(kk, jk.e.HiddenByDefault) && void 0
+       return eV.push(VV), () => {
+         eV = eV.filter((GV => GV !== VV))
+       }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L231-L234` → after: `L544-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L544-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L544-L554) · [Before (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L231-L234)

```diff
-     function Zm(kk, mk, Gk, Qk) {
-       var hk;
-       const ck = null !== (hk = Ok(kk)) && void 0 !== hk ? hk : 0;
-       return 0 !== (ck & jk.e.DisabledInPublicLobbies) && mk || 0 !== (ck & jk.e.DisabledInProduction) && !0 || !Gk || !Qk && 0 !== (ck & jk.e.DevOnly)
+     function CV(VV) {
+       BV() && (gV.push(VV), gV.length > KV && gV.shift());
+       for (const kV of YV) kV.draws++, kV.costMs += VV, kV.maxMs = Math.max(kV.maxMs, VV);
+       if (0 === eV.length) return;
+       const GV = eV;
+       eV = [];
+       for (const kV of GV) try {
+         kV()
+       } catch (FV) {
+         console.warn("[bloxd-previews] an after-draw callback threw", FV)
+       }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L236-L248` → after: `L556-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L556-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/288.js#L556-L634) · [Before (L236-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/288.js#L236-L248)

```diff
-     let jm = null;
- 
-     function Mm() {
-       if (null === jm) {
-         const kk = Hk.split(jk.u),
-           mk = new Map,
-           Gk = new jk.y(xk);
-         let Qk = 0,
-           hk = 0;
-         for (; !Gk.done;) {
-           Qk += (0, jk.Q)(Gk.next());
-           const ck = Gk.next();
-           mk.set(Qk, Object.freeze(kk.slice(hk, hk + ck))), hk += ck
+   },
+   41513: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => iV
+     });
+     const kV = {
+       wait: function(VV) {
+         return new Promise((GV => {
+           setTimeout(GV, VV)
+         }))
+       },
+       stallMs: 2e4
+     };
+     class iV {
+       constructor(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+ ... (63 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/289.js#L4-L88) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/289.js#L4)

```diff
-   41465: (kk, mk, Gk) => {
+   42065: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => lV
+     });
+     var kV = FV(76),
+       iV = FV(5753);
+ 
+     function lV(VV, GV, FV) {
+       const lV = (0, kV.useRef)(null),
+         {
+           width: fV,
+           height: KV
+         } = (0, iV.d)(VV);
+       (0, kV.useEffect)((() => {
+         const FV = GV(VV.current);
+         return lV.current = FV, () => {
+ ... (69 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L7-L236` → after: `L91-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L91-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/289.js#L91-L94) · [Before (L7-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/289.js#L7-L236)

```diff
-       e: () => Lk,
-       g: () => Ik
-     });
-     var Qk = Gk(41450),
-       hk = Gk(6444),
-       ck = Gk(41471),
-       xk = Gk(6449);
-     const Hk = new(Gk(41477).b)(new URL(Gk.p + Gk.u(43), Gk.b), {
-       name: "figurePictureWorker",
-       type: "module"
-     });
-     var Jk = Gk(1104),
-       dk = Gk(110);
-     const Zk = 3e4,
-       jk = 1e4;
-     let Mk = null,
- ... (214 more removed lines; see GitHub link above)
+       c: () => IV
+     });
+     var kV = FV(2099),
+       iV = FV(4554);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L242` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/289.js#L100) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/289.js#L242)

```diff
-         yaw: hk.e.store.yaw + (null !== (mk = Qk.c[kk].previewYaw) && void 0 !== mk ? mk : 0)
+         yaw: iV.e.store.yaw + (null !== (GV = kV.b[VV].previewYaw) && void 0 !== GV ? GV : 0)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L343` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/289.js#L201) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/289.js#L343)

```diff
-         } : null !== (kk = null === (mk = (Gk = this.opened).drawWaitState) || void 0 === mk ? void 0 : mk.call(Gk)) && void 0 !== kk ? kk : {}
+         } : null !== (VV = null === (GV = (FV = this.opened).drawWaitState) || void 0 === GV ? void 0 : GV.call(FV)) && void 0 !== VV ? VV : {}
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L395` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/289.js#L253) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/289.js#L395)

```diff
-   39215: (kk, mk, Gk) => {
+   39350: (VV, GV, FV) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L397-L401` → after: `L255-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L255-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/289.js#L255-L259) · [Before (L397-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/289.js#L397-L401)

```diff
-       e: () => Qk.c,
-       f: () => ck,
-       g: () => Qk.d
-     });
-     var Qk = Gk(39223);
+       d: () => kV.b,
+       e: () => lV,
+       f: () => kV.c
+     });
+     var kV = FV(39353);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L407-L408` → after: `L265-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/289.js#L265-L266) · [Before (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/289.js#L407-L408)

```diff
-         return Gk.e(228).then((() => Gk(13108))).then((kk => kk.loadWasmPreviews())).then((() => {
-           const mk = Qk.d.hostNow();
+         return FV.e(229).then((() => FV(13140))).then((VV => VV.loadWasmPreviews())).then((() => {
+           const GV = kV.c.hostNow();
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L428-L430` → after: `L286-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/289.js#L286-L288) · [Before (L428-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/289.js#L428-L430)

```diff
-       return Qk.d.openMobLineup(kk)
-     }
-     Qk.d.setDefaultHost((() => new hk))
+       return kV.c.openMobLineup(VV)
+     }
+     kV.c.setDefaultHost((() => new iV))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L432-L629` → after: `L290-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L290-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/289.js#L290-L317) · [Before (L432-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/289.js#L432-L629)

```diff
-   41450: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       B: () => Ik,
-       F: () => Tk,
-       G: () => Rk,
-       I: () => Lk,
-       d: () => Dk,
-       h: () => pk,
-       k: () => uk,
-       n: () => ik,
-       q: () => Ck,
-       t: () => Pk,
-       v: () => qk,
-       x: () => ak
-     });
-     var Qk = Gk(7163);
- ... (182 more removed lines; see GitHub link above)
+   67917: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       FrontlineMvpLineup: () => dV
+     });
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(39350),
+       KV = FV(42049),
+       yV = FV(42065),
+       IV = FV(1444);
+     const dV = (0, kV.memo)((function(VV) {
+       let {
+         players: GV,
+         className: FV
+       } = VV;
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L631-L637` → after: `L319-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L319-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/289.js#L319-L345) · [Before (L631-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/289.js#L631-L637)

```diff
-         } catch {
-           return !1
-         } finally {
-           clearTimeout(Qk), mk.removeEventListener("abort", ck)
-         }
-       }
-     }
+         }))), [GV]),
+         XV = function(VV) {
+           const [GV, FV] = (0, kV.useState)([]);
+           return (0, kV.useEffect)((() => {
+             FV(VV.map((() => !1)));
+             const GV = VV.map(((VV, GV) => {
+               let {
+                 showAfterMs: kV
+               } = VV;
+               return window.setTimeout((() => {
+                 FV((VV => VV.map(((VV, FV) => VV || FV === GV))))
+               }), kV)
+             }));
+             return () => {
+               for (const VV of GV) window.clearTimeout(VV)
+             }
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L4)

```diff
-   42047: (kk, mk, Gk) => {
+   67926: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       MobPreview: () => XV
+     });
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(42065),
+       KV = FV(39350),
+       yV = FV(42049),
+       IV = FV(1444);
+ 
+     function dV(VV) {
+       return KV.f.openMob(VV)
+     }
+     const XV = (0, kV.memo)((function(VV) {
+ ... (19 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L9` → after: `L40-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L40-L43) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L9)

```diff
-       b: () => ck
-     });
-     var Qk = Gk(68),
-       hk = Gk(5760);
+       e: () => lV
+     });
+     var kV = FV(76),
+       iV = FV(5753);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L16` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L50) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L16)

```diff
-         } = (0, hk.b)(kk);
+         } = (0, iV.d)(VV);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L29` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L63) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L29)

```diff
-   42033: (kk, mk, Gk) => {
+   42049: (VV, GV, FV) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L32-L36` → after: `L66-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L66-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L66-L70) · [Before (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L32-L36)

```diff
-       g: () => jk,
-       j: () => Jk
-     });
-     var Qk = Gk(42040),
-       hk = Gk(42037);
+       f: () => XV,
+       g: () => yV
+     });
+     var kV = FV(42060),
+       iV = FV(42055);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L43-L44` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L77-L78) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L43-L44)

```diff
-           Nc: "catmull-rom-spline",
-           point: [Gk, Qk, hk + (.5 === kk ? mk : 0)]
+           xV: "catmull-rom-spline",
+           point: [FV, kV, iV + (.5 === VV ? GV : 0)]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L51` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L85) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L51)

```diff
-         Oc: 3200,
+         vV: 3200,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L53` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L87) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L53)

```diff
-         bc: {
+         PV: {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L58` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L92) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L58)

```diff
-                 Nc: "catmull-rom-spline",
+                 xV: "catmull-rom-spline",
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L67` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L101) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L67)

```diff
-                 Nc: "catmull-rom-spline",
+                 xV: "catmull-rom-spline",
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L82` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L116) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L82)

```diff
-       Jk = (0, hk.b)((0, Qk.b)(Hk), "mobIdle"),
+       yV = (0, iV.d)((0, kV.e)(KV), "mobIdle"),
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L85-L86` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L119-L120) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L85-L86)

```diff
-       jk = (0, hk.b)((0, Qk.b)(dk), "gunReady"),
-       Mk = (0, hk.b)((0, Qk.b)(Zk), "gunAimed")
+       XV = (0, iV.d)((0, kV.e)(IV), "gunReady"),
+       MV = (0, iV.d)((0, kV.e)(dV), "gunAimed")
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L88` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L122) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L88)

```diff
-   39223: (kk, mk, Gk) => {
+   39353: (VV, GV, FV) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L90-L94` → after: `L124-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L124-L128) · [Before (L90-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L90-L94)

```diff
-       c: () => ck,
-       d: () => dk
-     });
-     var Qk = Gk(2024),
-       hk = Gk(4504);
+       b: () => lV,
+       c: () => IV
+     });
+     var kV = FV(2099),
+       iV = FV(4554);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L100` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L134) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L100)

```diff
-         yaw: hk.e.store.yaw + (null !== (mk = Qk.c[kk].previewYaw) && void 0 !== mk ? mk : 0)
+         yaw: iV.e.store.yaw + (null !== (GV = kV.b[VV].previewYaw) && void 0 !== GV ? GV : 0)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L201` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L235) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L201)

```diff
-         } : null !== (kk = null === (mk = (Gk = this.opened).drawWaitState) || void 0 === mk ? void 0 : mk.call(Gk)) && void 0 !== kk ? kk : {}
+         } : null !== (VV = null === (GV = (FV = this.opened).drawWaitState) || void 0 === GV ? void 0 : GV.call(FV)) && void 0 !== VV ? VV : {}
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L253` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L287) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L253)

```diff
-   39215: (kk, mk, Gk) => {
+   39350: (VV, GV, FV) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L255-L259` → after: `L289-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L289-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L289-L293) · [Before (L255-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L255-L259)

```diff
-       e: () => Qk.c,
-       f: () => ck,
-       g: () => Qk.d
-     });
-     var Qk = Gk(39223);
+       d: () => kV.b,
+       e: () => lV,
+       f: () => kV.c
+     });
+     var kV = FV(39353);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L265-L266` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L299-L300) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L265-L266)

```diff
-         return Gk.e(228).then((() => Gk(13108))).then((kk => kk.loadWasmPreviews())).then((() => {
-           const mk = Qk.d.hostNow();
+         return FV.e(229).then((() => FV(13140))).then((VV => VV.loadWasmPreviews())).then((() => {
+           const GV = kV.c.hostNow();
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L286-L345` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/290.js#L320-L322) · [Before (L286-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/290.js#L286-L345)

```diff
-       return Qk.d.openMobLineup(kk)
-     }
-     Qk.d.setDefaultHost((() => new hk))
-   },
-   68007: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       FrontlineMvpLineup: () => Zk
-     });
-     var Qk = Gk(68),
-       hk = Gk(1291),
-       ck = Gk.n(hk),
-       xk = Gk(39215),
-       Hk = Gk(42033),
-       Jk = Gk(42047),
-       dk = Gk(1322);
-     const Zk = (0, Qk.memo)((function(kk) {
- ... (44 more removed lines; see GitHub link above)
+       return kV.c.openMobLineup(VV)
+     }
+     kV.c.setDefaultHost((() => new iV))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/291.js#L4)

```diff
-   68010: (kk, mk, Gk) => {
+   42012: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/291.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/291.js#L6)

```diff
-       MobPreview: () => jk
+       default: () => fG
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L8-L9` → after: `L8-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L8-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/291.js#L8-L406) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/291.js#L8-L9)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
+     var kV = FV(76),
+       iV = FV(2054);
+     const lV = "newPlayerDeal",
+       fV = 36e5,
+       KV = [4, 12, 20, 20, 30];
+     const yV = 12 * fV;
+ 
+     function IV(VV) {
+       return VV - yV
+     }
+ 
+     function dV(VV, GV, FV) {
+       const kV = IV(FV);
+       return GV >= kV && GV < FV && (null === VV.lastShownAt || VV.lastShownAt < kV)
+     }
+ 
+ ... (383 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L11-L19` → after: `L408-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L408-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/291.js#L408-L418) · [Before (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/291.js#L11-L19)

```diff
-       xk = Gk(42047),
-       Hk = Gk(39215),
-       Jk = Gk(42033),
-       dk = Gk(1322);
- 
-     function Zk(kk) {
-       return Hk.g.openMob(kk)
-     }
-     const jk = (0, Qk.memo)((function(kk) {
+       fV = FV(1565),
+       KV = FV(1649),
+       yV = FV(1979),
+       IV = FV(4703),
+       dV = FV(1897),
+       XV = FV(4260),
+       MV = FV(5038),
+       LV = FV(3258),
+       jV = FV(1444);
+ 
+     function RV(VV) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L21-L24` → after: `L420-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L420-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/291.js#L420-L422) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/291.js#L21-L24)

```diff
-         mobType: mk,
-         variation: Gk = null,
-         animation: hk = Jk.j,
-         className: Hk
+         endsAt: GV,
+         className: FV,
+         children: kV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L26-L34` → after: `L424-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L424-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/291.js#L424-L432) · [Before (L26-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/291.js#L26-L34)

```diff
-       const jk = (0, Qk.useRef)(null),
-         Mk = (0, Qk.useMemo)((() => ({
-           mobType: mk,
-           variation: Gk,
-           animation: hk
-         })), [mk, Gk, hk]);
-       return (0, xk.b)(jk, Zk, Mk), (0, dk.jsx)("div", {
-         className: ck()("MobPreview", Hk),
-         ref: jk
+       return (0, jV.jsxs)(KV.e, {
+         level: 2,
+         as: "span",
+         className: lV()("NewPlayerDealClock", FV),
+         children: [(0, jV.jsx)(dV.e, {
+           name: "hourglass"
+         }), (0, jV.jsx)(IV.e, {
+           toTime: GV
+         }), kV]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L36` → after: `L434-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L434-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/291.js#L434-L551) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/291.js#L36)

```diff
-     }))
+     }
+ 
+     function eV(VV) {
+       let {
+         offered: GV,
+         needsLogin: FV,
+         busy: kV,
+         highlight: iV,
+         lit: IV,
+         onBuy: dV
+       } = VV;
+       const {
+         t: RV
+       } = (0, fV.D)(), {
+         pack: eV
+       } = GV, gV = (0, MV.g)(GV.package), YV = RV("newPlayerDeal:split", {
+ ... (102 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L38` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/291.js#L553) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/291.js#L38)

```diff
-   42047: (kk, mk, Gk) => {
+   39422: (VV, GV, FV) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L40` → after: `L555-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/291.js#L555-L557) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/291.js#L40)

```diff
-       b: () => ck
+       e: () => pV,
+       f: () => BV,
+       g: () => cV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L42-L70` → after: `L559-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L559-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/291.js#L559-L579) · [Before (L42-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/291.js#L42-L70)

```diff
-     var Qk = Gk(68),
-       hk = Gk(5760);
- 
-     function ck(kk, mk, Gk) {
-       const ck = (0, Qk.useRef)(null),
-         {
-           width: xk,
-           height: Hk
-         } = (0, hk.b)(kk);
-       (0, Qk.useEffect)((() => {
-         const Gk = mk(kk.current);
-         return ck.current = Gk, () => {
-           Gk.close(), ck.current = null
-         }
-       }), [kk, mk]), (0, Qk.useEffect)((() => {
-         xk <= 0 || Hk <= 0 || ck.current.resize(xk, Hk)
- ... (13 more removed lines; see GitHub link above)
+     FV(39415);
+     var kV = FV(4776),
+       iV = FV(1996),
+       lV = FV(4764),
+       fV = FV(4841),
+       KV = FV(4907),
+       yV = FV(4896),
+       IV = FV(4808),
+       dV = FV(1565),
+       XV = FV(1863),
+       MV = FV(1472),
+       LV = FV(1979),
+       jV = FV(1897),
+       RV = FV(4260),
+       eV = FV(4713),
+       gV = FV(4847),
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L73-L83` → after: `L582-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L582-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/291.js#L582-L652) · [Before (L73-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/291.js#L73-L83)

```diff
-       let [Gk, Qk, hk] = kk;
-       return [0, .5, 1].map((kk => ({
-         timeFraction: kk,
-         rotation: {
-           Nc: "catmull-rom-spline",
-           point: [Gk, Qk, hk + (.5 === kk ? mk : 0)]
-         }
-       })))
-     }
- 
-     function xk(kk, mk, Gk) {
+       return (null === VV || !(0, YV.r)(VV)) && ((0, iV.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${GV.pack.packageId}`
+       }), null !== VV && (0, YV.w)(VV), (0, gV.w)() || pV(GV.pack.gems), !0)
+     }
+     const AV = "newPlayerDeal";
+ 
+     function TV(VV, GV) {
+       const FV = VV.packs[GV];
+       return void 0 === FV ? null : {
+         pkg: FV.package,
+         hostInput: (0, yV.b)(AV, null)
+       }
+     }
+ 
+     function cV(VV, GV) {
+ ... (55 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L85-L93` → after: `L654-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L654-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/291.js#L654-L685) · [Before (L85-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/291.js#L85-L93)

```diff
-         Oc: 3200,
-         loop: !0,
-         bc: {
-           Root: {
-             timeline: [0, .5, 1].map((kk => ({
-               timeFraction: kk,
-               position: {
-                 Nc: "catmull-rom-spline",
-                 point: [0, .5 === kk ? .18 : 0, 0]
+         purchaseUnderWay: KV,
+         notice: yV,
+         needsLogin: jV,
+         buyPack: function(GV, lV) {
+           (0, YV.G)("new_player_deal.buy", (0, oV.c)(GV.arm, VV, lV.pack.packageId)), null === LV ? dV(function(VV) {
+             return {
+               sku: VV.pack.packageId,
+               tier: VV.tier,
+               amount: VV.pack.gems,
+               bonusPercent: 0,
+               package: VV.package
+             }
+           }(lV), null, AV, {
+             followPending: !1
+           }).then((VV => {
+             ! function(VV, GV, FV) {
+ ... (16 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L95-L111` → after: `L687-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L687-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/291.js#L687-L695) · [Before (L95-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/291.js#L95-L111)

```diff
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((kk => ({
-               timeFraction: kk,
-               rotation: {
-                 Nc: "catmull-rom-spline",
-                 point: [0, .25 === kk ? .12 : .75 === kk ? -.12 : 0, 0]
-               }
-             })))
-           },
-           ArmLeftMesh: {
-             timeline: ck(kk, Gk)
-           },
-           ArmRightMesh: {
-             timeline: ck(mk, -Gk)
- ... (1 more removed lines; see GitHub link above)
+             }(VV, FV, lV)
+           })) : jV ? iV(lV.pack.packageId, null) : qV((0, YV.b)(FV), lV) && (0, gV.w)() && (0, gV.F)({
+             amount: lV.pack.gems,
+             bonus: 0,
+             bonusTrack: null,
+             tier: lV.tier,
+             key: null,
+             heldInWallet: 0
+           })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L122-L323` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/291.js#L700) · [Before (L122-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/291.js#L122-L323)

```diff
-   39223: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => ck,
-       d: () => dk
-     });
-     var Qk = Gk(2024),
-       hk = Gk(4504);
- 
-     function ck(kk) {
-       var mk;
-       return {
-         ...hk.e.store,
-         yaw: hk.e.store.yaw + (null !== (mk = Qk.c[kk].previewYaw) && void 0 !== mk ? mk : 0)
-       }
-     }
- 
- ... (186 more removed lines; see GitHub link above)
+   39415: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L6)

```diff
-   41992: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       default: () => Hm
+   39427: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => kV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L8-L700` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/292.js#L8-L9) · [Before (L8-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/292.js#L8-L700)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1991);
-     const ck = "newPlayerDeal",
-       xk = 36e5,
-       Hk = [4, 12, 20, 20, 30];
-     const Jk = 12 * xk;
- 
-     function dk(kk) {
-       return kk - Jk
-     }
- 
-     function Zk(kk, mk, Gk) {
-       const Qk = dk(Gk);
-       return mk >= Qk && mk < Gk && (null === kk.lastShownAt || kk.lastShownAt < Qk)
-     }
- 
- ... (677 more removed lines; see GitHub link above)
+     const kV = 10
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/293.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/293.js#L2)

```diff
- export const ids = [293];
+ export const ids = [292, 293, 314];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/293.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/293.js#L4)

```diff
-   39283: (kk, mk, Gk) => {
+   41930: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L6` → after: `L6-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L6-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/293.js#L6-L500) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/293.js#L6)

```diff
-       b: () => Qk
+       e: () => eV,
+       g: () => LV,
+       i: () => RV
+     });
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(4497),
+       fV = FV(41940),
+       KV = FV(41970),
+       yV = FV(1565),
+       IV = FV(41933),
+       dV = FV(41961),
+       XV = FV(1444);
+ 
+     function MV(VV) {
+       let {
+ ... (479 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 1. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/294.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/294.js#L2)

```diff
- export const ids = [293, 294, 315];
+ export const ids = [292, 294];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L8)

```diff
-   41903: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Uk,
-       d: () => nk,
-       f: () => Xk
+   44367: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       GameAchievementsPanel: () => mV,
+       default: () => BV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L10` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/294.js#L9-L11) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/294.js#L10)

```diff
-     var Qk = Gk(1291),
+     FV(41924);
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L12-L23` → after: `L13-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L13-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/294.js#L13-L50) · [Before (L12-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/294.js#L12-L23)

```diff
-       ck = Gk(4454),
-       xk = Gk(41925),
-       Hk = Gk(41946),
-       Jk = Gk(1424),
-       dk = Gk(41908),
-       Zk = Gk(41939),
-       jk = Gk(1322);
- 
-     function Mk(kk) {
-       let {
-         achievementKey: mk,
-         unlockedAt: Gk
+       fV = FV(1387),
+       KV = FV(41940),
+       yV = FV(44388),
+       IV = FV(1565),
+       dV = FV(44374),
+       XV = FV(1649),
+       MV = FV(1979),
+       LV = FV(1897),
+       jV = FV(44403),
+       RV = FV(44435),
+       eV = (FV(44444), FV(4500)),
+       gV = FV(41933),
+       YV = FV(44450),
+       wV = FV(44455),
+       oV = FV(44465),
+       OV = FV(41961),
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L28-L34` → after: `L55-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L55-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/294.js#L55-L65) · [Before (L28-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/294.js#L28-L34)

```diff
-       } = (0, Jk.F)(), Hk = (0, ck.j)(mk), Mk = xk.d.getDefinition(mk);
-       if (!Hk || !Mk) return null;
-       const nk = null === Gk ? Mk.title : `${Mk.title}\n${Qk("achievements:unlockedOn",{date:(0,Zk.e)(hk.code,Gk)})}`;
-       return (0, jk.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: nk,
-         children: (0, jk.jsx)(dk.e, {
+       } = (0, IV.D)(), fV = null === GV.unlockedAt, KV = (0, OV.l)(kV, GV), yV = fV || GV.toClaim ? (0, OV.I)(kV, iV.code, GV.xp) : null, dV = FV.rarities.get(GV.key), MV = (0, wV.i)(kV, iV.code, GV, Date.now()), jV = null === FV.claims && GV.scope !== eV.V ? kV("achievements:cla … [truncated]
+         game: (0, OV.t)(kV, GV.scope)
+       }) : kV("achievements:toClaimTag");
+       return (0, tV.jsxs)(XV.e, {
+         level: 2,
+         surface: fV ? "panel" : "card",
+         className: lV()("AchievementRow", (0, YV.h)(GV.difficulty), {
+           Locked: fV
+         }),
+         children: [(0, tV.jsx)(gV.d, {
+           className: "AchievementRowIcon",
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L36-L110` → after: `L67-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L67-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/294.js#L67-L79) · [Before (L36-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/294.js#L36-L110)

```diff
-           id: Hk.name,
-           locked: !1
-         })
-       })
-     }
- 
-     function nk(kk) {
-       var mk;
-       let {
-         unlock: Gk,
-         onPick: Qk
-       } = kk;
-       const {
-         t: hk
-       } = (0, Jk.F)(), ck = null === Gk.achKey ? null : xk.d.getDefinition(Gk.achKey);
-       if (null !== Gk.achKey && !ck) return null;
- ... (59 more removed lines; see GitHub link above)
+           id: GV.id,
+           locked: fV,
+           hidden: GV.hidden
+         }), (0, tV.jsxs)("div", {
+           className: "AchievementRowBody",
+           children: [(0, tV.jsxs)("div", {
+             className: "AchievementRowHeading",
+             children: [(0, tV.jsxs)("span", {
+               className: "AchievementRowTitle",
+               children: [(0, OV.x)(kV, GV), GV.tier && (0, tV.jsx)("span", {
+                 className: "AchievementRowTier",
+                 title: (0, OV.v)(kV, GV.tier),
+                 children: `${(0,AV.y)(GV.tier.index)}/${(0,AV.y)(GV.tier.count)}`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L112-L119` → after: `L81-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L81-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/294.js#L81-L88) · [Before (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/294.js#L112-L119)

```diff
-             });
-           return ck && null !== Qk && Hk ? (0, jk.jsx)("button", {
-             type: "button",
-             className: "AchievementShowcaseSlot Pickable",
-             "aria-label": Hk.title,
-             onClick: () => {
-               ck(Qk)
-             },
+             }), null !== yV && (0, tV.jsx)("span", {
+               className: "AchievementRowXp",
+               children: yV
+             }), (0, tV.jsx)(YV.d, {
+               difficulty: GV.difficulty
+             })]
+           }), KV && (0, tV.jsx)("span", {
+             className: "AchievementRowDescription",
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L121-L159` → after: `L90-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L90-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/294.js#L90-L123) · [Before (L121-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/294.js#L121-L159)

```diff
-           }, Qk) : (0, jk.jsx)("div", {
-             className: hk()("AchievementShowcaseSlot", {
-               Empty: null === Hk
-             }),
-             children: dk
-           }, null !== Qk && void 0 !== Qk ? Qk : `empty${mk}`)
-         }))
-       })
-     }
-   },
-   41892: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       ProfileCardAchievements: () => Mk,
-       default: () => jk
-     });
-     Gk(41897);
- ... (23 more removed lines; see GitHub link above)
+           }), (0, tV.jsx)(qV, {
+             view: GV
+           }), (0, tV.jsxs)("div", {
+             className: "AchievementRowMeta",
+             children: [GV.progress && (0, tV.jsx)(RV.e, {
+               value: GV.progress.value,
+               target: GV.progress.target
+             }), !fV && (0, tV.jsx)("span", {
+               children: kV("achievements:unlockedOn", {
+                 date: (0, OV.e)(iV.code, GV.unlockedAt)
+               })
+             }), GV.toClaim && (0, tV.jsx)("span", {
+               className: "AchievementRowToClaim",
+               children: jV
+             }), null !== MV && (0, tV.jsx)("span", {
+               children: MV
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L164-L178` → after: `L128-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L128-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/294.js#L128-L256) · [Before (L164-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/294.js#L164-L178)

```diff
-       } = (0, hk.F)();
-       if (!Qk.c && 0 === Gk.achShowcase.length) return null;
-       const jk = (0, Qk.g)(null !== (mk = Gk.achXp) && void 0 !== mk ? mk : 0);
-       return (0, Zk.jsxs)("div", {
-         className: "ProfileCardAchievements",
-         children: [Qk.c && (0, Zk.jsxs)("span", {
-           className: "ProfileCardAchievementsLevel SmallTextBold",
-           title: (0, Hk.Q)(Jk, dk.code, jk),
-           style: {
-             color: (0, Qk.f)(jk.level)
-           },
-           children: [(0, Zk.jsx)(ck.c, {
-             name: "trophy"
-           }), Jk("achievements:accountLevel", {
-             level: jk.level.toLocaleString(dk.code)
+       } = (0, IV.D)();
+       return (0, tV.jsxs)(XV.e, {
+         level: 2,
+         surface: "panel",
+         className: "AchievementRow Locked AchievementSecretsRow",
+         children: [(0, tV.jsx)(gV.d, {
+           className: "AchievementRowIcon",
+           scope: GV[0].scope,
+           id: GV[0].id,
+           locked: !0,
+           hidden: !0
+         }), (0, tV.jsxs)("div", {
+           className: "AchievementRowBody",
+           children: [(0, tV.jsx)("span", {
+             className: "AchievementRowTitle",
+             children: 1 === GV.length ? FV("achievements:secretCountOne") : FV("achievements:secretCountMany", {
+ ... (113 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L180-L183` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/294.js#L258) · [Before (L180-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/294.js#L180-L183)

```diff
-         }), (0, Zk.jsx)(xk.b, {
-           showcase: Gk.achShowcase,
-           compact: !0
-         })]
+         })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L187-L327` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/294.js#L262) · [Before (L187-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/294.js#L187-L327)

```diff
-   41951: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       getPlayerAchievementsRequest: () => Ck,
-       invalidatePlayerAchievements: () => Xk,
-       prefetchPlayerAchievements: () => Rk,
-       usePlayerAchievements: () => Pk
-     });
-     var Qk = Gk(68),
-       hk = Gk(2161),
-       ck = Gk.n(hk),
-       xk = Gk(730),
-       Hk = Gk(745),
-       Jk = Gk(2349),
-       dk = Gk(1958),
-       Zk = Gk(2174),
-       jk = Gk(2168),
- ... (125 more removed lines; see GitHub link above)
+   39427: (VV, GV, FV) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L329-L500` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/294.js#L264) · [Before (L329-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/294.js#L329-L500)

```diff
-       d: () => Mk,
-       e: () => Jk,
-       f: () => jk,
-       i: () => dk,
-       k: () => xk,
-       n: () => Hk
-     });
-     var Qk = Gk(41925),
-       hk = Gk(4458),
-       ck = Gk(4454);
- 
-     function xk(kk) {
-       return kk.achRecent.length > 0 || kk.achSets.some((kk => kk.achUnlocked > 0))
-     }
- 
-     function Hk(kk, mk) {
- ... (156 more removed lines; see GitHub link above)
+       d: () => kV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [293, 295];
+ export const ids = [292, 295];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L11` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L11) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L11)

```diff
-   44382: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       GameAchievementsPanel: () => uk,
-       default: () => Sk
-     });
-     Gk(41897);
-     var Qk = Gk(68),
-       hk = Gk(1291),
+   44539: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => RV,
+       e: () => LV
+     });
+     FV(44444);
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L13-L35` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L13-L21) · [Before (L13-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L13-L35)

```diff
-       xk = Gk(1266),
-       Hk = Gk(41925),
-       Jk = Gk(44400),
-       dk = Gk(1424),
-       Zk = Gk(44390),
-       jk = Gk(1500),
-       Mk = Gk(1913),
-       nk = Gk(1807),
-       ek = Gk(44413),
-       Xk = Gk(44436),
-       Uk = (Gk(44441), Gk(4458)),
-       gk = Gk(41908),
-       lk = Gk(44447),
-       pk = Gk(44451),
-       qk = Gk(44470),
-       Ck = Gk(41939),
- ... (7 more removed lines; see GitHub link above)
+       fV = FV(1565),
+       KV = FV(1649),
+       yV = FV(41933),
+       IV = FV(44435),
+       dV = FV(41961),
+       XV = FV(44546),
+       MV = FV(1444);
+ 
+     function LV() {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L38-L42` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L24-L28) · [Before (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L38-L42)

```diff
-       } = (0, dk.F)(), hk = (0, Ck.p)(Qk, mk);
-       return null !== hk && (0, Rk.jsx)("span", {
-         className: ck()("AchievementProgressNote", Gk),
-         title: Qk("achievements:progressLimitDetail"),
-         children: hk
+       } = (0, fV.D)();
+       return (0, MV.jsx)("span", {
+         className: "AchievementUnverifiedBadge",
+         title: VV("achievements:unverifiedHint"),
+         children: VV("achievements:unverified")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L49-L50` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L34) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L49-L50)

```diff
-         view: mk,
-         context: Gk
+         snapshot: GV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L55-L58` → after: `L39-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L39-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L39-L95) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L55-L58)

```diff
-       } = (0, dk.F)(), xk = null === mk.unlockedAt, Hk = (0, Ck.k)(Qk, mk), Jk = xk || mk.toClaim ? (0, Ck.J)(Qk, hk.code, mk.xp) : null, Zk = Gk.rarities.get(mk.key), Mk = (0, pk.l)(Qk, hk.code, mk, Date.now()), ek = null === Gk.claims && mk.scope !== Uk.cb ? Qk("achievements:cl … [truncated]
-         game: (0, Ck.s)(Qk, mk.scope)
-       }) : Qk("achievements:toClaimTag");
-       return (0, Rk.jsxs)(jk.c, {
+       } = (0, fV.D)(), iV = kV.code, KV = (0, XV.c)(GV);
+       return (0, MV.jsxs)("div", {
+         className: "AchievementCreatorGames",
+         children: [(0, MV.jsx)("p", {
+           className: "AchievementCreatorGamesNotice",
+           children: 0 === KV.length ? FV("achievements:creatorGamesEmpty") : FV((0, dV.N)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
+         }), KV.map((VV => (0, MV.jsxs)("section", {
+           className: lV()("AchievementCreatorGame", {
+             Current: VV.current
+           }),
+           children: [(0, MV.jsxs)("div", {
+             className: "AchievementCreatorGameHeading",
+             children: [(0, MV.jsx)("span", {
+               className: "AchievementCreatorGameName",
+               children: VV.name
+             }), (0, MV.jsx)(LV, {}), (0, MV.jsx)("span", {
+ ... (41 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L61` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L98) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L61)

```diff
-         className: ck()("AchievementRow", (0, lk.c)(mk.difficulty), {
+         className: lV()("AchievementRow", {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L64` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L101) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L64)

```diff
-         children: [(0, Rk.jsx)(gk.e, {
+         children: [(0, MV.jsx)(yV.d, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L68-L69` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L105) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L68-L69)

```diff
-           locked: xk,
-           hidden: mk.hidden
+           locked: iV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L72-L87` → after: `L108-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L108-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L108-L111) · [Before (L72-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L72-L87)

```diff
-           children: [(0, Rk.jsxs)("div", {
-             className: "AchievementRowHeading",
-             children: [(0, Rk.jsxs)("span", {
-               className: "AchievementRowTitle",
-               children: [(0, Ck.z)(Qk, mk), mk.tier && (0, Rk.jsx)("span", {
-                 className: "AchievementRowTier",
-                 title: (0, Ck.u)(Qk, mk.tier),
-                 children: `${(0,Lk.v)(mk.tier.index)}/${(0,Lk.v)(mk.tier.count)}`
-               })]
-             }), null !== Jk && (0, Rk.jsx)("span", {
-               className: "AchievementRowXp",
-               children: Jk
-             }), (0, Rk.jsx)(lk.b, {
-               difficulty: mk.difficulty
-             })]
-           }), Hk && (0, Rk.jsx)("span", {
+           children: [(0, MV.jsx)("span", {
+             className: "AchievementRowTitle",
+             children: GV.title
+           }), (0, MV.jsx)("span", {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L89-L91` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L113) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L89-L91)

```diff
-             children: Hk
-           }), (0, Rk.jsx)(Pk, {
-             view: mk
+             children: GV.description
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L94` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L116) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L94)

```diff
-             children: [mk.progress && (0, Rk.jsx)(Xk.d, {
+             children: [GV.progress && (0, MV.jsx)(IV.e, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L97` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L119) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L97)

```diff
-             }), !xk && (0, Rk.jsx)("span", {
+             }), null !== GV.unlockedAt && (0, MV.jsx)("span", {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L123` → after: `L145-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L145-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L145-L179) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L123)

```diff
-         secrets: mk
+         difficulty: GV,
+         labelShown: FV = !0
+       } = VV;
+       const {
+         t: yV
+       } = (0, iV.D)(), IV = kV.e.indexOf(GV) + 1;
+       return (0, fV.jsxs)("span", {
+         className: `AchievementDifficultyPips ${KV(GV)}`,
+         children: [(0, fV.jsx)("span", {
+           className: "AchievementDifficultyPipRow",
+           "aria-hidden": !0,
+           children: kV.e.map(((VV, GV) => (0, fV.jsx)("span", {
+             className: GV < IV ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
+           }, VV)))
+         }), (0, fV.jsx)("span", {
+           className: FV ? "AchievementDifficultyLabel" : "VisuallyHidden",
+ ... (19 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L128-L157` → after: `L184-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L184-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L184-L207) · [Before (L128-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L128-L157)

```diff
-       } = (0, dk.F)();
-       return (0, Rk.jsxs)(jk.c, {
-         level: 2,
-         surface: "panel",
-         className: "AchievementRow Locked AchievementSecretsRow",
-         children: [(0, Rk.jsx)(gk.e, {
-           className: "AchievementRowIcon",
-           scope: mk[0].scope,
-           id: mk[0].id,
-           locked: !0,
-           hidden: !0
-         }), (0, Rk.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, Rk.jsx)("span", {
-             className: "AchievementRowTitle",
-             children: 1 === mk.length ? Gk("achievements:secretCountOne") : Gk("achievements:secretCountMany", {
- ... (14 more removed lines; see GitHub link above)
+       } = (0, lV.D)(), IV = KV("achievements:progress", {
+         value: GV.toLocaleString(yV.code),
+         target: FV.toLocaleString(yV.code)
+       });
+       return (0, fV.jsxs)("div", {
+         className: iV()("AchievementProgress", {
+           Compact: kV
+         }),
+         children: [(0, fV.jsx)("div", {
+           className: "AchievementProgressBar",
+           role: "progressbar",
+           "aria-valuemin": 0,
+           "aria-valuemax": FV,
+           "aria-valuenow": GV,
+           "aria-valuetext": IV,
+           children: (0, fV.jsx)("div", {
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L161-L164` → after: `L211-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L211-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L211-L267) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L161-L164)

```diff
-     var Tk = Gk(41951);
-     const vk = 6;
- 
-     function Sk(kk) {
+   },
+   54431: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => vV
+     });
+     var kV = FV(76),
+       iV = FV(481),
+       lV = FV(21),
+       fV = FV(1422),
+       KV = FV(1428),
+       yV = FV(44411),
+       IV = FV(2235),
+       dV = FV(44417);
+ 
+     function XV(VV) {
+       switch (VV.kind) {
+ ... (41 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L166-L170` → after: `L269-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L269-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L269-L395) · [Before (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L166-L170)

```diff
-       let {
-         gameNameWithVariation: Gk,
-         inEventPanel: Qk
-       } = kk;
-       const hk = function(kk) {
+       const kV = null !== (FV = (0, eV.d)(GV.companions, VV)) && void 0 !== FV ? FV : null,
+         iV = (0, BV.b)(GV, VV);
+       if (iV) {
+         const {
+           scope: GV,
+           id: FV,
+           title: lV,
+           description: fV,
+           gameName: KV
+         } = iV;
+         return {
+           key: VV,
+           scope: GV,
+           id: FV,
+           title: lV,
+           description: fV,
+ ... (111 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L172-L240` → after: `L397-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L397-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L397-L440) · [Before (L172-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L172-L240)

```diff
-           return null !== (mk = Hk.d.getAchievementSetsForGame((0, xk.f)(kk, !0))[0]) && void 0 !== mk ? mk : null
-         }(Gk),
-         ck = (0, Tk.usePlayerAchievements)(hk && {
-           achScope: hk.scope
-         }),
-         dk = "loaded" === ck.status ? ck.response : null;
-       return hk && null !== (null === dk || void 0 === dk ? void 0 : dk.achView) && (0, Jk.g)(null !== (mk = null === dk || void 0 === dk ? void 0 : dk.achReleasedScopes) && void 0 !== mk ? mk : Jk.b.releasedSets, hk.scope) ? (0, Rk.jsx)(uk, {
-         set: hk,
-         response: dk,
-         inEventPanel: Qk
-       }) : null
-     }
- 
-     function uk(kk) {
-       let {
-         set: mk,
- ... (53 more removed lines; see GitHub link above)
+           return GV.claimable.includes(VV) && null !== (FV = CV(VV, GV)) && void 0 !== FV ? FV : []
+         }));
+         return FV.length > 0 ? UV(FV).key : null
+       }(VV, yV.achievementClientState.getSnapshot());
+       null !== GV && (0, AV.g)(GV), fV.f.openPageOver(iV.C)
+     }
+     var ZV = FV(4489);
+     (0, LV.j)({
+       View: function(VV) {
+         let {
+           toastKey: GV,
+           card: FV,
+           showKeys: iV,
+           hide: lV
+         } = VV;
+         const {
+ ... (28 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L242-L256` → after: `L442-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L442-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L442-L480) · [Before (L242-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L242-L256)

```diff
-             className: "GameAchievementsPanelList",
-             children: [(Uk ? qk : qk.slice(0, vk)).map((kk => (0, Rk.jsx)(ik, {
-               view: kk,
-               context: Tk
-             }, kk.key))), Uk && Ck.length > 0 && (0, Rk.jsx)(Ik, {
-               secrets: Ck
-             })]
-           }), Sk && (0, Rk.jsx)(Mk.ab, {
-             className: "GameAchievementsPanelMore SmallTextLight",
-             onClick: () => {
-               gk(!Uk)
-             },
-             children: Uk ? xk("achievements:showLess") : xk("achievements:showAll", {
-               count: pk.length.toLocaleString(Hk.code)
-             })
+             className: "NotificationToastText",
+             title: null !== YV && void 0 !== YV ? YV : void 0,
+             children: [(0, DV.jsx)("div", {
+               className: "NotificationToastName",
+               children: jV
+             }), [{
+               line: eV,
+               phoneHidden: !1
+             }, {
+               line: gV,
+               phoneHidden: null !== eV
+             }].map(((VV, GV) => {
+               let {
+                 line: FV,
+                 phoneHidden: kV
+               } = VV;
+ ... (23 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L259` → after: `L483-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L483-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L483-L596) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L259)

```diff
-       })
+       },
+       isClaimable: VV => uV(VV, yV.achievementClientState.getSnapshot()),
+       show: rV
+     });
+     const WV = new class {
+       constructor(VV) {
+         this.options = VV, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
+       }
+       attach(VV) {
+         const GV = [VV.onUnlock((VV => {
+           this.push(VV)
+         })), VV.onBackfill((VV => {
+           this.pushBackfill(VV)
+         })), VV.onClaimed((VV => {
+           this.pushClaimed(VV)
+         })), VV.subscribe((() => {
+ ... (98 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L262` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L599) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L262)

```diff
-   39283: (kk, mk, Gk) => {
+   44403: (VV, GV, FV) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L264` → after: `L601-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L601-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L601-L781) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L264)

```diff
-       b: () => Qk
+       c: () => XV,
+       d: () => IV,
+       e: () => LV
+     });
+     var kV = FV(76),
+       iV = FV(44411);
+ 
+     function lV(VV) {
+       let {
+         achRarities: GV
+       } = VV;
+       return new Map(Object.entries(GV).map((VV => {
+         let [GV, {
+           achPercent: FV,
+           achTier: kV
+         }] = VV;
+ ... (165 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L267` → after: `L784-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/295.js#L784-L785) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/295.js#L267)

```diff
-   }
+   },
+   44444: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/296.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/296.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/296.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/296.js#L2)

```diff
- export const ids = [293, 296];
+ export const ids = [296];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L4-L129` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/296.js#L4) · [Before (L4-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/296.js#L4-L129)

```diff
-   44540: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Xk,
-       d: () => nk
-     });
-     Gk(44441);
-     var Qk = Gk(68),
-       hk = Gk(1291),
-       ck = Gk.n(hk),
-       xk = Gk(1424),
-       Hk = Gk(1500),
-       Jk = Gk(41908),
-       dk = Gk(44436),
-       Zk = Gk(41939),
-       jk = Gk(44543),
-       Mk = Gk(1322);
- ... (110 more removed lines; see GitHub link above)
+   39528: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L134-L162` → after: `L9-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L9-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/296.js#L9-L46) · [Before (L134-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/296.js#L134-L162)

```diff
-     var Qk = Gk(4458),
-       hk = Gk(1424),
-       ck = Gk(41939),
-       xk = Gk(1322);
- 
-     function Hk(kk) {
-       return `AchievementDifficulty-${kk}`
-     }
- 
-     function Jk(kk) {
-       let {
-         difficulty: mk,
-         labelShown: Gk = !0
-       } = kk;
-       const {
-         t: Jk
- ... (13 more removed lines; see GitHub link above)
+     var kV = FV(6291);
+ 
+     function iV() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const VV = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const GV = new BroadcastChannel(kV.k);
+         GV.postMessage({
+           stored: VV
+         }), GV.close()
+       } catch {
+         return null
+       }
+       return VV
+     }
+ 
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L166` → after: `L62-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/296.js#L62-L65) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/296.js#L166)

```diff
-   44436: (kk, mk, Gk) => {
+   55267: (VV, GV, FV) => {
+     function kV(VV) {
+       return null === VV.gameSource ? "player" : "customGame"
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L168` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/296.js#L67-L70) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/296.js#L168)

```diff
-       d: () => Hk
+       e: () => lV,
+       h: () => RV,
+       k: () => jV,
+       o: () => kV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L170-L209` → after: `L72-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L72-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/296.js#L72-L160) · [Before (L170-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/296.js#L170-L209)

```diff
-     var Qk = Gk(1291),
-       hk = Gk.n(Qk),
-       ck = Gk(1424),
-       xk = Gk(1322);
- 
-     function Hk(kk) {
-       let {
-         value: mk,
-         target: Gk,
-         compact: Qk = !1
-       } = kk;
-       const {
-         t: Hk,
-         selectedLanguage: Jk
-       } = (0, ck.F)(), dk = Hk("achievements:progress", {
-         value: mk.toLocaleString(Jk.code),
- ... (24 more removed lines; see GitHub link above)
+     const iV = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;
+ 
+     function lV(VV) {
+       return "" === VV || "string" === typeof VV && iV.test(VV)
+     }
+ 
+     function fV(VV) {
+       return "object" === typeof VV && null !== VV && ("earth" === VV.type || Object.entries(VV).every((VV => {
+         let [GV, FV] = VV;
+         return "type" === GV || lV(FV)
+       })))
+     }
+     const KV = /(?:src|image|image-set|cross-fade)\(/i,
+       yV = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
+       IV = /url\(/gi,
+       dV = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
+ ... (73 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L212-L599` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/296.js#L163) · [Before (L212-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/296.js#L212-L599)

```diff
-   54564: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       default: () => Bk
-     });
-     var Qk = Gk(68),
-       hk = Gk(439),
-       ck = Gk(19),
-       xk = Gk(1298),
-       Hk = Gk(1307),
-       Jk = Gk(44422),
-       dk = Gk(2132),
-       Zk = Gk(44426);
- 
-     function jk(kk) {
-       switch (kk.kind) {
-         case "unlock":
- ... (372 more removed lines; see GitHub link above)
+   55270: (VV, GV, FV) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L602-L603` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/296.js#L166-L167) · [Before (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/296.js#L602-L603)

```diff
-       d: () => dk,
-       e: () => nk
+       f: () => wV,
+       j: () => YV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L605-L633` → after: `L169-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L169-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/296.js#L169-L183) · [Before (L605-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/296.js#L605-L633)

```diff
-     var Qk = Gk(68),
-       hk = Gk(44422);
- 
-     function ck(kk) {
-       let {
-         achRarities: mk
-       } = kk;
-       return new Map(Object.entries(mk).map((kk => {
-         let [mk, {
-           achPercent: Gk,
-           achTier: Qk
-         }] = kk;
-         return [mk, {
-           percent: Gk,
-           tier: Qk
-         }]
- ... (13 more removed lines; see GitHub link above)
+     var kV = FV(167),
+       iV = FV(3054),
+       lV = FV(6276),
+       fV = FV(6291),
+       KV = FV(39528),
+       yV = FV(39525),
+       IV = FV(55267),
+       dV = FV(44282),
+       XV = FV(44253),
+       MV = FV(8143);
+     const LV = {
+       pack: null,
+       gameSource: null
+     };
+     class jV {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L635-L639` → after: `L185-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L185-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/296.js#L185-L210) · [Before (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/296.js#L635-L639)

```diff
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = kk, this.now = mk, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
-       }
-       get() {
-         return this.rarities
+         this.host = VV, this.ready = void 0, this.state = LV, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
+       }
+       readyWithin(VV) {
+         return Promise.race([this.ready, new Promise((GV => {
+           setTimeout(GV, VV)
+         }))])
+       }
+       current() {
+         return this.state
+       }
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
+         }
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L642` → after: `L213-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/296.js#L213-L215) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/296.js#L642)

```diff
-         return this.listeners.add(kk), () => {
+         return this.listeners.set(VV, null), this.ready.then((() => {
+           this.deliver(VV)
+         })), () => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L646-L649` → after: `L219-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L219-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/296.js#L219-L334) · [Before (L646-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/296.js#L646-L649)

```diff
-       load() {
-         const kk = this.now();
-         this.mocked || this.fetching || null !== this.fetchedAtMs && kk - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = kk, this.fetchRarities().then((kk => {
-           this.mocked || this.set(ck(kk))
+       async setPlayerPack(VV) {
+         const GV = eV(VV) ? null : VV;
+         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(GV), this.change({
+           pack: GV,
+           gameSource: null
+         }, !1);
+         const FV = await this.storePlayerPack(GV);
+         return FV && this.announce(), FV
+       }
+       async packForGame(VV, GV, FV) {
+         let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
+         await this.readyWithin(Math.max(0, (null !== FV && void 0 !== FV ? FV : performance.now() + dV.b) - performance.now()));
+         const lV = ++this.picks,
+           fV = () => this.jj || this.picks !== lV || !iV(),
+           KV = () => {
+             this.jj || this.picks !== lV || iV() || this.usePlayerPack()
+ ... (100 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L651-L717` → after: `L336-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L336-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/296.js#L336-L343) · [Before (L651-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/296.js#L651-L717)

```diff
-           console.error("Failed to load achievement rarities", kk)
-         })).finally((() => {
-           this.fetching = !1
-         })))
-       }
-       setMock(kk) {
-         this.mocked = !0, this.set(ck(kk))
-       }
-       set(kk) {
-         this.rarities = kk;
-         for (const mk of this.listeners) mk()
-       }
-     }((async () => xk.b.makeSocialApiRequest("/social/get-achievement-rarity", await Hk.userContextManager.getCurrentUserContext())));
- 
-     function jk() {
-       const [kk, mk] = (0, Qk.useState)((() => Zk.get()));
- ... (51 more removed lines; see GitHub link above)
+           GV("the custom game's texture pack didn't read: the player's own shows", VV)
+         })), VV.getItem(fV.e, !0).then((VV => {
+           this.takeStoredOwn(VV)
+         }), (VV => {
+           GV("the stored texture pack didn't read: the default pack shows", VV), this.takeStoredOwn(null)
+         }))]), this.update()
+       }
+       takeOneShot(VV) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L719-L724` → after: `L345-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L345-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/296.js#L345-L444) · [Before (L719-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/296.js#L719-L724)

```diff
-         (null === (hk = (0, Qk.j)(ck)) || void 0 === hk ? void 0 : hk.scope) === mk && Gk++
-       }
-       return Gk
-     }
- 
-     function ck(kk) {
+         null === VV || this.jj || this.changes > 0 || this.picks > 0 || ((0, IV.k)(VV.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
+           pack: VV.pack,
+           gameSource: null !== (GV = VV.source) && void 0 !== GV ? GV : ""
+         }))
+       }
+       takeStoredOwn(VV) {
+         if (this.playerPicked || this.jj) return;
+         if (this.ownChanges++, this.setOwn(gV(VV)), this.onGamePack) return;
+         const GV = {
+           pack: this.playerPack,
+           gameSource: null
+         };
+         0 === this.changes ? this.state = GV : this.change(GV, !1)
+       }
+       async update() {
+         const VV = this.playerPack,
+ ... (84 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L726-L785` → after: `L446-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L446-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/296.js#L446-L459) · [Before (L726-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/296.js#L726-L785)

```diff
-         creatorSet: mk
-       } = kk, Gk = [];
-       if (mk) {
-         const {
-           scope: ck,
-           name: xk
-         } = mk.game, Hk = mk.achievements.map((mk => {
-           const Gk = (0, Qk.g)(ck, mk.id),
-             hk = Object.hasOwn(kk.unlocks, Gk) ? kk.unlocks[Gk] : null,
-             xk = Object.hasOwn(kk.counters, Gk) ? kk.counters[Gk] : 0;
-           return {
-             key: Gk,
-             scope: ck,
-             id: mk.id,
-             title: mk.title,
-             description: mk.description,
- ... (44 more removed lines; see GitHub link above)
+         packAssets: kV
+       } = await FV.e(61).then((() => FV(66233)));
+       return kV(VV, GV)
+     }
+ 
+     function wV(VV) {
+       const GV = (0, fV.w)();
+       return null === GV ? () => {} : (GV.onmessage = GV => {
+         VV.readPlayerPack((0, KV.c)(GV.data))
+       }, () => {
+         GV.close()
+       })
+     }
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L7` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L9) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L7)

```diff
-   39375: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => hk,
-       e: () => ck
+   39537: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       packDisplayName: () => RV,
+       packModelMessage: () => eV,
+       packModelSummary: () => YV,
+       refusedPackModels: () => gV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L9` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/297.js#L11-L18) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/297.js#L9)

```diff
-     var Qk = Gk(6264);
+     var kV = FV(6201),
+       iV = FV(6206);
+     const lV = "DRACO",
+       fV = 0,
+       KV = 1,
+       yV = 0,
+       IV = 1,
+       dV = 32768;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L11-L13` → after: `L20-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L20-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/297.js#L20-L39) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/297.js#L11-L13)

```diff
-     function hk() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const kk = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+     function XV(VV) {
+       const GV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
+       let FV = 0;
+       const kV = () => {
+           if (FV >= VV.byteLength) throw new RangeError("past the stream");
+           return VV[FV++]
+         },
+         iV = () => {
+           if (FV + 4 > VV.byteLength) throw new RangeError("past the stream");
+           const kV = GV.getUint32(FV, !0);
+           return FV += 4, kV
+         },
+         XV = () => {
+           let VV = 0;
+           for (let GV = 0; GV < 35; GV += 7) {
+             const FV = kV();
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L15-L18` → after: `L41-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L41-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/297.js#L41-L91) · [Before (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/297.js#L15-L18)

```diff
-         const mk = new BroadcastChannel(Qk.m);
-         mk.postMessage({
-           stored: kk
-         }), mk.close()
+         for (let VV = 0; VV < lV.length; VV++)
+           if (kV() !== lV.charCodeAt(VV)) return null;
+         const GV = kV(),
+           MV = kV(),
+           LV = kV(),
+           jV = kV(),
+           RV = kV() | kV() << 8;
+         if (2 !== GV) return null;
+         0 !== (RV & dV) && function(VV, GV, FV) {
+           const kV = () => {
+               GV(FV())
+             },
+             iV = () => {
+               let FV = 1,
+                 iV = !0;
+               for (; FV > 0;) {
+ ... (35 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L121-L457` → after: `L157-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L157-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/297.js#L157-L161) · [Before (L121-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/297.js#L121-L457)

```diff
-       if (null === kk || "player" === mk || !ek(kk)) return kk;
-       const Gk = {
-         ...kk
-       };
-       return kk.textureOverrides && (Gk.textureOverrides = gk(kk.textureOverrides, ck, "texture")), kk.modelOverrides && (Gk.modelOverrides = gk(kk.modelOverrides, ck, "model")), kk.skyBoxes && (Gk.skyBoxes = gk(kk.skyBoxes, xk, "sky")), kk.customCss && (Gk.customCss = function(k … [truncated]
-         const mk = kk => gk(kk, (kk => "string" === typeof kk && !nk(kk)), "CSS"),
-           {
-             fontFaces: Gk,
-             classStyles: Qk
-           } = Uk(kk) ? kk : {},
-           hk = {};
-         for (const [ck, xk] of Object.entries(Uk(Qk) ? Qk : {})) hk[ck] = mk(xk);
-         return {
-           fontFaces: (Array.isArray(Gk) ? Gk : []).map(mk),
-           classStyles: hk
-         }
- ... (321 more removed lines; see GitHub link above)
+       const FV = Object.keys(GV);
+       if (0 === FV.length) return null;
+       if (1 === FV.length) return eV(VV, FV[0], GV[FV[0]]);
+       const kV = FV.map((VV => `"${VV}" ${GV[VV]}`)).join("; ");
+       return `Texture pack "${VV}": ${FV.length} models were not loaded (${kV}). The default models are used instead.`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L4-L18` → after: `L5-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/298.js#L5-L8) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/298.js#L4-L18)

```diff
-   39384: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       packDisplayName: () => Xk,
-       packModelMessage: () => Uk,
-       packModelSummary: () => lk,
-       refusedPackModels: () => gk
-     });
-     var Qk = Gk(6192),
-       hk = Gk(6199);
-     const ck = "DRACO",
-       xk = 0,
-       Hk = 1,
-       Jk = 0,
-       dk = 1,
-       Zk = 32768;
+   42732: (VV, GV, FV) => {
+     function kV() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L21-L93` → after: `L11-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L11-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/298.js#L11-L35) · [Before (L21-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/298.js#L21-L93)

```diff
-       const mk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
-       let Gk = 0;
-       const Qk = () => {
-           if (Gk >= kk.byteLength) throw new RangeError("past the stream");
-           return kk[Gk++]
-         },
-         hk = () => {
-           if (Gk + 4 > kk.byteLength) throw new RangeError("past the stream");
-           const Qk = mk.getUint32(Gk, !0);
-           return Gk += 4, Qk
-         },
-         jk = () => {
-           let kk = 0;
-           for (let mk = 0; mk < 35; mk += 7) {
-             const Gk = Qk();
-             if (kk += (127 & Gk) * 2 ** mk, 0 === (128 & Gk)) return kk
- ... (57 more removed lines; see GitHub link above)
+       return VV instanceof Uint8Array && (!kV() || !Buffer.isBuffer(VV))
+     }
+ 
+     function lV(VV) {
+       return VV instanceof ArrayBuffer
+     }
+ 
+     function fV(VV) {
+       return !!kV() && Buffer.isBuffer(VV)
+     }
+     var KV = FV(42735).b,
+       yV = FV(42740).e,
+       IV = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     GV.b = function(VV) {
+       if (!iV(VV) && !lV(VV) && !fV(VV)) throw new TypeError(IV);
+       var GV = !1,
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L98-L121` → after: `L52-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L52-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/298.js#L52-L106) · [Before (L98-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/298.js#L98-L121)

```diff
-       var Qk, hk;
-       if (null === (Qk = null === (hk = kk.extensionsUsed) || void 0 === hk ? void 0 : hk.includes("KHR_draco_mesh_compression")) || void 0 === Qk || !Qk) return null;
-       for (const Xk of null !== (ck = kk.meshes) && void 0 !== ck ? ck : []) {
-         var ck;
-         for (const Qk of Xk.primitives) {
-           var xk, Hk, Jk, dk, Zk, Mk;
-           const hk = null === (xk = Qk.extensions) || void 0 === xk ? void 0 : xk.KHR_draco_mesh_compression;
-           if ("object" !== typeof hk || null === hk) continue;
-           const ck = null === (Hk = kk.bufferViews) || void 0 === Hk ? void 0 : Hk[hk.bufferView];
-           if (null === mk || void 0 === ck) return nk;
-           const Xk = null !== (Jk = ck.byteOffset) && void 0 !== Jk ? Jk : 0,
-             Uk = jk(mk.subarray(Xk, Xk + ck.byteLength));
-           if (null === Uk && !Gk) continue;
-           const gk = null !== (dk = kk.accessors) && void 0 !== dk ? dk : [],
-             lk = null === (Zk = gk[Qk.attributes.POSITION]) || void 0 === Zk ? void 0 : Zk.count,
-             pk = void 0 === Qk.indices ? 0 : null === (Mk = gk[Qk.indices]) || void 0 === Mk ? void 0 : Mk.count;
- ... (8 more removed lines; see GitHub link above)
+       return VV[GV] === VV[FV] && VV[GV + 1] === VV[FV + 1] && VV[GV + 2] === VV[FV + 2] && VV[GV + 3] === VV[FV + 3]
+     }
+ 
+     function fV(VV, GV, FV, kV, iV) {
+       return FV <= 60 ? (kV[iV] = FV - 1 << 2, iV += 1) : FV < 256 ? (kV[iV] = 240, kV[iV + 1] = FV - 1, iV += 2) : (kV[iV] = 244, kV[iV + 1] = FV - 1 & 255, kV[iV + 2] = FV - 1 >>> 8, iV += 3),
+         function(VV, GV, FV, kV, iV) {
+           var lV;
+           for (lV = 0; lV < iV; lV++) FV[kV + lV] = VV[GV + lV]
+         }(VV, GV, kV, iV, FV), iV + FV
+     }
+ 
+     function KV(VV, GV, FV, kV) {
+       return kV < 12 && FV < 2048 ? (VV[GV] = 1 + (kV - 4 << 2) + (FV >>> 8 << 5), VV[GV + 1] = 255 & FV, GV + 2) : (VV[GV] = 2 + (kV - 1 << 2), VV[GV + 1] = 255 & FV, VV[GV + 2] = FV >>> 8, GV + 3)
+     }
+ 
+     function yV(VV, GV, FV, kV) {
+ ... (39 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L125` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/298.js#L133) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/298.js#L125)

```diff
-       return null !== (mk = kk.name) && void 0 !== mk ? mk : kk.fromFolderName || kk.id
+       for (lV = 0; lV < iV; lV++) FV[kV + lV] = VV[GV + lV]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L128-L129` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/298.js#L136-L138) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/298.js#L128-L129)

```diff
-     function Uk(kk, mk, Gk) {
-       return `Texture pack "${kk}": model "${mk}" was not loaded because it ${Gk}. The default model is used instead.`
+     function iV(VV, GV, FV, kV) {
+       var iV;
+       for (iV = 0; iV < kV; iV++) VV[GV + iV] = VV[GV - FV + iV]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L132-L137` → after: `L141-L1356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L141-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/298.js#L141-L1356) · [Before (L132-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/298.js#L132-L137)

```diff
-     function gk(kk, mk, Gk) {
-       let {
-         strictDraco: ck = !1
-       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const xk = {};
-       for (const [Hk, Jk] of Object.entries(mk)) {
+     function lV(VV) {
+       this.array = VV, this.pos = 0
+     }
+     lV.prototype.readUncompressedLength = function() {
+       for (var VV, GV, FV = 0, kV = 0; kV < 32 && this.pos < this.array.length;) {
+         if (VV = this.array[this.pos], this.pos += 1, (GV = 127 & VV) << kV >>> kV !== GV) return -1;
+         if (FV |= GV << kV, VV < 128) return FV;
+         kV += 7
+       }
+       return -1
+     }, lV.prototype.uncompressToBuffer = function(VV) {
+       for (var GV, lV, fV, KV, yV = this.array, IV = yV.length, dV = this.pos, XV = 0; dV < yV.length;)
+         if (GV = yV[dV], dV += 1, 0 === (3 & GV)) {
+           if ((lV = 1 + (GV >>> 2)) > 60) {
+             if (dV + 3 >= IV) return !1;
+             fV = lV - 60, lV = 1 + ((lV = yV[dV] + (yV[dV + 1] << 8) + (yV[dV + 2] << 16) + (yV[dV + 3] << 24)) & FV[fV]), dV += fV
+ ... (1200 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L139-L146` → after: `L1358-L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1358-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/298.js#L1358-L1386) · [Before (L139-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/298.js#L139-L146)

```diff
-         if (Jk.startsWith("data:")) try {
-           const kk = new Uint8Array((0, hk.n)(Jk));
-           if (mk = (0, Qk.b)(kk), null === mk) {
-             const {
-               json: Gk,
-               bin: Qk
-             } = (0, hk.r)(kk);
-             mk = Mk(Gk, Qk, ck)
+         return kV = 0 === FV ? 1 : 1 === FV || 2 === FV ? 2 : 63 & VV[1], {
+           durationInSamples: nV[GV] * kV
+         }
+       },
+       sV = VV => {
+         if (VV.length < 7) throw new Error("Setup header is too short.");
+         if (5 !== VV[0]) throw new Error("Wrong packet type in Setup header.");
+         if ("vorbis" !== String.fromCharCode(...VV.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
+         const GV = VV.length,
+           FV = new Uint8Array(GV);
+         for (let dV = 0; dV < GV; dV++) FV[dV] = VV[GV - 1 - dV];
+         const kV = new dV.c(FV);
+         let iV = 0;
+         for (; kV.getBitsLeft() > 97;)
+           if (1 === kV.readBits(1)) {
+             iV = kV.pos;
+ ... (13 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L148-L151` → after: `L1388-L2681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L1388-L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/298.js#L1388-L2681) · [Before (L148-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/298.js#L148-L151)

```diff
-         } catch {
-           mk = "is not a binary glTF 2.0 file"
-         } else mk = "loads data from outside the file";
-         mk && (xk[Hk] = mk, Gk && console.warn(Uk(kk, Hk, mk)))
+           if (kV.skipBits(1), lV++, lV > 64) break;
+           kV.clone().readBits(6) + 1 === lV && (fV = !0, KV = lV)
+         }
+         if (!fV) throw new Error("Invalid Setup header: mode header not found.");
+         if (KV > 63) throw new Error(`Unsupported mode count: ${KV}.`);
+         const yV = KV;
+         kV.pos = 0, kV.skipBits(iV);
+         const IV = Array(yV).fill(0);
+         for (let dV = yV - 1; dV >= 0; dV--) kV.skipBits(40), IV[dV] = kV.readBits(1);
+         return {
+           modeBlockflags: IV
+         }
+       },
+       NV = (VV, GV, FV) => {
+         switch (VV) {
+           case "avc":
+ ... (1278 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L155-L161` → after: `L2684-L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR2684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L2684-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/298.js#L2684-L8303) · [Before (L155-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/298.js#L155-L161)

```diff
- 
-     function lk(kk, mk) {
-       const Gk = Object.keys(mk);
-       if (0 === Gk.length) return null;
-       if (1 === Gk.length) return Uk(kk, Gk[0], mk[Gk[0]]);
-       const Qk = Gk.map((kk => `"${kk}" ${mk[kk]}`)).join("; ");
-       return `Texture pack "${kk}": ${Gk.length} models were not loaded (${Qk}). The default models are used instead.`
+     const LV = {
+         "very-low": 0,
+         low: .25,
+         medium: .5,
+         high: .75,
+         "very-high": 1
+       },
+       jV = {
+         avc: {
+           min: 0,
+           max: 51,
+           worst: 41,
+           best: 16
+         },
+         hevc: {
+           min: 0,
+ ... (5604 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5-L139` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/299.js#L4-L9) · [Before (L5-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/299.js#L5-L139)

```diff
-   42779: (kk, mk, Gk) => {
-     function Qk() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
- 
-     function hk(kk) {
-       return kk instanceof Uint8Array && (!Qk() || !Buffer.isBuffer(kk))
-     }
- 
-     function ck(kk) {
-       return kk instanceof ArrayBuffer
-     }
- 
-     function xk(kk) {
-       return !!Qk() && Buffer.isBuffer(kk)
-     }
- ... (119 more removed lines; see GitHub link above)
+   43863: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => lV
+     });
+     var kV = FV(41449),
+       iV = FV.n(kV);
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L141-L142` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/299.js#L11-L12) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/299.js#L141-L142)

```diff
-     function ck(kk) {
-       this.array = kk, this.pos = 0
+     function lV() {
+       return iV()('/*! For license information please see replayMoments.worker.e50118d7.worker.js.LICENSE.txt */\n(()=>{var VV={9:(VV,GV,FV)=>{var kV=FV(13),iV=FV(34);VV.exports={Protocol:kV.Service,assemble:kV.assembleProtocol},iV.copyOwnProperties(kV,VV.exports)},13:(VV,GV,FV)= … [truncated]
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L178` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/299.js#L15) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/299.js#L178)

```diff
-   41397: kk => {
+   41449: VV => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/300.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/300.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/300.js#L4)

```diff
-   43902: (kk, mk, Gk) => {
+   41451: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/300.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/300.js#L6)

```diff
-       default: () => ck
+       CAPPED_COUNTS_VISIT_CAP: () => lV,
+       reportCappedWasmFailure: () => yV,
+       reportUncappedWasmFailure: () => KV,
+       reportWasmCrash: () => iV,
+       reportWasmFailure: () => fV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L8-L9` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/300.js#L12) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/300.js#L8-L9)

```diff
-     var Qk = Gk(41397),
-       hk = Gk.n(Qk);
+     var kV = FV(2461);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L11-L12` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/300.js#L14-L15) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/300.js#L11-L12)

```diff
-     function ck() {
-       return hk()('/*! For license information please see replayMoments.worker.cd4a90c6.worker.js.LICENSE.txt */\n(()=>{var kk={8:(kk,mk,Gk)=>{var Qk=Gk(12),hk=Gk(28);kk.exports={Protocol:Qk.Service,assemble:Qk.assembleProtocol},hk.copyOwnProperties(Qk,kk.exports)},12:(kk,mk,Gk)= … [truncated]
+     function iV(VV) {
+       (0, kV.reportClientError)("wasm_load", VV.message, VV.code)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L14-L36` → after: `L17-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L17-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/300.js#L17-L34) · [Before (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/300.js#L14-L36)

```diff
-   },
-   41397: kk => {
-     kk.exports = function(kk, mk, Gk, Qk) {
-       var hk = self || window;
-       try {
-         try {
-           var ck;
-           try {
-             ck = new hk.Blob([kk])
-           } catch (dk) {
-             (ck = new(hk.BlobBuilder || hk.WebKitBlobBuilder || hk.MozBlobBuilder || hk.MSBlobBuilder)).append(kk), ck = ck.getBlob()
-           }
-           var xk = hk.URL || hk.webkitURL,
-             Hk = xk.createObjectURL(ck),
-             Jk = new hk[mk](Hk, Gk);
-           return xk.revokeObjectURL(Hk), Jk
- ... (7 more removed lines; see GitHub link above)
+     const lV = kV.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function fV(VV, GV, FV, iV) {
+       (0, kV.reportClientError)(VV, GV, FV, !1, kV.MAX_ERRORS_PER_VISIT, {
+         context: iV
+       })
+     }
+ 
+     function KV(VV, GV, FV, iV) {
+       (0, kV.reportClientError)(VV, GV, FV, !1, 1 / 0, {
+         context: iV
+       })
+     }
+ 
+     function yV(VV, GV, FV, iV) {
+       (0, kV.reportClientError)(VV, GV, FV, !1, lV, {
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L21` → after: `L4-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L4-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L358) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L21)

```diff
-   41403: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       CAPPED_COUNTS_VISIT_CAP: () => ck,
-       reportCappedWasmFailure: () => Jk,
-       reportUncappedWasmFailure: () => Hk,
-       reportWasmCrash: () => hk,
-       reportWasmFailure: () => xk
-     });
-     var Qk = Gk(2349);
- 
-     function hk(kk) {
-       (0, Qk.reportClientError)("wasm_load", kk.message, kk.code)
-     }
-     const ck = Qk.MAX_ERRORS_PER_VISIT - 4;
- 
-     function xk(kk, mk, Gk, hk) {
- ... (2 more removed lines; see GitHub link above)
+   44330: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => lV,
+       f: () => fV
+     });
+     var kV = FV(2657);
+     let iV = !1;
+ 
+     function lV() {
+       iV = !0
+     }
+ 
+     function fV() {
+       iV && (iV = !1, (0, kV.c)())
+     }
+   },
+ ... (339 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L23-L27` → after: `L360-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L360-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/301.js#L360-L380) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/301.js#L23-L27)

```diff
-     }
- 
-     function Hk(kk, mk, Gk, hk) {
-       (0, Qk.reportClientError)(kk, mk, Gk, !1, 1 / 0, {
-         context: hk
+     })), (0, KV.o)(lV.L, (VV => {
+       const GV = (0, fV.h)(lV.L, VV);
+       if (void 0 !== GV) {
+         for (const {
+             yi: VV,
+             Ii: FV,
+             di: kV
+           }
+           of GV) IV[VV] = {
+           ...IV[VV],
+           [FV]: kV
+         };
+         LV({
+           kind: "cosmetics",
+           updates: GV
+         })
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L29-L33` → after: `L382-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L382-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/301.js#L382-L385) · [Before (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/301.js#L29-L33)

```diff
-     }
- 
-     function Jk(kk, mk, Gk, hk) {
-       (0, Qk.reportClientError)(kk, mk, Gk, !1, ck, {
-         context: hk
+     })), (0, KV.l)((() => {
+       yV.clear(), LV({
+         kind: "reset",
+         resume: !0
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L13` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L8) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L13)

```diff
-   44355: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => ck,
-       g: () => xk
-     });
-     var Qk = Gk(2586);
-     let hk = !1;
- 
-     function ck() {
-       hk = !0
+   41535: (VV, GV, FV) => {
+     function kV(VV, GV, FV) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(VV, GV).getContext("2d", FV);
+       const kV = document.createElement("canvas");
+       return kV.width = VV, kV.height = GV, kV.getContext("2d", FV)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L16-L17` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L11-L12) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L16-L17)

```diff
-     function xk() {
-       hk && (hk = !1, (0, Qk.b)())
+     function iV(VV, GV) {
+       return VV.getContext("2d", GV)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L20` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L19) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L20)

```diff
-   42099: (kk, mk, Gk) => {
+   41796: (VV, GV, FV) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L22-L24` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L21) · [Before (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L22-L24)

```diff
-       d: () => ck,
-       g: () => xk,
-       i: () => Hk
+       c: () => KV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L26-L31` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L23-L26) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L26-L31)

```diff
-     let Qk = !1;
-     const hk = [];
- 
-     function ck() {
-       return Qk
-     }
+     const kV = 1 << 20,
+       iV = 1 << 21,
+       lV = 1024,
+       fV = 2048;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L33-L41` → after: `L28-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L28-L32) · [Before (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L33-L41)

```diff
-     function xk(kk) {
-       if (Qk === kk) return !1;
-       Qk = kk;
-       for (const mk of hk) mk();
-       return !0
-     }
- 
-     function Hk(kk) {
-       hk.push(kk)
+     function KV(VV, GV, FV) {
+       const KV = VV + kV,
+         yV = GV + lV,
+         IV = FV + kV;
+       return KV < 0 || KV >= iV || IV < 0 || IV >= iV || yV < 0 || yV >= fV ? -1 : (KV * iV + IV) * fV + yV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L44` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L35) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L44)

```diff
-   44352: (kk, mk, Gk) => {
+   41788: (VV, GV, FV) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L46-L48` → after: `L37-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L37-L44) · [Before (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L46-L48)

```diff
-       c: () => xk,
-       d: () => ck,
-       g: () => Hk
+       e: () => kV,
+       h: () => fV,
+       j: () => iV,
+       l: () => lV,
+       o: () => dV,
+       r: () => IV,
+       t: () => yV,
+       u: () => KV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L50-L65` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L46-L47) · [Before (L50-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L50-L65)

```diff
-     var Qk = Gk(43969),
-       hk = Gk(41787);
-     new Set(Object.keys({
-       glCalls: !0,
-       glDraws: !0,
-       glBufferBinds: !0,
-       glRangeBinds: !0,
-       glAttributes: !0,
-       glUniforms: !0,
-       glBufferWrites: !0,
-       glBufferBytes: !0,
-       glTextureUploads: !0,
-       glTextureBytes: !0,
-       glPrograms: !0,
-       glTextureBinds: !0
-     }));
+     FV(5841);
+     FV(41796);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L67-L98` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L49) · [Before (L67-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L67-L98)

```diff
-     function ck(kk) {
-       if (kk.queries.drawCensus() < Qk.Eb.BYTES) return null;
-       const mk = kk.memoryData(kk.scratch(), Qk.Eb.BYTES, 4, "the draw census");
-       return null === mk ? null : {
-         terrainOpaque: Qk.Eb.terrainOpaque(mk, 0),
-         terrainTransparent: Qk.Eb.terrainTransparent(mk, 0),
-         terrainPack: Qk.Eb.terrainPack(mk, 0),
-         earthSky: Qk.Eb.earthSky(mk, 0),
-         skyMeshes: Qk.Eb.skyMeshes(mk, 0),
-         regular: Qk.Eb.regular(mk, 0),
-         thin: Qk.Eb.thin(mk, 0),
-         line: Qk.Eb.line(mk, 0),
-         text: Qk.Eb.text(mk, 0),
-         particles: Qk.Eb.particles(mk, 0),
-         terrainParts: Qk.Eb.terrainParts(mk, 0),
-         terrainCompiling: Qk.Eb.terrainCompiling(mk, 0),
- ... (16 more removed lines; see GitHub link above)
+     function kV(VV) {}
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L100-L113` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L51) · [Before (L100-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L100-L113)

```diff
-     function xk(kk) {
-       const {
-         terrainOpaque: mk,
-         terrainTransparent: Gk,
-         earthSky: Qk,
-         skyMeshes: hk,
-         regular: ck,
-         thin: xk,
-         line: Hk,
-         text: Jk,
-         particles: dk
-       } = kk;
-       return mk + Gk + Qk + hk + ck + xk + Hk + Jk + dk
-     }
+     function iV(VV) {}
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L115-L149` → after: `L53-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L53-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L53-L63) · [Before (L115-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L115-L149)

```diff
-     function Hk() {
-       const kk = (0, hk.i)();
-       return !0 === (null === kk || void 0 === kk ? void 0 : kk.isCoreRunning) ? function(kk) {
-         const mk = ck(kk);
-         if (null === mk) return [];
-         const {
-           terrainOpaque: Gk,
-           terrainTransparent: Qk,
-           terrainPack: hk,
-           earthSky: Hk,
-           skyMeshes: Jk,
-           regular: dk,
-           thin: Zk,
-           line: jk,
-           text: Mk,
-           particles: nk
- ... (19 more removed lines; see GitHub link above)
+     function lV(VV) {}
+ 
+     function fV(VV) {}
+ 
+     function KV(VV) {}
+ 
+     function yV(VV, GV, FV) {}
+ 
+     function IV(VV) {}
+ 
+     function dV(VV) {}
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L151` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L65) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L151)

```diff
-   44323: (kk, mk, Gk) => {
+   41773: (VV, GV, FV) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L153-L155` → after: `L67-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L67-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L67-L83) · [Before (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L153-L155)

```diff
-       d: () => Xk,
-       h: () => nk,
-       j: () => ek
+       b: () => OV,
+       e: () => eV,
+       g: () => bV,
+       k: () => BV,
+       o: () => sV,
+       q: () => CV,
+       r: () => UV,
+       v: () => oV,
+       z: () => YV,
+       A: () => wV,
+       C: () => aV,
+       D: () => PV,
+       G: () => AV,
+       J: () => ZV,
+       K: () => zV,
+       N: () => JV,
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L157-L165` → after: `L85-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L85-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L85-L183) · [Before (L157-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L157-L165)

```diff
-     var Qk = Gk(2590),
-       hk = Gk(12781),
-       ck = Gk(1544),
-       xk = Gk(41787),
-       Hk = Gk(43995),
-       Jk = Gk(44002),
-       dk = Gk(44010);
-     const Zk = new ck.e;
-     let jk = !1;
+     var kV = FV(7861),
+       iV = FV(41782),
+       lV = (FV(41788), FV(15));
+     class fV {
+       constructor(VV, GV) {
+         this.memory = VV, this.access = GV, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new lV.p(0), this.f32 = new lV.i(0), this.u8 = new lV.e(0), this.dataView = new lV.l(new ArrayBuffer(0)), this.refresh()
+       }
+       refresh() {
+         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, lV.S)(this.memory()), this.u32 = new lV.p(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new lV.i(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new lV.e(this.buffer,  … [truncated]
+       }
+       ensureViews() {
+         (0, lV.S)(this.memory()) !== this.buffer && this.refresh()
+       }
+       get view() {
+         return this.ensureViews(), this.dataView
+       }
+ ... (83 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L168-L169` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L186-L189) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L168-L169)

```diff
-       const mk = (0, xk.i)();
-       return null !== mk && +kk === mk.api.localId
+       if (0 === VV) return KV;
+       const GV = new lV.e(kV.hc);
+       for (let FV = 0; FV < kV.hc; FV++) GV[FV] = VV >>> 8 * FV & 255;
+       return GV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L171-L182` → after: `L191-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L191-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L191-L208) · [Before (L171-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L171-L182)

```diff
- 
-     function nk() {
-       jk || (jk = !0, (0, dk.p)(Hk.m, (kk => {
-         var mk, Gk;
-         const Qk = (0, Jk.d)(Hk.m, kk);
-         if (!(0, Jk.b)(Qk)) return;
-         const ck = Qk;
-         (0, hk.e)(ck.Lk, Mk) && ek(ck.ik, {
-           icon: ck.Tk,
-           level: ck.Sk,
-           displayName: null !== (mk = ck.Ik) && void 0 !== mk ? mk : null,
-           durationMs: null !== (Gk = ck.vk) && void 0 !== Gk ? Gk : null
+     class IV {
+       constructor(VV, GV) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new fV(GV, {
+           ptr: () => VV.vL(),
+           capacity: () => VV.E_(),
+           reserve: GV => VV.VVV(GV)
+         }), this.net = new fV(GV, {
+           ptr: () => VV.Q_(),
+           capacity: () => VV.h_(),
+           reserve: GV => VV.GVV(GV)
+         }), this.worker = new fV(GV, {
+           ptr: () => VV.JVV(),
+           capacity: () => VV.UVV(),
+           reserve: GV => VV.FVV(GV)
+         }), this.cmd = new fV(GV, {
+           ptr: () => VV.B5(),
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L184-L193` → after: `L210-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L210-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L210-L213) · [Before (L184-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L184-L193)

```diff
-       })), (0, dk.p)(Hk.O, (kk => {
-         const mk = (0, Jk.d)(Hk.O, kk);
-         if (!(0, Jk.b)(mk)) return;
-         const Gk = mk;
-         (0, hk.e)(Gk.Lk, Mk) && Qk.e.remove(Gk.ik)
-       })), (0, dk.h)((() => {
-         Qk.e.clear()
-       })), (0, hk.m)((() => {
-         Qk.e.clear()
-       })))
+       }
+       reset(VV, GV, FV) {
+         this.input.consume(VV), this.worker.consume(GV), this.cmd.consume(FV)
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L197-L198` → after: `L241-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L241-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L241-L252) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L197-L198)

```diff
-       Qk.e.update(kk, mk), Zk.forEach((mk => {
-         mk(kk)
+       VV.forEachWorkerOut(((FV, iV, lV) => {
+         if ((0, kV.ue)(FV)) try {
+           var fV;
+           null === (fV = GV.worldgen) || void 0 === fV || fV.take(FV, lV)
+         } catch (yV) {
+           VV.crash(AV, yV)
+         } else try {
+           var KV;
+           null === (KV = GV.mesh) || void 0 === KV || KV.take(FV, iV, lV)
+         } catch (yV) {
+           VV.crash(UV, yV)
+         }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L201-L203` → after: `L255-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L255-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L255-L263) · [Before (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L201-L203)

```diff
-     const Xk = {
-       localEffectUpdated: {
-         watch: kk => Zk.add(kk)
+     const EV = 1048576;
+ 
+     function uV(VV, GV) {
+       let FV = !1;
+       const kV = () => {
+         FV = !1, GV()
+       };
+       return () => {
+         !FV && VV.cursor >= EV && (FV = !0, queueMicrotask(kV))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L206-L217` → after: `L266-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L266-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L266-L283) · [Before (L206-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L206-L217)

```diff
-   },
-   44330: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Zk
-     });
-     var Qk = Gk(7791),
-       hk = Gk(7786),
-       ck = Gk(44004),
-       xk = Gk(44010);
-     const Hk = new Set(Qk.X),
-       Jk = Qk.X.map((kk => (new TextEncoder).encode(kk))),
-       dk = new Map;
+     const rV = new Set([gV, YV, AV, UV]);
+ 
+     function ZV(VV) {
+       return DV.has(VV.site) ? VV.error instanceof WebAssembly.RuntimeError || (0, iV.m)(VV.error) : !rV.has(VV.site) && VV.error instanceof Error
+     }
+     const WV = "events",
+       vV = [],
+       SV = "debugLog",
+       PV = "terrainTextures",
+       HV = "setShaderPack",
+       nV = "sunShadowTextures",
+       xV = "joinWarm",
+       sV = {
+         Home: 0,
+         Play: 1,
+         Joined: 2
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L220-L228` → after: `L286-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L286-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L286-L326) · [Before (L220-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L220-L228)

```diff
-       var Gk;
-       return null === (Gk = dk.get(kk)) || void 0 === Gk ? void 0 : Gk[mk]
-     }(0, xk.p)(Qk.rc.NewOtherEntitySettings, (kk => {
-       kk.payloadKind === hk.Dc.Msgpack && Jk.some((mk => function(kk, mk) {
-         const Gk = mk[0];
-         for (let Qk = kk.indexOf(Gk); - 1 !== Qk && Qk + mk.length <= kk.length; Qk = kk.indexOf(Gk, Qk + 1)) {
-           let Gk = 1;
-           for (; Gk < mk.length && kk[Qk + Gk] === mk[Gk];) Gk++;
-           if (Gk === mk.length) return !0
+       const {
+         site: FV,
+         error: iV,
+         header: lV
+       } = VV, fV = lV ? (0, kV.pe)(lV.lastError) : "noFrame", KV = `CORE-${FV===gV?fV:FV}`, yV = null === iV || void 0 === iV ? "" : ` ${(0,XV.f)(iV)}`, IV = {
+         site: FV,
+         wasmBuild: GV.wasm,
+         clientVersion: GV.client
+       };
+       return lV && (IV.status = String(lV.status), IV.lastError = fV, IV.lastErrorCode = String(lV.lastError), IV.lastErrorDetail = String(lV.lastErrorDetail), IV.errorCount = String(lV.errorCount), IV.frameIndex = String(lV.frameIndex), IV.tickIndex = String(lV.tickIndex)), {
+         code: KV,
+         message: `core ${FV}, last error ${fV};${yV}`,
+         details: IV
+       }
+     }
+     class bV {
+ ... (25 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L230-L239` → after: `L328-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L328-L334) · [Before (L230-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L230-L239)

```diff
-         return !1
-       }(kk.payload, mk))) && function(kk) {
-         if (null === kk || "object" !== typeof kk || null === kk.settings || "object" !== typeof kk.settings) return;
-         const mk = String(kk.eId),
-           Gk = kk.settings;
-         let Qk = dk.get(mk);
-         for (const hk in Gk) {
-           if (!Hk.has(hk)) continue;
-           const kk = Gk[hk];
-           null === kk || void 0 === kk ? Qk && delete Qk[hk] : (Qk ??= {}, Qk[hk] = kk)
+       }
+       renderMid(VV) {
+         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return kV.$b.Refused;
+         try {
+           return this.core.zL(VV, this.rings.input.cursor)
+         } catch (GV) {
+           return this.crash(eV, GV), kV.$b.Refused
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L241-L280` → after: `L336-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L336-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L336-L480) · [Before (L241-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L241-L280)

```diff
-         Qk && dk.set(mk, Qk)
-       }((0, ck.e)(kk.payload))
-     })), (0, xk.h)((() => {
-       dk.clear()
-     }))
-   },
-   44317: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Mk,
-       h: () => Jk,
-       i: () => Zk
-     });
-     var Qk = Gk(2581),
-       hk = Gk(1544),
-       ck = Gk(43995),
-       xk = Gk(44002),
- ... (24 more removed lines; see GitHub link above)
+       }
+       midRefusal(VV) {
+         if (this.stopped || this.drawsHeld || void 0 === this.core.b_) return RV;
+         try {
+           return this.core.b_(VV)
+         } catch (GV) {
+           return this.crash(eV, GV), RV
+         }
+       }
+       get isStopped() {
+         return this.stopped
+       }
+       frame(VV, GV) {
+         var FV;
+         let lV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.stopped) return !1;
+ ... (129 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L283-L284` → after: `L495-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L495-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L495-L622) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L283-L284)

```diff
-         for (const Qk of kk.NQ) {
-           const kk = this.members.get(Qk);
+       }
+       setEnvPrefs(VV) {
+         this.unsentEnvPrefs = {
+           ...VV
+         }
+       }
+       setLookPrefs(VV) {
+         this.unsentLookPrefs = {
+           ...VV
+         }
+       }
+       queueOptions(VV, GV) {
+         return !this.isStopped && (GV.byteLength > kV.mc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
+           aux: VV,
+           payload: GV
+         }), !0))
+ ... (112 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L286-L289` → after: `L624-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L624-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L624-L756) · [Before (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L286-L289)

```diff
-           if (kk) this.members.delete(Qk), mk.removed.push({
-             playerId: Qk,
-             name: null !== (Gk = kk.name) && void 0 !== Gk ? Gk : void 0
-           })
+           null === (fV = lV.tVV) || void 0 === fV || fV.call(lV, VV, GV, FV, kV, iV)
+         }))
+       }
+       takeSunShadowWarnings() {
+         return this.callCore(nV, [], (VV => {
+           var GV, FV;
+           return null !== (GV = null === (FV = VV.mVV) || void 0 === FV ? void 0 : FV.call(VV)) && void 0 !== GV ? GV : []
+         }))
+       }
+       sunShadowsHeld() {
+         return this.callCore(nV, null, (VV => {
+           var GV, FV;
+           return null !== (GV = null === (FV = VV.aVV) || void 0 === FV ? void 0 : FV.call(VV)) && void 0 !== GV ? GV : null
+         }))
+       }
+       shaderPackSpotFrames() {
+ ... (117 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L293-L294` → after: `L760-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L760-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L760-L775) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L293-L294)

```diff
-       has(kk) {
-         return this.members.has(kk)
+       takeSends(VV) {
+         this.atSendsStop = !0;
+         try {
+           VV()
+         } catch (GV) {
+           this.crashOn(mV, GV)
+         } finally {
+           this.atSendsStop = !1
+         }
+         return !this.stopped
+       }
+       forEachNetOut(VV) {
+         this.forEachOut(tV, "net-out", kV.Bb.NetOutPtr, kV.Bb.NetOutLen, kV.ic, 0, ((GV, FV, iV, lV) => {
+           const fV = (0, kV.Ce)(FV);
+           fV === kV.jc.Frame ? VV((0, kV.ye)(FV), iV) : this.crash(tV, `net-out record at ${lV} is kind ${fV}, not a frame`)
+         }))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L296-L297` → after: `L777-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L777-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L777-L782) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L296-L297)

```diff
-       ids() {
-         return [...this.members.keys()]
+       forEachWorkerOut(VV) {
+         this.forEachOut(qV, "worker-out", kV.Bb.WorkerOutPtr, kV.Bb.WorkerOutLen, kV.Rd, 4, ((GV, FV, iV, lV) => {
+           const fV = 255 & GV,
+             KV = fV === kV.de.Init ? this.initOf(iV, lV) : iV;
+           null !== KV && VV(fV, GV >>> 8 & 16777215, KV)
+         }))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L299` → after: `L784-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L784-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L784-L855) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L299)

```diff
-       getName(kk) {
+       initOf(VV, GV) {
+         const FV = this.memory().buffer;
+         if (VV.byteLength !== kV.Fb) return this.crash(qV, `worker-out Init record at ${GV} is ${VV.byteLength} bytes, not a view`), null;
+         const iV = new DataView(VV.buffer, VV.byteOffset, kV.Fb),
+           lV = iV.getUint32(0, !0),
+           fV = iV.getUint32(4, !0);
+         return lV + fV > FV.byteLength ? (this.crash(qV, `worker-out Init record at ${GV} names ${fV} bytes at ${lV} outside ${FV.byteLength} bytes of memory`), null) : new Uint8Array(FV, lV, fV)
+       }
+       forEachOut(VV, GV, FV, iV, lV, fV, KV) {
+         if (!this.headerReadable()) return;
+         const yV = this.headerView(),
+           IV = yV[FV],
+           dV = yV[iV];
+         if (0 === dV) return;
+         const XV = this.memory().buffer;
+         if (IV % 4 !== 0 || IV + dV > XV.byteLength) return void this.crash(VV, `${GV} of ${dV} bytes at ${IV} outside ${XV.byteLength} bytes of memory`);
+ ... (56 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L301` → after: `L857-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L857-L858) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L301)

```diff
-         return null !== (mk = null === (Gk = this.members.get(kk)) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : void 0
+         const FV = null !== (VV = null === (GV = this.loadCountWords()) || void 0 === GV ? void 0 : GV[kV.Wb.ViewQueuedPrograms]) && void 0 !== VV ? VV : 0;
+         return 0 === FV ? null : FV - 1
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L303-L305` → after: `L860-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L860-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L860-L862) · [Before (L303-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L303-L305)

```diff
-       getSettings(kk) {
-         var mk;
-         return null === (mk = this.members.get(kk)) || void 0 === mk ? void 0 : mk.settings
+       readFirstViewWait(VV, GV) {
+         const FV = this.loadCountWords();
+         return null === FV ? null : [FV[kV.Wb.FirstViewLinkMs], FV[kV.Wb.FirstViewTerrainMs], FV[kV.Wb.FirstViewHeldMs], FV[kV.Wb.FirstViewOtherMs], FV[kV.Wb.FirstViewGaps], FV[kV.Wb.FirstViewGapMs], VV, GV]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L307-L309` → after: `L864-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L864-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L864-L869) · [Before (L307-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L307-L309)

```diff
-       getSetting(kk, mk) {
-         var Gk;
-         return null === (Gk = this.members.get(kk)) || void 0 === Gk ? void 0 : Gk.settings[mk]
+       loadCountWords() {
+         if (this.stopped || null === this.lastHeader) return null;
+         const VV = this.core.bL();
+         if (0 === VV) return null;
+         const GV = this.memory().buffer;
+         return GV !== this.loadCountsBuffer && (this.loadCountsBuffer = GV, this.loadCounts = new Uint32Array(GV, VV, kV.Tb)), this.loadCounts
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L311-L312` → after: `L871-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L871-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L871-L873) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L311-L312)

```diff
-       clear() {
-         this.members.clear()
+       headerView() {
+         const VV = this.memory().buffer;
+         return VV !== this.headerBuffer && (this.headerBuffer = VV, this.header = new Uint32Array(VV, this.core.J_(), kV.xb)), this.header
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L389` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L877) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L389)

```diff
-   44346: (kk, mk, Gk) => {
+   41802: (VV, GV, FV) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L391-L394` → after: `L879-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L879-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L879-L880) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L391-L394)

```diff
-       d: () => Tk,
-       f: () => Uk,
-       g: () => Dk,
-       h: () => ak
+       c: () => fV,
+       g: () => lV
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L396-L406` → after: `L882-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L882-L883) · [Before (L396-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L396-L406)

```diff
-     var Qk = Gk(1494),
-       hk = Gk(732),
-       ck = Gk(110),
-       xk = Gk(7791),
-       Hk = Gk(43969),
-       Jk = Gk(43988),
-       dk = Gk(41787),
-       Zk = Gk(44330),
-       jk = Gk(44317),
-       Mk = Gk(44002),
-       nk = Gk(44010);
+     var kV = FV(7670);
+     let iV = null;
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L409-L425` → after: `L886-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L886-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L886-L892) · [Before (L409-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L409-L425)

```diff
-       let {
-         deadEId: mk,
-         killerEId: Gk,
-         killerLifeformType: Qk,
-         withItem: hk,
-         killstreak: ck
-       } = kk;
-       return {
-         killer: qk({
-           eId: Gk,
-           lifeformType: Qk
-         }),
-         victim: qk({
-           eId: mk
-         }),
-         withItem: hk,
- ... (1 more removed lines; see GitHub link above)
+       iV = {
+         scanned: !1
+       };
+       try {
+         return VV()
+       } finally {
+         iV = null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L429-L440` → after: `L896-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L896-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L896-L900) · [Before (L429-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L429-L440)

```diff
-     function Xk(kk) {
-       let {
-         killer: mk,
-         victim: Gk,
-         withItem: Qk
-       } = kk;
-       return {
-         killer: qk(mk),
-         victim: qk(Gk),
-         withItem: Qk,
-         killstreak: 0
-       }
+     function fV() {
+       const VV = iV;
+       if (null === VV) return (0, kV.d)();
+       const GV = (0, kV.d)(!VV.scanned);
+       return VV.scanned = !0, GV
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L442-L444` → after: `L902-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L902-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L902-L910) · [Before (L442-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L442-L444)

```diff
- 
-     function Uk(kk) {
-       Lk && Ik((() => "killed" === kk.kind ? ek(kk.body) : Xk(kk.body)))
+   },
+   41919: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => kV
+     });
+     const kV = {
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L446-L447` → after: `L912-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L912-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L912-L920) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L446-L447)

```diff
-     const gk = "#2727f1",
-       lk = "#912c2c";
+   },
+   41866: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => yV,
+       h: () => lV,
+       k: () => fV
+     });
+     var kV = FV(5888),
+       iV = FV(5880);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L450-L463` → after: `L923-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L923-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L923-L925) · [Before (L450-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L450-L463)

```diff
-       var Gk;
-       return jk.h.has(kk) ? null === (Gk = jk.h.getSettings(kk)) || void 0 === Gk ? void 0 : Gk[mk] : (0, Zk.e)(kk, mk)
-     }
- 
-     function qk(kk) {
-       var mk, Gk, xk, Hk, Zk;
-       let {
-         eId: Mk,
-         name: nk,
-         colour: ek,
-         lifeformType: Xk
-       } = kk;
-       if (void 0 === Mk || null === Mk || "" === Mk) {
-         const kk = nk || null;
+       if (void 0 === VV.builtIn) return function(VV, GV) {
+         const FV = VV.filter((VV => (0, kV.s)([VV], GV))),
+           iV = VV => FV.some((GV => GV[VV]));
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L465-L470` → after: `L927-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L927-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L927-L929) · [Before (L465-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L465-L470)

```diff
-           id: null,
-           shownName: kk,
-           lifeformType: null === kk && null !== Xk && void 0 !== Xk ? Xk : null,
-           colour: ek || null,
-           local: !1,
-           realName: null
+           sceneDepth: iV("sceneDepth"),
+           sunShadow: iV("sunShadow"),
+           airShadow: iV("airShadow")
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L472-L483` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L931) · [Before (L472-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L472-L483)

```diff
-       }
-       const Uk = String(Mk),
-         qk = null === (mk = (0, dk.i)()) || void 0 === mk ? void 0 : mk.api,
-         Ck = void 0 !== qk && String(qk.localId) === Uk,
-         Rk = null !== (Gk = jk.h.getName(Uk)) && void 0 !== Gk ? Gk : null,
-         Pk = null !== (xk = pk(Uk, "hideNameSeed")) && void 0 !== xk ? xk : null;
-       let Lk = null === Rk ? null : (0, Qk.c)(Rk, !ck.featureFlags.canSeeRealPlayerNames, Pk) || null,
-         ik = null;
-       if (null === Lk && void 0 !== qk) {
-         const kk = qk.getEntityType(Uk);
-         "Player" !== kk && (Lk = (0, Jk.g)(qk, +Uk) || null), ik = hk.g.includes(kk) ? kk : null
-       }
+       }(VV.variants, GV);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L485-L490` → after: `L933-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L933-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L933-L935) · [Before (L485-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L485-L490)

```diff
-         id: Uk,
-         shownName: Lk,
-         lifeformType: null === Lk && null !== (Hk = null !== (Zk = ik) && void 0 !== Zk ? Zk : Xk) && void 0 !== Hk ? Hk : null,
-         colour: ek || pk(Uk, "killfeedColour") || (Ck ? gk : lk),
-         local: Ck,
-         realName: Rk
+         sceneDepth: (0, iV.h)(GV) && iV.e[VV.builtIn].sceneDepth,
+         sunShadow: !1,
+         airShadow: !1
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L499-L500` → after: `L939-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L939-L942) · [Before (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L499-L500)

```diff
-     function Ik(kk) {
-       null === Pk ? (Rk.length === Ck && Rk.shift(), Rk.push(kk)) : Pk(kk())
+     function fV(VV, GV) {
+       return GV && function(VV) {
+         return KV.test(VV)
+       }(VV) ? `${VV}_spot` : VV
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L503-L512` → after: `L946-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L946-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L946-L950) · [Before (L503-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L503-L512)

```diff
-     function Tk() {
-       ik || (ik = !0, (0, nk.p)(xk.rc.PlayerKilled, (kk => {
-         const mk = (0, Mk.h)(kk);
-         (0, Mk.b)(mk) && Ik((() => ek(mk)))
-       })), (0, nk.p)(xk.rc.CustomKillfeed, (kk => {
-         const mk = (0, Mk.h)(kk);
-         (0, Mk.b)(mk) && (0, Mk.b)(mk.killer) && (0, Mk.b)(mk.victim) && Ik((() => Xk(mk)))
-       })), (0, nk.h)((() => {
-         Rk = []
-       })))
+     function yV(VV) {
+       if (void 0 === VV.builtIn) return "compiled";
+       const GV = VV.plantless ? "builtin_plantless" : "builtin",
+         FV = (0, iV.g)(VV.builtIn);
+       return 0 === FV ? GV : `${GV}_levers${FV}`
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L554` → after: `L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L953) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L554)

```diff
-   41412: (kk, mk, Gk) => {
+   41463: (VV, GV, FV) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L557-L558` → after: `L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L957) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L557-L558)

```diff
-       f: () => hk,
-       h: () => ck
+       f: () => IV
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L560-L561` → after: `L959-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L959-L960) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L560-L561)

```diff
-     const Qk = 1024,
-       hk = 1024 * Qk;
+     var kV = FV(15);
+     const iV = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L564` → after: `L963-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L963-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L963-L965) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L564)

```diff
-       return (kk / hk).toFixed(1)
+       if (VV instanceof WebAssembly.RuntimeError) return !0;
+       const GV = VV instanceof Error ? VV.stack : void 0;
+       return "string" === typeof GV && iV.test(GV)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L566-L579` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L967) · [Before (L566-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L566-L579)

```diff
-   },
-   44338: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Hk,
-       i: () => hk,
-       l: () => xk
-     });
-     var Qk = Gk(44150);
-     const hk = {
-       reason: "none",
-       blurToHideMs: NaN,
-       lockLossToHideMs: NaN
-     };
-     let ck = 0;
+     const fV = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L581-L625` → after: `L969-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L969-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L969-L977) · [Before (L581-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L581-L625)

```diff
-     function xk() {
-       ck++
-     }
-     class Hk {
-       constructor() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => ck;
-         this.menus = kk, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = kk()
-       }
-       blurred(kk) {
-         this.blurAtMs = kk
-       }
-       focused(kk) {
-         this.focusAtMs = kk
-       }
-       lockChanged(kk, mk, Gk) {
-         this.lockLostAtMs = !kk && mk ? Gk : -1, kk && (this.menusSeen = this.menus())
- ... (29 more removed lines; see GitHub link above)
+     function KV(VV) {
+       var GV;
+       let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(VV instanceof Error) || !fV.test(VV.message)) return {};
+       if (!("detached" in FV)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, kV.eb)(null === (GV = (0, kV._)(FV, "detached")) || void 0 === GV ? void 0 : GV.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L627-L629` → after: `L979-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L979-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/302.js#L979-L992) · [Before (L627-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/302.js#L627-L629)

```diff
-       stop() {
-         var kk;
-         null === (kk = this.unlisten) || void 0 === kk || kk.call(this), this.unlisten = null
+     }
+     const yV = 500;
+ 
+     function IV(VV) {
+       let GV = "[object Object]";
+       try {
+         GV = String(VV)
+       } catch {}
+       if ("[object Object]" !== GV) return GV;
+       try {
+         var FV, kV;
+         return null !== (FV = null === (kV = JSON.stringify(VV)) || void 0 === kV ? void 0 : kV.slice(0, yV)) && void 0 !== FV ? FV : GV
+       } catch {
+         return GV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 1. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L21` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L10) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L21)

```diff
-   41499: (kk, mk, Gk) => {
-     function Qk(kk, mk, Gk) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(kk, mk).getContext("2d", Gk);
-       const Qk = document.createElement("canvas");
-       return Qk.width = kk, Qk.height = mk, Qk.getContext("2d", Gk)
-     }
- 
-     function hk(kk, mk) {
-       return kk.getContext("2d", mk)
-     }
-     Gk.d(mk, {
-       e: () => hk,
-       i: () => Qk
-     })
-   },
-   41761: (kk, mk, Gk) => {
- ... (2 more removed lines; see GitHub link above)
+   41476: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       ITEM_FILES_WITHOUT_SPRITE: () => KV,
+       ITEM_SPRITES: () => lV,
+       ITEM_SPRITES_WITHOUT_FILE: () => fV,
+       ITEM_SPRITE_RUNS: () => iV,
+       MAX_SPRITE_ITEM_ID: () => kV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L23-L988` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/303.js#L12-L16) · [Before (L23-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/303.js#L23-L988)

```diff
-     const Qk = 1 << 20,
-       hk = 1 << 21,
-       ck = 1024,
-       xk = 2048;
- 
-     function Hk(kk, mk, Gk) {
-       const Hk = kk + Qk,
-         Jk = mk + ck,
-         dk = Gk + Qk;
-       return Hk < 0 || Hk >= hk || dk < 0 || dk >= hk || Jk < 0 || Jk >= xk ? -1 : (Hk * hk + dk) * xk + Jk
-     }
-   },
-   41752: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => Qk,
-       d: () => xk,
- ... (950 more removed lines; see GitHub link above)
+     const kV = 14758,
+       iV = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       lV = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       fV = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       KV = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/304.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/304.js#L4)

```diff
-   41435: (kk, mk, Gk) => {
+   41519: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/304.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/304.js#L6-L10)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => Hk,
-       ITEM_SPRITES: () => ck,
-       ITEM_SPRITES_WITHOUT_FILE: () => xk,
-       ITEM_SPRITE_RUNS: () => hk,
-       MAX_SPRITE_ITEM_ID: () => Qk
+       rasterNametag: () => fV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L12-L16` → after: `L8-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L8-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/304.js#L8-L211) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/304.js#L12-L16)

```diff
-     const Qk = 12794,
-       hk = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       ck = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       xk = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       Hk = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var kV = FV(41527),
+       iV = FV(41531),
+       lV = FV(41602);
+     async function fV(VV) {
+       var GV;
+       await lV.i.load();
+       const FV = {
+           name: VV.name,
+           info: null,
+           colour: null !== (GV = VV.nameColour) && void 0 !== GV ? GV : "default",
+           ranks: VV.ranks,
+           effects: [],
+           health: null,
+           By: null,
+           hideNameSeed: null,
+           player: !VV.isYou && void 0 === VV.relation
+ ... (188 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L4-L199` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/305.js#L4) · [Before (L4-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/305.js#L4-L199)

```diff
-   41484: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       rasterNametag: () => xk
-     });
-     var Qk = Gk(41488),
-       hk = Gk(41495),
-       ck = Gk(41578);
-     async function xk(kk) {
-       var mk;
-       await ck.l.load();
-       const Gk = {
-           name: kk.name,
-           info: null,
-           colour: null !== (mk = kk.nameColour) && void 0 !== mk ? mk : "default",
-           ranks: kk.ranks,
-           effects: [],
- ... (180 more removed lines; see GitHub link above)
+   44253: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L202` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/305.js#L7) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/305.js#L202)

```diff
-       g: () => ck
+       d: () => lV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L204-L205` → after: `L9-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L9-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/305.js#L9-L477) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/305.js#L204-L205)

```diff
-     const Qk = 4e5,
-       hk = 2;
+     var kV = FV(3054),
+       iV = FV(167);
+ 
+     function lV(VV, GV) {
+       return null !== VV.gameSource && (0, kV.n)(GV, VV.gameSource)
+     }
+ 
+     function fV(VV, GV) {
+       if (null === VV.gameSource || "" === VV.gameSource || null === GV) return !0;
+       const FV = (0, iV.j)(GV) ? (0, iV.v)(GV) : null;
+       return null !== FV && lV(VV, FV)
+     }
+   },
+   44195: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => KV
+ ... (453 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L208-L211` → after: `L480-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L480-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/305.js#L480-L878) · [Before (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/305.js#L208-L211)

```diff
-       let [ck, xk] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [kk, mk], Hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Qk, Jk = Math.min(Number.isFinite(Gk) && Gk > 0 ? Gk : 1, hk);
-       const dk = Math.max(0, ck, kk) * Math.max(0, xk, mk) * Jk * Jk;
-       return dk > Hk && (Jk *= Math.sqrt(Hk / dk)), [Math.max(1, Math.floor(Math.max(0, kk) * Jk)), Math.max(1, Math.floor(Math.max(0, mk) * Jk))]
-     }
+       var kV, iV, lV;
+       const fV = new Uint8Array(16),
+         KV = new DataView(fV.buffer);
+       return KV.setUint8(0, VV.kind), KV.setUint8(1, VV.index), KV.setUint8(2, GV), KV.setUint32(4, VV.word, !0), KV.setUint32(8, null !== (kV = null === FV || void 0 === FV ? void 0 : FV.id) && void 0 !== kV ? kV : 0, !0), KV.setUint16(12, Math.min(null !== (iV = null === FV ||  … [truncated]
+     }
+     const TV = 1179937895,
+       cV = 1313821514,
+       pV = 5130562;
+ 
+     function aV(VV) {
+       var GV;
+       const FV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
+       if (VV.byteLength < 20 || FV.getUint32(0, !0) !== TV || FV.getUint32(16, !0) !== cV) return [];
+       let kV, iV = 20 + FV.getUint32(12, !0);
+       try {
+         kV = JSON.parse((new TextDecoder).decode(VV.subarray(20, iV)))
+ ... (383 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/306.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/306.js#L4-L7)

```diff
-   44283: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => xk,
-       e: () => ck
+   41519: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       rasterNametag: () => fV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L9-L13` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L41) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/306.js#L9-L13)

```diff
-     var Qk = Gk(3021),
-       hk = Gk(757);
- 
-     function ck(kk, mk) {
-       return null !== kk.gameSource && (0, Qk.k)(mk, kk.gameSource)
+     var kV = FV(41527),
+       iV = FV(41531),
+       lV = FV(41602);
+     async function fV(VV) {
+       var GV;
+       await lV.i.load();
+       const FV = {
+           name: VV.name,
+           info: null,
+           colour: null !== (GV = VV.nameColour) && void 0 !== GV ? GV : "default",
+           ranks: VV.ranks,
+           effects: [],
+           health: null,
+           By: null,
+           hideNameSeed: null,
+           player: !VV.isYou && void 0 === VV.relation
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L17-L19` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/306.js#L45) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/306.js#L17-L19)

```diff
-       if (null === kk.gameSource || "" === kk.gameSource || null === mk) return !0;
-       const Gk = (0, hk.j)(mk) ? (0, hk.t)(mk) : null;
-       return null !== Gk && ck(kk, Gk)
+       return VV.getContext("2d", GV)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L211-L836` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/306.js#L49-L50) · [Before (L211-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/306.js#L211-L836)

```diff
-       c: () => gk,
-       f: () => jk,
-       h: () => Mk,
-       i: () => Uk
-     });
-     var Qk = Gk(41851),
-       hk = Gk(41842),
-       ck = Gk(44218),
-       xk = Gk(44224);
-     const Hk = 396,
-       Jk = 1,
-       dk = 2,
-       Zk = 3,
-       jk = {
-         Glb: 1,
-         LifeformAtlas: 2,
- ... (610 more removed lines; see GitHub link above)
+       d: () => kV
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 1. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L4-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L350) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/307.js#L4)

```diff
-   41484: (kk, mk, Gk) => {
+   44426: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => KV
+     });
+     var kV = FV(41952),
+       iV = FV(2671),
+       lV = FV(5190);
+     const fV = 1e3;
+ 
+     function KV(VV) {
+       let GV;
+       const FV = () => {
+           clearTimeout(GV);
+           const VV = (0, lV.u)(),
+             FV = (0, kV.l)(VV);
+           null !== FV && (GV = setTimeout(KV, Math.min(FV - VV + fV, iV.c)))
+ ... (331 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L6` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/307.js#L352-L353) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/307.js#L6)

```diff
-       rasterNametag: () => xk
+       AchievementClientState: () => YV,
+       achievementClientState: () => OV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L35` → after: `L355-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L355-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/307.js#L355-L678) · [Before (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/307.js#L8-L35)

```diff
-     var Qk = Gk(41488),
-       hk = Gk(41495),
-       ck = Gk(41578);
-     async function xk(kk) {
-       var mk;
-       await ck.l.load();
-       const Gk = {
-           name: kk.name,
-           info: null,
-           colour: null !== (mk = kk.nameColour) && void 0 !== mk ? mk : "default",
-           ranks: kk.ranks,
-           effects: [],
-           health: null,
-           Jj: null,
-           hideNameSeed: null,
-           player: !kk.isYou && void 0 === kk.relation
- ... (12 more removed lines; see GitHub link above)
+     var kV = FV(162),
+       iV = FV(27),
+       lV = FV(41940),
+       fV = FV(42505),
+       KV = FV(41970),
+       yV = FV(4497),
+       IV = FV(44397),
+       dV = FV(44388),
+       XV = FV(44417),
+       MV = FV(44426),
+       LV = FV(44374),
+       jV = FV(2645),
+       RV = FV(1837),
+       eV = FV(1848);
+     class gV {
+       constructor() {
+ ... (308 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L37-L41` → after: `L680-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L680-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/307.js#L680-L692) · [Before (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/307.js#L37-L41)

```diff
-   41499: (kk, mk, Gk) => {
-     function Qk(kk, mk, Gk) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(kk, mk).getContext("2d", Gk);
-       const Qk = document.createElement("canvas");
-       return Qk.width = kk, Qk.height = mk, Qk.getContext("2d", Gk)
+   44388: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => dV,
+       e: () => yV,
+       g: () => IV
+     });
+     var kV = FV(41945),
+       iV = FV(4503),
+       lV = FV(4497),
+       fV = FV(4500);
+ 
+     function KV(VV) {
+       return (0, iV.f)() || kV.k.includes(VV)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L45-L46` → after: `L696-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L696-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/307.js#L696-L785) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/307.js#L45-L46)

```diff
-       return kk.getContext("2d", mk)
-     }
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, iV.f)() || (0, kV.g)(VV, GV, FV)
+     }
+ 
+     function IV(VV, GV) {
+       return GV === fV.V || (0, lV.j)(GV) || ("all" === VV || VV.includes(GV)) && KV(GV)
+     }
+     const dV = {
+       writes: !0,
+       ui: !0,
+       disabledScopes: [],
+       releasedSets: (0, iV.f)() ? "all" : [],
+       reason: "",
+       by: "",
+       changedAtMs: 0
+     };
+ ... (74 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L49-L50` → after: `L788-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L788-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/307.js#L788-L949) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/307.js#L49-L50)

```diff
-       i: () => Qk
-     })
+       i: () => KV,
+       m: () => MV,
+       o: () => IV,
+       q: () => LV
+     });
+     var kV = FV(162),
+       iV = FV(4497),
+       lV = FV(4500),
+       fV = FV(4493);
+     const KV = 3,
+       yV = 64,
+       IV = 20,
+       dV = 64,
+       XV = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+ 
+ ... (146 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L11` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/308.js#L4-L7) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/308.js#L4-L11)

```diff
-   44430: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Hk
-     });
-     var Qk = Gk(41936),
-       hk = Gk(2598),
-       ck = Gk(5201);
-     const xk = 1e3;
+   41610: (VV, GV, FV) => {
+     function kV() {
+       return FV(41617)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L13-L50` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/308.js#L9-L10) · [Before (L13-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/308.js#L13-L50)

```diff
-     function Hk(kk) {
-       let mk;
-       const Gk = () => {
-           clearTimeout(mk);
-           const kk = (0, ck.z)(),
-             Gk = (0, Qk.i)(kk);
-           null !== Gk && (mk = setTimeout(Hk, Math.min(Gk - kk + xk, hk.c)))
-         },
-         Hk = () => {
-           kk(), Gk()
-         },
-         Jk = (0, ck.p)(Hk);
-       return Gk(), () => {
-         clearTimeout(mk), Jk()
-       }
-     }
- ... (22 more removed lines; see GitHub link above)
+     function iV() {
+       return FV(41624)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L54-L74` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/308.js#L14) · [Before (L54-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/308.js#L54-L74)

```diff
-       let mk = 0;
-       for (const Gk of kk.achClaims) mk += Gk.achXp;
-       return {
-         keys: kk.achClaims.map((kk => {
-           let {
-             achKey: mk
-           } = kk;
-           return mk
-         })),
-         xp: mk,
-         rewards: hk(kk.achClaims.map((kk => {
-           let {
-             achReward: mk
-           } = kk;
-           return mk && {
-             currency: mk.achCurrency,
- ... (5 more removed lines; see GitHub link above)
+       return ["pl", "ru", "tr", "uk", "vi"].includes(VV)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L89-L675` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/308.js#L17-L19) · [Before (L89-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/308.js#L89-L675)

```diff
-       d: () => Uk
-     });
-     var Qk = Gk(4454),
-       hk = Gk(4458),
-       ck = Gk(41925),
-       xk = Gk(41946),
-       Hk = Gk(44395),
-       Jk = Gk(39283),
-       dk = Gk(41936),
-       Zk = Gk(41512),
-       jk = Gk(44409),
-       Mk = Gk(4450);
-     class nk {
-       constructor(kk, mk) {
-         let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
-           Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hk.e)(mk, "all");
- ... (571 more removed lines; see GitHub link above)
+       d: () => lV,
+       h: () => kV,
+       j: () => iV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L678-L710` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/308.js#L22-L23) · [Before (L678-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/308.js#L678-L710)

```diff
-   44400: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Zk,
-       f: () => Jk,
-       g: () => dk
-     });
-     var Qk = Gk(41931),
-       hk = Gk(4466),
-       ck = Gk(4454),
-       xk = Gk(4458);
- 
-     function Hk(kk) {
-       return (0, hk.g)() || Qk.h.includes(kk)
-     }
- 
-     function Jk(kk, mk) {
- ... (17 more removed lines; see GitHub link above)
+   41617: (VV, GV, FV) => {
+     VV.exports = FV.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L712-L947` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/308.js#L25-L26) · [Before (L712-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/308.js#L712-L947)

```diff
-   41512: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => hk,
-       d: () => Xk,
-       f: () => ek,
-       g: () => jk
-     });
-     var Qk = Gk(39283);
-     const hk = !1,
-       ck = 12e3,
-       xk = 101,
-       Hk = Qk.b,
-       Jk = (() => {
-         const kk = (ck / 1e3) ** (1 / (xk - 2)),
-           mk = 1e3 / Hk,
-           Gk = [0, 0];
- ... (220 more removed lines; see GitHub link above)
+   41624: (VV, GV, FV) => {
+     VV.exports = FV.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L4-L10` → after: `L4-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L4-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/309.js#L4-L78) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/309.js#L4-L10)

```diff
-   41596: (kk, mk, Gk) => {
-     function Qk() {
-       return Gk(41605)
-     }
- 
-     function hk() {
-       return Gk(41611)
+   41710: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => BV,
+       d: () => sV,
+       h: () => xV,
+       k: () => nV,
+       l: () => rV,
+       m: () => HV,
+       q: () => SV
+     });
+     var kV = FV(948),
+       iV = FV(116),
+       lV = FV(862),
+       fV = FV(997),
+       KV = FV(5941),
+       yV = FV(6871),
+ ... (59 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L14-L15` → after: `L82-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L82-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/309.js#L82-L224) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/309.js#L14-L15)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(kk)
-     }
+       var GV;
+       return wV + (0, RV.k)(null !== (GV = VV.jsFloor) && void 0 !== GV ? GV : null) - RV.g
+     }
+ 
+     function aV(VV) {
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wV) + VV * oV
+     }
+ 
+     function BV() {
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EV(),
+         GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lV.siteUsed;
+       if ("android" !== VV.os || "mobileAndroid" === GV) return !0;
+       const {
+         footprintBytes: FV,
+         basis: kV
+       } = cV(VV, pV(VV));
+ ... (127 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L18` → after: `L227-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/309.js#L227-L228) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/309.js#L18)

```diff
-       i: () => Qk,
+       g: () => fV,
+       k: () => dV,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L20-L26` → after: `L230-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L230-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/309.js#L230-L297) · [Before (L20-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/309.js#L20-L26)

```diff
-     })
-   },
-   41605: (kk, mk, Gk) => {
-     kk.exports = Gk.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   41611: (kk, mk, Gk) => {
-     kk.exports = Gk.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+     });
+     var kV = FV(41457);
+     const iV = 216 * kV.c,
+       lV = 92 * kV.b,
+       fV = 64 * kV.c,
+       KV = 136 * kV.c,
+       yV = 16 * kV.c;
+ 
+     function IV() {
+       var VV, GV;
+       return null !== (VV = null === (GV = performance.memory) || void 0 === GV ? void 0 : GV.bY) && void 0 !== VV ? VV : null
+     }
+ 
+     function dV(VV) {
+       return "floor" === VV ? KV : fV
+     }
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/310.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/310.js#L4)

```diff
-   41680: (kk, mk, Gk) => {
+   44008: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L8` → after: `L7-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/310.js#L7-L566) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/310.js#L8)

```diff
-       h: () => Ak,
+       h: () => iV
+     });
+     const kV = "The world isn't loaded, so no blocks can be seen.",
+       iV = "The world isn't loaded, so nothing in it can be seen."
+   },
+   43961: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => RV,
+       e: () => wV,
+       g: () => YV,
+       i: () => eV
+     });
+     var kV = FV(27),
+       iV = FV(43963),
+       lV = FV(41823),
+       fV = FV(43966),
+ ... (544 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L14-L36` → after: `L571-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L571-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/310.js#L571-L755) · [Before (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/310.js#L14-L36)

```diff
-     var Qk = Gk(906),
-       hk = Gk(110),
-       ck = Gk(822),
-       xk = Gk(952),
-       Hk = Gk(5954),
-       Jk = Gk(6814),
-       dk = Gk(1155),
-       Zk = Gk(1569),
-       jk = Gk(6816),
-       Mk = Gk(3121),
-       nk = Gk(6829),
-       ek = Gk(41686),
-       Xk = Gk(41694),
-       Uk = Gk(41696);
-     const gk = 1048576,
-       lk = 1024 * gk,
- ... (7 more removed lines; see GitHub link above)
+     var kV = FV(44016),
+       iV = FV(786),
+       lV = FV(2674),
+       fV = FV(2682),
+       KV = FV(6317),
+       yV = FV(42459),
+       IV = FV(1837),
+       dV = FV(41823),
+       XV = FV(7735),
+       MV = FV(4268),
+       LV = FV(43954),
+       jV = FV(43961),
+       RV = FV(43988);
+     let eV = null;
+ 
+     function gV(VV) {
+ ... (169 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L39-L79` → after: `L758-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L758-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/310.js#L758-L799) · [Before (L39-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/310.js#L39-L79)

```diff
-       const {
-         os: Gk,
-         deviceMemory: Qk
-       } = kk;
-       if (kk.oldIosLowMem) return {
-         footprintBytes: ik,
-         basis: "ios-old",
-         namesLimit: !0
-       };
-       if ("ios" === Gk) switch ((0, xk.f)(kk)) {
-         case "ipad_m":
-           return {
-             footprintBytes: vk(ek.d, mk), basis: "ipad-m", namesLimit: !1
-           };
-         case "ipad":
-           return {
- ... (25 more removed lines; see GitHub link above)
+       const FV = VV.queries.entityName(GV);
+       if (FV === iV.Ec) return;
+       const fV = VV.memoryData(VV.scratch(), 4 + FV, 4, "entity_name's answer");
+       if (!fV) return;
+       const KV = fV.getUint32(0, !0),
+         yV = lV.decode(new Uint8Array(fV.buffer, fV.byteOffset + 4, FV));
+       return (0, kV.d)(yV, !1, KV === iV.Hd ? null : KV)
+     }
+ 
+     function yV(VV, GV, FV) {
+       const kV = fV.encode(FV);
+       if (kV.length > iV.Fb) return !1;
+       const lV = VV.memoryView(Uint8Array, VV.scratch(), kV.length, "has_effect's name");
+       return !!lV && (lV.set(kV), 1 === VV.queries.hasEffect(GV, kV.length))
+     }
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L83-L98` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/310.js#L803) · [Before (L83-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/310.js#L83-L98)

```diff
-       return pk + (0, Xk.h)(null !== (mk = kk.jsFloor) && void 0 !== mk ? mk : null) - Xk.e
-     }
- 
-     function vk(kk) {
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pk) + kk * qk
-     }
- 
-     function Sk() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yk(),
-         mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ck.siteUsed;
-       if ("android" !== kk.os || "mobileAndroid" === mk) return !0;
-       const {
-         footprintBytes: Gk,
-         basis: Qk
-       } = Ik(kk, Tk(kk));
-       return "android" === Qk || Gk > 2 * lk
+       return VV instanceof WebAssembly.RuntimeError || VV instanceof kV || iV(VV) && lV.test(null !== (GV = VV.stack) && void 0 !== GV ? GV : "")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L102-L129` → after: `L807-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L807-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/310.js#L807-L839) · [Before (L102-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/310.js#L102-L129)

```diff
-       const Gk = Math.min(kk, vk(ek.d, mk));
-       return mk + Math.max(0, Gk - mk) / 2
-     }
- 
-     function Dk(kk, mk, Gk) {
-       var hk, ck, xk, Jk, dk;
-       let Zk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const Mk = Tk(kk);
-       let {
-         footprintBytes: Xk,
-         basis: Uk,
-         namesLimit: gk
-       } = Ik(kk, Mk);
-       Gk && (Xk = uk(Xk, Mk), Uk += "+killed", gk = !0), null !== mk && vk(mk, Mk) < Xk && (Xk = vk(mk, Mk), Uk += "+learned", gk = !0), Uk += (0, nk.t)(null !== (hk = kk.x32) && void 0 !== hk ? hk : null) + (0, jk.g)(null !== (ck = kk.lowRam) && void 0 !== ck ? ck : null) + (0,  … [truncated]
-       const lk = function(kk) {
-           let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pk;
- ... (12 more removed lines; see GitHub link above)
+       if (fV(VV)) throw VV;
+       console.error(GV, VV)
+     }
+ 
+     function yV(VV, GV, FV, iV, lV) {
+       if (GV % iV !== 0 || GV + FV > VV.byteLength) throw new kV(`${lV}: ${FV} bytes at ${GV}, ${iV}-aligned, outside ${VV.byteLength} bytes of memory`)
+     }
+ 
+     function IV(VV, GV, FV, kV, iV) {
+       return 0 === FV ? null : (yV(GV, FV, kV * VV.BYTES_PER_ELEMENT, VV.BYTES_PER_ELEMENT, iV), new VV(GV, FV, kV))
+     }
+ 
+     function dV(VV, GV, FV, kV, iV) {
+       return 0 === GV ? null : (yV(VV, GV, FV, kV, iV), new DataView(VV, GV, FV))
+     }
+   },
+ ... (17 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L137-L147` → after: `L857-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L857-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/310.js#L857-L885) · [Before (L137-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/310.js#L137-L147)

```diff
-       var kk, mk, Gk;
-       return ak ??= {
-         os: (0, hk.getOperatingSystem)(),
-         deviceMemory: navigator.deviceMemory,
-         ...(0, xk.g)(),
-         oldIosLowMem: (0, Mk.g)()
-       }, {
-         ...ak,
-         x32: null !== (kk = (0, nk.r)()) && void 0 !== kk ? kk : void 0,
-         lowRam: null !== (mk = (0, jk.e)()) && void 0 !== mk ? mk : void 0,
-         jsFloor: null !== (Gk = (0, Hk.e)()) && void 0 !== Gk ? Gk : void 0
+       return yV
+     }
+ 
+     function XV(VV) {
+       null === yV ? KV.push(VV) : IV(VV, yV)
+     }
+ 
+     function MV(VV) {
+       return iV ??= Promise.all([FV.e(100), FV.e(134), FV.e(222), FV.e(104), FV.e(260), FV.e(164), FV.e(302), FV.e(287), FV.e(132), FV.e(342), FV.e(343), FV.e(109), FV.e(110), FV.e(285), FV.e(168), FV.e(264), FV.e(58), FV.e(122), FV.e(344), FV.e(330), FV.e(301), FV.e(345), FV.e(8 … [truncated]
+         GV.loadAudio(VV), yV = GV;
+         for (const VV of KV.splice(0)) IV(VV, GV);
+         return GV
+       })).catch((VV => {
+         throw iV = null, VV
+       })), iV
+     }
+ ... (13 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L152` → after: `L890-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L890-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/310.js#L890-L901) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/310.js#L152)

```diff
-       return Dk(Yk(), (0, Jk.g)(), (0, dk.S)("wasm").length > 0, Nk())
+       return fV
+     }
+     async function eV(VV) {
+       const GV = lV;
+       if ((null === GV || void 0 === GV ? void 0 : GV.running) !== VV) throw new Error("the core's session has ended");
+       const FV = await MV(GV.shell.audio).catch((VV => {
+         throw new kV(VV)
+       }));
+       if (null !== fV) return fV;
+       if (lV !== GV || VV.isStopped) throw new Error("the core stopped while the game code loaded");
+       if (fV = FV.startGameHost(VV, GV.shell), null === fV) throw new Error("the core's shared tables didn't read, so the game can't start");
+       return fV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L156-L221` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/310.js#L905) · [Before (L156-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/310.js#L156-L221)

```diff
-       return Ek ??= (0, Uk.m)(Dk(Yk(), null, !1, Nk()).chunkCap), Ek
-     }
-     const bk = "wasmMemoryRecord",
-       tk = {
-         halvedAt: null,
-         reloadSpent: !1
-       };
- 
-     function Bk() {
-       let kk = null;
-       try {
-         var mk;
-         kk = JSON.parse(null !== (mk = (0, Zk.l)((0, Zk.r)(), bk)) && void 0 !== mk ? mk : "null")
-       } catch {
-         return tk
-       }
- ... (50 more removed lines; see GitHub link above)
+       null !== fV && (null !== yV ? yV.endGameHost(fV) : fV.closeGame()), fV = null, lV = null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L224` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/310.js#L908) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/310.js#L224)

```diff
-   41694: (kk, mk, Gk) => {
+   44016: (VV, GV, FV) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L227-L229` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/310.js#L911) · [Before (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/310.js#L227-L229)

```diff
-       e: () => xk,
-       h: () => Zk,
-       j: () => dk
+       f: () => KV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L231-L299` → after: `L913-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L913-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/310.js#L913-L922) · [Before (L231-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/310.js#L231-L299)

```diff
-     var Qk = Gk(41412);
-     const hk = 216 * Qk.f,
-       ck = 92 * Qk.d,
-       xk = 64 * Qk.f,
-       Hk = 136 * Qk.f,
-       Jk = 16 * Qk.f;
- 
-     function dk() {
-       var kk, mk;
-       return null !== (kk = null === (mk = performance.memory) || void 0 === mk ? void 0 : mk.mC) && void 0 !== kk ? kk : null
-     }
- 
-     function Zk(kk) {
-       return "floor" === kk ? Hk : xk
-     }
-     class jk {
- ... (53 more removed lines; see GitHub link above)
+     var kV = FV(169),
+       iV = FV(9874);
+     const lV = new Set(iV.m),
+       fV = new Map;
+ 
+     function KV(VV, GV) {
+       let FV = fV.get(GV);
+       void 0 === FV && (FV = new Map, fV.set(GV, FV));
+       let iV = FV.get(VV);
+       return void 0 === iV && (iV = `${VV}${(0,kV.o)(GV)}`, FV.set(VV, iV)), iV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/311.js#L4)

```diff
-   44035: (kk, mk, Gk) => {
+   41933: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/311.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/311.js#L6-L7)

```diff
-       b: () => Qk,
-       c: () => hk
+       d: () => RV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L9-L10` → after: `L8-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L8-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/311.js#L8-L129) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/311.js#L9-L10)

```diff
-     const Qk = "The world isn't loaded, so no blocks can be seen.",
-       hk = "The world isn't loaded, so nothing in it can be seen."
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(41940),
+       KV = FV(4497),
+       yV = FV(41935),
+       IV = FV(1897),
+       dV = FV(1444);
+     const XV = new Map;
+     const MV = 128;
+     let LV = 0;
+ 
+     function jV(VV) {
+       let {
+         src: GV,
+         silhouette: FV
+ ... (106 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L12` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/311.js#L131) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/311.js#L12)

```diff
-   43981: (kk, mk, Gk) => {
+   41935: (VV, GV, FV) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L571-L584` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/311.js#L136-L139) · [Before (L571-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/311.js#L571-L584)

```diff
-     var Qk = Gk(44042),
-       hk = Gk(434),
-       ck = Gk(2600),
-       xk = Gk(2612),
-       Hk = Gk(6291),
-       Jk = Gk(42463),
-       dk = Gk(1724),
-       Zk = Gk(41787),
-       jk = Gk(7637),
-       Mk = Gk(4210),
-       nk = Gk(43975),
-       ek = Gk(43981),
-       Xk = Gk(44019);
-     let Uk = null;
+     var kV = FV(4500);
+     const iV = new Map([
+       [kV.V, () => FV.e(353).then((() => FV(54048))).then((VV => VV.default))]
+     ]);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L587-L744` → after: `L142-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L142-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/311.js#L142-L147) · [Before (L587-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/311.js#L587-L744)

```diff
-       const mk = new Map,
-         Gk = Gk => {
-           if ("string" !== typeof Gk) return;
-           let Qk = mk.get(Gk);
-           return void 0 === Qk && (Qk = kk(Gk), void 0 !== Qk && mk.set(Gk, Qk)), Qk
-         };
-       return new Proxy({}, {
-         get: (kk, mk) => Gk(mk),
-         has: (kk, mk) => void 0 !== Gk(mk)
-       })
-     }
- 
-     function lk(kk) {
-       const mk = (0, Hk.e)(kk);
-       return void 0 !== mk && (0, Hk.f)(mk) === kk
-     }
- ... (142 more removed lines; see GitHub link above)
+       return iV.has(VV)
+     }
+     async function fV(VV) {
+       const GV = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV).get(VV);
+       return GV ? GV().catch((GV => (console.error(`Failed to load achievement art for ${VV}`, GV), null))) : null
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L746` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/311.js#L149) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/311.js#L746)

```diff
-   43988: (kk, mk, Gk) => {
+   41961: (VV, GV, FV) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L748-L782` → after: `L151-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L151-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/311.js#L151-L157) · [Before (L748-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/311.js#L748-L782)

```diff
-       d: () => dk,
-       f: () => Jk,
-       g: () => Hk
-     });
-     var Qk = Gk(1494),
-       hk = Gk(43969);
-     const ck = new TextDecoder,
-       xk = new TextEncoder;
- 
-     function Hk(kk, mk) {
-       const Gk = kk.queries.entityName(mk);
-       if (Gk === hk.Hc) return;
-       const xk = kk.memoryData(kk.scratch(), 4 + Gk, 4, "entity_name's answer");
-       if (!xk) return;
-       const Hk = xk.getUint32(0, !0),
-         Jk = ck.decode(new Uint8Array(xk.buffer, xk.byteOffset + 4, Gk));
- ... (19 more removed lines; see GitHub link above)
+       A: () => dV,
+       D: () => eV,
+       G: () => YV,
+       I: () => LV,
+       K: () => gV,
+       L: () => BV,
+       N: () => MV,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L787-L788` → after: `L162-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L162-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/311.js#L162-L169) · [Before (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/311.js#L787-L788)

```diff
-       o: () => Hk,
-       r: () => dk
+       p: () => wV,
+       q: () => aV,
+       r: () => qV,
+       s: () => AV,
+       t: () => KV,
+       v: () => OV,
+       w: () => pV,
+       x: () => oV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L790-L808` → after: `L171-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L171-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/311.js#L171-L253) · [Before (L790-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/311.js#L790-L808)

```diff
-     class Qk extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
-       }
-     }
- 
-     function hk(kk) {
-       return kk instanceof RangeError && /call stack/i.test(kk.message) || kk instanceof Error && "InternalError" === kk.name && /recursion/i.test(kk.message)
-     }
-     const ck = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
- 
-     function xk(kk) {
-       var mk;
-       return kk instanceof WebAssembly.RuntimeError || kk instanceof Qk || hk(kk) && ck.test(null !== (mk = kk.stack) && void 0 !== mk ? mk : "")
-     }
- 
- ... (3 more removed lines; see GitHub link above)
+     var kV = FV(4500),
+       iV = FV(4497),
+       lV = FV(41952),
+       fV = FV(5190);
+ 
+     function KV(VV, GV) {
+       return VV(`achievements:set_${GV}`)
+     }
+     const yV = {
+       anyLobby: "achievements:countsInAnyLobby",
+       publicLobbies: "achievements:countsInPublicLobbies",
+       publicGames: "achievements:countsInPublicGames",
+       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
+       publicGameVisits: "achievements:countsInPublicGameVisits",
+       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
+       everywhere: "achievements:countsEverywhere"
+ ... (67 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L812-L820` → after: `L257-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L257-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/311.js#L257-L340) · [Before (L812-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/311.js#L812-L820)

```diff
-       if (mk % hk !== 0 || mk + Gk > kk.byteLength) throw new Qk(`${ck}: ${Gk} bytes at ${mk}, ${hk}-aligned, outside ${kk.byteLength} bytes of memory`)
-     }
- 
-     function dk(kk, mk, Gk, Qk, hk) {
-       return 0 === Gk ? null : (Jk(mk, Gk, Qk * kk.BYTES_PER_ELEMENT, kk.BYTES_PER_ELEMENT, hk), new kk(mk, Gk, Qk))
-     }
- 
-     function Zk(kk, mk, Gk, Qk, hk) {
-       return 0 === mk ? null : (Jk(kk, mk, Gk, Qk, hk), new DataView(kk, mk, Gk))
+       const lV = eV(VV, GV, FV, kV);
+       if (0 === lV.length) return null;
+       const fV = 1 === lV.length ? lV[0] : VV("achievements:claimAnd", {
+         first: lV.slice(0, -1).join(", "),
+         last: lV.at(-1)
+       });
+       return null === iV ? fV : VV("achievements:toastClaimIn", {
+         what: fV,
+         game: KV(VV, iV)
+       })
+     }
+ 
+     function wV(VV, GV) {
+       return VV(`achievements:difficulty_${GV}`)
+     }
+ 
+ ... (68 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L823-L923` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/311.js#L343-L345) · [Before (L823-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/311.js#L823-L923)

```diff
-   41787: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Qk,
-       g: () => gk,
-       i: () => Xk,
-       j: () => Uk,
-       k: () => Mk,
-       m: () => nk,
-       p: () => Zk,
-       s: () => jk,
-       t: () => ek
-     });
-     class Qk extends Error {
-       constructor(kk) {
-         super(`the join's code did not load: ${kk instanceof Error?kk.message:String(kk)}`, {
-           cause: kk
- ... (85 more removed lines; see GitHub link above)
+   41924: (VV, GV, FV) => {
+     const kV = JSON.parse('{"achievements":{"tab":"Achievements","tabShort":"Awards","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}}  … [truncated]
+     (0, FV(1565).e)(kV)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L4)

```diff
-   41908: (kk, mk, Gk) => {
+   41933: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L6)

```diff
-       e: () => Xk
+       d: () => RV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L8-L9)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L11-L15` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L11-L15) · [Before (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L11-L15)

```diff
-       xk = Gk(41925),
-       Hk = Gk(4454),
-       Jk = Gk(41917),
-       dk = Gk(1807),
-       Zk = Gk(1322);
+       fV = FV(41940),
+       KV = FV(4497),
+       yV = FV(41935),
+       IV = FV(1897),
+       dV = FV(1444);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L27)

```diff
-       const Hk = `AchievementArtOutline${hk}${Gk?"Silhouette":""}`;
+       const KV = `AchievementArtOutline${iV}${FV?"Silhouette":""}`;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L71)

```diff
-           filter: `url(#${Hk})`,
+           filter: `url(#${KV})`,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L91)

```diff
-             if (null === kk || jk.has(kk) || !(0, Jk.b)(kk)) return;
+             if (null === VV || XV.has(VV) || !(0, yV.e)(VV)) return;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L93)

```diff
-             return (0, Jk.c)(kk).then((Gk => {
+             return (0, yV.f)(VV).then((FV => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L101)

```diff
-           }), [kk]), null === kk ? null : (null === Gk || void 0 === Gk ? void 0 : Gk.scope) === kk ? Gk.art : null !== (mk = jk.get(kk)) && void 0 !== mk ? mk : null
+           }), [VV]), null === VV ? null : (null === FV || void 0 === FV ? void 0 : FV.scope) === VV ? FV.art : null !== (GV = XV.get(VV)) && void 0 !== GV ? GV : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L106)

```diff
-           return null !== (Gk = null === (Qk = xk.d.getDefinition((0, Hk.g)(kk, mk))) || void 0 === Qk ? void 0 : Qk.category) && void 0 !== Gk ? Gk : null
+           return null !== (FV = null === (kV = fV.e.getDefinition((0, KV.g)(VV, GV))) || void 0 === kV ? void 0 : kV.category) && void 0 !== FV ? FV : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L109)

```diff
-         className: ck()("AchievementIcon", lk && `AchievementTile-${lk}`, Xk, {
+         className: lV()("AchievementIcon", YV && `AchievementTile-${YV}`, RV, {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L124)

```diff
-           children: (0, Zk.jsx)(dk.c, {
+           children: (0, dV.jsx)(IV.e, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L131)

```diff
-   41917: (kk, mk, Gk) => {
+   41935: (VV, GV, FV) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L133-L134` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L133-L134) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L133-L134)

```diff
-       b: () => ck,
-       c: () => xk
+       e: () => lV,
+       f: () => fV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L136)

```diff
-     var Qk = Gk(4458);
+     var kV = FV(4500);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L138)

```diff
-       [Qk.cb, () => Gk.e(354).then((() => Gk(54243))).then((kk => kk.default))]
+       [kV.V, () => FV.e(353).then((() => FV(54048))).then((VV => VV.default))]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L146)

```diff
-       return mk ? mk().catch((mk => (console.error(`Failed to load achievement art for ${kk}`, mk), null))) : null
+       return GV ? GV().catch((GV => (console.error(`Failed to load achievement art for ${VV}`, GV), null))) : null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L149-L169` → after: `L149-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L149-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L149-L154) · [Before (L149-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L149-L169)

```diff
-   41939: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       A: () => Zk,
-       C: () => Uk,
-       F: () => lk,
-       J: () => nk,
-       M: () => gk,
-       Q: () => Sk,
-       R: () => Mk,
-       e: () => ik,
-       f: () => Ik,
-       g: () => dk,
-       k: () => Rk,
-       m: () => pk,
-       o: () => vk,
-       p: () => Pk,
- ... (5 more removed lines; see GitHub link above)
+   55202: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       FriendsFeedAchievementIcon: () => XV,
+       getFriendsFeedAchievementDescription: () => IV,
+       getFriendsFeedAchievementTitle: () => yV,
+       hasFriendsFeedAchievementIcon: () => dV
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L171-L174` → after: `L156-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L156-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L156-L160) · [Before (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L171-L174)

```diff
-     var Qk = Gk(4458),
-       hk = Gk(4454),
-       ck = Gk(41936),
-       xk = Gk(5201);
+     var kV = FV(41940),
+       iV = FV(4497),
+       lV = FV(41933),
+       fV = FV(41935),
+       KV = FV(1444);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L176-L198` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L162-L164) · [Before (L176-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L176-L198)

```diff
-     function Hk(kk, mk) {
-       return kk(`achievements:set_${mk}`)
-     }
-     const Jk = {
-       anyLobby: "achievements:countsInAnyLobby",
-       publicLobbies: "achievements:countsInPublicLobbies",
-       publicGames: "achievements:countsInPublicGames",
-       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
-       publicGameVisits: "achievements:countsInPublicGameVisits",
-       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
-       everywhere: "achievements:countsEverywhere"
-     };
- 
-     function dk(kk, mk, Gk) {
-       let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const ck = kk(Jk[mk], {
- ... (7 more removed lines; see GitHub link above)
+     function yV(VV) {
+       var GV, FV;
+       return null !== (GV = null === (FV = kV.e.getDefinition(VV)) || void 0 === FV ? void 0 : FV.title) && void 0 !== GV ? GV : null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L201-L215` → after: `L167-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L167-L169) · [Before (L201-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L201-L215)

```diff
-     function Zk(kk, mk, Gk, ck) {
-       const xk = ck.filter((kk => {
-         var mk;
-         return (null === (mk = (0, hk.j)(kk)) || void 0 === mk ? void 0 : mk.scope) === Gk
-       })).length;
-       if (Gk === Qk.cb) return 1 === xk ? kk("achievements:toastBackfillAccountOne") : kk("achievements:toastBackfillAccountMany", {
-         count: xk.toLocaleString(mk)
-       });
-       const Jk = Hk(kk, Gk);
-       return 1 === xk ? kk("achievements:toastBackfillOne", {
-         game: Jk
-       }) : kk("achievements:toastBackfillMany", {
-         count: xk.toLocaleString(mk),
-         game: Jk
-       })
+     function IV(VV) {
+       var GV, FV;
+       return null !== (GV = null === (FV = kV.e.getDefinition(VV)) || void 0 === FV ? void 0 : FV.description) && void 0 !== GV ? GV : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L218-L224` → after: `L172-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L172-L174) · [Before (L218-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L218-L224)

```diff
-     function jk(kk, mk, Gk) {
-       const Qk = Gk.amount.toLocaleString(mk);
-       return 1 === Gk.amount ? kk(`achievements:reward_${Gk.currency}_one`, {
-         count: Qk
-       }) : kk(`achievements:reward_${Gk.currency}_many`, {
-         count: Qk
-       })
+     function dV(VV) {
+       const GV = (0, iV.n)(VV);
+       return null !== GV && void 0 !== kV.e.getDefinition(VV) && (0, fV.e)(GV.scope)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L227-L238` → after: `L177-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L177-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/312.js#L177-L185) · [Before (L227-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/312.js#L227-L238)

```diff
-     function Mk() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-       return (0, ck.k)((0, xk.z)(kk))
-     }
- 
-     function nk(kk, mk, Gk) {
-       return Mk(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? ek(kk, mk, Gk) : null
-     }
- 
-     function ek(kk, mk, Gk) {
-       return Gk > 0 ? kk("achievements:seasonPassXp", {
-         xp: Gk.toLocaleString(mk)
+     function XV(VV) {
+       let {
+         achievementKey: GV
+       } = VV;
+       const FV = (0, iV.n)(GV);
+       return FV && kV.e.getDefinition(GV) ? (0, KV.jsx)(lV.d, {
+         scope: FV.scope,
+         id: FV.name,
+         locked: !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/313.js#L4)

```diff
-   41908: (kk, mk, Gk) => {
+   41945: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8-L20` → after: `L745-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L745-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/313.js#L745-L803) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/313.js#L8-L20)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
-       ck = Gk.n(hk),
-       xk = Gk(41925),
-       Hk = Gk(4454),
-       Jk = Gk(41917),
-       dk = Gk(1807),
-       Zk = Gk(1322);
-     const jk = new Map;
-     const Mk = 128;
-     let nk = 0;
- 
-     function ek(kk) {
+     var kV = FV(4497),
+       iV = FV(4500),
+       lV = FV(41945),
+       fV = FV(41952);
+     class KV {
+       constructor(VV) {
+         this.sets = VV, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const GV = VV.filter((VV => VV.games === iV.s));
+         if (1 !== GV.length) throw new Error(`Expected one global achievement set, got ${GV.length}`);
+         this.globalSet = GV[0];
+         for (const FV of VV) this.add(FV);
+         for (const FV of this.setsByGame.values()) FV.sort(((VV, GV) => VV.games.length - GV.games.length))
+       }
+       add(VV) {
+         if (this.setByScope.has(VV.scope) || (0, kV.j)(VV.scope)) throw new Error(`Achievement set scope ${VV.scope} is taken by another set or reads as a custom game's`);
+         if (this.setByScope.set(VV.scope, VV), VV.games !== iV.s)
+ ... (43 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L22-L23` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/313.js#L805) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/313.js#L22-L23)

```diff
-         src: mk,
-         silhouette: Gk
+         set: GV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L25-L187` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/313.js#L807-L808) · [Before (L25-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/313.js#L25-L187)

```diff
-       const [hk] = (0, Qk.useState)((() => nk++)), [ck, xk] = (0, Qk.useState)(!1);
-       if (ck) return null;
-       const Hk = `AchievementArtOutline${hk}${Gk?"Silhouette":""}`;
-       return (0, Zk.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, Zk.jsxs)("filter", {
-           id: Hk,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, Zk.jsx)("feComponentTransfer", {
-             in: Gk ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
-             children: (0, Zk.jsx)("feFuncA", {
-               type: "table",
-               tableValues: "0 1 1 1"
-             })
- ... (147 more removed lines; see GitHub link above)
+       return GV
+     })).sort(((VV, GV) => Number(GV.games === iV.s) - Number(VV.games === iV.s) || (VV.scope < GV.scope ? -1 : VV.scope > GV.scope ? 1 : 0))))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4-L8` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/314.js#L4-L9) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/314.js#L4-L8)

```diff
-   41931: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Zk,
-       f: () => Mk,
-       h: () => jk
+   41979: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       getPlayerAchievementsRequest: () => OV,
+       invalidatePlayerAchievements: () => RV,
+       prefetchPlayerAchievements: () => tV,
+       usePlayerAchievements: () => qV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L10` → after: `L11-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L11-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/314.js#L11-L30) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/314.js#L10)

```diff
-     var Qk = Gk(4458);
+     var kV = FV(76),
+       iV = FV(2269),
+       lV = FV.n(iV),
+       fV = FV(453),
+       KV = FV(472),
+       yV = FV(2461),
+       IV = FV(2019),
+       dV = FV(2284),
+       XV = FV(2279),
+       MV = FV(1472);
+     const LV = new(lV())({
+         ttl: 6e4,
+         max: 100
+       }),
+       jV = new Set;
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L13` → after: `L33-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L33-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/314.js#L33-L72) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/314.js#L13)

```diff
-       return Number.isInteger(kk) && kk > 0 && kk <= Qk.m
+       var GV, FV, kV;
+       return `${null!==(GV=VV.playerUrlId)&&void 0!==GV?GV:""}|${null!==(FV=VV.playerLowerCaseName)&&void 0!==FV?FV:""}|${null!==(kV=VV.achScope)&&void 0!==kV?kV:""}|${!0===VV.achAll}`
+     }
+     const gV = new Set([420, 435]),
+       YV = new WeakSet;
+     const wV = 1500;
+ 
+     function oV(VV, GV) {
+       const FV = eV(GV),
+         kV = LV.get(FV);
+       if ((null === kV || void 0 === kV ? void 0 : kV.userContext) === VV) return kV.response;
+       const iV = async function(VV, GV) {
+         try {
+           return await VV()
+         } catch (kV) {
+           var FV;
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L23` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/314.js#L76-L80) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/314.js#L23)

```diff
-       return void 0 === kk || /(Z|[+-]\d\d:\d\d)$/.test(kk) && !Number.isNaN(Date.parse(kk))
+       return VV.urlId ? {
+         playerUrlId: VV.urlId
+       } : {
+         playerLowerCaseName: VV.name.toLowerCase()
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L27-L726` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/314.js#L84) · [Before (L27-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/314.js#L27-L726)

```diff
-       return void 0 === mk || void 0 !== kk.retiresAt && Date.parse(kk.retiresAt) <= Date.parse(mk) ? kk : {
-         ...kk,
-         retiresAt: mk
-       }
-     }
-     const dk = function(kk) {
-         var mk, Gk, dk, Zk, jk;
-         const Mk = null !== (mk = kk.counters) && void 0 !== mk ? mk : {},
-           nk = function(kk) {
-             const mk = [],
-               Gk = kk.scope === Qk.cb;
-             (0, Qk.jb)(kk.scope) || mk.push(`scope must match ${Qk.e} and not be a prototype key`), Gk !== (kk.games === Qk.w) ? mk.push(`games is "${Qk.w}" exactly for the ${Qk.cb} set`) : 0 === kk.games.length && mk.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: hk = null
-             } = kk;
-             null === hk || Number.isInteger(hk) && hk > 0 || mk.push("seedVersion must be a positive integer");
- ... (684 more removed lines; see GitHub link above)
+       oV(VV, OV(GV))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L730-L733` → after: `L88-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L88-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/314.js#L88-L95) · [Before (L730-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/314.js#L730-L733)

```diff
-       let mk = null;
-       for (const {
-           startsAtMs: Gk,
-           endsAtMs: hk
+       const {
+         userContext: GV,
+         isUserContextUpdating: FV
+       } = (0, MV.e)(), iV = null === VV || void 0 === VV ? void 0 : VV.playerUrlId, lV = null === VV || void 0 === VV ? void 0 : VV.playerLowerCaseName, fV = null === VV || void 0 === VV ? void 0 : VV.achScope, KV = null === VV || void 0 === VV ? void 0 : VV.achAll, yV = VV && eV … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L735-L764` → after: `L97-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L97-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/314.js#L97-L112) · [Before (L735-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/314.js#L735-L764)

```diff
-         of Qk.p)
-         for (const Qk of [Gk, hk]) Qk > kk && (null === mk || Qk < mk) && (mk = Qk);
-       return mk
-     }
-   },
-   41925: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => Hk,
-       d: () => Jk
-     });
-     var Qk = Gk(4454),
-       hk = Gk(4458),
-       ck = Gk(41931),
-       xk = Gk(41936);
-     class Hk {
-       constructor(kk) {
- ... (14 more removed lines; see GitHub link above)
+       }), [XV, LV] = (0, kV.useState)(0);
+       return (0, kV.useEffect)((() => {
+         const VV = () => {
+           LV((VV => VV + 1))
+         };
+         return jV.add(VV), () => {
+           jV.delete(VV)
+         }
+       }), []), (0, kV.useEffect)((() => {
+         if (null === yV || FV) return;
+         let VV = !0;
+         return dV((VV => VV.key === yV && VV.userContext === GV && "loaded" === VV.state.status ? VV : {
+           key: yV,
+           userContext: GV,
+           state: {
+             status: "loading"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L766-L800` → after: `L114-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L114-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/314.js#L114-L140) · [Before (L766-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/314.js#L766-L800)

```diff
-       }
-       getAchievementSet(kk) {
-         var mk;
-         return null !== (mk = this.setByScope.get(kk)) && void 0 !== mk ? mk : null
-       }
-       getAchievementSetsForGame(kk) {
-         var mk;
-         return null !== (mk = this.setsByGame.get(kk)) && void 0 !== mk ? mk : []
-       }
-       getModeKey(kk) {
-         var mk, Gk;
-         return null !== (mk = null === (Gk = this.getAchievementSetsForGame(kk)[0]) || void 0 === Gk ? void 0 : Gk.scope) && void 0 !== mk ? mk : kk
-       }
-       getDefinition(kk) {
-         const mk = (0, Qk.j)(kk),
-           Gk = mk && this.getAchievementSet(mk.scope);
- ... (19 more removed lines; see GitHub link above)
+         })), oV(GV, {
+           playerUrlId: iV,
+           playerLowerCaseName: lV,
+           achScope: fV,
+           achAll: KV
+         }).then((FV => {
+           VV && dV({
+             key: yV,
+             userContext: GV,
+             state: {
+               status: "loaded",
+               response: FV
+             }
+           })
+         })).catch((FV => {
+           console.error("Failed to load player achievements", FV), VV && dV({
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/315.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/315.js#L2)

```diff
- export const ids = [315];
+ export const ids = [314, 315];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4` → after: `L4-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L681) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/315.js#L4)

```diff
-   41951: (kk, mk, Gk) => {
+   44450: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => yV,
+       h: () => KV
+     });
+     var kV = FV(4500),
+       iV = FV(1565),
+       lV = FV(41961),
+       fV = FV(1444);
+ 
+     function KV(VV) {
+       return `AchievementDifficulty-${VV}`
+     }
+ 
+     function yV(VV) {
+       let {
+ ... (662 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L11-L12` → after: `L688-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/315.js#L688-L689) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/315.js#L11-L12)

```diff
-     var Qk = Gk(68),
-       hk = Gk(2161),
+     var kV = FV(76),
+       iV = FV(2269),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L14-L20` → after: `L691-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L691-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/315.js#L691-L697) · [Before (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/315.js#L14-L20)

```diff
-       xk = Gk(730),
-       Hk = Gk(745),
-       Jk = Gk(2349),
-       dk = Gk(1958),
-       Zk = Gk(2174),
-       jk = Gk(2168),
-       Mk = Gk(1355);
+       fV = FV(453),
+       KV = FV(472),
+       yV = FV(2461),
+       IV = FV(2019),
+       dV = FV(2284),
+       XV = FV(2279),
+       MV = FV(1472);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L34` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/315.js#L711) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/315.js#L34)

```diff
-       return `${null!==(mk=kk.playerUrlId)&&void 0!==mk?mk:""}|${null!==(Gk=kk.playerLowerCaseName)&&void 0!==Gk?Gk:""}|${null!==(Qk=kk.achScope)&&void 0!==Qk?Qk:""}|${!0===kk.achAll}`
+       return `${null!==(GV=VV.playerUrlId)&&void 0!==GV?GV:""}|${null!==(FV=VV.playerLowerCaseName)&&void 0!==FV?FV:""}|${null!==(kV=VV.achScope)&&void 0!==kV?kV:""}|${!0===VV.achAll}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L49-L50` → after: `L726-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/315.js#L726-L727) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/315.js#L49-L50)

```diff
-           if (!(Qk instanceof xk.b) || 429 !== Qk.httpCode) throw Qk;
-           if (await (0, Hk.L)((0, Zk.f)(Math.max(pk, null !== (Gk = Qk.retryAfterMs) && void 0 !== Gk ? Gk : 0))), !mk()) throw lk.add(Qk), Qk;
+           if (!(kV instanceof fV.e) || 429 !== kV.httpCode) throw kV;
+           if (await (0, KV.J)((0, dV.k)(Math.max(wV, null !== (FV = kV.retryAfterMs) && void 0 !== FV ? FV : 0))), !GV()) throw YV.add(kV), kV;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L53` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/315.js#L730) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/315.js#L53)

```diff
-       }((() => dk.b.makeSocialApiRequest("/social/get-player-achievements", kk, mk)), (() => {
+       }((() => IV.e.makeSocialApiRequest("/social/get-player-achievements", VV, GV)), (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L58` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/315.js#L735) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/315.js#L58)

```diff
-         return null === kk.achView ? kk : {
+         return null === VV.achView ? VV : {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L60-L61` → after: `L737-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/315.js#L737-L738) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/315.js#L60-L61)

```diff
-           achReleasedScopes: null !== (mk = kk.achReleasedScopes) && void 0 !== mk ? mk : [],
-           achOwnAll: null !== (Gk = kk.achOwnAll) && void 0 !== Gk ? Gk : null
+           achReleasedScopes: null !== (GV = VV.achReleasedScopes) && void 0 !== GV ? GV : [],
+           achOwnAll: null !== (FV = VV.achOwnAll) && void 0 !== FV ? FV : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L70` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/315.js#L747) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/315.js#L70)

```diff
-           kk instanceof xk.b && gk.has(kk.httpCode) || kk instanceof Error && lk.has(kk) || (0, Jk.reportClientError)("uncaught", kk, `achievements_${(0,jk.h)(kk)}`)
+           VV instanceof fV.e && gV.has(VV.httpCode) || VV instanceof Error && YV.has(VV) || (0, yV.reportClientError)("uncaught", VV, `achievements_${(0,XV.k)(VV)}`)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L91` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/315.js#L768) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/315.js#L91)

```diff
-       } = (0, Mk.b)(), hk = null === kk || void 0 === kk ? void 0 : kk.playerUrlId, ck = null === kk || void 0 === kk ? void 0 : kk.playerLowerCaseName, xk = null === kk || void 0 === kk ? void 0 : kk.achScope, Hk = null === kk || void 0 === kk ? void 0 : kk.achAll, Jk = kk && Uk … [truncated]
+       } = (0, MV.e)(), iV = null === VV || void 0 === VV ? void 0 : VV.playerUrlId, lV = null === VV || void 0 === VV ? void 0 : VV.playerLowerCaseName, fV = null === VV || void 0 === VV ? void 0 : VV.achScope, KV = null === VV || void 0 === VV ? void 0 : VV.achAll, yV = VV && eV … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L108` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/315.js#L785) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/315.js#L108)

```diff
-         return Zk((kk => kk.key === Jk && kk.userContext === mk && "loaded" === kk.state.status ? kk : {
+         return dV((VV => VV.key === yV && VV.userContext === GV && "loaded" === VV.state.status ? VV : {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L143` → after: `L820-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L820-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/315.js#L820-L839) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/315.js#L143)

```diff
-   }
+   },
+   42505: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => iV,
+       h: () => kV,
+       l: () => KV
+     });
+     const kV = "Plugin|Achievements",
+       iV = 8,
+       lV = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+ 
+     function fV(VV) {
+       return "object" === typeof VV && null !== VV && !Array.isArray(VV)
+     }
+ 
+     function KV(VV) {
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/316.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/316.js#L2)

```diff
- export const ids = [315, 316];
+ export const ids = [316];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4-L272` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/316.js#L4) · [Before (L4-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L272)

```diff
-   44447: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Jk,
-       c: () => Hk
-     });
-     var Qk = Gk(4458),
-       hk = Gk(1424),
-       ck = Gk(41939),
-       xk = Gk(1322);
- 
-     function Hk(kk) {
-       return `AchievementDifficulty-${kk}`
-     }
- 
-     function Jk(kk) {
-       let {
- ... (253 more removed lines; see GitHub link above)
+   41993: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L275-L276` → after: `L7-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/316.js#L7-L10) · [Before (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/316.js#L275-L276)

```diff
-       d: () => dk,
-       e: () => nk
+       f: () => KV,
+       j: () => IV,
+       m: () => yV,
+       o: () => wV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L278-L298` → after: `L12-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/316.js#L12-L359) · [Before (L278-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/316.js#L278-L298)

```diff
-     var Qk = Gk(68),
-       hk = Gk(44422);
- 
-     function ck(kk) {
-       let {
-         achRarities: mk
-       } = kk;
-       return new Map(Object.entries(mk).map((kk => {
-         let [mk, {
-           achPercent: Gk,
-           achTier: Qk
-         }] = kk;
-         return [mk, {
-           percent: Gk,
-           tier: Qk
-         }]
- ... (5 more removed lines; see GitHub link above)
+     var kV = FV(479),
+       iV = FV(2435),
+       lV = FV(7867);
+     class fV {
+       constructor(VV, GV) {
+         this.width = VV, this.capacity = GV, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(VV * GV)
+       }
+       push(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const FV = this.data,
+           kV = this.next * this.width;
+         for (let iV = 0; iV < this.width; iV++) FV[kV + iV] = VV[GV + iV];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (332 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L301-L336` → after: `L362-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L362-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/316.js#L362-L364) · [Before (L301-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/316.js#L301-L336)

```diff
-       const [kk, mk] = (0, Qk.useState)((() => hk.achievementClientState.getSnapshot()));
-       return (0, Qk.useEffect)((() => (mk(hk.achievementClientState.getSnapshot()), hk.achievementClientState.subscribe((() => {
-         mk(hk.achievementClientState.getSnapshot())
-       })))), []), kk
-     }
-     const Zk = new class {
-       constructor(kk) {
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = kk, this.now = mk, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
-       }
-       get() {
-         return this.rarities
-       }
-       subscribe(kk) {
-         return this.listeners.add(kk), () => {
-           this.listeners.delete(kk)
- ... (20 more removed lines; see GitHub link above)
+       var VV;
+       null === (VV = eV) || void 0 === VV || VV.endTake()
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L339-L439` → after: `L367-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L367-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/316.js#L367-L379) · [Before (L339-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/316.js#L339-L439)

```diff
-       const [kk, mk] = (0, Qk.useState)((() => Zk.get()));
-       return (0, Qk.useEffect)((() => (Zk.load(), mk(Zk.get()), Zk.subscribe((() => {
-         mk(Zk.get())
-       })))), []), kk
-     }
-     const Mk = (0, Qk.createContext)(null);
- 
-     function nk() {
-       const kk = (0, Qk.useContext)(Mk),
-         {
-           gameState: mk
-         } = (0, Jk.o)(["gameState"]),
-         {
-           hasRecord: Gk
-         } = dk();
-       return null !== kk && void 0 !== kk ? kk : "inGame" === mk && Gk
- ... (85 more removed lines; see GitHub link above)
+       var VV;
+       null === (VV = eV) || void 0 === VV || VV.droppedCopy()
+     }
+     async function oV(VV) {
+       var GV;
+       null === (GV = eV) || void 0 === GV || GV.takeRecords();
+       const {
+         clientHintsRead: kV,
+         debugDeviceLines: iV
+       } = await FV.e(38).then((() => FV(10476)));
+       await kV, IV.o.save({
+         ...VV,
+         device: iV()
```
