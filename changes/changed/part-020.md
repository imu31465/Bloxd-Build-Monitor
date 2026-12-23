# Changed — Bundle Modifications Report (Part 020 / 099)

- **Updated at**: `2026-12-24T01:04 JST`
- **Part**: `20 / 99` (**324** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/125.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/125.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1)

#### 8. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L48-L52` → after: `L252-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L252-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L252-L290) · [Before (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L48-L52)

```diff
-       } = (0, ck.F)();
-       return mk.isMvp || mk.isSvp ? (0, nk.jsx)("span", {
-         className: hk()("PostMatchTag", mk.isMvp ? "Tag-mvp" : "Tag-svp"),
-         children: Gk(mk.isMvp ? "postMatch:mvp" : "postMatch:svp")
-       }) : null
+       } = (0, dV.D)(), iV = null !== FV && GV.prizeGoals.some(((VV, GV) => FV[GV] >= VV.target));
+       let lV = 1 === GV.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return iV && (lV = "gameEvents:prizeEarned"), (0, gV.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, gV.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: kV(lV)
+         }), (0, gV.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: GV.prizeGoals.map(((VV, GV) => {
+             const iV = null === FV ? null : Math.min(FV[GV], VV.target);
+             return (0, gV.jsxs)(KV.Fragment, {
+               children: [GV > 0 && (0, gV.jsx)("div", {
+                 className: "GameEventPanelGoalsOr",
+                 children: kV("gameEvents:goalsOr")
+               }), (0, gV.jsxs)("div", {
+ ... (23 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L57` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L333) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L57)

```diff
-         row: mk
+         gameNameWithVariation: GV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L59-L64` → after: `L335-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L335-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L335-L602) · [Before (L59-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L59-L64)

```diff
-       const {
-         t: Gk
-       } = (0, ck.F)();
-       return !0 !== mk.left ? null : (0, nk.jsx)("span", {
-         className: "PostMatchTag Tag-left",
-         children: Gk("postMatch:left")
+       const FV = (0, BV.C)(GV),
+         [kV, iV] = (0, gV.useState)(null);
+       if ((0, gV.useEffect)((() => {
+           if (!FV) return;
+           let VV = !0;
+           return Promise.all([(0, mV.j)(FV), (0, CV.h)()]).then((GV => {
+             let [FV] = GV;
+             VV && iV(FV)
+           })).catch((VV => {
+             console.error(`Failed to load the page copy for ${FV.name}`, VV)
+           })), () => {
+             VV = !1
+           }
+         }), [FV]), !FV || !kV || kV.name !== FV.name) return null;
+       const lV = (0, mV.h)(kV),
+         fV = new Set((0, DV.d)((0, UV.l)()).map((VV => (0, BV.t)(VV)))),
+ ... (252 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L70` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L608) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L70)

```diff
-         row: mk
+         icon: GV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L72-L78` → after: `L610-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L610-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L610-L633) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L72-L78)

```diff
-       const {
-         t: Gk
-       } = (0, ck.F)();
-       return mk.isViewer ? (0, nk.jsx)("span", {
-         className: "PostMatchTag Tag-you",
-         children: Gk("postMatch:you")
-       }) : null
+       const [FV, kV] = (0, gV.useState)(null), [iV, lV] = (0, gV.useState)(!1);
+       return (0, gV.useEffect)((() => {
+         let VV = !0;
+         return function(VV) {
+           let GV = LG.get(VV);
+           return void 0 === GV && (GV = (0, hV.e)().then((GV => {
+             let {
+               drawBlockIcon: FV
+             } = GV;
+             return FV(VV, XG, MG, (() => dG[VV]))
+           })).then((VV => VV.toDataURL())), LG.set(VV, GV), GV.catch((() => {
+             LG.delete(VV)
+           }))), GV
+         }(GV).then((GV => {
+           VV && kV(GV)
+         }), (FV => {
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L84-L85` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L638-L639) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L84-L85)

```diff
-         view: mk,
-         lobbyOutfits: Gk
+         url: GV,
+         smooth: FV = !1
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L87-L109` → after: `L641-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L641-L643) · [Before (L87-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L87-L109)

```diff
-       const Qk = mk.groups.flatMap((kk => {
-         if (mk.Ej.teams || kk.rows.length <= lk) return [{
-           key: kk.team,
-           group: kk
-         }];
-         const Gk = Math.ceil(kk.rows.length / 2);
-         return [{
-           key: `${kk.team}-1`,
-           group: {
-             ...kk,
-             rows: kk.rows.slice(0, Gk)
-           }
-         }, {
-           key: `${kk.team}-2`,
-           group: {
-             ...kk,
- ... (7 more removed lines; see GitHub link above)
+       return (0, EV.jsx)("span", {
+         className: RV()("RankedTierIcon", {
+           RankedTierIconSmooth: FV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L111-L115` → after: `L645-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L645-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L645-L648) · [Before (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L111-L115)

```diff
-         children: Qk.map((kk => (0, nk.jsx)(qk, {
-           view: mk,
-           group: kk.group,
-           lobbyOutfits: Gk
-         }, kk.key)))
+         style: void 0 === GV ? void 0 : {
+           backgroundImage: `url("${GV}")`
+         },
+         "aria-hidden": "true"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L122-L124` → after: `L654-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L654-L655) · [Before (L122-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L122-L124)

```diff
-         view: Gk,
-         group: Qk,
-         lobbyOutfits: dk
+         name: GV,
+         color: FV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L126-L133` → after: `L657-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L657-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L657-L660) · [Before (L126-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L126-L133)

```diff
-       const {
-         t: Mk
-       } = (0, ck.F)(), lk = (0, xk.g)("players", Zk.e), pk = dk ? lk : Zk.e, {
-         columns: qk
-       } = Gk.Ej, Ck = !Gk.Ej.teams;
-       return (0, nk.jsxs)("table", {
-         className: hk()("PostMatchTable", {
-           Won: Qk.won
+       const kV = GV === jG;
+       return (0, EV.jsx)("span", {
+         className: RV()("RankedTierName", {
+           RankedTierNameTop: kV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L135-L136` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L662-L663) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L135-L136)

```diff
-         style: {
-           "--teamColour": null !== (mk = Qk.colour) && void 0 !== mk ? mk : void 0
+         style: kV ? void 0 : {
+           color: (0, bV.e)(FV)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L138-L148` → after: `L665-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L665-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L665-L697) · [Before (L138-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L138-L148)

```diff
-         children: [(0, nk.jsx)("thead", {
-           children: (0, nk.jsxs)("tr", {
-             children: [(0, nk.jsxs)("th", {
-               className: "PostMatchTableName",
-               children: [Ck && Mk("postMatch:player"), !Ck && (0, nk.jsxs)("span", {
-                 className: "PostMatchTableTeam",
-                 children: [(0, nk.jsx)(ek, {
-                   Ej: Gk.Ej,
-                   group: Qk
-                 }), Qk.won && (0, nk.jsx)(Hk.c, {
-                   name: "trophy"
+         children: GV
+       })
+     }
+     var wG = FV(1863),
+       oG = FV(1683);
+ 
+     function OG(VV) {
+       let {
+         min: GV,
+         max: FV
+       } = VV;
+       return FV === 1 / 0 ? `${GV}+` : `${GV}\u2013${FV-1}`
+     }
+ 
+     function tG() {
+       const {
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L155-L186` → after: `L700-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L700-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L700-L727) · [Before (L155-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L155-L186)

```diff
-             }, kk.key)))]
-           })
-         }), (0, nk.jsx)("tbody", {
-           children: Qk.rows.map((kk => {
-             const mk = (0, Zk.t)(kk, pk.byId);
-             return (0, nk.jsxs)("tr", {
-               className: hk()({
-                 IsLocal: kk.isLocal,
-                 Won: kk.won,
-                 Left: !0 === kk.left
-               }),
-               children: [(0, nk.jsx)("td", {
-                 className: "PostMatchTableName",
-                 children: (0, nk.jsxs)("div", {
-                   className: "PostMatchTablePlayer",
-                   children: [Ck && (0, nk.jsx)("span", {
- ... (16 more removed lines; see GitHub link above)
+             }), (0, EV.jsx)("tbody", {
+               children: SV().reverse().map((VV => (0, EV.jsxs)("tr", {
+                 children: [(0, EV.jsx)("th", {
+                   scope: "row",
+                   children: (0, EV.jsxs)("div", {
+                     className: "RankGuideRank",
+                     children: [(0, EV.jsx)(RG, {
+                       icon: VV.icon
+                     }), (0, EV.jsx)(YG, {
+                       name: VV.name,
+                       color: VV.color
+                     })]
+                   })
+                 }), (0, EV.jsxs)("td", {
+                   children: [(0, EV.jsx)("div", {
+                     className: "RankGuideRange",
+ ... (12 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L188-L196` → after: `L729-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L729-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L729-L732) · [Before (L188-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L188-L196)

```diff
-                 })
-               }), qk.map((mk => {
-                 var Gk;
-                 return (0, nk.jsx)("td", {
-                   children: null !== (Gk = kk.stats[mk.key]) && void 0 !== Gk ? Gk : 0
-                 }, mk.key)
-               }))]
-             }, kk.index)
-           }))
+                 })]
+               }, VV.name)))
+             })]
+           })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L200-L208` → after: `L736-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L736-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L736-L748) · [Before (L200-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L200-L208)

```diff
-   },
-   10147: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Jk
-     });
-     var Qk = Gk(1807),
-       hk = Gk(2748),
-       ck = Gk(2548),
-       xk = Gk(1322);
+     let qG = !1;
+ 
+     function AG() {
+       if (qG) return;
+       qG = !0;
+       wG.NotificationProvider.showCustomPopup({
+         body: (0, EV.jsx)(tG, {}),
+         middleScreenPopupClassName: "RankGuidePopup"
+       }).getResult().then((() => {
+         qG = !1
+       }))
+     }
+     const TG = vV();
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L211-L224` → after: `L751-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L751-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L751-L757) · [Before (L211-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L211-L224)

```diff
-       let {
-         column: mk
-       } = kk;
-       const Gk = mk.icon;
-       return void 0 === Gk ? null : "item" in Gk ? (0, xk.jsx)("span", {
-         className: "PostMatchStatIcon PostMatchItemIcon",
-         children: (0, xk.jsx)(hk.b, {
-           itemName: Gk.item,
-           amount: 0
-         })
-       }) : (0, xk.jsx)(Qk.c, {
-         className: "PostMatchStatIcon",
-         name: Gk.icon
-       })
+       return `rankedStandingLines:${VV}`
+     }
+ 
+     function pG(VV, GV) {
+       try {
+         localStorage.setItem(cG(VV), String(GV))
+       } catch {}
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L229` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L763) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L229)

```diff
-         column: mk
+         standing: FV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L232-L234` → after: `L774-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L774-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L774-L777) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L232-L234)

```diff
-         className: "PostMatchStatLabel",
-         children: [(0, xk.jsx)(Hk, {
-           column: mk
+         className: "RankedStanding",
+         children: [(0, EV.jsx)(zV.e, {
+           name: "pc" === FV.inputClass ? "desktop" : "mobile-screen-button",
+           className: "RankedStandingDevice"
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L236-L239` → after: `L779-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L779-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L779-L790) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L236-L239)

```diff
-           className: "PostMatchStatName",
-           children: (0, xk.jsx)(ck.d, {
-             text: mk.label
-           })
+           className: "RankedStandingDeviceName",
+           children: "pc" === FV.inputClass ? kV("homePage:rankedOnPc") : kV("homePage:rankedOnPhone")
+         }), iV && (0, EV.jsx)(RG, {
+           icon: iV.icon
+         }), null !== FV.tierName && null !== FV.tierColor ? (0, EV.jsx)(YG, {
+           name: FV.tierName,
+           color: FV.tierColor
+         }) : (0, EV.jsx)("span", {
+           children: kV("homePage:rankedUnranked")
+         }), (0, EV.jsx)("span", {
+           className: "RankedStandingMmr",
+           children: null !== (GV = FV.mmr) && void 0 !== GV ? GV : `${Math.min(FV.gamesPlayed,rV)}/${rV}`
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L264-L265` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L797) · [Before (L264-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L264-L265)

```diff
-         view: mk,
-         lobbyOutfits: Gk
+         gameNameWithVariation: GV
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L267-L276` → after: `L799-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L799-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L799-L853) · [Before (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L267-L276)

```diff
-       const ck = (0, Hk.g)("players", jk.e),
-         Xk = Gk ? ck : jk.e,
-         Uk = mk.advanced,
-         [gk, lk] = (0, hk.useState)((() => new Set)),
-         pk = mk.groups.flatMap((kk => kk.rows)),
-         qk = (0, hk.useRef)(null),
-         {
-           after: Ck
-         } = (0, nk.d)(qk, "x");
-       return (0, ek.jsx)("div", {
+       const {
+         t: FV
+       } = (0, IV.D)(), {
+         userContext: kV,
+         isUserContextUpdating: iV
+       } = (0, tV.e)(), lV = (0, PV.vb)(GV), fV = (0, PV.Ab)(GV) === HV && function(VV) {
+         return nV.includes(VV)
+       }(lV), [KV, yV] = (0, gV.useState)(null), dV = `${kV.getPlayerName()}|${GV}`;
+       (0, gV.useEffect)((() => {
+         let VV = !0;
+         return fV && !iV && async function(VV, GV) {
+           try {
+             const FV = await (0, sV.postJsonWithMetricsCookiesAndJsonResponse)(`${xV.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
+               variation: GV
+             }, {
+               retries: 1
+ ... (39 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L278-L279` → after: `L855-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L855-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L855-L902) · [Before (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L278-L279)

```diff
-         className: xk()("PostMatchAdvanced", {
-           MoreRight: Ck
+         type: "button",
+         className: "RankedStandings",
+         "aria-haspopup": "dialog",
+         onClick: (0, NV.f)(AG),
+         children: [(0, EV.jsx)("span", {
+           className: "RankedStandingsLabel",
+           children: FV("homePage:rankGuide")
+         }), XV.map((VV => (0, EV.jsx)(aG, {
+           standing: VV
+         }, VV.inputClass)))]
+       })
+     }
+     var mG = FV(1988),
+       DG = FV(116),
+       CG = FV(2019),
+       UG = FV(7231),
+ ... (32 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L281-L361` → after: `L904-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L904-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L904-L913) · [Before (L281-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L281-L361)

```diff
-         children: (0, ek.jsxs)("table", {
-           className: "PostMatchAdvancedTable",
-           children: [(0, ek.jsx)("thead", {
-             children: (0, ek.jsxs)("tr", {
-               children: [(0, ek.jsx)("th", {
-                 className: "PostMatchAdvancedCorner"
-               }), pk.map((kk => {
-                 var mk;
-                 const Gk = (0, jk.t)(kk, Xk.byId);
-                 return (0, ek.jsxs)("th", {
-                   className: xk()("PostMatchAdvancedPlayer", {
-                     IsLocal: kk.isLocal,
-                     Left: !0 === kk.left
-                   }),
-                   style: {
-                     "--teamColour": null !== (mk = kk.colour) && void 0 !== mk ? mk : void 0
- ... (65 more removed lines; see GitHub link above)
+         children: (0, EV.jsx)(zV.e, {
+           name: FV ? "triangle-exclamation" : "star"
+         })
+       }) : (0, EV.jsx)("div", {
+         className: RV()("FeaturedGamesPopupSlotThumbnail", yV.h),
+         style: (0, yV.g)(iV),
+         role: "img",
+         "aria-label": GV.name,
+         children: (0, EV.jsx)(yV.d, {
+           image: iV
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L375-L378` → after: `L920-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L920-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L920-L921) · [Before (L375-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L375-L378)

```diff
-         Ej: mk,
-         view: Gk,
-         advancedOpen: hk,
-         lobbyOutfits: ck = !0
+         schematicId: GV,
+         gameName: FV
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L381-L387` → after: `L945-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L945-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L945-L1023) · [Before (L381-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L381-L387)

```diff
-         className: "PostMatchBody",
-         children: [hk && (0, ek.jsx)(Xk, {
-           view: Gk,
-           lobbyOutfits: ck
-         }), !hk && mk.columns.length > 0 && (0, ek.jsx)(Qk.f, {
-           view: Gk,
-           lobbyOutfits: ck
+         className: "FeaturedGamesPopupBody",
+         children: [(0, EV.jsx)(oG.d, {
+           role: "heading",
+           "aria-level": 1,
+           children: "Featured Games"
+         }), !fV && !yV && (0, EV.jsx)("div", {
+           className: "FeaturedGamesPopupLoader",
+           children: (0, EV.jsx)(mG.c, {})
+         }), yV && (0, EV.jsx)("div", {
+           className: "FeaturedGamesPopupError",
+           children: yV
+         }), fV && (0, EV.jsxs)(EV.Fragment, {
+           children: [(0, EV.jsx)("div", {
+             className: "FeaturedGamesPopupSlots",
+             children: fV.map((VV => {
+               const FV = VV.schematicId === GV,
+ ... (63 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L391-L407` → after: `L1027-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1027-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1027-L1030) · [Before (L391-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L391-L407)

```diff
-   },
-   10139: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       A: () => xk,
-       e: () => jk,
-       i: () => Uk,
-       k: () => Mk,
-       n: () => Hk,
-       p: () => dk,
-       q: () => Zk,
-       t: () => nk,
-       u: () => gk,
-       w: () => Xk
-     });
-     var Qk = Gk(450),
-       hk = Gk(7179);
- ... (1 more removed lines; see GitHub link above)
+     var lF = FV(7344),
+       fF = FV(7091);
+     const KF = 8,
+       yF = 12;
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L410` → after: `L1033-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1033-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1033-L1055) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L410)

```diff
-       return Math.min(kk.winners.length, ck)
+       let {
+         customLobbies: GV,
+         favouriteLobbies: FV,
+         toggleLikeLobby: kV,
+         showReport: iV
+       } = VV;
+       const [lV, fV] = (0, gV.useState)(KF);
+       return (0, gV.useEffect)((() => {
+         if (lV >= GV.length) return;
+         let VV = !0;
+         return (0, CV.h)().then((() => {
+           VV && fV(lV + yF)
+         })), () => {
+           VV = !1
+         }
+       }), [lV, GV.length]), (0, EV.jsx)(EV.Fragment, {
+ ... (7 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L414-L451` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1090) · [Before (L414-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L414-L451)

```diff
-       var Gk;
-       let hk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const ck = new Set(kk.winnerIndices),
-         xk = new Set(kk.svpIndices),
-         Hk = kk.players.map(((Gk, Hk) => {
-           var Jk;
-           return {
-             ...Gk,
-             index: Hk,
-             isLocal: null !== mk && Gk.id === mk,
-             isViewer: null !== hk && hk !== mk && Gk.id === hk,
-             won: ck.has(Hk),
-             isMvp: kk.mvpIndex === Hk,
-             isSvp: xk.has(Hk),
-             colour: kk.teams && null !== Gk.team && null !== (Jk = (0, Qk.fb)(Gk.team)) && void 0 !== Jk ? Jk : null
-           }
- ... (22 more removed lines; see GitHub link above)
+       const FV = hG.j[VV.schematicId];
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L453-L473` → after: `L1092-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1092-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1092-L1106) · [Before (L453-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L453-L473)

```diff
-         Ej: kk,
-         result: Jk(kk, dk),
-         rows: Hk,
-         local: dk,
-         groups: Zk,
-         winners: Hk.filter((kk => kk.won && !0 !== kk.left)),
-         winningGroup: kk.teams ? Zk.find((kk => kk.won)) : void 0,
-         advanced: ek(kk, Hk)
-       }
-     }
- 
-     function Jk(kk, mk) {
-       switch (kk.outcome) {
-         case "coop":
-           return "coop";
-         case "draw":
- ... (5 more removed lines; see GitHub link above)
+         listedVariations: [],
+         backgroundImage: (0, fV.h)(VV, "large"),
+         badges: (0, XV.filterBadges)(null === FV || void 0 === FV ? void 0 : FV.badges),
+         category: VV.gameCategory,
+         title: void 0 !== (null === FV || void 0 === FV ? void 0 : FV.title) ? GV(FV.title) : VV.name,
+         variationTitle: null,
+         description: void 0 !== (null === FV || void 0 === FV ? void 0 : FV.description) ? GV(FV.description) : VV.description,
+         ownerSocialPreviewWithoutLocation: "owner" in VV ? VV.owner : null,
+         ccu: VV.ccu,
+         favourites: VV.favourites,
+         isFavourite: null,
+         useRejoinLastLobbyButton: "persistWorld" in VV ? VV.persistWorld : null,
+         showWorldsInsteadOfCustomLobbies: !1,
+         canCreateCustomLobbies: !0,
+         countdownInformation: null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L478-L483` → after: `L1111-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1111-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1111-L1118) · [Before (L478-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L478-L483)

```diff
-       return kk.players.some((kk => null !== kk.place))
-     }
- 
-     function Zk(kk) {
-       var mk;
-       return !0 === kk.left ? kk.index + 1 : null !== (mk = kk.place) && void 0 !== mk ? mk : kk.index + 1
+       var GV, FV, kV;
+       return null !== (GV = null !== (FV = (0, wF.n)() ? function(VV) {
+         for (const [GV, FV] of Object.entries(oF)) {
+           const kV = [GV, ...FV.map((VV => (0, PV.yb)(GV, VV)))];
+           if (kV.includes(VV)) return kV
+         }
+         return null
+       }(VV) : null) && void 0 !== FV ? FV : null === (kV = hG.d[VV]) || void 0 === kV ? void 0 : kV.listedVariations) && void 0 !== GV ? GV : null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L485-L489` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1120) · [Before (L485-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L485-L489)

```diff
-     const jk = {
-       ids: [],
-       byId: {},
-       localId: null
-     };
+     const TF = (0, QG.d)() ? (0, gV.lazy)((() => Promise.all([FV.e(313), FV.e(307), FV.e(311), FV.e(315), FV.e(294)]).then((() => FV(44367))))) : null;
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L491-L494` → after: `L1122-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1122-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1122-L1130) · [Before (L491-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L491-L494)

```diff
-     function Mk(kk, mk) {
-       var Gk, Qk;
-       const ck = null === (Gk = mk[kk.id]) || void 0 === Gk ? void 0 : Gk.cosmetics;
-       return ck ? Object.entries((0, hk.p)(ck)) : null !== (Qk = kk.cosmetics) && void 0 !== Qk ? Qk : []
+     function cF() {
+       const {
+         gameNameWithVariation: VV
+       } = (0, EG.r)();
+       if ((0, gV.useEffect)(LF.p, []), VV && (0, SG.v)(VV)) return (0, EV.jsx)(pF, {
+         urlId: VV
+       }, VV);
+       const GV = VV && (0, PG.j)(VV) ? VV : "firstParty";
+       return (0, EV.jsx)(BF, {}, GV)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L497-L500` → after: `L1133-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1133-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1133-L1170) · [Before (L497-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L497-L500)

```diff
-     function nk(kk, mk) {
-       var Gk;
-       const Qk = null === (Gk = mk[kk.id]) || void 0 === Gk ? void 0 : Gk.cosmetics;
-       return Qk || (void 0 !== kk.cosmetics ? Object.fromEntries(kk.cosmetics) : void 0)
+     function pF(VV) {
+       let {
+         urlId: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, IV.D)(), {
+         userContext: kV,
+         isUserContextUpdating: iV
+       } = (0, tV.e)(), lV = (0, gV.useMemo)((() => (0, JG.k)(GV)), [GV]);
+       (0, gV.useMemo)((() => {
+         if (null === lV) return;
+         const VV = sV.userContextManager.peekCurrentUserContext();
+         (null !== VV ? CG.e.getGame(VV, lV.schematicId) : sV.userContextManager.getCurrentUserContext().then((VV => CG.e.getGame(VV, lV.schematicId)))).catch((VV => {
+           null === (0, CG.i)(VV) && console.error(`Failed to get the custom game ${lV.schematicId}`, VV), (0, JG.i)(GV)
+         }))
+ ... (22 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L504-L510` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1174) · [Before (L504-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L504-L510)

```diff
-       return kk.advanced.map((kk => ({
-         ...kk,
-         columns: kk.columns.filter((kk => mk.some((mk => {
-           var Gk;
-           return 0 !== (null !== (Gk = mk.stats[kk.key]) && void 0 !== Gk ? Gk : 0)
-         }))))
-       }))).filter((kk => kk.columns.length > 0))
+       (0, uG.navigateToHomePage)(), (0, YF.i)(VV, GV)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L515-L516` → after: `L1224-L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1224-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1224-L1829) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L515-L516)

```diff
-       const Gk = null === (mk = kk.winningGroup) || void 0 === mk ? void 0 : mk.rows;
-       return kk.groups.every((kk => 1 === kk.rows.length)) && 1 === (null === Gk || void 0 === Gk ? void 0 : Gk.length) && !0 !== Gk[0].left ? Gk[0] : void 0
+       QV = NV.gameNameWithVariation, (0, gV.useEffect)((() => {
+         if (!eF.g.has(QV)) return gF.c.setViewingGame(QV), () => {
+           gF.c.setViewingGame(null)
+         }
+       }), [QV]);
+       const [VG, GG] = (0, gV.useState)(""), FG = gV.useRef(null), [kG, iG] = (0, gV.useState)(), lG = (0, PG.j)(bV.gameNameWithVariation), fG = (0, gV.useMemo)((() => lG ? null : function(VV, GV, FV) {
+         var kV, iV;
+         const lV = hG.d[VV];
+         return (0, OF.E)(lV) ? null : {
+           listedVariations: AF(VV),
+           backgroundImage: (0, fV.j)(VV, (0, fV.e)(lV)),
+           badges: (0, XV.filterBadges)(lV.badges),
+           category: lV.type,
+           title: FV(lV.title),
+           variationTitle: lV.variationTitle ? FV(lV.variationTitle) : null,
+           description: FV(lV.description),
+ ... (590 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L521` → after: `L1833-L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1833-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1833-L1866) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L521)

```diff
-       return "coop" !== kk.outcome
+       let {
+         variation: GV,
+         isSelected: FV,
+         children: iV
+       } = VV;
+       const IV = hG.d[GV],
+         XV = (0, fV.j)(GV, (0, fV.m)(IV)),
+         MV = (0, lV.g)(XV),
+         LV = (0, KV.i)([(0, fV.i)(GV, (0, fV.e)(IV))]);
+       return (0, EV.jsxs)(kV.e, {
+         as: uG.LinkPreserveSearch,
+         level: 3,
+         surface: "raised",
+         to: (0, BV.x)(GV),
+         replace: !0,
+         className: RV()("GameInformationVariation", yV.h, {
+ ... (18 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L524` → after: `L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1869) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L524)

```diff
-   10156: (kk, mk, Gk) => {
+   10196: (VV, GV, FV) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L526` → after: `L1871-L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1871-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1871-L1872) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L526)

```diff
-       c: () => xk
+       d: () => yV,
+       e: () => IV
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L528-L530` → after: `L1874-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1874-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1874-L1882) · [Before (L528-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L528-L530)

```diff
-     var Qk = Gk(7822);
-     const hk = 3,
-       ck = Jk((0, Qk.d)("#35436e"));
+     var kV = FV(7907);
+     const iV = "#35436e",
+       lV = 3,
+       fV = "#35436e",
+       KV = 4.5;
+ 
+     function yV(VV) {
+       return dV(VV, iV, lV)
+     }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L533` → after: `L1885-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1885-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1885-L1894) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L533)

```diff
-       const mk = (0, Qk.d)(kk);
+       return dV(VV, fV, KV)
+     }
+ 
+     function dV(VV, GV, FV) {
+       const iV = XV((0, kV.d)(GV)),
+         lV = VV => {
+           return GV = XV(VV), kV = iV, (Math.max(GV, kV) + .05) / (Math.min(GV, kV) + .05) >= FV;
+           var GV, kV
+         },
+         fV = (0, kV.d)(VV);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L536-L537` → after: `L1897-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1897-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1897-L1898) · [Before (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L536-L537)

```diff
-         const kk = (0, Qk.d)((0, Qk.h)(mk.map((kk => kk + (255 - kk) * Gk / 100))));
-         if (Hk(kk)) return (0, Qk.h)(kk)
+         const VV = (0, kV.d)((0, kV.f)(fV.map((VV => VV + (255 - VV) * KV / 100))));
+         if (lV(VV)) return (0, kV.f)(VV)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L555` → after: `L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1911) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L555)

```diff
-   10185: (kk, mk, Gk) => {
+   9679: (VV, GV, FV) => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L557-L558` → after: `L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1913) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L557-L558)

```diff
-       e: () => xk,
-       i: () => ck
+       e: () => wV
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L560-L569` → after: `L1915-L1974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1915-L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1915-L1974) · [Before (L560-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L560-L569)

```diff
-     var Qk = Gk(10170);
-     let hk = {
-       open: async () => {
-         throw new Error(Qk.c.viewerLoadFailed.text)
-       },
-       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
-       encode: async () => null,
-       fileHandle: () => null,
-       markSaved: () => {}
-     };
+     var kV = FV(76),
+       iV = FV(1979),
+       lV = FV(2019),
+       fV = FV(3024),
+       KV = FV(1472),
+       yV = FV(1988),
+       IV = FV(1878),
+       dV = FV(1897),
+       XV = FV(1414),
+       MV = FV.n(XV),
+       LV = FV(9675),
+       jV = FV(1444);
+ 
+     function RV(VV) {
+       let {
+         info: GV,
+ ... (44 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L572` → after: `L1977-L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1977-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1977-L1984) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L572)

```diff
-       hk = kk
+       gV.NotificationProvider.showCustomPopup({
+         body: () => (0, jV.jsx)(oV, {
+           ...VV
+         }),
+         middleScreenPopupClassName: "ApprovalInfoPopup",
+         onClose: () => {},
+         unlockPointerKey: "approvalInfoPopup"
+       })
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L575-L576` → after: `L1987-L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1987-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L1987-L2078) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L575-L576)

```diff
-     function xk() {
-       return hk
+     function oV(VV) {
+       let {
+         schematicId: GV,
+         canOverride: FV,
+         onApprovalChanged: XV
+       } = VV;
+       const {
+         t: MV
+       } = (0, eV.D)(), {
+         userContext: LV
+       } = (0, KV.e)(), gV = (0, fV.d)(), [wV, oV] = (0, kV.useState)(null), [OV, tV] = (0, kV.useState)(null), [qV, AV] = (0, kV.useState)(!1), TV = (0, kV.useCallback)((() => {
+         tV(null), lV.e.getGameApprovalInfo(LV, GV).then((VV => {
+           gV.current && oV(VV)
+         })).catch((VV => {
+           console.error("Failed to get game approval info", VV), gV.current && tV(MV("studio:approvalLoadFailed"))
+         }))
+ ... (76 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L579` → after: `L2081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R2081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L2081) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L579)

```diff
-   10170: (kk, mk, Gk) => {
+   9675: (VV, GV, FV) => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L581-L584` → after: `L2083-L2084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R2083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L2083-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L2083-L2084) · [Before (L581-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L581-L584)

```diff
-       c: () => xk,
-       g: () => dk,
-       k: () => Zk,
-       n: () => Jk
+       e: () => KV,
+       f: () => fV
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L586-L695` → after: `L2086-L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R2086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L2086-L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L2086-L2154) · [Before (L586-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L586-L695)

```diff
-     var Qk = Gk(27);
-     const hk = 1500,
-       ck = 1e3,
-       xk = {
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
+     var kV = FV(169),
+       iV = FV(1565);
+     const lV = {
+       manuallyApproved: "studio:approvalStatusManuallyApproved",
+       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
+       manuallyDenied: "studio:approvalStatusManuallyDenied",
+       autoApproved: "studio:approvalStatusAutoApproved",
+       notApproved: "studio:approvalStatusNotApproved",
+       notIndexed: "studio:approvalStatusNotIndexed"
+     };
+ 
+     function fV() {
+       const {
+         t: VV,
+         selectedLanguage: GV
+       } = (0, iV.D)();
+ ... (53 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L697-L698` → after: `L2156-L2157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L2156-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L2156-L2157) · [Before (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L697-L698)

```diff
-       },
-       Hk = new Set(Object.values(xk).filter((kk => "Error" === kk.type)).map((kk => kk.text)));
+       }
+     }
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L701` → after: `L2160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R2160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L2160) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L701)

```diff
-       return kk instanceof Error && Hk.has(kk.message) ? kk.message : void 0
+       return null === VV.manualOverride && VV.rows.some((VV => "reportHold" === VV.kind && !VV.passed))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L704-L705` → after: `L2182-L2213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R2182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L2182-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L2182-L2213) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L704-L705)

```diff
-     function dk(kk) {
-       Qk.l.Ij("hideBottomMessage", kk.text)
+     function eV(VV, GV) {
+       const FV = !0 === GV.debugResult.gameRefused,
+         lV = FV || GV.code === kV.o.REQUEST_TO_MATCHMAKING ? (0, LV.p)(GV.message) : null;
+       if (null !== lV) return OV(VV, VV((0, LV.v)(lV)), VV(LV.t[lV])), !0;
+       if (FV) return async function(VV) {
+         const {
+           gameNameWithVariation: GV,
+           lobbyName: FV,
+           shownLobbyName: kV
+         } = yV.gameBridge.latest("connectedGame"), iV = "classic" === GV && (0, KV.w)(FV) ? kV : await (0, IV.k)(VV, GV, FV);
+         return "" !== iV ? VV("general:cantJoinGame", {
+           game: iV
+         }) : VV("general:cantJoinThisGame")
+       }(VV).then((FV => {
+         OV(VV, FV, GV.message)
+       })), !0;
+ ... (16 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L708-L714` → after: `L2216-L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L2216-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L2216-L2247) · [Before (L708-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L708-L714)

```diff
-     function Zk(kk) {
-       var mk;
-       const Gk = null !== (mk = kk.timeoutMs) && void 0 !== mk ? mk : "Error" === kk.type ? hk : ck;
-       Qk.l.Ij("showBottomMessage", {
-         message: kk.text,
-         timeoutLength: Gk,
-         type: kk.type
+     function gV(VV, GV) {
+       !0 !== (null === GV || void 0 === GV ? void 0 : GV.takenDown) ? OV(VV, VV("general:cantJoinThisGame"), iV.e.customGameTakenDown.text) : wV(VV, "lock", VV("studio:gameTakenDownTitle", {
+         game: GV.name
+       }), VV("studio:viewInStudio"), GV.schematicId)
+     }
+ 
+     function YV() {
+       return (0, lV.v)(yV.gameBridge.latest("connectedGame").gameNameWithVariation)
+     }
+     async function wV(VV, GV, FV, kV, iV) {
+       !0 === await XV.NotificationProvider.showPromptPopup({
+         icon: GV,
+         title: FV,
+         confirmText: kV,
+         cancelText: VV("general:cancel")
+       }).getResult() && (0, jV.navigatePreserveSearch)((0, RV.q)((0, fV.c)(iV), "manage"))
+ ... (16 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L718` → after: `L2251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R2251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L2251) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L718)

```diff
-   7822: (kk, mk, Gk) => {
+   7907: (VV, GV, FV) => {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L720` → after: `L2253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R2253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L2253) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L720)

```diff
-       return `#${[0,1,2].map((mk=>Math.round(Math.min(255,Math.max(0,kk[mk]))).toString(16).padStart(2,"0"))).join("")}`
+       return `#${[0,1,2].map((GV=>Math.round(Math.min(255,Math.max(0,VV[GV]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L728` → after: `L2261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/125.js#L2261) · [Before (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/125.js#L728)

```diff
-       h: () => Qk
+       f: () => kV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/126.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/126.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L4)

```diff
-   10139: (kk, mk, Gk) => {
+   10187: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L6` → after: `L6-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L6-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L6-L394) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L6)

```diff
-       A: () => xk,
+       d: () => RV,
+       e: () => eV,
+       h: () => wV,
+       l: () => jV,
+       n: () => gV
+     });
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(1565),
+       fV = FV(2696),
+       KV = FV(1897),
+       yV = FV(4254),
+       IV = FV(2605),
+       dV = FV(10189),
+       XV = FV(10191),
+       MV = FV(10196),
+ ... (373 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L9-L11` → after: `L397-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L397-L400) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L9-L11)

```diff
-       k: () => Mk,
-       n: () => Hk,
-       p: () => dk,
+       j: () => KV,
+       l: () => IV,
+       m: () => dV,
+       o: () => LV,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L13-L15` → after: `L402-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L402-L403) · [Before (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L13-L15)

```diff
-       t: () => nk,
-       u: () => gk,
-       w: () => Xk
+       r: () => RV,
+       t: () => fV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L17-L18` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L405-L406) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L17-L18)

```diff
-     var Qk = Gk(450),
-       hk = Gk(7179);
+     var kV = FV(169),
+       iV = FV(7227);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L40` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L428) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L40)

```diff
-             colour: kk.teams && null !== Gk.team && null !== (Jk = (0, Qk.fb)(Gk.team)) && void 0 !== Jk ? Jk : null
+             colour: VV.teams && null !== FV.team && null !== (yV = (0, kV.hb)(FV.team)) && void 0 !== yV ? yV : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L43` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L431) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L43)

```diff
-         dk = null !== (Gk = Hk.find((kk => kk.isLocal))) && void 0 !== Gk ? Gk : null,
+         IV = null !== (FV = KV.find((VV => VV.isLocal))) && void 0 !== FV ? FV : null,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L48` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L436) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L48)

```diff
-             const kk = null !== (Gk = Qk.team) && void 0 !== Gk ? Gk : "";
+             const VV = null !== (FV = kV.team) && void 0 !== FV ? FV : "";
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L65` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L453) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L65)

```diff
-         Ej: kk,
+         report: VV,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L95` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L483) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L95)

```diff
-       return !0 === kk.left ? kk.index + 1 : null !== (mk = kk.place) && void 0 !== mk ? mk : kk.index + 1
+       return !0 === VV.left ? VV.index + 1 : null !== (GV = VV.place) && void 0 !== GV ? GV : VV.index + 1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L106` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L494) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L106)

```diff
-       return ck ? Object.entries((0, hk.p)(ck)) : null !== (Qk = kk.cosmetics) && void 0 !== Qk ? Qk : []
+       return lV ? Object.entries((0, iV.p)(lV)) : null !== (kV = VV.cosmetics) && void 0 !== kV ? kV : []
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L120` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L508) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L120)

```diff
-           return 0 !== (null !== (Gk = mk.stats[kk.key]) && void 0 !== Gk ? Gk : 0)
+           return 0 !== (null !== (FV = GV.stats[VV.key]) && void 0 !== FV ? FV : 0)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L136` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L524) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L136)

```diff
-   10156: (kk, mk, Gk) => {
+   10196: (VV, GV, FV) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L138` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L526-L527) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L138)

```diff
-       c: () => xk
+       d: () => yV,
+       e: () => IV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L140-L145` → after: `L529-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L529-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L529-L549) · [Before (L140-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L140-L145)

```diff
-     var Qk = Gk(7822);
-     const hk = 3,
-       ck = Jk((0, Qk.d)("#35436e"));
- 
-     function xk(kk) {
-       const mk = (0, Qk.d)(kk);
+     var kV = FV(7907);
+     const iV = "#35436e",
+       lV = 3,
+       fV = "#35436e",
+       KV = 4.5;
+ 
+     function yV(VV) {
+       return dV(VV, iV, lV)
+     }
+ 
+     function IV(VV) {
+       return dV(VV, fV, KV)
+     }
+ 
+     function dV(VV, GV, FV) {
+       const iV = XV((0, kV.d)(GV)),
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L148-L149` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L552-L553) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L148-L149)

```diff
-         const kk = (0, Qk.d)((0, Qk.h)(mk.map((kk => kk + (255 - kk) * Gk / 100))));
-         if (Hk(kk)) return (0, Qk.h)(kk)
+         const VV = (0, kV.d)((0, kV.f)(fV.map((VV => VV + (255 - VV) * KV / 100))));
+         if (lV(VV)) return (0, kV.f)(VV)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L167` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L566) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L167)

```diff
-   10241: (kk, mk, Gk) => {
+   10221: (VV, GV, FV) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L169-L170` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L568-L569) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L169-L170)

```diff
-       g: () => Jk,
-       e: () => dk
+       d: () => fV,
+       g: () => lV
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L172-L224` → after: `L571-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L571-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L571-L587) · [Before (L172-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L172-L224)

```diff
-     var Qk = Gk(7534),
-       hk = Gk(1424),
-       ck = Gk(1913),
-       xk = Gk(6983),
-       Hk = Gk(1322);
- 
-     function Jk(kk) {
-       let {
-         title: mk,
-         owner: Gk,
-         goBack: Jk,
-         children: dk
-       } = kk;
-       const {
-         t: Zk
-       } = (0, hk.F)();
- ... (37 more removed lines; see GitHub link above)
+     var kV = FV(10210);
+     let iV = {
+       open: async () => {
+         throw new Error(kV.b.viewerLoadFailed.text)
+       },
+       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
+       encode: async () => null,
+       fileHandle: () => null,
+       markSaved: () => {}
+     };
+ 
+     function lV(VV) {
+       iV = VV
+     }
+ 
+     function fV() {
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L227` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L590) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L227)

```diff
-   10256: (kk, mk, Gk) => {
+   10210: (VV, GV, FV) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L683` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L716) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L683)

```diff
-       Qk.l.Ij("hideBottomMessage", kk.text)
+       kV.i.wX("hideBottomMessage", VV.text)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L688-L689` → after: `L721-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L721-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L721-L722) · [Before (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L688-L689)

```diff
-       const Gk = null !== (mk = kk.timeoutMs) && void 0 !== mk ? mk : "Error" === kk.type ? hk : ck;
-       Qk.l.Ij("showBottomMessage", {
+       const FV = null !== (GV = VV.timeoutMs) && void 0 !== GV ? GV : "Error" === VV.type ? iV : lV;
+       kV.i.wX("showBottomMessage", {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L696-L698` → after: `L729-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L729-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L729-L731) · [Before (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L696-L698)

```diff
-   7822: (kk, mk, Gk) => {
-     function Qk(kk) {
-       return `#${[0,1,2].map((mk=>Math.round(Math.min(255,Math.max(0,kk[mk]))).toString(16).padStart(2,"0"))).join("")}`
+   7907: (VV, GV, FV) => {
+     function kV(VV) {
+       return `#${[0,1,2].map((GV=>Math.round(Math.min(255,Math.max(0,VV[GV]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L706` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/126.js#L739) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/126.js#L706)

```diff
-       h: () => Qk
+       f: () => kV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/127.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/127.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596)

#### 1. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L4)

```diff
-   7837: (kk, mk, Gk) => {
+   10189: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6-L7` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L6-L15) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L6-L7)

```diff
-       b: () => wk,
-       c: () => ak
+       c: () => XV,
+       e: () => eV,
+       i: () => MV,
+       j: () => KV,
+       l: () => IV,
+       m: () => dV,
+       o: () => LV,
+       q: () => gV,
+       r: () => RV,
+       t: () => fV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L9-L28` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L17-L19) · [Before (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L9-L28)

```diff
-     var Qk = Gk(7842),
-       hk = Gk(439);
-     const ck = 120,
-       xk = 260,
-       Hk = 1.15,
-       Jk = 1.2,
-       dk = 2,
-       Zk = 1.08,
-       jk = .8,
-       Mk = .95,
-       nk = 8,
-       ek = "[\"')\\]\u300d\u300f\uff09]*",
-       Xk = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${ek}$`),
-       Uk = new RegExp(`[?\uff1f]${ek}$`),
-       gk = new RegExp(`[!\uff01]${ek}$`),
-       lk = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (4 more removed lines; see GitHub link above)
+     var kV = FV(169),
+       iV = FV(7227);
+     const lV = 4;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L31-L33` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L22) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L31-L33)

```diff
-       let mk = 2166136261;
-       for (let Gk = 0; Gk < kk.length; Gk++) mk ^= kk.charCodeAt(Gk), mk = Math.imul(mk, 16777619);
-       return (mk >>> 0) / 4294967295 * 2 - 1
+       return Math.min(VV.winners.length, lV)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L36` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L25) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L36)

```diff
-     function Lk(kk) {
+     function KV(VV, GV) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L38-L46` → after: `L27-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L27-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L27-L85) · [Before (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L38-L46)

```diff
-       if (qk.test(kk)) return 1;
-       const Gk = kk.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         Qk = Gk.replace(/[^0-9]/g, "");
-       if (Qk.length > 0 && !/\p{L}/u.test(Gk)) return Math.min(Qk.length, 4);
-       const hk = null !== (mk = Gk.match(Rk)) && void 0 !== mk ? mk : [];
-       if (0 === hk.length) {
-         var ck, xk;
-         const kk = null !== (ck = null === (xk = Gk.match(/\p{L}/gu)) || void 0 === xk ? void 0 : xk.length) && void 0 !== ck ? ck : 0;
-         return 0 === kk ? 0 : Math.min(Math.max(1, Math.round(kk / 2.5)), nk)
+       let iV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const lV = new Set(VV.winnerIndices),
+         fV = new Set(VV.svpIndices),
+         KV = VV.players.map(((FV, KV) => {
+           var yV;
+           return {
+             ...FV,
+             index: KV,
+             isLocal: null !== GV && FV.id === GV,
+             isViewer: null !== iV && iV !== GV && FV.id === iV,
+             won: lV.has(KV),
+             isMvp: VV.mvpIndex === KV,
+             isSvp: fV.has(KV),
+             colour: VV.teams && null !== FV.team && null !== (yV = (0, kV.hb)(FV.team)) && void 0 !== yV ? yV : null
+           }
+         })),
+ ... (43 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L54` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L90) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L54)

```diff
-       return kk.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+       return VV.players.some((VV => null !== VV.place))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L58-L59` → after: `L94-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L94-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L94-L106) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L58-L59)

```diff
-       const mk = kk.replace(/[^\p{L}]/gu, "");
-       return mk.length >= 2 && mk === mk.toUpperCase() && mk !== mk.toLowerCase()
+       var GV;
+       return !0 === VV.left ? VV.index + 1 : null !== (GV = VV.place) && void 0 !== GV ? GV : VV.index + 1
+     }
+     const XV = {
+       ids: [],
+       byId: {},
+       localId: null
+     };
+ 
+     function MV(VV, GV) {
+       var FV, kV;
+       const lV = null === (FV = GV[VV.id]) || void 0 === FV ? void 0 : FV.cosmetics;
+       return lV ? Object.entries((0, iV.p)(lV)) : null !== (kV = VV.cosmetics) && void 0 !== kV ? kV : []
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L64-L155` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L111-L112) · [Before (L64-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L64-L155)

```diff
-       const nk = mk && (0, Qk.k)(mk),
-         ek = null !== (Gk = null === nk || void 0 === nk ? void 0 : nk.syllableMs) && void 0 !== Gk ? Gk : Qk.d,
-         pk = function(kk) {
-           const mk = [];
-           for (const Qk of (0, hk.zc)(kk))
-             if ("string" === typeof Qk)
-               for (const kk of Qk.split(/(\s+)/)) {
-                 if ("" === kk) continue;
-                 if (/^\s+$/.test(kk)) {
-                   mk.push({
-                     kind: "space",
-                     text: kk
-                   });
-                   continue
-                 }
-                 if (!qk.test(kk)) {
- ... (76 more removed lines; see GitHub link above)
+       const kV = null === (FV = GV[VV.id]) || void 0 === FV ? void 0 : FV.cosmetics;
+       return kV || (void 0 !== VV.cosmetics ? Object.fromEntries(VV.cosmetics) : void 0)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L161-L164` → after: `L115-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L115-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L115-L122) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L161-L164)

```diff
-     function Dk(kk) {
-       if ("string" === typeof kk) return kk;
-       const mk = Sk.e.get().getCurrentLanguageCode();
-       return (0, vk.t)(mk, kk.translationKey, (0, vk.q)(kk.params, uk.d.shown))
+     function jV(VV, GV) {
+       return VV.advanced.map((VV => ({
+         ...VV,
+         columns: VV.columns.filter((VV => GV.some((GV => {
+           var FV;
+           return 0 !== (null !== (FV = GV.stats[VV.key]) && void 0 !== FV ? FV : 0)
+         }))))
+       }))).filter((VV => VV.columns.length > 0))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L168-L173` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L126-L128) · [Before (L168-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L168-L173)

```diff
-       const mk = void 0 === kk.voice ? null : (0, Qk.l)(kk.voice),
-         Gk = mk && (0, Qk.k)(mk);
-       return {
-         plan: Tk(Dk(kk.line), Gk),
-         synth: Gk
-       }
+       var GV;
+       const FV = null === (GV = VV.winningGroup) || void 0 === GV ? void 0 : GV.rows;
+       return VV.groups.every((VV => 1 === VV.rows.length)) && 1 === (null === FV || void 0 === FV ? void 0 : FV.length) && !0 !== FV[0].left ? FV[0] : void 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L177-L183` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L133) · [Before (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L177-L183)

```diff
-       const mk = [];
-       let Gk = [];
-       for (const [hk, ck] of kk.entries()) {
-         var Qk;
-         "space" === ck.kind && (" " !== ck.text || "icon" !== (null === (Qk = kk[hk + 1]) || void 0 === Qk ? void 0 : Qk.kind)) ? (Gk.length > 0 && mk.push(Gk), mk.push([ck]), Gk = []) : Gk.push(ck)
-       }
-       return Gk.length > 0 && mk.push(Gk), mk
+       return "coop" !== VV.outcome
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L186` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L136) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L186)

```diff
-   65300: (kk, mk, Gk) => {
+   10196: (VV, GV, FV) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L188` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L138-L139) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L188)

```diff
-       c: () => pm
+       d: () => yV,
+       e: () => IV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L190-L230` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L141-L145) · [Before (L190-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L190-L230)

```diff
-     var Qk = Gk(44186),
-       hk = Gk(3922),
-       ck = Gk(9868),
-       xk = Gk(9761);
-     const Hk = ck.l.map((kk => {
-         const mk = (0, ck.k)(kk.source, kk.reach).map((kk => xk.g[kk].id)),
-           Gk = "water" === kk.family;
-         return Object.freeze({
-           name: kk.kind,
-           family: kk.family,
-           reach: kk.reach,
-           stepTicks: Gk ? 5 : 10,
-           slopeDistance: Gk ? 4 : 2,
-           sourceId: xk.g[kk.source].id,
-           fallingId: xk.g[(0, ck.h)(kk.source)].id,
-           flowingIds: Object.freeze(mk),
- ... (25 more removed lines; see GitHub link above)
+     var kV = FV(7907);
+     const iV = "#35436e",
+       lV = 3,
+       fV = "#35436e",
+       KV = 4.5;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L232-L233` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L147-L148) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L232-L233)

```diff
-     function jk(kk, mk) {
-       return mk && "water" === kk ? 2 : 0
+     function yV(VV) {
+       return dV(VV, iV, lV)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L236-L249` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L151-L152) · [Before (L236-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L236-L249)

```diff
-     function Mk() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nk() + 1,
-         mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ck.e,
-         Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ck.b;
-       const Qk = new Uint8Array(kk);
-       for (const ck of Hk) {
-         const xk = ("water" === ck.family ? 1 : 2) << 4,
-           Hk = mk && "water" === ck.family ? 128 : 0,
-           dk = xk | Hk | jk(ck.family, mk);
-         for (const mk of [ck.stillId, ck.sourceId]) mk < kk && (Qk[mk] = dk);
-         for (const mk of [ck.fallingId, ...ck.flowingIds]) mk < kk && (Qk[mk] = Gk ? xk | Hk | 64 | ("flowing" !== (hk = Jk.get(mk)).state ? 0 : 2 + Math.round(12 * hk.distance / hk.kind.reach)) : dk)
-       }
-       var hk;
-       return Qk
+     function IV(VV) {
+       return dV(VV, fV, KV)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L252-L299` → after: `L155-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L155-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L155-L165) · [Before (L252-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L252-L299)

```diff
-     function nk() {
-       let kk = 0;
-       for (const mk of Hk) kk = Math.max(kk, mk.stillId, mk.sourceId, mk.fallingId, ...mk.flowingIds);
-       return kk
-     }
-     var ek = Gk(65289),
-       Xk = Gk(45244);
-     class Uk {
-       constructor() {
-         this.bounds = new Int32Array(6 * Xk.j), this.next = new Float64Array(4 * Xk.j), this.sent = new Float64Array(4 * Xk.j), this.VY = 0, this.midX = 0, this.midY = 0, this.midZ = 0
-       }
-       Vj(kk, mk, Gk, Qk, hk) {
-         this.midX = kk + Qk / 2, this.midY = mk + hk / 2, this.midZ = Gk + Qk / 2;
-         const ck = this.bounds;
-         for (let xk = 0; xk < ck.length; xk += 6) ck[xk] = ck[xk + 1] = ck[xk + 2] = 2147483647, ck[xk + 3] = ck[xk + 4] = ck[xk + 5] = -2147483648
-       }
- ... (32 more removed lines; see GitHub link above)
+     function dV(VV, GV, FV) {
+       const iV = XV((0, kV.d)(GV)),
+         lV = VV => {
+           return GV = XV(VV), kV = iV, (Math.max(GV, kV) + .05) / (Math.min(GV, kV) + .05) >= FV;
+           var GV, kV
+         },
+         fV = (0, kV.d)(VV);
+       if (lV(fV)) return VV;
+       for (let KV = 5; KV < 100; KV += 5) {
+         const VV = (0, kV.d)((0, kV.f)(fV.map((VV => VV + (255 - VV) * KV / 100))));
+         if (lV(VV)) return (0, kV.f)(VV)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L334` → after: `L171-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L171-L175) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L334)

```diff
-       return Math.sqrt(2 * (kk / 4 - qk) / 24)
+       const [GV, FV, kV] = VV.map((VV => {
+         const GV = VV / 255;
+         return GV <= .03928 ? GV / 12.92 : ((GV + .055) / 1.055) ** 2.4
+       }));
+       return .2126 * GV + .7152 * FV + .0722 * kV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L338-L442` → after: `L190-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L190-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L190-L206) · [Before (L338-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L338-L442)

```diff
-       const mk = xk.g[kk];
-       return 0 !== kk && !mk.model && !mk.CM && !mk.transTex
-     }
-     const Tk = [(0, ek.j)(0, ...Ck), (0, ek.j)(.35, [228, 92, 24], [220, 84, 22]), (0, ek.j)(.85, [206, 70, 18], [198, 64, 16]), (0, ek.j)(1, [196, 62, 16], [188, 56, 14])],
-       vk = {
-         ...Rk,
-         ramp: Tk,
-         size: [.09, .12],
-         life: [.8, 1.4],
-         shrinkFrom: .82
-       },
-       Sk = [0, 0, 0];
-     var uk = function(kk) {
-       return kk[kk.Free = 0] = "Free", kk[kk.Hanging = 1] = "Hanging", kk[kk.Falling = 2] = "Falling", kk
-     }(uk || {});
- 
- ... (89 more removed lines; see GitHub link above)
+       let {
+         title: GV,
+         owner: FV,
+         goBack: yV,
+         children: IV
+       } = VV;
+       const {
+         t: dV
+       } = (0, iV.D)();
+       return (0, fV.e)(yV), (0, KV.jsxs)("div", {
+         className: "MatchListPage",
+         children: [(0, KV.jsx)("div", {
+           className: "MatchListPageBackground",
+           children: (0, KV.jsx)("div", {
+             className: "MatchListPageBackgroundTexture",
+             style: {
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L444-L628` → after: `L208-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L208-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L208-L225) · [Before (L444-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L444-L628)

```diff
-             Zk = mk
-           } else Zk = mk
-         }
-         return this.active++, !0
-       }
-       step(kk, mk, Gk) {
-         for (const Qk of this.drips) {
-           if (Qk.phase === uk.Free) continue;
-           if (Qk.timer -= mk, Qk.timer > 0) continue;
-           if (Qk.phase === uk.Hanging) {
-             this.falls[Qk.drop].emit(kk, Qk.at, Gk) && (Qk.phase = uk.Falling, Qk.timer = Qk.drop ? ik(Qk.drop) + .05 : pk);
-             continue
-           }
-           const hk = this.at;
-           hk[0] = Qk.at[0], hk[1] = Qk.at[1] + qk - Qk.drop / 4 + .03, hk[2] = Qk.at[2], Qk.speck && !this.land.emit(kk, hk, Gk) || (Qk.phase = uk.Free, this.active--)
-         }
- ... (169 more removed lines; see GitHub link above)
+           })
+         }), (0, KV.jsx)("div", {
+           className: "MatchListPageHeader",
+           children: (0, KV.jsx)(lV.c, {
+             onClick: yV,
+             children: dV("general:back")
+           })
+         }), (0, KV.jsxs)("div", {
+           className: "MatchListPageBody",
+           children: [(0, KV.jsxs)("h1", {
+             className: "MatchListPageTitle FullyFancyText",
+             children: [GV, null !== FV && (0, KV.jsx)("span", {
+               className: "MatchListPageOwner SmallTextLight",
+               children: FV
+             })]
+           }), IV]
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L631-L640` → after: `L228-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L228-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L228-L235) · [Before (L631-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L631-L640)

```diff
-     function Ak(kk, mk, Gk, Qk) {
-       return (kk - Qk[0]) ** 2 + (mk - Qk[1]) ** 2 + (Gk - Qk[2]) ** 2
-     }
- 
-     function yk(kk, mk) {
-       kk[0] = mk[0], kk[1] = mk[1], kk[2] = mk[2]
-     }
- 
-     function Fk(kk, mk, Gk, Qk) {
-       kk[0] = mk, kk[1] = Gk, kk[2] = Qk
+     function IV(VV) {
+       let {
+         children: GV
+       } = VV;
+       return (0, KV.jsx)("div", {
+         className: "MatchListPageMessage",
+         children: GV
+       })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L644-L645` → after: `L257-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L257-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L257-L288) · [Before (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L644-L645)

```diff
-       let [mk, Gk] = kk;
-       return mk + Math.random() * (Gk - mk)
+       let {
+         clips: GV,
+         saver: FV,
+         goTo: fV,
+         openFullList: yV
+       } = VV;
+       const {
+         t: IV
+       } = (0, lV.D)(), [dV, XV] = (0, kV.useState)(!1), LV = jV(GV);
+       if (0 === LV.length) return null;
+       const eV = LV.length > iV.g && !dV;
+       return (0, MV.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, MV.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: IV("matchHistory:savedMatches")
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L710-L711` → after: `L291-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L291-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L291-L295) · [Before (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L710-L711)

```diff
-     function Zm(kk, mk) {
-       return Math.ceil((mk * kk.life[1] + 1) * kk.count)
+     function jV(VV) {
+       const {
+         removed: GV
+       } = (0, dV.n)();
+       return VV.filter((VV => !GV.has(VV.key)))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L718-L719` → after: `L298-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L298-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L298-L380) · [Before (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L718-L719)

```diff
-     function Xm(kk, mk, Gk, Qk, hk, ck, xk) {
-       kk.xs[mk] = Gk, kk.ys[mk] = Qk, kk.zs[mk] = hk, kk.blockIds[mk] = ck, kk.surfaceYs[mk] = xk
+     function RV(VV) {
+       let {
+         clips: GV,
+         saver: FV,
+         goTo: iV
+       } = VV;
+       const {
+         t: LV,
+         selectedLanguage: jV
+       } = (0, lV.D)(), [RV, eV] = (0, kV.useState)(new Set), [gV] = (0, kV.useState)(Date.now), YV = (0, lV.p)(jV.code, "homePage:profileTimeAgo");
+       return (0, MV.jsx)("div", {
+         className: "MatchHistoryRows",
+         children: GV.map((VV => {
+           const GV = (0, XV.y)(VV.game);
+           return (0, MV.jsxs)("div", {
+             className: "SavedMatchRow",
+ ... (67 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L723-L808` → after: `L408-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L408-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L408-L450) · [Before (L723-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L723-L808)

```diff
-       return {
-         xs: new Int32Array(km),
-         ys: new Int32Array(km),
-         zs: new Int32Array(km),
-         blockIds: new Uint16Array(km),
-         surfaceYs: new Float32Array(km)
-       }
-     }
-     class gm {
-       constructor(kk) {
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.localPlayerId = kk, this.sounds = mk, this.lava = new Uint8Array(65536), this.fluidColumn = Mk(), this.embers = new ek.h(Gm, jm, xm), this.pops = new ek.h(Qm, Mm, Hm), this.popSmoke = new ek.h(hm, nm, Jm), this.smoke = new ek.h(cm, em, dm), this.drips = new ak(this.l … [truncated]
-         for (const Gk of function(kk) {
-             return Hk.filter((mk => mk.family === kk)).flatMap((kk => [kk.stillId, kk.sourceId, kk.fallingId, ...kk.flowingIds]))
-           }("lava")) this.lava[Gk] = 1;
-         this.eye = mk ? new Yk(kk, this.lava) : null
- ... (70 more removed lines; see GitHub link above)
+       var VV;
+       const {
+         t: GV
+       } = (0, yV.D)(), FV = (0, XV.useNavigatePreserveSearch)(), OV = (0, iV.o)(), {
+         urlId: tV = ""
+       } = (0, iV.r)(), {
+         userContext: qV,
+         isUserContextUpdating: AV
+       } = (0, LV.e)(), [TV, cV] = (0, kV.useState)({
+         status: "loading"
+       }), [pV, aV] = (0, kV.useState)(0), BV = (0, lV.n)().version, mV = (0, kV.useRef)(null);
+       (0, kV.useEffect)((() => {
+         fV.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), KV.f.close({
+           gameState: "landingPage"
+ ... (27 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L810-L842` → after: `L452-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L452-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L452-L464) · [Before (L810-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L810-L842)

```diff
-         var nk, ek, Xk;
-         (this.band++, 4 === this.band) && (this.lights.finish(kk), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, km), this.next = this.live, this.live = Qk, this.nearCount = Math.min(this.nearSeen, km), this.nearNext = this.nearLive, this.nearLive = hk, this.dri … [truncated]
-       }
-       emit(kk, mk, Gk) {
-         const Qk = this.count;
-         if (0 === Qk) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
-         var hk;
-         (this.emberBudget = lm(this.emberBudget, Qk, 3, 4, mk), this.popBudget = lm(this.popBudget, this.nearCount, 14, .5, mk), this.smokeBudget = lm(this.smokeBudget, Qk, 6, .6, mk), Gk && this.emberBudget >= 1 && this.pickCell(kk, this.live, Qk, 0) && this.embers.emit(kk, this … [truncated]
-       }
-       pickCell(kk, mk, Gk, Qk) {
-         const hk = Math.floor(Math.random() * Gk),
-           ck = mk.xs[hk],
-           xk = mk.ys[hk],
-           Hk = mk.zs[hk];
-         if (kk.getBlockId(ck, xk, Hk) !== mk.blockIds[hk] || 0 !== kk.getBlockId(ck, xk + 1, Hk)) return !1;
-         const Jk = this.centre;
- ... (17 more removed lines; see GitHub link above)
+       }), [tV, qV, AV, pV, BV]);
+       const DV = "loaded" !== TV.status || AV ? null : TV.profile,
+         CV = null !== (VV = null === DV || void 0 === DV ? void 0 : DV.player.name) && void 0 !== VV ? VV : null,
+         UV = null !== CV && qV.getPlayerName().toLowerCase() === CV.toLowerCase(),
+         JV = null === DV ? null : (0, YV.Q)(DV),
+         EV = (0, wV.h)(null !== JV && void 0 !== JV ? JV : []),
+         uV = (0, eV.j)(OV.pathname);
+       return (0, oV.jsxs)(RV.e, {
+         title: GV("matchHistory:savedMatches"),
+         owner: null === CV || UV ? null : CV,
+         goBack: () => {
+           const VV = (0, XV.getPreviousLocation)();
+           AV ? (0, XV.navigateToHomePage)() : null === VV || VV.startsWith("/play") ? FV(uV) : FV(-1)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L844-L847` → after: `L466-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L466-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L466-L492) · [Before (L844-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L844-L847)

```diff
-         onClose() {
-           hk.dispose(Gk)
-         }
-       }
+         children: ["failed" === TV.status && (0, oV.jsxs)(RV.b, {
+           children: [(0, oV.jsx)(IV.e, {
+             name: "face-dizzy"
+           }), (0, oV.jsx)("div", {
+             children: GV("matchHistory:loadFailed")
+           }), (0, oV.jsx)(MV.d, {
+             onClick: () => {
+               aV(pV + 1)
+             },
+             children: GV("general:tryAgain")
+           })]
+         }), "failed" !== TV.status && null === DV && (0, oV.jsx)(RV.b, {
+           children: (0, oV.jsx)(dV.c, {})
+         }), null !== DV && !0 === DV.savedMatchesHidden && (0, oV.jsx)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: GV("matchHistory:hidden", {
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L850` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L495) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L850)

```diff
-   65289: (kk, mk, Gk) => {
+   10203: (VV, GV, FV) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L854` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L499-L501) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L854)

```diff
-       j: () => hk
+       i: () => MV,
+       m: () => dV,
+       p: () => XV
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L856` → after: `L503-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L503-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L503-L509) · [Before (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L856)

```diff
-     const Qk = 1 / .6;
+     var kV = FV(10212),
+       iV = FV(453),
+       lV = FV(2019),
+       fV = FV(130),
+       KV = FV(1475),
+       yV = FV(10210);
+     const IV = "~potg";
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L858-L863` → after: `L511-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L511-L512) · [Before (L858-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L858-L863)

```diff
-     function hk(kk, mk, Gk) {
-       return {
-         at: kk,
-         colours: [mk, Gk],
-         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
-       }
+     function dV(VV, GV) {
+       return "start" === GV.from ? VV : null !== GV.followEntityId && kV.d.test(GV.followEntityId) ? `${VV}${IV}~${GV.followEntityId}` : `${VV}${IV}`
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L869-L935` → after: `L515-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L515-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L515-L524) · [Before (L869-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L869-L935)

```diff
-     function xk(kk) {
-       const [
-         [mk, Gk, Qk],
-         [hk, ck, xk]
-       ] = kk.colours, [Hk, Jk] = "number" === typeof kk.alpha ? [kk.alpha, kk.alpha] : kk.alpha, dk = {
-         minColor: [mk, Gk, Qk, Hk],
-         maxColor: [hk, ck, xk, Jk]
-       }, Zk = [{
-         timeFraction: 0,
-         ...dk
-       }];
-       return kk.hold && Zk.push({
-         timeFraction: kk.hold,
-         ...dk
-       }), Zk.push({
-         timeFraction: 1,
- ... (51 more removed lines; see GitHub link above)
+     function XV() {
+       const VV = fV.currentUrl.getSearchParam(fV.MATCH_REPLAY_PARAM);
+       return null === VV ? null : (fV.currentUrl.removeSearchParam(fV.MATCH_REPLAY_PARAM), function(VV) {
+         const GV = VV.indexOf(IV),
+           FV = GV < 0 ? VV : VV.slice(0, GV);
+         if (!(0, kV.i)(FV)) return null;
+         if (GV < 0) return {
+           key: FV,
+           start: {
+             from: "start"
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L937-L949` → after: `L526-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L526-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L526-L535) · [Before (L937-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L937-L949)

```diff
-         }(this.style, this.capacity), {
-           pos: mk,
-           half: this.half
-         });
-         return hk.isLive() ? (this.retryFrames = 0, this.particles = hk, hk) : (hk.dispose(), this.failedFrame = Gk, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
-       }
-       hide() {
-         this.hidden = !0, this.dispose()
-       }
-       dispose() {
-         var kk;
-         null === (kk = this.particles) || void 0 === kk || kk.stop(), this.particles = null, this.retryFrames = 0
-       }
+         };
+         const iV = VV.slice(GV + IV.length);
+         return "" === iV || iV.startsWith("~") ? {
+           key: FV,
+           start: {
+             from: "playOfTheGame",
+             followEntityId: kV.d.test(iV.slice(1)) ? iV.slice(1) : null
+           }
+         } : null
+       }(VV))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L961-L962` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L539) · [Before (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L961-L962)

```diff
-       return "undefined" !== typeof window && (kk = (0, hk.isMobile)(), mk = (0, Qk.c)(), kk && null !== mk && ck.has(mk));
-       var kk, mk
+       return fV.currentUrl.getSearchParam(fV.MATCH_REPLAY_PARAM)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L982-L1008` → after: `L543-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L543-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L543-L564) · [Before (L982-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L982-L1008)

```diff
-       const mk = Qk.g[kk];
-       return !!mk && kk !== Qk.e && !mk.model && !mk.CM && !1 !== mk.solid && !mk.kN
-     }
-     class Jk {
-       constructor(kk) {
-         this.model = kk, this.reshapeOffsets = [...xk, [0, -1, 0]]
-       }
-       handles(kk) {
-         const mk = Qk.g[kk];
-         return (null === mk || void 0 === mk ? void 0 : mk.model) === this.model && void 0 !== mk.attachedTop
-       }
-       affects(kk) {
-         return this.handles(kk) || Hk(kk) || (0, ck.n)(Qk.g[kk])
-       }
-       shape(kk, mk, Gk, xk, Jk) {
-         let dk = this.handles(kk(mk, Gk + 1, xk)) ? hk.f : 0;
- ... (11 more removed lines; see GitHub link above)
+       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV();
+       if (null === GV) return VV;
+       const FV = new URL(VV, window.location.origin);
+       return FV.searchParams.set(fV.MATCH_REPLAY_PARAM, GV), FV.pathname + FV.search + FV.hash
+     }
+     async function jV(VV) {
+       (0, yV.g)(yV.b.matchDownloading);
+       try {
+         return {
+           bytes: await lV.e.getMatchReplay(await KV.userContextManager.getCurrentUserContext(), VV),
+           source: {
+             fileName: VV.slice(VV.lastIndexOf("/") + 1),
+             matchKey: VV
+           }
+         }
+       } catch (GV) {
+ ... (6 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1012` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L568) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L1012)

```diff
-   7842: (kk, mk, Gk) => {
+   10210: (VV, GV, FV) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1014-L1018` → after: `L570-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L570-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L570-L573) · [Before (L1014-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L1014-L1018)

```diff
-       d: () => hk,
-       h: () => Qk,
-       j: () => ck,
-       k: () => Jk,
-       l: () => xk
+       b: () => fV,
+       e: () => IV,
+       g: () => dV,
+       h: () => yV
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1020-L1021` → after: `L575-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L575-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L575-L577) · [Before (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L1020-L1021)

```diff
-     const Qk = ["sine", "triangle", "square", "sawtooth"],
-       hk = 55,
+     var kV = FV(27);
+     const iV = 1500,
+       lV = 1e3,
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1023-L1038` → after: `L579-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L579-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L579-L581) · [Before (L1023-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L1023-L1038)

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

#### 41. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1040-L1055` → after: `L583-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L583-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L583-L585) · [Before (L1040-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L1040-L1055)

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

#### 42. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1057-L1072` → after: `L587-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L587-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L587-L589) · [Before (L1057-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L1057-L1072)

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

#### 43. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1074-L1089` → after: `L591-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L591-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L591-L593) · [Before (L1074-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L1074-L1089)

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

#### 44. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1091-L1106` → after: `L595-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L595-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L595-L597) · [Before (L1091-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L1091-L1106)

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

#### 45. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1108-L1123` → after: `L599-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L599-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L599-L601) · [Before (L1108-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L1108-L1123)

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

#### 46. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1125-L1140` → after: `L603-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L603-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L603-L606) · [Before (L1125-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L1125-L1140)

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

#### 47. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1142-L1157` → after: `L608-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L608-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L608-L684) · [Before (L1142-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L1142-L1157)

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

#### 48. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1159` → after: `L686-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L686-L687) · [Before (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L1159)

```diff
-       };
+       },
+       KV = new Set(Object.values(fV).filter((VV => "Error" === VV.type)).map((VV => VV.text)));
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1162` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L690) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L1162)

```diff
-       return "string" !== typeof kk ? kk : Object.hasOwn(ck, kk) ? ck[kk] : null
+       return VV instanceof Error && KV.has(VV.message) ? VV.message : void 0
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1165-L1166` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L693-L694) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L1165-L1166)

```diff
-     function Hk(kk, mk, Gk) {
-       return Math.min(Gk, Math.max(mk, kk))
+     function IV(VV) {
+       kV.i.wX("hideBottomMessage", VV.text)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1170-L1191` → after: `L698-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L698-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/127.js#L698-L749) · [Before (L1170-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/127.js#L1170-L1191)

```diff
-       const mk = Hk(kk.durationMs, 10, 500),
-         Gk = Hk(kk.attackMs, 0, mk),
-         {
-           intonation: hk
-         } = kk;
-       return {
-         waveform: Qk.includes(kk.waveform) ? kk.waveform : "sine",
-         pitchHz: Hk(kk.pitchHz, 20, 4e3),
-         glideSemitones: Hk(kk.glideSemitones, -24, 24),
-         durationMs: mk,
-         attackMs: Gk,
-         releaseMs: Hk(kk.releaseMs, 0, mk - Gk),
-         lowpassHz: null === kk.lowpassHz ? null : Hk(kk.lowpassHz, 20, 2e4),
-         volume: Hk(kk.volume, 0, 2),
-         intonation: {
-           variationSemitones: Hk(hk.variationSemitones, 0, 6),
- ... (6 more removed lines; see GitHub link above)
+       var GV;
+       const FV = null !== (GV = VV.timeoutMs) && void 0 !== GV ? GV : "Error" === VV.type ? iV : lV;
+       kV.i.wX("showBottomMessage", {
+         message: VV.text,
+         timeoutLength: FV,
+         type: VV.type
+       })
+     }
+   },
+   7907: (VV, GV, FV) => {
+     function kV(VV) {
+       return `#${[0,1,2].map((GV=>Math.round(Math.min(255,Math.max(0,VV[GV]))).toString(16).padStart(2,"0"))).join("")}`
+     }
+ 
+     function iV(VV) {
+       return [parseInt(VV.slice(1, 3), 16), parseInt(VV.slice(3, 5), 16), parseInt(VV.slice(5, 7), 16)]
+ ... (36 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/128.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/128.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L4-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L4-L7) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L4-L13)

```diff
-   7847: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       Howl: () => hk.Howl,
-       Howler: () => hk.Howler,
-       howlerOutput: () => Jk,
-       howlerResumed: () => Pk,
-       musicOutput: () => qk,
-       readyAudioContext: () => ik,
-       resumeHowler: () => Rk,
-       whenAudioOutput: () => Uk
+   7931: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => UV,
+       e: () => CV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L15-L19` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L9-L28) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L15-L19)

```diff
-     var Qk, hk = Gk(7852),
-       ck = Gk(1114),
-       xk = Gk(7197);
-     const Hk = hk.Howler,
-       Jk = Hk;
+     var kV = FV(7934),
+       iV = FV(481);
+     const lV = 120,
+       fV = 260,
+       KV = 1.15,
+       yV = 1.2,
+       IV = 2,
+       dV = 1.08,
+       XV = .8,
+       MV = .95,
+       LV = 8,
+       jV = "[\"')\\]\u300d\u300f\uff09]*",
+       RV = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${jV}$`),
+       eV = new RegExp(`[?\uff1f]${jV}$`),
+       gV = new RegExp(`[!\uff01]${jV}$`),
+       YV = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L21-L29` → after: `L30-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L30-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L30-L207) · [Before (L21-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L21-L29)

```diff
-     function dk() {
-       var kk, mk;
-       if (Hk.ctx || !Hk.usingWebAudio || "undefined" === typeof AudioContext || !(0, xk.i)()) return;
-       const Gk = navigator.audioSession;
-       let Qk;
-       "auto" === (null === Gk || void 0 === Gk ? void 0 : Gk.type) && (Gk.type = "ambient");
-       try {
-         Qk = new AudioContext({
-           sampleRate: 44100
+     function qV(VV) {
+       let GV = 2166136261;
+       for (let FV = 0; FV < VV.length; FV++) GV ^= VV.charCodeAt(FV), GV = Math.imul(GV, 16777619);
+       return (GV >>> 0) / 4294967295 * 2 - 1
+     }
+ 
+     function AV(VV) {
+       var GV;
+       if (oV.test(VV)) return 1;
+       const FV = VV.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         kV = FV.replace(/[^0-9]/g, "");
+       if (kV.length > 0 && !/\p{L}/u.test(FV)) return Math.min(kV.length, 4);
+       const iV = null !== (GV = FV.match(tV)) && void 0 !== GV ? GV : [];
+       if (0 === iV.length) {
+         var lV, fV;
+         const VV = null !== (lV = null === (fV = FV.match(/\p{L}/gu)) || void 0 === fV ? void 0 : fV.length) && void 0 !== lV ? lV : 0;
+ ... (162 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L31-L32` → after: `L209-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L209-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L209-L246) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L31-L32)

```diff
-       } catch {
-         return
+       })),
+       yV = new Map;
+     for (const wG of KV) yV.set(wG.sourceId, Object.freeze({
+       kind: wG,
+       state: "source",
+       distance: 0
+     })), yV.set(wG.fallingId, Object.freeze({
+       kind: wG,
+       state: "falling",
+       distance: 0
+     })), wG.flowingIds.forEach(((VV, GV) => {
+       yV.set(VV, Object.freeze({
+         kind: wG,
+         state: "flowing",
+         distance: GV + 1
+       }))
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L34-L35` → after: `L248-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L248-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L248-L334) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L34-L35)

```diff
-       const hk = Qk.createGain();
-       hk.gain.setValueAtTime(Hk._muted ? 0 : null !== (kk = Hk._volume) && void 0 !== kk ? kk : 1, Qk.currentTime), hk.connect(Qk.destination), Hk.ctx = Qk, Hk.masterGain = hk, null === (mk = Hk._setup) || void 0 === mk || mk.call(Hk)
+       var iV;
+       return kV
+     }
+ 
+     function LV() {
+       let VV = 0;
+       for (const GV of KV) VV = Math.max(VV, GV.stillId, GV.sourceId, GV.fallingId, ...GV.flowingIds);
+       return VV
+     }
+     var jV = FV(65188),
+       RV = FV(45272);
+     class eV {
+       constructor() {
+         this.bounds = new Int32Array(6 * RV.j), this.next = new Float64Array(4 * RV.j), this.sent = new Float64Array(4 * RV.j), this.PJ = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+       }
+       EX(VV, GV, FV, kV, iV) {
+ ... (71 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L53` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L338-L339) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L53)

```diff
-       Hk.ctx && Hk.masterGain ? kk() : ek.push(kk)
+       const GV = fV.l[VV];
+       return 0 !== VV && !GV.model && !GV.gM && !GV.transTex
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L57-L66` → after: `L355-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L355-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L355-L455) · [Before (L57-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L57-L66)

```diff
-       for (; Hk._html5AudioPool.length < Hk.html5PoolSize;) {
-         const kk = new Audio;
-         kk._unlocked = !0, Hk._releaseHtml5Audio(kk)
-       }
-       for (const mk of Hk._howls)
-         if (!mk._webAudio)
-           for (const Gk of mk._getSoundIds()) {
-             var kk;
-             const Qk = null === (kk = mk._soundById(Gk)) || void 0 === kk ? void 0 : kk._node;
-             Qk && !Qk._unlocked && (Qk._unlocked = !0, Qk.load())
+       return {
+         xs: new Int32Array(YV),
+         ys: new Int32Array(YV),
+         zs: new Int32Array(YV),
+         ceilings: new Uint16Array(YV)
+       }
+     }
+     class CV {
+       constructor(VV, GV) {
+         this.lava = VV, this.fluidColumn = GV, this.hang = new jV.h(qV, 4, BV), this.land = new jV.h(aV, 4, BV), this.falls = Array.from({
+           length: 33
+         }, ((VV, GV) => new jV.h(function(VV) {
+           if (0 === VV) return AV;
+           const GV = TV(VV) + .05;
+           return {
+             ...AV,
+ ... (85 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L69-L76` → after: `L462-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L462-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L462-L558) · [Before (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L69-L76)

```diff
-     Hk._setup = function() {
-       if (null === Xk || void 0 === Xk || Xk.call(this), Hk.ctx && Hk.masterGain && ek.length > 0) {
-         const mk = ek;
-         ek = [];
-         for (const Gk of mk) try {
-           Gk()
-         } catch (kk) {
-           console.error("Audio output waiter failed", kk)
+     class UV {
+       constructor() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         this.marginMs = VV, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
+       }
+       get isIn() {
+         return this.in
+       }
+       update(VV, GV, FV) {
+         if (VV === this.in) return !1;
+         if (this.in = VV, VV) {
+           const VV = FV - this.outSinceMs;
+           return this.fresh = Number.isNaN(VV) || VV >= 1e3 - this.marginMs, this.inSinceMs = FV, !1
+         }
+         const kV = FV - this.inSinceMs;
+         this.outSinceMs = FV;
+ ... (81 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L79-L87` → after: `L561-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L561-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L561-L788) · [Before (L79-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L79-L87)

```diff
-     }, (0, xk.i)() && (Hk._unlockAudio = () => {
-       const kk = Hk.ctx;
-       if (Hk._audioUnlocked || !kk) return;
-       Hk.autoUnlock = !1;
-       const mk = kk.createBuffer(1, 1, 22050);
-       Hk._scratchBuffer = mk;
-       const Gk = new AbortController;
-       let Qk = "afterPaint";
-       const hk = () => {
+       beginSweep(VV, GV, FV) {
+         NV(this.ear, VV[0], VV[1] + SV, VV[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - GV, .001)), this.upStretch = Math.max(1, 9 / Math.max(FV + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
+       }
+       offer(VV, GV, FV, kV) {
+         if (!this.loopsOn) return;
+         const iV = this.earSq(VV + .5, GV + 1, FV + .5);
+         iV < this.nearestSq && (this.nearestSq = iV, NV(this.nearest, VV + .5, GV + 1, FV + .5), NV(this.nearestCell, VV, GV, FV), this.nearestId = kV)
+       }
+       endSweep(VV, GV, FV, kV) {
+         const iV = this.nearestSq < 81;
+         this.loopsOn && (iV || kV) ? (iV || (NV(this.nearest, this.ear[0], this.ear[1] - SV, this.ear[2]), this.nearestId = -1), this.loops[1] && xV(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < xV(this.nearest[0], this.nearest[1], this.nearest[2], this.pla … [truncated]
+       }
+       pop(VV, GV) {
+         var FV;
+         if (xV(GV[0], GV[1], GV[2], this.ear) > 36) return;
+         const kV = (0, rV.h)("lavaPop");
+ ... (212 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L89-L94` → after: `L790-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L790-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L790-L807) · [Before (L89-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L89-L94)

```diff
-           if (Hk._audioUnlocked) return;
-           null === (Qk = Hk._autoResume) || void 0 === Qk || Qk.call(Hk);
-           const hk = kk.createBufferSource();
-           hk.buffer = mk, hk.connect(kk.destination), hk.start(0), kk.resume().catch((() => {})), hk.onended = () => {
-             hk.disconnect(0), Hk._audioUnlocked = !0, Gk.abort();
-             for (const kk of Hk._howls) kk._emit("unlock")
+           const IV = GV[eV];
+           if (0 === IV) continue;
+           this.lavaSeen = !0;
+           const dV = fV + eV % bV,
+             LV = FV[eV],
+             jV = yV + Math.floor(eV / bV);
+           if (this.lights.add(dV, KV, LV, jV), this.dripping && this.drips.consider(VV, dV, LV, jV), !VV.isBlockInLoadedChunk(dV, LV + 1, jV) || 0 !== VV.getBlockId(dV, LV + 1, jV)) continue;
+           null === (MV = this.sounds) || void 0 === MV || MV.offer(dV, LV, jV, IV), this.seen++;
+           const RV = this.seen <= QV ? this.seen - 1 : Math.floor(Math.random() * this.seen),
+             gV = LV + 1 - (XV ? (15 & this.fluidColumn[IV]) / 16 : 0);
+           RV < QV && jG(kV, RV, dV, LV, jV, IV, gV);
+           const YV = dV + .5 - lV[0],
+             wV = jV + .5 - lV[2],
+             oV = Math.max(Math.abs(gV - lV[1]), Math.abs(gV - this.feetY));
+           if (YV * YV + oV * oV + wV * wV <= VG * VG) {
+             this.nearSeen++;
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L97-L98` → after: `L841-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L841-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L841-L842) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L97-L98)

```diff
-         Jk = () => {
-           gk(), hk()
+         onAfterRender(VV) {
+           iV.onAfterRender(FV, VV)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L100-L115` → after: `L844-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L844-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L844-L854) · [Before (L100-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L100-L115)

```diff
-         dk = mk => {
-           if (gk(), "inTap" === Qk) {
-             if ("running" === kk.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), hk()
-           } else "afterPaint" === Qk && (Qk = "queued", (0, ck.c)(mk.timeStamp, (() => {
-             Qk = "inTap", hk()
-           })))
-         };
-       for (const ck of ["touchstart", "touchend"]) document.addEventListener(ck, Jk, {
-         capture: !0,
-         signal: Gk.signal
-       });
-       for (const ck of xk.b) document.addEventListener(ck, dk, {
-         capture: !0,
-         signal: Gk.signal
-       })
+         onClose() {
+           iV.dispose(FV)
+         }
+       }
+     }
+   },
+   65188: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => kV,
+       h: () => KV,
+       j: () => iV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L117-L118` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L856) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L117-L118)

```diff
-     let lk = 0;
-     const pk = null === (Qk = Hk._autoSuspend) || void 0 === Qk ? void 0 : Qk.bind(hk.Howler);
+     const kV = 1 / .6;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L120-L129` → after: `L858-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L858-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L858-L904) · [Before (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L120-L129)

```diff
-     function qk() {
-       ik();
-       const {
-         ctx: kk,
-         masterGain: mk
-       } = Hk;
-       return kk && mk ? {
-         ctx: kk,
-         destination: mk,
-         holdAwake: kk => {
+     function iV(VV, GV, FV) {
+       return {
+         at: VV,
+         colours: [GV, FV],
+         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
+       }
+     }
+     const lV = {
+       kind: "smokePuff"
+     };
+ 
+     function fV(VV) {
+       const [
+         [GV, FV, kV],
+         [iV, lV, fV]
+       ] = VV.colours, [KV, yV] = "number" === typeof VV.alpha ? [VV.alpha, VV.alpha] : VV.alpha, IV = {
+ ... (31 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L131-L147` → after: `L906-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L906-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L906-L949) · [Before (L131-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L131-L147)

```diff
-           (lk += kk ? 1 : -1, kk) ? null === (mk = Hk._autoResume) || void 0 === mk || mk.call(Hk): null === (Gk = Hk._autoSuspend) || void 0 === Gk || Gk.call(Hk)
-         },
-         sleep: () => {
-           var mk;
-           if (lk > 0 || "suspending" === Hk.state || "running" !== kk.state) return;
-           Ck(), null === (mk = Hk._autoSuspend) || void 0 === mk || mk.call(Hk);
-           const Gk = Hk._suspendTimer;
-           if (null === Gk || void 0 === Gk) return;
-           clearTimeout(Gk), Hk._suspendTimer = null, Hk.state = "suspending";
-           const Qk = () => {
-             var kk, mk;
-             (Hk.state = "suspended", Hk._resumeAfterSuspend) && (delete Hk._resumeAfterSuspend, null === (kk = Hk._autoResume) || void 0 === kk || kk.call(Hk), null === (mk = Hk._autoSuspend) || void 0 === mk || mk.call(Hk))
-           };
-           kk.suspend().then(Qk, Qk)
-         },
-         wake: Rk
- ... (1 more removed lines; see GitHub link above)
+           return {
+             texture: null !== (FV = VV.texture) && void 0 !== FV ? FV : VV.soft ? lV : "square_particle",
+             capacity: GV,
+             minLifeTime: VV.life[0] / kV,
+             maxLifeTime: VV.life[1] / kV,
+             minEmitPower: VV.power[0] * kV,
+             maxEmitPower: VV.power[1] * kV,
+             minSize: VV.size[0],
+             maxSize: VV.size[1],
+             emitRate: 0,
+             gravity: [0, VV.lift * kV * kV, 0],
+             dir1: [-VV.spread, 1, -VV.spread],
+             dir2: [VV.spread, 1, VV.spread],
+             colorGradients: VV.ramp ? (iV = VV.ramp, iV.map((VV => {
+               let {
+                 at: GV,
+ ... (28 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L151` → after: `L961-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L961-L962) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L151)

```diff
-       Hk._suspendTimer && (clearTimeout(Hk._suspendTimer), Hk._suspendTimer = null)
+       return "undefined" !== typeof window && (VV = (0, iV.isMobile)(), GV = (0, kV.e)(), VV && null !== GV && lV.has(GV));
+       var VV, GV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L154-L158` → after: `L981-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L981-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L981-L1008) · [Before (L154-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L154-L158)

```diff
-     function Rk() {
-       const kk = Hk.ctx;
-       if (kk && "running" !== kk.state) {
-         if ("suspending" === Hk.state) return Hk._resumeAfterSuspend = !0, void kk.resume().catch((() => {}));
-         Ck(), kk.resume().then(Lk, (() => {}))
+     function KV(VV) {
+       const GV = kV.l[VV];
+       return !!GV && VV !== kV.c && !GV.model && !GV.gM && !1 !== GV.solid && !GV.fW
+     }
+     class yV {
+       constructor(VV) {
+         this.model = VV, this.reshapeOffsets = [...fV, [0, -1, 0]]
+       }
+       handles(VV) {
+         const GV = kV.l[VV];
+         return (null === GV || void 0 === GV ? void 0 : GV.model) === this.model && void 0 !== GV.attachedTop
+       }
+       affects(VV) {
+         return this.handles(VV) || KV(VV) || (0, lV.o)(kV.l[VV])
+       }
+       shape(VV, GV, FV, fV, yV) {
+ ... (12 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L162-L163` → after: `L1161-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1161-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L1161-L1162) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L162-L163)

```diff
-     function Pk() {
-       "suspending" !== Hk.state ? Lk() : Hk._resumeAfterSuspend = !0
+     function fV(VV) {
+       return "string" !== typeof VV ? VV : Object.hasOwn(lV, VV) ? lV[VV] : null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L166-L170` → after: `L1165-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L1165-L1166) · [Before (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L166-L170)

```diff
-     function Lk() {
-       var kk;
-       Hk.state = "running";
-       for (const mk of Hk._howls) mk._emit("resume");
-       null === (kk = Hk._autoSuspend) || void 0 === kk || kk.call(Hk)
+     function KV(VV, GV, FV) {
+       return Math.min(FV, Math.max(GV, VV))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L173-L175` → after: `L1169-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1169-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/128.js#L1169-L1191) · [Before (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/128.js#L173-L175)

```diff
-     function ik() {
-       var kk;
-       (Hk.volume(), Hk.ctx && Hk.autoUnlock) && (null === (kk = Hk._unlockAudio) || void 0 === kk || kk.call(Hk))
+     function yV(VV) {
+       const GV = KV(VV.durationMs, 10, 500),
+         FV = KV(VV.attackMs, 0, GV),
+         {
+           intonation: iV
+         } = VV;
+       return {
+         waveform: kV.includes(VV.waveform) ? VV.waveform : "sine",
+         pitchHz: KV(VV.pitchHz, 20, 4e3),
+         glideSemitones: KV(VV.glideSemitones, -24, 24),
+         durationMs: GV,
+         attackMs: FV,
+         releaseMs: KV(VV.releaseMs, 0, GV - FV),
+         lowpassHz: null === VV.lowpassHz ? null : KV(VV.lowpassHz, 20, 2e4),
+         volume: KV(VV.volume, 0, 2),
+         intonation: {
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/129.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/129.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/129.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/129.js#L2)

```diff
- export const ids = [128, 129, 258];
+ export const ids = [129];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/129.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/129.js#L4)

```diff
-   7847: (kk, mk, Gk) => {
+   7941: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L15-L17` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/129.js#L15-L17) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/129.js#L15-L17)

```diff
-     var Qk, hk = Gk(7852),
-       ck = Gk(1114),
-       xk = Gk(7197);
+     var kV, iV = FV(7950),
+       lV = FV(1194),
+       fV = FV(7243);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/129.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/129.js#L23)

```diff
-       if (Hk.ctx || !Hk.usingWebAudio || "undefined" === typeof AudioContext || !(0, xk.i)()) return;
+       if (KV.ctx || !KV.usingWebAudio || "undefined" === typeof AudioContext || !(0, fV.l)()) return;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/129.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/129.js#L35)

```diff
-       hk.gain.setValueAtTime(Hk._muted ? 0 : null !== (kk = Hk._volume) && void 0 !== kk ? kk : 1, Qk.currentTime), hk.connect(Qk.destination), Hk.ctx = Qk, Hk.masterGain = hk, null === (mk = Hk._setup) || void 0 === mk || mk.call(Hk)
+       iV.gain.setValueAtTime(KV._muted ? 0 : null !== (VV = KV._volume) && void 0 !== VV ? VV : 1, kV.currentTime), iV.connect(kV.destination), KV.ctx = kV, KV.masterGain = iV, null === (GV = KV._setup) || void 0 === GV || GV.call(KV)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/129.js#L79) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/129.js#L79)

```diff
-     }, (0, xk.i)() && (Hk._unlockAudio = () => {
+     }, (0, fV.l)() && (KV._unlockAudio = () => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/129.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/129.js#L104)

```diff
-           } else "afterPaint" === Qk && (Qk = "queued", (0, ck.c)(mk.timeStamp, (() => {
+           } else "afterPaint" === kV && (kV = "queued", (0, lV.e)(GV.timeStamp, (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/129.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/129.js#L112)

```diff
-       for (const ck of xk.b) document.addEventListener(ck, dk, {
+       for (const lV of fV.e) document.addEventListener(lV, IV, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/129.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/129.js#L177)

```diff
-     pk && (Hk._autoSuspend = () => lk > 0 ? hk.Howler : pk()), Promise.all([Gk.e(259), Gk.e(258)]).then((() => Gk(13467))).catch((kk => {
+     wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/130.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/130.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [128, 130];
+ export const ids = [129, 130, 259];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4-L77` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/130.js#L4) · [Before (L4-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/130.js#L4-L77)

```diff
-   38839: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       countDecodesAs: () => jk,
-       decodedAudio: () => Mk
-     });
-     var Qk = Gk(6009),
-       hk = Gk(7847);
-     const ck = hk.Howler,
-       xk = new Map;
-     let Hk = 0;
-     const Jk = {
-         song: 0,
-         sound: 0
-       },
-       dk = new WeakMap,
-       Zk = new WeakSet;
- ... (58 more removed lines; see GitHub link above)
+   7941: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L88-L90` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/130.js#L15-L17) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/130.js#L88-L90)

```diff
-     var Qk, hk = Gk(7852),
-       ck = Gk(1114),
-       xk = Gk(7197);
+     var kV, iV = FV(7950),
+       lV = FV(1194),
+       fV = FV(7243);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L96` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/130.js#L23) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/130.js#L96)

```diff
-       if (Hk.ctx || !Hk.usingWebAudio || "undefined" === typeof AudioContext || !(0, xk.i)()) return;
+       if (KV.ctx || !KV.usingWebAudio || "undefined" === typeof AudioContext || !(0, fV.l)()) return;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L108` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/130.js#L35) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/130.js#L108)

```diff
-       hk.gain.setValueAtTime(Hk._muted ? 0 : null !== (kk = Hk._volume) && void 0 !== kk ? kk : 1, Qk.currentTime), hk.connect(Qk.destination), Hk.ctx = Qk, Hk.masterGain = hk, null === (mk = Hk._setup) || void 0 === mk || mk.call(Hk)
+       iV.gain.setValueAtTime(KV._muted ? 0 : null !== (VV = KV._volume) && void 0 !== VV ? VV : 1, kV.currentTime), iV.connect(kV.destination), KV.ctx = kV, KV.masterGain = iV, null === (GV = KV._setup) || void 0 === GV || GV.call(KV)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L152` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/130.js#L79) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/130.js#L152)

```diff
-     }, (0, xk.i)() && (Hk._unlockAudio = () => {
+     }, (0, fV.l)() && (KV._unlockAudio = () => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L177` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/130.js#L104) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/130.js#L177)

```diff
-           } else "afterPaint" === Qk && (Qk = "queued", (0, ck.c)(mk.timeStamp, (() => {
+           } else "afterPaint" === kV && (kV = "queued", (0, lV.e)(GV.timeStamp, (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L185` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/130.js#L112) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/130.js#L185)

```diff
-       for (const ck of xk.b) document.addEventListener(ck, dk, {
+       for (const lV of fV.e) document.addEventListener(lV, IV, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L250` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/130.js#L177) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/130.js#L250)

```diff
-     pk && (Hk._autoSuspend = () => lk > 0 ? hk.Howler : pk()), Promise.all([Gk.e(259), Gk.e(258)]).then((() => Gk(13467))).catch((kk => {
+     wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/131.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/131.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/131.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [128, 130, 131];
+ export const ids = [129, 131];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/131.js#L4)

```diff
-   38839: (kk, mk, Gk) => {
+   38968: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/131.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/131.js#L9-L10)

```diff
-     var Qk = Gk(6009),
-       hk = Gk(7847);
+     var kV = FV(5994),
+       iV = FV(7941);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/131.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/131.js#L47)

```diff
-               Hk += Gk - (null !== (Qk = xk.get(mk)) && void 0 !== Qk ? Qk : 0), xk.set(mk, Gk);
+               KV += FV - (null !== (kV = fV.get(GV)) && void 0 !== kV ? kV : 0), fV.set(GV, FV);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/131.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/131.js#L60)

```diff
-     }(0, Qk.g)(Mk);
+     }(0, kV.f)(MV);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L77-L90` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/131.js#L77) · [Before (L77-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/131.js#L77-L90)

```diff
-   38866: (kk, mk, Gk) => {
-     async function Qk(kk) {
-       const mk = await fetch(kk, {
-         priority: "low"
-       });
-       if (!mk.ok) throw new Error(`Fetching ${kk} failed: HTTP ${mk.status}`);
-       const Gk = mk.body.getReader();
-       for (; !(await Gk.read()).done;);
-     }
-     Gk.d(mk, {
-       e: () => Qk
-     })
-   },
-   7847: (kk, mk, Gk) => {
+   7941: (VV, GV, FV) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L101-L103` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/131.js#L88-L90) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/131.js#L101-L103)

```diff
-     var Qk, hk = Gk(7852),
-       ck = Gk(1114),
-       xk = Gk(7197);
+     var kV, iV = FV(7950),
+       lV = FV(1194),
+       fV = FV(7243);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L109` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/131.js#L96) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/131.js#L109)

```diff
-       if (Hk.ctx || !Hk.usingWebAudio || "undefined" === typeof AudioContext || !(0, xk.i)()) return;
+       if (KV.ctx || !KV.usingWebAudio || "undefined" === typeof AudioContext || !(0, fV.l)()) return;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L121` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/131.js#L108) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/131.js#L121)

```diff
-       hk.gain.setValueAtTime(Hk._muted ? 0 : null !== (kk = Hk._volume) && void 0 !== kk ? kk : 1, Qk.currentTime), hk.connect(Qk.destination), Hk.ctx = Qk, Hk.masterGain = hk, null === (mk = Hk._setup) || void 0 === mk || mk.call(Hk)
+       iV.gain.setValueAtTime(KV._muted ? 0 : null !== (VV = KV._volume) && void 0 !== VV ? VV : 1, kV.currentTime), iV.connect(kV.destination), KV.ctx = kV, KV.masterGain = iV, null === (GV = KV._setup) || void 0 === GV || GV.call(KV)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L165` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/131.js#L152) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/131.js#L165)

```diff
-     }, (0, xk.i)() && (Hk._unlockAudio = () => {
+     }, (0, fV.l)() && (KV._unlockAudio = () => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L190` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/131.js#L177) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/131.js#L190)

```diff
-           } else "afterPaint" === Qk && (Qk = "queued", (0, ck.c)(mk.timeStamp, (() => {
+           } else "afterPaint" === kV && (kV = "queued", (0, lV.e)(GV.timeStamp, (() => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L198` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/131.js#L185) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/131.js#L198)

```diff
-       for (const ck of xk.b) document.addEventListener(ck, dk, {
+       for (const lV of fV.e) document.addEventListener(lV, IV, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L263` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/131.js#L250) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/131.js#L263)

```diff
-     pk && (Hk._autoSuspend = () => lk > 0 ? hk.Howler : pk()), Promise.all([Gk.e(259), Gk.e(258)]).then((() => Gk(13467))).catch((kk => {
+     wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/132.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/132.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/132.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/132.js#L2)

```diff
- export const ids = [128, 132];
+ export const ids = [129, 131, 132];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/132.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/132.js#L4)

```diff
-   42053: (kk, mk, Gk) => {
+   38968: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L6-L11` → after: `L6-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/132.js#L6-L31) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/132.js#L6-L11)

```diff
-       recoverAudio: () => Hk
-     });
-     var Qk = Gk(1114),
-       hk = Gk(7847),
-       ck = Gk(7197);
-     let xk = null;
+       countDecodesAs: () => XV,
+       decodedAudio: () => MV
+     });
+     var kV = FV(5994),
+       iV = FV(7941);
+     const lV = iV.Howler,
+       fV = new Map;
+     let KV = 0;
+     const yV = {
+         song: 0,
+         sound: 0
+       },
+       IV = new WeakMap,
+       dV = new WeakSet;
+ 
+     function XV(VV, GV) {
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L14-L25` → after: `L34-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L34-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/132.js#L34-L80) · [Before (L14-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/132.js#L14-L25)

```diff
-       var mk;
-       const Gk = hk.howlerOutput.ctx;
-       if (!Gk) return;
-       if (null === (mk = xk) || void 0 === mk || mk.abort(), xk = null, "hidden" !== document.visibilityState && ("running" === Gk.state ? (0, hk.howlerResumed)() : (0, hk.resumeHowler)(), kk()), "running" === Gk.state) return;
-       const Hk = new AbortController;
-       xk = Hk;
-       const Jk = kk => {
-         "running" !== Gk.state ? (0, Qk.c)(kk.timeStamp, hk.resumeHowler) : Hk.abort()
-       };
-       for (const Qk of ck.f) document.addEventListener(Qk, Jk, {
-         capture: !0,
-         signal: Hk.signal
+       if (dV.has(VV)) return;
+       dV.add(VV);
+       const GV = 1 === VV.decodeAudioData.length,
+         FV = VV.decodeAudioData.bind(VV);
+       VV.decodeAudioData = (VV, kV, iV) => {
+         const dV = VV => {
+           const GV = lV._howls.filter((VV => "loaded" !== VV._state));
+           try {
+             null === kV || void 0 === kV || kV(VV)
+           } finally {
+             const FV = GV.find((VV => "loaded" === VV._state));
+             void 0 !== FV && "string" === typeof FV._src && function(VV, GV, FV) {
+               var kV;
+               KV += FV - (null !== (kV = fV.get(GV)) && void 0 !== kV ? kV : 0), fV.set(GV, FV);
+               const iV = IV.get(VV);
+               void 0 !== iV && yV[iV]++
+ ... (31 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L27-L34` → after: `L82-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/132.js#L82-L90) · [Before (L27-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/132.js#L27-L34)

```diff
-       Gk.addEventListener("statechange", (() => {
-         "running" === Gk.state && Hk.abort()
-       }), {
-         signal: Hk.signal
-       })
-     }
-   },
-   7847: (kk, mk, Gk) => {
+       if (!GV.ok) throw new Error(`Fetching ${VV} failed: HTTP ${GV.status}`);
+       const FV = GV.body.getReader();
+       for (; !(await FV.read()).done;);
+     }
+     FV.d(GV, {
+       c: () => kV
+     })
+   },
+   7941: (VV, GV, FV) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L45-L47` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/132.js#L101-L103) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/132.js#L45-L47)

```diff
-     var Qk, hk = Gk(7852),
-       ck = Gk(1114),
-       xk = Gk(7197);
+     var kV, iV = FV(7950),
+       lV = FV(1194),
+       fV = FV(7243);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L53` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/132.js#L109) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/132.js#L53)

```diff
-       if (Hk.ctx || !Hk.usingWebAudio || "undefined" === typeof AudioContext || !(0, xk.i)()) return;
+       if (KV.ctx || !KV.usingWebAudio || "undefined" === typeof AudioContext || !(0, fV.l)()) return;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L65` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/132.js#L121) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/132.js#L65)

```diff
-       hk.gain.setValueAtTime(Hk._muted ? 0 : null !== (kk = Hk._volume) && void 0 !== kk ? kk : 1, Qk.currentTime), hk.connect(Qk.destination), Hk.ctx = Qk, Hk.masterGain = hk, null === (mk = Hk._setup) || void 0 === mk || mk.call(Hk)
+       iV.gain.setValueAtTime(KV._muted ? 0 : null !== (VV = KV._volume) && void 0 !== VV ? VV : 1, kV.currentTime), iV.connect(kV.destination), KV.ctx = kV, KV.masterGain = iV, null === (GV = KV._setup) || void 0 === GV || GV.call(KV)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L109` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/132.js#L165) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/132.js#L109)

```diff
-     }, (0, xk.i)() && (Hk._unlockAudio = () => {
+     }, (0, fV.l)() && (KV._unlockAudio = () => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L134` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/132.js#L190) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/132.js#L134)

```diff
-           } else "afterPaint" === Qk && (Qk = "queued", (0, ck.c)(mk.timeStamp, (() => {
+           } else "afterPaint" === kV && (kV = "queued", (0, lV.e)(GV.timeStamp, (() => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L142` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/132.js#L198) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/132.js#L142)

```diff
-       for (const ck of xk.b) document.addEventListener(ck, dk, {
+       for (const lV of fV.e) document.addEventListener(lV, IV, {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L207` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/132.js#L263) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/132.js#L207)

```diff
-     pk && (Hk._autoSuspend = () => lk > 0 ? hk.Howler : pk()), Promise.all([Gk.e(259), Gk.e(258)]).then((() => Gk(13467))).catch((kk => {
+     wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/133.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/133.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61)

#### 1. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/133.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/133.js#L3)

```diff
- export const ids = [133];
+ export const ids = [129, 133];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L5-L9` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/133.js#L4-L21) · [Before (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/133.js#L5-L9)

```diff
-   7852: (kk, mk, Gk) => {
-     var Qk;
-     ! function() {
-       var hk = function() {
-         this.init()
+   42071: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       recoverAudio: () => KV
+     });
+     var kV = FV(1194),
+       iV = FV(7941),
+       lV = FV(7243);
+     let fV = null;
+ 
+     function KV(VV) {
+       var GV;
+       const FV = iV.howlerOutput.ctx;
+       if (!FV) return;
+       if (null === (GV = fV) || void 0 === GV || GV.abort(), fV = null, "hidden" !== document.visibilityState && ("running" === FV.state ? (0, iV.howlerResumed)() : (0, iV.resumeHowler)(), VV()), "running" === FV.state) return;
+       const KV = new AbortController;
+       fV = KV;
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L11-L163` → after: `L23-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L23-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/133.js#L23-L106) · [Before (L11-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/133.js#L11-L163)

```diff
-       hk.prototype = {
-         init: function() {
-           var kk = this || ck;
-           return kk._counter = 1e3, kk._html5AudioPool = [], kk.html5PoolSize = 10, kk._codecs = {}, kk._howls = [], kk._muted = !1, kk._volume = 1, kk._canPlayEvent = "canplaythrough", kk._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, k … [truncated]
-         },
-         volume: function(kk) {
-           var mk = this || ck;
-           if (kk = parseFloat(kk), mk.ctx || nk(), "undefined" !== typeof kk && kk >= 0 && kk <= 1) {
-             if (mk._volume = kk, mk._muted) return mk;
-             mk.usingWebAudio && mk.masterGain.gain.setValueAtTime(kk, ck.ctx.currentTime);
-             for (var Gk = 0; Gk < mk._howls.length; Gk++)
-               if (!mk._howls[Gk]._webAudio)
-                 for (var Qk = mk._howls[Gk]._getSoundIds(), hk = 0; hk < Qk.length; hk++) {
-                   var xk = mk._howls[Gk]._soundById(Qk[hk]);
-                   xk && xk._node && (xk._node.volume = xk._volume * kk)
-                 }
- ... (137 more removed lines; see GitHub link above)
+       for (const kV of lV.g) document.addEventListener(kV, yV, {
+         capture: !0,
+         signal: KV.signal
+       });
+       FV.addEventListener("statechange", (() => {
+         "running" === FV.state && KV.abort()
+       }), {
+         signal: KV.signal
+       })
+     }
+   },
+   7941: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       Howl: () => iV.Howl,
+       Howler: () => iV.Howler,
+       howlerOutput: () => yV,
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L165-L168` → after: `L108-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L108-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/133.js#L108-L136) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/133.js#L165-L168)

```diff
-       };
-       var ck = new hk,
-         xk = function(kk) {
-           kk.src && 0 !== kk.src.length ? this.init(kk) : console.error("An array of source files must be passed with any new Howl.")
+       }
+     }, (0, fV.l)() && (KV._unlockAudio = () => {
+       const VV = KV.ctx;
+       if (KV._audioUnlocked || !VV) return;
+       KV.autoUnlock = !1;
+       const GV = VV.createBuffer(1, 1, 22050);
+       KV._scratchBuffer = GV;
+       const FV = new AbortController;
+       let kV = "afterPaint";
+       const iV = () => {
+           var kV;
+           if (KV._audioUnlocked) return;
+           null === (kV = KV._autoResume) || void 0 === kV || kV.call(KV);
+           const iV = VV.createBufferSource();
+           iV.buffer = GV, iV.connect(VV.destination), iV.start(0), VV.resume().catch((() => {})), iV.onended = () => {
+             iV.disconnect(0), KV._audioUnlocked = !0, FV.abort();
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L170-L266` → after: `L138-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L138-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/133.js#L138-L172) · [Before (L170-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/133.js#L170-L266)

```diff
-       xk.prototype = {
-         init: function(kk) {
-           var mk = this;
-           return ck.ctx || nk(), mk._autoplay = kk.autoplay || !1, mk._format = "string" !== typeof kk.format ? kk.format : [kk.format], mk._html5 = kk.html5 || !1, mk._muted = kk.mute || !1, mk._loop = kk.loop || !1, mk._pool = kk.pool || 5, mk._preload = "boolean" !== typeof kk … [truncated]
-             method: kk.xhr && kk.xhr.method ? kk.xhr.method : "GET",
-             headers: kk.xhr && kk.xhr.headers ? kk.xhr.headers : null,
-             withCredentials: !(!kk.xhr || !kk.xhr.withCredentials) && kk.xhr.withCredentials
-           }, mk._duration = 0, mk._state = "unloaded", mk._sounds = [], mk._endTimers = {}, mk._queue = [], mk._playLock = !1, mk._onend = kk.onend ? [{
-             wj: kk.onend
-           }] : [], mk._onfade = kk.onfade ? [{
-             wj: kk.onfade
-           }] : [], mk._onload = kk.onload ? [{
-             wj: kk.onload
-           }] : [], mk._onloaderror = kk.onloaderror ? [{
-             wj: kk.onloaderror
-           }] : [], mk._onplayerror = kk.onplayerror ? [{
- ... (81 more removed lines; see GitHub link above)
+       for (const lV of ["touchstart", "touchend"]) document.addEventListener(lV, yV, {
+         capture: !0,
+         signal: FV.signal
+       });
+       for (const lV of fV.e) document.addEventListener(lV, IV, {
+         capture: !0,
+         signal: FV.signal
+       })
+     });
+     let YV = 0;
+     const wV = null === (kV = KV._autoSuspend) || void 0 === kV ? void 0 : kV.bind(iV.Howler);
+ 
+     function oV() {
+       TV();
+       const {
+         ctx: VV,
+ ... (19 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L268-L891` → after: `L174-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L174-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/133.js#L174-L188) · [Before (L268-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/133.js#L268-L891)

```diff
-           if (!(dk >= nk)) {
-             var Xk = Hk._node;
-             if (Gk._webAudio) {
-               var Uk = function() {
-                 Gk._playLock = !1, ek(), Gk._refreshBuffer(Hk);
-                 var kk = Hk._muted || Gk._muted ? 0 : Hk._volume;
-                 Xk.gain.setValueAtTime(kk, ck.ctx.currentTime), Hk._playStart = ck.ctx.currentTime, "undefined" === typeof Xk.bufferSource.start ? Hk._loop ? Xk.bufferSource.noteGrainOn(0, dk, 86400) : Xk.bufferSource.noteGrainOn(0, dk, Zk) : Hk._loop ? Xk.bufferSource.start(0, d … [truncated]
-                   Gk._emit("play", Hk._id), Gk._loadQueue()
-                 }), 0)
-               };
-               "running" === ck.state && "interrupted" !== ck.ctx.state ? Uk() : (Gk._playLock = !0, Gk.once("resume", Uk), Gk._clearTimer(Hk._id))
-             } else {
-               var gk = function() {
-                 Xk.currentTime = dk, Xk.muted = Hk._muted || Gk._muted || ck._muted || Xk.muted, Xk.volume = Hk._volume * ck.volume(), Xk.playbackRate = Hk._rate;
-                 try {
-                   var Qk = Xk.play();
- ... (608 more removed lines; see GitHub link above)
+           VV.suspend().then(kV, kV)
+         },
+         wake: tV
+       } : null
+     }
+ 
+     function OV() {
+       KV._suspendTimer && (clearTimeout(KV._suspendTimer), KV._suspendTimer = null)
+     }
+ 
+     function tV() {
+       const VV = KV.ctx;
+       if (VV && "running" !== VV.state) {
+         if ("suspending" === KV.state) return KV._resumeAfterSuspend = !0, void VV.resume().catch((() => {}));
+         OV(), VV.resume().then(AV, (() => {}))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L893` → after: `L190-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/133.js#L190-L209) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/133.js#L893)

```diff
-     }()
+     }
+ 
+     function qV() {
+       "suspending" !== KV.state ? AV() : KV._resumeAfterSuspend = !0
+     }
+ 
+     function AV() {
+       var VV;
+       KV.state = "running";
+       for (const GV of KV._howls) GV._emit("resume");
+       null === (VV = KV._autoSuspend) || void 0 === VV || VV.call(KV)
+     }
+ 
+     function TV() {
+       var VV;
+       (KV.volume(), KV.ctx && KV.autoUnlock) && (null === (VV = KV._unlockAudio) || void 0 === VV || VV.call(KV))
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/134.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/134.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L4-L34` → after: `L5-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L5-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/134.js#L5-L163) · [Before (L4-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/134.js#L4-L34)

```diff
-   7884: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => lk,
-       e: () => ek,
-       h: () => Xk,
-       j: () => Zk,
-       k: () => gk,
-       n: () => nk,
-       o: () => Uk,
-       r: () => jk,
-       v: () => Mk
-     });
-     var Qk = Gk(68),
-       hk = Gk(7888),
-       ck = Gk(1958),
-       xk = Gk(4786),
- ... (15 more removed lines; see GitHub link above)
+   7950: (VV, GV, FV) => {
+     var kV;
+     ! function() {
+       var iV = function() {
+         this.init()
+       };
+       iV.prototype = {
+         init: function() {
+           var VV = this || lV;
+           return VV._counter = 1e3, VV._html5AudioPool = [], VV.html5PoolSize = 10, VV._codecs = {}, VV._howls = [], VV._muted = !1, VV._volume = 1, VV._canPlayEvent = "canplaythrough", VV._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, V … [truncated]
+         },
+         volume: function(VV) {
+           var GV = this || lV;
+           if (VV = parseFloat(VV), GV.ctx || LV(), "undefined" !== typeof VV && VV >= 0 && VV <= 1) {
+             if (GV._volume = VV, GV._muted) return GV;
+             GV.usingWebAudio && GV.masterGain.gain.setValueAtTime(VV, lV.ctx.currentTime);
+ ... (143 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L36-L48` → after: `L165-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L165-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/134.js#L165-L266) · [Before (L36-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/134.js#L36-L48)

```diff
-       }
-       load(kk, mk, Gk) {
-         kk !== this.userContext && (this.userContext = kk, this.states = new Map, this.fetching.clear(), this.generations.clear());
-         const Qk = this.states.get(mk);
-         if (this.fetching.has(mk) || "loaded" === (null === Qk || void 0 === Qk ? void 0 : Qk.kind) && !Gk) return;
-         this.fetching.add(mk), "loaded" !== (null === Qk || void 0 === Qk ? void 0 : Qk.kind) && this.set(mk, Jk);
-         const hk = mk === dk ? {} : {
-             dbId: mk
-           },
-           xk = this.generations.get(mk),
-           Hk = Gk => {
-             var Qk;
-             kk === this.userContext && (this.fetching.delete(mk), xk === this.generations.get(mk) && ("loaded" !== Gk.kind && "loaded" === (null === (Qk = this.states.get(mk)) || void 0 === Qk ? void 0 : Qk.kind) || this.set(mk, Gk)))
+       };
+       var lV = new iV,
+         fV = function(VV) {
+           VV.src && 0 !== VV.src.length ? this.init(VV) : console.error("An array of source files must be passed with any new Howl.")
+         };
+       fV.prototype = {
+         init: function(VV) {
+           var GV = this;
+           return lV.ctx || LV(), GV._autoplay = VV.autoplay || !1, GV._format = "string" !== typeof VV.format ? VV.format : [VV.format], GV._html5 = VV.html5 || !1, GV._muted = VV.mute || !1, GV._loop = VV.loop || !1, GV._pool = VV.pool || 5, GV._preload = "boolean" !== typeof VV … [truncated]
+             method: VV.xhr && VV.xhr.method ? VV.xhr.method : "GET",
+             headers: VV.xhr && VV.xhr.headers ? VV.xhr.headers : null,
+             withCredentials: !(!VV.xhr || !VV.xhr.withCredentials) && VV.xhr.withCredentials
+           }, GV._duration = 0, GV._state = "unloaded", GV._sounds = [], GV._endTimers = {}, GV._queue = [], GV._playLock = !1, GV._onend = VV.onend ? [{
+             cX: VV.onend
+           }] : [], GV._onfade = VV.onfade ? [{
+             cX: VV.onfade
+ ... (86 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L50-L55` → after: `L268-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L268-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/134.js#L268-L525) · [Before (L50-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/134.js#L50-L55)

```diff
-         ck.b.makeSocialApiRequest("/social/creator-monetisation/status", kk, hk, {
-           retries: 2
-         }).then((kk => {
-           Hk("ok" === kk.outcome ? {
-             kind: "loaded",
-             status: kk.status
+           if (!(IV >= LV)) {
+             var RV = KV._node;
+             if (FV._webAudio) {
+               var eV = function() {
+                 FV._playLock = !1, jV(), FV._refreshBuffer(KV);
+                 var VV = KV._muted || FV._muted ? 0 : KV._volume;
+                 RV.gain.setValueAtTime(VV, lV.ctx.currentTime), KV._playStart = lV.ctx.currentTime, "undefined" === typeof RV.bufferSource.start ? KV._loop ? RV.bufferSource.noteGrainOn(0, IV, 86400) : RV.bufferSource.noteGrainOn(0, IV, dV) : KV._loop ? RV.bufferSource.start(0, I … [truncated]
+                   FV._emit("play", KV._id), FV._loadQueue()
+                 }), 0)
+               };
+               "running" === lV.state && "interrupted" !== lV.ctx.state ? eV() : (FV._playLock = !0, FV.once("resume", eV), FV._clearTimer(KV._id))
+             } else {
+               var gV = function() {
+                 RV.currentTime = IV, RV.muted = KV._muted || FV._muted || lV._muted || RV.muted, RV.volume = KV._volume * lV.volume(), RV.playbackRate = KV._rate;
+                 try {
+                   var kV = RV.play();
+ ... (242 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L57-L123` → after: `L527-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L527-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/134.js#L527-L632) · [Before (L57-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/134.js#L57-L123)

```diff
-             kind: "error"
-           })
-         })).catch((kk => {
-           console.error("Failed to load creator monetisation status", kk), Hk({
-             kind: "error"
-           })
-         }))
-       }
-       answered(kk, mk) {
-         kk === this.userContext && (this.setAnswer(mk.dbId, mk), this.setAnswer(dk, mk))
-       }
-       setAnswer(kk, mk) {
-         var Gk;
-         this.generations.set(kk, (null !== (Gk = this.generations.get(kk)) && void 0 !== Gk ? Gk : 0) + 1), this.set(kk, {
-           kind: "loaded",
-           status: mk
- ... (51 more removed lines; see GitHub link above)
+             id: FV,
+             cX: GV
+           }), this
+         },
+         off: function(VV, GV, FV) {
+           var kV = this,
+             iV = kV["_on" + VV],
+             lV = 0;
+           if ("number" === typeof GV && (FV = GV, GV = null), GV || FV)
+             for (lV = 0; lV < iV.length; lV++) {
+               var fV = FV === iV[lV].id;
+               if (GV === iV[lV].cX && fV || !GV && fV) {
+                 iV.splice(lV, 1);
+                 break
+               }
+             } else if (VV) kV["_on" + VV] = [];
+ ... (90 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L125-L127` → after: `L634-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L634-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/134.js#L634-L669) · [Before (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/134.js#L125-L127)

```diff
-         load(kk) {
-           const mk = this.prefetched;
-           return this.prefetched = null, (null === mk || void 0 === mk ? void 0 : mk.userContext) === kk ? mk.response : this.fetch(kk)
+       };
+       var KV = function(VV) {
+         this._parent = VV, this.init()
+       };
+       KV.prototype = {
+         init: function() {
+           var VV = this,
+             GV = VV._parent;
+           return VV._muted = GV._muted, VV._loop = GV._loop, VV._volume = GV._volume, VV._rate = GV._rate, VV._seek = 0, VV.SX = !0, VV._ended = !0, VV._sprite = "__default", VV._id = ++lV._counter, GV._sounds.push(VV), VV.create(), VV
+         },
+         create: function() {
+           var VV = this,
+             GV = VV._parent,
+             FV = lV._muted || VV._muted || VV._parent._muted ? 0 : VV._volume;
+           return GV._webAudio ? (VV._node = "undefined" === typeof lV.ctx.createGain ? lV.ctx.createGainNode() : lV.ctx.createGain(), VV._node.gain.setValueAtTime(FV, lV.ctx.currentTime), VV._node.paused = !0, VV._node.connect(lV.masterGain)) : lV.noAudio || (VV._node = lV._obtai … [truncated]
+         },
+ ... (20 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L129-L135` → after: `L671-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L671-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/134.js#L671-L733) · [Before (L129-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/134.js#L129-L135)

```diff
-         fetch(kk) {
-           const mk = ck.b.makeSocialApiRequest("/social/creator-monetisation/agreement", kk, {}, {
-             retries: 2
-           });
-           return mk.catch((kk => {
-             console.error("Failed to load the creator agreement", kk)
-           })), mk
+       };
+       var yV = {},
+         IV = function(VV) {
+           var GV = VV._src;
+           if (yV[GV]) return VV._duration = yV[GV].duration, void MV(VV);
+           if (/^data:[^;]+;base64,/.test(GV)) {
+             for (var FV = atob(GV.split(",")[1]), kV = new Uint8Array(FV.length), iV = 0; iV < FV.length; ++iV) kV[iV] = FV.charCodeAt(iV);
+             XV(kV.buffer, VV)
+           } else {
+             var lV = new XMLHttpRequest;
+             lV.open(VV._xhr.method, GV, !0), lV.withCredentials = VV._xhr.withCredentials, lV.responseType = "arraybuffer", VV._xhr.headers && Object.keys(VV._xhr.headers).forEach((function(GV) {
+               lV.setRequestHeader(GV, VV._xhr.headers[GV])
+             })), lV.onload = function() {
+               var GV = (lV.status + "")[0];
+               "0" === GV || "2" === GV || "3" === GV ? XV(lV.response, VV) : VV._emit("loaderror", null, "Failed loading audio file with status: " + lV.status + ".")
+             }, lV.onerror = function() {
+ ... (47 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L137-L152` → after: `L735-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L735-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/134.js#L735-L737) · [Before (L137-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/134.js#L137-L152)

```diff
-       },
-       Xk = ["accountLogin", "creatorRank"];
- 
-     function Uk(kk, mk) {
-       const {
-         userContext: Gk
-       } = (0, Hk.b)(), ck = null !== kk.agreement ? 0 : Xk.filter((mk => !kk.requirements[mk])).length, xk = mk && 0 === ck;
-       return (0, Qk.useEffect)((() => {
-         if (xk && hk.e) return ek.prefetch(Gk)
-       }), [xk, Gk]), {
-         unmetCount: ck,
-         canAccept: xk
-       }
-     }
- 
-     function gk(kk, mk) {
+       }.apply(GV, [])) || (VV.exports = kV), GV.Howler = lV, GV.Howl = fV, "undefined" !== typeof FV.g ? (FV.g.HowlerGlobal = iV, FV.g.Howler = lV, FV.g.Howl = fV, FV.g.Sound = KV) : "undefined" !== typeof window && (window.HowlerGlobal = iV, window.Howler = lV, window.Howl = fV, … [truncated]
+     }(),
+     function() {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L154-L196` → after: `L739-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L739-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/134.js#L739-L782) · [Before (L154-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/134.js#L154-L196)

```diff
-       return kk("creatorMonetise:creatorTitle", {
-         name: null !== (Gk = mk.name) && void 0 !== Gk ? Gk : mk.dbId
-       })
-     }
-     async function lk(kk, mk) {
-       return await ck.b.makeSocialApiRequest("/social/creator-monetisation/accept", kk, {
-         agreementVersion: mk
-       }, {
-         retries: 1
-       })
-     }
-   },
-   9507: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => xk,
-       g: () => ck,
- ... (27 more removed lines; see GitHub link above)
+       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(VV) {
+         var GV = this;
+         if (!GV.ctx || !GV.ctx.listener) return GV;
+         for (var FV = GV._howls.length - 1; FV >= 0; FV--) GV._howls[FV].stereo(VV);
+         return GV
+       }, HowlerGlobal.prototype.pos = function(VV, GV, FV) {
+         var kV = this;
+         return kV.ctx && kV.ctx.listener ? (GV = "number" !== typeof GV ? kV._pos[1] : GV, FV = "number" !== typeof FV ? kV._pos[2] : FV, "number" !== typeof VV ? kV._pos : (kV._pos = [VV, GV, FV], "undefined" !== typeof kV.ctx.listener.positionX ? (kV.ctx.listener.positionX.setT … [truncated]
+       }, HowlerGlobal.prototype.orientation = function(VV, GV, FV, kV, iV, lV) {
+         var fV = this;
+         if (!fV.ctx || !fV.ctx.listener) return fV;
+         var KV = fV._orientation;
+         return GV = "number" !== typeof GV ? KV[1] : GV, FV = "number" !== typeof FV ? KV[2] : FV, kV = "number" !== typeof kV ? KV[3] : kV, iV = "number" !== typeof iV ? KV[4] : iV, lV = "number" !== typeof lV ? KV[5] : lV, "number" !== typeof VV ? KV : (fV._orientation = [VV, G … [truncated]
+       }, Howl.prototype.init = (VV = Howl.prototype.init, function(GV) {
+         var FV = this;
+         return FV._orientation = GV.orientation || [1, 0, 0], FV._stereo = GV.stereo || null, FV._pos = GV.pos || null, FV._pannerAttr = {
+ ... (28 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L198-L268` → after: `L784-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L784-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/134.js#L784-L803) · [Before (L198-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/134.js#L198-L268)

```diff
-       }), [Gk, ...mk]);
-       return [xk, (0, Qk.useCallback)((kk => {
-         Hk((mk => "loaded" === mk.status ? {
-           status: "loaded",
-           data: kk(mk.data)
-         } : mk))
-       }), [])]
-     }
- 
-     function ck(kk, mk, Gk, Qk) {
-       return hk(kk, mk, Gk, Qk)[0]
-     }
- 
-     function xk() {
-       for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
-       return mk.some((kk => "error" === kk.status)) ? "error" : mk.some((kk => "loading" === kk.status)) ? "loading" : "ready"
- ... (55 more removed lines; see GitHub link above)
+         for (var lV = kV._getSoundIds(FV), fV = 0; fV < lV.length; fV++) {
+           var KV = kV._soundById(lV[fV]);
+           if (KV) {
+             if ("number" !== typeof VV) return KV._stereo;
+             KV._stereo = VV, KV._pos = [VV, 0, 0], KV._node && (KV._pannerAttr.panningModel = "equalpower", KV._panner && KV._panner.pan || GV(KV, iV), "spatial" === iV ? "undefined" !== typeof KV._panner.positionX ? (KV._panner.positionX.setValueAtTime(VV, Howler.ctx.currentTime … [truncated]
+           }
+         }
+         return kV
+       }, Howl.prototype.pos = function(VV, FV, kV, iV) {
+         var lV = this;
+         if (!lV._webAudio) return lV;
+         if ("loaded" !== lV._state) return lV._queue.push({
+           event: "pos",
+           action: function() {
+             lV.pos(VV, FV, kV, iV)
+           }
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L270-L273` → after: `L805-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L805-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/134.js#L805-L810) · [Before (L270-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/134.js#L270-L273)

```diff
-         for (let Jk = hk.exec(kk); Jk; Jk = hk.exec(kk)) {
-           const Gk = Mk(kk, mk, Jk.index) - Jk.index;
-           if (Jk[0] = Jk[0].slice(Gk), Jk.index += Gk, ck.push(Jk), !mk.global) break;
-           hk.lastIndex = xk(Jk)
+         for (var fV = lV._getSoundIds(iV), KV = 0; KV < fV.length; KV++) {
+           var yV = lV._soundById(fV[KV]);
+           if (yV) {
+             if ("number" !== typeof VV) return yV._pos;
+             yV._pos = [VV, FV, kV], yV._node && (yV._panner && !yV._panner.pan || GV(yV, "spatial"), "undefined" !== typeof yV._panner.positionX ? (yV._panner.positionX.setValueAtTime(VV, Howler.ctx.currentTime), yV._panner.positionY.setValueAtTime(FV, Howler.ctx.currentTime), yV … [truncated]
+           }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L276-L283` → after: `L813-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L813-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/134.js#L813-L832) · [Before (L276-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/134.js#L276-L283)

```diff
-       }(kk, mk, Gk.notAfter) : function(kk, mk, Gk) {
-         const Qk = new RegExp(mk.source, `${mk.flags.replace(/[gy]/g,"")}g`),
-           hk = [];
-         for (let ck = Qk.exec(kk); ck; ck = Qk.exec(kk))
-           if (!Gk || Gk(ck)) {
-             if (hk.push(ck), !mk.global) break;
-             "" === ck[0] && (Qk.lastIndex = Mk(kk, mk, Qk.lastIndex))
-           } else Qk.lastIndex = Mk(kk, mk, ck.index);
+       }, Howl.prototype.orientation = function(VV, FV, kV, iV) {
+         var lV = this;
+         if (!lV._webAudio) return lV;
+         if ("loaded" !== lV._state) return lV._queue.push({
+           event: "orientation",
+           action: function() {
+             lV.orientation(VV, FV, kV, iV)
+           }
+         }), lV;
+         if (FV = "number" !== typeof FV ? lV._orientation[1] : FV, kV = "number" !== typeof kV ? lV._orientation[2] : kV, "undefined" === typeof iV) {
+           if ("number" !== typeof VV) return lV._orientation;
+           lV._orientation = [VV, FV, kV]
+         }
+         for (var fV = lV._getSoundIds(iV), KV = 0; KV < fV.length; KV++) {
+           var yV = lV._soundById(fV[KV]);
+           if (yV) {
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L285-L493` → after: `L834-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L834-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/134.js#L834-L891) · [Before (L285-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/134.js#L285-L493)

```diff
-       }(kk, mk, Gk)
-     }
- 
-     function Zk(kk, mk, Gk, Qk) {
-       let hk = "",
-         ck = 0;
-       for (const xk of dk(kk, mk, Gk)) hk += kk.slice(ck, xk.index) + Qk(xk), ck = xk.index + xk[0].length;
-       return hk + kk.slice(ck)
-     }
- 
-     function jk(kk, mk, Gk) {
-       const Qk = [];
-       let hk = 0;
-       for (const ck of dk(kk, mk, Gk)) Qk.push(kk.slice(hk, ck.index)), hk = ck.index + ck[0].length;
-       return [...Qk, kk.slice(hk)]
-     }
- ... (193 more removed lines; see GitHub link above)
+       }, Howl.prototype.pannerAttr = function() {
+         var VV, FV, kV, iV = this,
+           lV = arguments;
+         if (!iV._webAudio) return iV;
+         if (0 === lV.length) return iV._pannerAttr;
+         if (1 === lV.length) {
+           if ("object" !== typeof lV[0]) return (kV = iV._soundById(parseInt(lV[0], 10))) ? kV._pannerAttr : iV._pannerAttr;
+           VV = lV[0], "undefined" === typeof FV && (VV.pannerAttr || (VV.pannerAttr = {
+             coneInnerAngle: VV.coneInnerAngle,
+             coneOuterAngle: VV.coneOuterAngle,
+             coneOuterGain: VV.coneOuterGain,
+             distanceModel: VV.distanceModel,
+             maxDistance: VV.maxDistance,
+             refDistance: VV.refDistance,
+             rolloffFactor: VV.rolloffFactor,
+             panningModel: VV.panningModel
+ ... (42 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L495-L498` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/134.js#L893-L894) · [Before (L495-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/134.js#L495-L498)

```diff
-       return Qk
-     }
-   },
-   7901: () => {}
+     }()
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/135.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/135.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L11` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L4) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L4-L11)

```diff
-   54661: kk => {
-     function mk(kk) {
-       var mk = new Error("Cannot find module '" + kk + "'");
-       throw mk.code = "MODULE_NOT_FOUND", mk
-     }
-     mk.keys = () => [], mk.resolve = mk, mk.id = 54661, kk.exports = mk
-   },
-   54725: (kk, mk, Gk) => {
+   7969: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L14` → after: `L7-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L7-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L7-L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L14)

```diff
-       c: () => hk
+       d: () => jV,
+       f: () => RV,
+       h: () => dV,
+       l: () => gV,
+       o: () => LV,
+       r: () => eV,
+       v: () => XV,
+       y: () => MV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L16-L19` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L16-L27) · [Before (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L16-L19)

```diff
-     const Qk = "Sends one question to the AI",
-       hk = {
-         title: Qk,
-         "data-asks-ai": !0
+     var kV = FV(76),
+       iV = FV(7972),
+       lV = FV(2019),
+       fV = FV(4854),
+       KV = FV(1472);
+     const yV = {
+         kind: "loading"
+       },
+       IV = "own";
+     const dV = new class {
+       constructor() {
+         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L21-L3092` → after: `L29-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L29-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L29-L79) · [Before (L21-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L21-L3092)

```diff
-   },
-   54637: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => Qk
-     });
-     const Qk = String.raw`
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
- ... (3056 more removed lines; see GitHub link above)
+       getState() {
+         return this.states
+       }
+       subscribe(VV) {
+         return this.listeners.add(VV), () => {
+           this.listeners.delete(VV)
+         }
+       }
+       load(VV, GV, FV) {
+         VV !== this.userContext && (this.userContext = VV, this.states = new Map, this.fetching.clear(), this.generations.clear());
+         const kV = this.states.get(GV);
+         if (this.fetching.has(GV) || "loaded" === (null === kV || void 0 === kV ? void 0 : kV.kind) && !FV) return;
+         this.fetching.add(GV), "loaded" !== (null === kV || void 0 === kV ? void 0 : kV.kind) && this.set(GV, yV);
+         const iV = GV === IV ? {} : {
+             dbId: GV
+           },
+ ... (35 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L3094` → after: `L81-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L81-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L81-L93) · [Before (L3094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L3094)

```diff
- 	keepScopeOnShot?: boolean
+     function XV(VV) {
+       var GV;
+       let {
+         refresh: FV = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: iV,
+         isUserContextUpdating: lV
+       } = (0, KV.e)(), XV = null !== VV && void 0 !== VV ? VV : IV, MV = (0, fV.d)(dV);
+       return (0, kV.useEffect)((() => {
+         lV || dV.load(iV, XV, FV)
+       }), [iV, lV, XV, FV]), null !== (GV = MV.get(XV)) && void 0 !== GV ? GV : yV
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L3096` → after: `L95-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L95-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L95-L138) · [Before (L3096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L3096)

```diff
- 	aimZoomFactor?: number
+     function MV(VV, GV) {
+       const FV = XV();
+       return GV || !VV ? GV : "loaded" === FV.kind ? null !== FV.status.tab : null
+     }
+     const LV = iV.e ? {
+       icon: "file-lines",
+       labelKey: "creatorMonetise:accept",
+       lineKey: "creatorMonetise:acceptLine"
+     } : {
+       icon: "sparkle",
+       labelKey: "creatorMonetise:enableButton",
+       lineKey: "creatorMonetise:enableLine"
+     };
+     const jV = new class {
+         constructor() {
+           this.prefetched = null
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L3098-L3107` → after: `L140-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L140-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L140-L150) · [Before (L3098-L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L3098-L3107)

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
+     function eV(VV, GV) {
+       const {
+         userContext: FV
+       } = (0, KV.e)(), lV = null !== VV.agreement ? 0 : RV.filter((GV => !VV.requirements[GV])).length, fV = GV && 0 === lV;
+       return (0, kV.useEffect)((() => {
+         if (fV && iV.e) return jV.prefetch(FV)
+       }), [fV, FV]), {
+         unmetCount: lV,
+         canAccept: fV
+       }
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L3109-L3231` → after: `L152-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L152-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L152-L172) · [Before (L3109-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L3109-L3231)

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
+     function gV(VV, GV) {
+       var FV;
+       return VV("creatorMonetise:creatorTitle", {
+         name: null !== (FV = GV.name) && void 0 !== FV ? FV : GV.dbId
+       })
+     }
+     async function YV(VV, GV) {
+       return await lV.e.makeSocialApiRequest("/social/creator-monetisation/accept", VV, {
+         agreementVersion: GV
+       }, {
+         retries: 1
+       })
+     }
+   },
+   9556: (VV, GV, FV) => {
+     FV.d(GV, {
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L3233-L3235` → after: `L174-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L174-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L174-L205) · [Before (L3233-L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L3233-L3235)

```diff
- 	// If a mob drops an item, then we choose a random amount within these bounds.
- 	dropMinAmount?: number
- 	dropMaxAmount?: number
+     function iV(VV, GV, FV, iV) {
+       let {
+         keepOnReload: lV
+       } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+       const [fV, KV] = (0, kV.useState)({
+         status: "loading"
+       });
+       (0, kV.useEffect)((() => {
+         if (!FV) return;
+         let GV = !1;
+         return KV((VV => "loaded" === VV.status && !0 === (null === lV || void 0 === lV ? void 0 : lV(VV.data)) ? VV : {
+           status: "loading"
+         })), VV().then((VV => {
+           GV || KV({
+             status: "loaded",
+             data: VV
+ ... (16 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L3237-L4178` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L207-L209) · [Before (L3237-L4178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L3237-L4178)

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
- ... (926 more removed lines; see GitHub link above)
+     function lV(VV, GV, FV, kV) {
+       return iV(VV, GV, FV, kV)[0]
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4180-L4434` → after: `L211-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L211-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L211-L220) · [Before (L4180-L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L4180-L4434)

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
- ... (239 more removed lines; see GitHub link above)
+     function fV() {
+       for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
+       return GV.some((VV => "error" === VV.status)) ? "error" : GV.some((VV => "loading" === VV.status)) ? "loading" : "ready"
+     }
+   },
+   7972: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => kV
+     });
+     const kV = !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4436` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L222) · [Before (L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L4436)

```diff
-   7858: (kk, mk, Gk) => {
+   7954: (VV, GV, FV) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4445` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L232-L233) · [Before (L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L4445)

```diff
-       j: () => Hk,
+       i: () => kV,
+       k: () => iV,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4450-L4451` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L237) · [Before (L4450-L4451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L4450-L4451)

```diff
-       s: () => Zk,
-       t: () => jk
+       s: () => XV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4465` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L251) · [Before (L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L4465)

```diff
-       return kk.index > 0 && new RegExp(`[${mk}]`).test(kk.input[kk.index - 1])
+       return VV.index > 0 && new RegExp(`[${GV}]`).test(VV.input[VV.index - 1])
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4473` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L259) · [Before (L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L4473)

```diff
-           hk = new RegExp(`[^${Gk}](?:${mk.source})`, `${Qk}g`),
+           iV = new RegExp(`[^${FV}](?:${GV.source})`, `${kV}g`),
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4479` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L265) · [Before (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L4479)

```diff
-           Hk = new RegExp(`(?:${mk.source})`, `${Qk}y`).exec(kk);
+           KV = new RegExp(`(?:${GV.source})`, `${kV}y`).exec(VV);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4491` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L277) · [Before (L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L4491)

```diff
-         const Qk = new RegExp(mk.source, `${mk.flags.replace(/[gy]/g,"")}g`),
+         const kV = new RegExp(GV.source, `${GV.flags.replace(/[gy]/g,"")}g`),
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4518` → after: `L304-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L304-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L304-L333) · [Before (L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L4518)

```diff
-       return Gk + (mk.unicode && (null !== (Qk = kk.codePointAt(Gk)) && void 0 !== Qk ? Qk : 0) > 65535 ? 2 : 1)
+       return FV + (GV.unicode && (null !== (kV = VV.codePointAt(FV)) && void 0 !== kV ? kV : 0) > 65535 ? 2 : 1)
+     }
+   },
+   9633: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => fV,
+       e: () => KV,
+       i: () => lV,
+       k: () => iV
+     });
+     var kV = FV(9575);
+ 
+     function iV(VV) {
+       return VV.split(" / ").pop()
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4521` → after: `L336-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L336-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L336-L348) · [Before (L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L4521)

```diff
-   54705: kk => {
+   9640: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => dV,
+       f: () => IV,
+       g: () => yV,
+       j: () => KV,
+       l: () => XV
+     });
+     var kV = FV(9577),
+       iV = FV(9633);
+     const lV = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
+       fV = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;
+ 
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4523-L4524` → after: `L350-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L350-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L350-L495) · [Before (L4523-L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L4523-L4524)

```diff
-       var mk = new Error("Cannot find module '" + kk + "'");
-       throw mk.code = "MODULE_NOT_FOUND", mk
+       return (0, kV.z)(VV).some((VV => lV.test(VV)))
+     }
+ 
+     function yV(VV, GV, FV) {
+       const kV = new Map(VV.map((VV => [VV.name, VV]))),
+         lV = kV.get((0, iV.k)(GV)),
+         fV = kV.get((0, iV.k)(FV)),
+         yV = new Map,
+         IV = VV.filter((VV => {
+           const GV = yV.get(VV.type),
+             FV = null !== GV && void 0 !== GV ? GV : KV(VV.type);
+           return yV.set(VV.type, FV), FV
+         })).sort(((VV, GV) => {
+           var FV, kV;
+           return (null !== (FV = GV.players) && void 0 !== FV ? FV : -1) - (null !== (kV = VV.players) && void 0 !== kV ? kV : -1) || VV.timeMs - GV.timeMs || VV.name.localeCompare(GV.name)
+         }));
+ ... (130 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4528-L4535` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/135.js#L498) · [Before (L4528-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/135.js#L4528-L4535)

```diff
-   54657: () => {},
-   54697: () => {},
-   54681: () => {},
-   54713: () => {},
-   54694: () => {},
-   54688: () => {},
-   54676: () => {},
-   54699: () => {}
+   7981: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/136.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/136.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00)

#### 1. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4-L11) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L4)

```diff
-   10299: (kk, mk, Gk) => {
+   54541: VV => {
+     function GV(VV) {
+       var GV = new Error("Cannot find module '" + VV + "'");
+       throw GV.code = "MODULE_NOT_FOUND", GV
+     }
+     GV.keys = () => [], GV.resolve = GV, GV.id = 54541, VV.exports = GV
+   },
+   54601: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L8-L9` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L14) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L8-L9)

```diff
-       g: () => jk,
-       k: () => ek
+       h: () => iV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L11-L69` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L16-L19) · [Before (L11-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L11-L69)

```diff
-     var Qk = Gk(68),
-       hk = Gk(7872),
-       ck = Gk(1958),
-       xk = Gk(7863),
-       Hk = Gk(10306),
-       Jk = Gk(1355);
-     const dk = "shaderPackListingView",
-       Zk = "shaderPackListingFilterOpen";
- 
-     function jk() {
-       var kk;
-       const [mk, Gk] = (0, Hk.c)(dk, hk.Q[0]);
-       return [null !== (kk = hk.Q.find((kk => kk === mk))) && void 0 !== kk ? kk : hk.Q[0], Gk]
-     }
- 
-     function Mk() {
- ... (43 more removed lines; see GitHub link above)
+     const kV = "Sends one question to the AI",
+       iV = {
+         title: kV,
+         "data-asks-ai": !0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L73` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L22) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L73)

```diff
-   7863: (kk, mk, Gk) => {
+   54516: (VV, GV, FV) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L75-L100` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L24) · [Before (L75-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L75-L100)

```diff
-       $: () => dk,
-       B: () => Xk,
-       D: () => lk,
-       E: () => vk,
-       G: () => jk,
-       K: () => uk,
-       O: () => Uk,
-       S: () => bk,
-       V: () => Ok,
-       W: () => xk,
-       _: () => Kk,
-       d: () => Jk,
-       db: () => Hk,
-       eb: () => Ek,
-       f: () => pk,
-       h: () => Ik,
- ... (10 more removed lines; see GitHub link above)
+       e: () => kV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L102-L107` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L26-L35) · [Before (L102-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L102-L107)

```diff
-     var Qk = Gk(7872),
-       hk = Gk(730),
-       ck = Gk(6992);
-     const xk = "/shader-packs",
-       Hk = `${xk}/publish`,
-       Jk = "/docs/shaders";
+     const kV = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	declare const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	declare const lobbyOwnerId: string | null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L109-L112` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L37-L41) · [Before (L109-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L109-L112)

```diff
-     function dk(kk) {
-       return `${xk}/${encodeURIComponent(kk)}`
-     }
-     let Zk = null;
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L114-L119` → after: `L43-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L43-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L43-L1871) · [Before (L114-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L114-L119)

```diff
-     function jk(kk) {
-       Zk = {
-         path: kk,
-         onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
-       }
-     }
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
+ ... (1813 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L121-L123` → after: `L1873-L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1873-L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L1873-L2315) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L121-L123)

```diff
-     function Mk() {
-       return Zk
-     }
+ calcExplosionForce(eId: EntityId, explosionType: ExplosionType, knockbackFactor: number, explosionRadius: number, explosionPos: number[], ignoreProjectiles: boolean): { force: Pos; forceFrac: number; }
+ /**
+  * Add a custom killfeed message to the killfeed
+  * @param killer - The entity ID or a custom name and colour for the killer
+  * @param victim - The entity ID or a custom name and colour for the victim
+  * @param withItem - The item used
+  */
+ addCustomKillfeedMessage(killer: { eId: EntityId } | { name: string; colour: string }, victim: { eId: EntityId } | { name: string; colour: string }, withItem: string): void
+ /**
+  * Get the position of a player's target block and the block adjacent to it (e.g. where a block would be placed)
+  *
+  *
+  * Note: This position is a tick ahead of the client's block target info (noa.targetedBlock),
+  * since the client updates the blocktarget before the entities tick (and since it uses the renderposition of the camera)
+  *
+  * This normally doesn't matter but if you are client predicting something based on noa.targetedBlock
+ ... (427 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L125-L127` → after: `L2317-L2359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2317-L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L2317-L2359) · [Before (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L125-L127)

```diff
-     function nk() {
-       Zk = null
-     }
+ 	}
+ 	/** Game API */
+ 	declare const api: GameApi;
+ type EntityId = string
+ type Pos = [number, number, number]
+ type LifeformId = EntityId
+ type PlayerId = LifeformId
+ type PlayerDbId = string
+ type LifeformBodyPart = (_TypeOf["lifeformBodyParts"])[number]
+ interface PlayerAttemptDamageOtherPlayerOpts {
+ 	eId: PlayerId
+ 	hitEId: PlayerId
+ 	attemptedDmgAmt: number
+ 	withItem: string
+ 	bodyPartHit?: LifeformBodyPart
+ 	attackDir?: number[]
+ ... (27 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L129-L140` → after: `L2361-L2364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2361-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L2361-L2364) · [Before (L129-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L129-L140)

```diff
-     function ek(kk) {
-       return kk.playerHasRank("developer") || kk.playerHasRank("admin")
-     }
-     const Xk = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
-       Uk = {
-         terrain: "shaderPackListing:filterTerrain",
-         water: "shaderPackListing:filterWater",
-         models: "shaderPackListing:filterModels",
-         sky: "shaderPackListing:filterSky",
-         sunShadows: "shaderPackListing:filterShadows",
-         strict: "shaderPackListing:filterAllGames"
-       };
+ 	// Armour
+ 	| "Protection"
+ 	| "Health"
+ 	| "Health Regen"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L142-L144` → after: `L2366-L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2366-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L2366-L2368) · [Before (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L142-L144)

```diff
-     function gk(kk, mk) {
-       return kk.withFeatures.includes(mk) ? "with" : kk.withoutFeatures.includes(mk) ? "without" : null
-     }
+ 	// Special Armour
+ 	| "Stomp Damage"
+ 	| "Knockback Resist"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L146-L148` → after: `L2370-L2373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2370-L2373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L2370-L2373) · [Before (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L146-L148)

```diff
-     function lk(kk) {
-       return null === kk ? "with" : "with" === kk ? "without" : null
-     }
+ 	// Bows & Crossbows
+ 	| "Arrow Speed"
+ 	| "Arrow Damage"
+ 	| "Quick Charge"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L150-L152` → after: `L2375-L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2375-L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L2375-L2383) · [Before (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L150-L152)

```diff
-     function pk(kk) {
-       return "with" === kk ? "only" : null === kk ? "include" : void 0
-     }
+ 	// Tools
+ 	| "Break Speed"
+ 	| "Momentum"
+ 	| "Mining Yield"
+ 	| "Farming Yield"
+ 	| "Mining Aura"
+ 	| "Digging Aura"
+ 	| "Lumber Aura"
+ 	| "Farming Aura"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L154-L168` → after: `L2385-L2387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2385-L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L2385-L2387) · [Before (L154-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L154-L168)

```diff
-     function qk(kk, mk) {
-       const Gk = gk(kk, mk),
-         Qk = kk => kk.filter((kk => kk !== mk));
-       return {
-         withFeatures: null === Gk ? [...kk.withFeatures, mk] : Qk(kk.withFeatures),
-         withoutFeatures: "with" === Gk ? [...kk.withoutFeatures, mk] : Qk(kk.withoutFeatures)
-       }
-     }
-     const Ck = "section",
-       Rk = "sort",
-       Pk = "filters",
-       Lk = "q",
-       ik = "banned",
-       Ik = "popular",
-       Tk = "strict";
+ 	// Sticks
+ 	| "Horizontal Knockback"
+ 	| "Vertical Knockback"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L170-L184` → after: `L2389-L2683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2389-L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L2389-L2683) · [Before (L170-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L170-L184)

```diff
-     function vk(kk) {
-       var mk, Gk, hk;
-       const xk = kk.get(Ck),
-         Hk = (null !== (mk = kk.get(Pk)) && void 0 !== mk ? mk : Tk).split(","),
-         Jk = kk.get(ik);
-       return {
-         section: "favourites" === xk || "mine" === xk ? xk : "explore",
-         sort: null !== (Gk = Qk.H.find((mk => mk === kk.get(Rk)))) && void 0 !== Gk ? Gk : Ik,
-         withFeatures: Xk.filter((kk => Hk.includes(kk) && !Hk.includes(`-${kk}`))),
-         withoutFeatures: Xk.filter((kk => Hk.includes(`-${kk}`))),
-         searchQuery: (null === (hk = kk.get(Lk)) || void 0 === hk ? void 0 : hk.slice(0, Qk.T)) || null,
-         pageNumber: (0, ck.c)(kk.get(ck.b)),
-         banned: "only" === Jk ? "with" : "include" === Jk ? null : "without"
-       }
-     }
+ 	// Hang Gliders
+ 	| "Firecracker Cooldown"
+ 	| "Firecracker Boost"
+ 	| "Gliding Speed"
+ type EnchantmentTier = (_TypeOf["enchantmentTiers"])[number]
+ type CustomTextStyling = (string | EntityName | TranslatedText | StyledIcon | StyledText | ProgressBar | StyledKeyBinding)[]
+ type TranslatedText = {
+ 	translationKey: string
+ 	params?: Record<string, string | number | boolean | EntityName>
+ }
+ type EntityName = {
+ 	entityName: string
+ 	ranks?: Readonly<Rank[]>
+ 	style?: {
+ 		color?: string
+ 		colour?: string
+ ... (279 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L186-L190` → after: `L2685-L3091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2685-L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L2685-L3091) · [Before (L186-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L186-L190)

```diff
-     function Sk(kk, mk) {
-       var Gk;
-       const Qk = wk(mk);
-       (0, ck.f)(kk, Ck, "explore" === mk.section ? null : mk.section), (0, ck.f)(kk, Rk, mk.sort === Ik ? null : mk.sort), (0, ck.f)(kk, Pk, Qk === Tk ? null : Qk), (0, ck.f)(kk, Lk, mk.searchQuery), (0, ck.f)(kk, ik, null !== (Gk = pk(mk.banned)) && void 0 !== Gk ? Gk : null), ( … [truncated]
-     }
+ 	// Not defined on client, must be defined on server
+ 	boughtCallback?: (
+ 		playerId: PlayerId,
+ 		cost: number,
+ 		currency: string,
+ 		categoryKey: ShopCategoryKey,
+ 		itemKey: ShopItemKey,
+ 		userInput: string,
+ 		amount: number | undefined,
+ 	) => void
+ 	sell?: boolean // Optional, defaults to false. If true, the sign of "cost" is flipped. So a "cost" of -25 would give the player 25 currency AND be displayed as "25" (instead of -25)
+ 	sortPriority?: number // Descending, bigger number means closer to the top
+ 	hidden?: boolean
+ 	smp?: SmpShopItemMeta // Set by the SMP marketplace plugin only, for its own shop screens
+ 	loadout?: LoadoutShopItemMeta // Set by Cube Warfare only, for its loadout screen
+ 	bedwars?: BedwarsShopItemMeta // Set by classic and Lucky Bedwars only, for their shop skin
+ ... (391 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L192-L203` → after: `L3093-L3094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3093-L3094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L3093-L3094) · [Before (L192-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L192-L203)

```diff
-     function uk(kk) {
-       const mk = new URLSearchParams;
-       return Sk(mk, {
-         section: "explore",
-         sort: Ik,
-         withFeatures: "strict" === kk ? [kk] : [kk, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
-       }), `${xk}?${mk.toString()}`
-     }
+ 	msPerRound?: number // computed from fireRate
+ 	msPerRoundTouchScreen?: number // computed from fireRateWithHeldTouch
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L205-L207` → after: `L3096-L3097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3096-L3097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L3096-L3097) · [Before (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L205-L207)

```diff
-     function Dk(kk) {
-       return wk(kk) === Tk
-     }
+ 	altYVelocityInaccuracy?: number
+ 	altInaccuracyFromJump?: number
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L209-L211` → after: `L3099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L3099) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L209-L211)

```diff
-     function ak(kk) {
-       return null !== kk.searchQuery || "with" === kk.banned || wk(kk) !== Tk
-     }
+ 	hasVerticalInaccuracy?: boolean
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L213-L230` → after: `L3101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L3101) · [Before (L213-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L213-L230)

```diff
-     function wk(kk) {
-       return Xk.flatMap((mk => {
-         const Gk = gk(kk, mk);
-         return "with" === Gk ? [mk] : "without" === Gk ? [`-${mk}`] : []
-       })).join(",")
-     }
-     const Ek = {
-         popular: "shaderPackListing:sortPopular",
-         updated: "shaderPackListing:sortUpdated",
-         newest: "shaderPackListing:sortNewest"
-       },
-       Yk = {
-         forest: "shaderPackListing:viewForest",
-         desert: "shaderPackListing:viewDesert",
-         water: "shaderPackListing:viewWater",
-         night: "shaderPackListing:viewNight",
- ... (2 more removed lines; see GitHub link above)
+ 	keepScopeOnShot?: boolean
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L232-L234` → after: `L3103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L3103) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L232-L234)

```diff
-     function Ok(kk) {
-       return Math.round(100 * Math.max(0, 1 - 1 / kk))
-     }
+ 	aimZoomFactor?: number
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L236-L272` → after: `L3105-L3114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3105-L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L3105-L3114) · [Before (L236-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L236-L272)

```diff
-     function Kk(kk, mk, Gk, hk) {
-       const ck = [];
-       kk.isBanned && ck.push({
-         tone: "warning",
-         text: hk("shaderPackListing:ownerBanned"),
-         detail: null
-       });
-       const {
-         pending: xk
-       } = kk;
-       if (null === kk.brokenError || xk && !xk.error || ck.push({
-           tone: "warning",
-           text: hk("shaderPackListing:ownerBroken"),
-           detail: kk.brokenError
-         }), null !== xk && void 0 !== xk && xk.error) ck.push({
-         tone: "warning",
- ... (21 more removed lines; see GitHub link above)
+ 	// Kickback
+ 	kickbackDecreaseRate: number
+ 	minKickback?: number
+ 	maxKickback?: number
+ 	kickbackRate?: number
+ }
+ type NonOverridableStats =
+ 	// Precomputed values
+ 	| "msPerRound"
+ 	| "msPerRoundTouchScreen"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L274-L276` → after: `L3116-L3238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3116-L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L3116-L3238) · [Before (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L274-L276)

```diff
-     function bk(kk) {
-       return Math.max(1, Math.round(kk / 1024))
-     }
+ 	// These two don't even work lol
+ 	// TODO: Fix them
+ 	| "tagSpeedMult"
+ 	| "subsequentTagSpeedReductionScalar"
+ type GunCategory = (_TypeOf["gunCategories"])[number]
+ type WeaponComboInfo = Readonly<{
+ 	comboWindowMs: number
+ 	comboMultipliers: readonly number[]
+ 	backstabAngle?: number // If present, hitting an enemy from behind within this angle (radians) skip to end of combo
+ }>
+ type AnyMetadataItem = Partial<BlockMetadataItem & NonBlockMetadataItem>
+ type CustomItemStat = (_TypeOf["customItemStats"])[number]
+ type InvenItem = { name: string; amount: number | null; attributes: ItemAttributes; typeObj: any }
+ type RecipesForItem = RecursiveReadonly<
+ 	{
+ 		requires: { items: ItemName[]; amt: number }[]
+ ... (107 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L278-L287` → after: `L3240-L3242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3240-L3242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L3240-L3242) · [Before (L278-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L278-L287)

```diff
-     function tk(kk, mk, Gk) {
-       return kk instanceof hk.b && kk.errorMessageForUser ? kk.errorMessageForUser : mk(Gk)
-     }
-   },
-   10306: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => ck
-     });
-     var Qk = Gk(68),
-       hk = Gk(39);
+ 	// If a mob drops an item, then we choose a random amount within these bounds.
+ 	dropMinAmount?: number
+ 	dropMaxAmount?: number
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L289-L295` → after: `L3244-L4448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3244-L4448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L3244-L4448) · [Before (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L289-L295)

```diff
-     function ck(kk, mk) {
-       var Gk;
-       const [ck, xk] = (0, Qk.useState)(null !== (Gk = hk.j.getItem(kk)) && void 0 !== Gk ? Gk : mk);
-       return [ck, mk => {
-         hk.j.setItem(kk, mk), xk(mk)
-       }]
-     }
+ 	// If true, the item will "burst" out of the mob rather than just dropping.
+ 	applyBurstImpulseToDrop?: boolean
+ }>
+ type MobBurstAttackInfo = Readonly<{
+ 	burstAttackIntervals: readonly number[]
+ }>
+ type MobArmour = Partial<Readonly<Record<ArmourPart, MobArmourPiece>>>
+ type MobWarpTargetSpecialAttackInfo = Readonly<{
+ 	cooldown: number
+ 	range: number
+ 	sound: string | null
+ 	delay: number
+ 	minDestinationRadius: number
+ 	maxDestinationRadius: number
+ 	swingArm: boolean
+ 	particleOpts: TempMobParticleOpts | null
+ ... (1189 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L297` → after: `L4450-L4455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4450-L4455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4450-L4455) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L297)

```diff
-   7872: (kk, mk, Gk) => {
+   7954: (VV, GV, FV) => {
+     function kV(VV) {
+       return {
+         notAfter: VV
+       }
+     }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L299-L314` → after: `L4457-L4463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4457-L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4457-L4463) · [Before (L299-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L299-L314)

```diff
-       A: () => hk,
-       E: () => Rk,
-       H: () => ck,
-       K: () => Hk,
-       O: () => xk,
-       Q: () => Qk,
-       S: () => Mk,
-       T: () => Zk,
-       X: () => Ck,
-       Y: () => jk,
-       _: () => dk,
-       e: () => Xk,
-       f: () => gk,
-       h: () => Uk,
-       l: () => nk,
-       o: () => qk,
+       c: () => yV,
+       d: () => IV,
+       g: () => KV,
+       i: () => kV,
+       k: () => iV,
+       m: () => lV,
+       q: () => fV,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L316-L317` → after: `L4465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4465) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L316-L317)

```diff
-       s: () => Pk,
-       w: () => Jk
+       s: () => XV
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L319-L337` → after: `L4467-L4468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4467-L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4467-L4468) · [Before (L319-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L319-L337)

```diff
-     const Qk = ["forest", "desert", "water", "night", "cave"];
-     const hk = {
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
-         }
-       },
-       ck = ["popular", "updated", "newest"],
- ... (3 more removed lines; see GitHub link above)
+     const iV = kV("\\w$."),
+       lV = kV("\\w.,");
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L339-L340` → after: `L4470-L4471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4470-L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4470-L4471) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L339-L340)

```diff
-     function dk(kk, mk) {
-       return kk.slice(0, mk).replace(/[\uD800-\uDBFF]$/, "")
+     function fV(VV) {
+       return GV => yV(GV, VV)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L347-L349` → after: `L4475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4475) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L347-L349)

```diff
-       const mk = kk,
-         Gk = null === mk || void 0 === mk ? void 0 : mk.files;
-       return "number" === typeof(null === mk || void 0 === mk ? void 0 : mk.apiVersion) && "string" === typeof mk.name && (null === mk.author || "string" === typeof mk.author) && (void 0 === mk.keepCircleShadows || "boolean" === typeof mk.keepCircleShadows) && "object" === typeof … [truncated]
+       return GV => !VV.test(GV.input.slice(0, GV.index))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L353-L359` → after: `L4479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4479) · [Before (L353-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L353-L359)

```diff
-       return {
-         apiVersion: mk.apiVersion,
-         name: kk.name,
-         author: kk.ownerName,
-         description: kk.description || null,
-         keepCircleShadows: !0 === mk.keepCircleShadows
-       }
+       return VV.index > 0 && new RegExp(`[${GV}]`).test(VV.input[VV.index - 1])
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L364-L365` → after: `L4482-L4513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4482-L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4482-L4513) · [Before (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L364-L365)

```diff
-     function gk(kk) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
+     function IV(VV, GV, FV) {
+       return function(VV) {
+         return void 0 !== VV && "function" !== typeof VV
+       }(FV) ? function(VV, GV, FV) {
+         const kV = GV.flags.replace(/[gy]/g, ""),
+           iV = new RegExp(`[^${FV}](?:${GV.source})`, `${kV}g`),
+           lV = [],
+           fV = FV => {
+             const kV = FV.index + FV[0].length;
+             return ("" === FV[0] ? MV(VV, GV, kV) : kV) - 1
+           },
+           KV = new RegExp(`(?:${GV.source})`, `${kV}y`).exec(VV);
+         if (KV) {
+           if (lV.push(KV), !GV.global) return lV;
+           iV.lastIndex = fV(KV)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L370-L372` → after: `L4516-L4520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4516-L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4516-L4520) · [Before (L370-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L370-L372)

```diff
-     function qk(kk) {
-       var mk;
-       return kk === lk || null !== (mk = null === kk || void 0 === kk ? void 0 : kk.startsWith(pk)) && void 0 !== mk && mk
+     function dV(VV, GV, FV, kV) {
+       let iV = "",
+         lV = 0;
+       for (const fV of IV(VV, GV, FV)) iV += VV.slice(lV, fV.index) + kV(fV), lV = fV.index + fV[0].length;
+       return iV + VV.slice(lV)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L375-L376` → after: `L4523-L4527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4523-L4527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4523-L4527) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L375-L376)

```diff
-     function Ck(kk, mk) {
-       return `shaderPacks/${kk}/${mk}.json`
+     function XV(VV, GV, FV) {
+       const kV = [];
+       let iV = 0;
+       for (const lV of IV(VV, GV, FV)) kV.push(VV.slice(iV, lV.index)), iV = lV.index + lV[0].length;
+       return [...kV, VV.slice(iV)]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L379-L380` → after: `L4530-L4532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4530-L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4530-L4532) · [Before (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L379-L380)

```diff
-     function Rk(kk, mk, Gk, Qk) {
-       return null === mk.renderId ? Pk(kk, mk.baselineVersion, Gk, Qk) : `${kk}/${function(kk,mk,Gk,Qk){return`shaderPacks/${kk}/${mk}/${Gk}-${Qk}.webp`}(mk.packId,mk.renderId,Gk,Qk)}`
+     function MV(VV, GV, FV) {
+       var kV;
+       return FV + (GV.unicode && (null !== (kV = VV.codePointAt(FV)) && void 0 !== kV ? kV : 0) > 65535 ? 2 : 1)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L382-L384` → after: `L4534-L4538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4534-L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4534-L4538) · [Before (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L382-L384)

```diff
- 
-     function Pk(kk, mk, Gk, Qk) {
-       return `${kk}/${function(kk,mk,Gk){return`shaderPacks/baseline/${kk}/${mk}-${Gk}.webp`}(mk,Gk,Qk)}`
+   },
+   54588: VV => {
+     function GV(VV) {
+       var GV = new Error("Cannot find module '" + VV + "'");
+       throw GV.code = "MODULE_NOT_FOUND", GV
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L386` → after: `L4540-L4549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4540-L4549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/136.js#L4540-L4549) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/136.js#L386)

```diff
-   }
+     GV.keys = () => [], GV.resolve = GV, GV.id = 54588, VV.exports = GV
+   },
+   54533: () => {},
+   54578: () => {},
+   54554: () => {},
+   54596: () => {},
+   54569: () => {},
+   54561: () => {},
+   54551: () => {},
+   54584: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/137.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/137.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [137, 201];
+ export const ids = [137];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L4-L6)

```diff
-   44565: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       ShaderPackCategory: () => jm
+   10331: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => MV,
+       e: () => LV,
+       i: () => XV,
+       m: () => jV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L8-L38` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L11-L18) · [Before (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L8-L38)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1913),
-       ck = Gk(1424),
-       xk = Gk(110),
-       Hk = Gk(10349),
-       Jk = Gk(990),
-       dk = Gk(5865),
-       Zk = Gk(10383),
-       jk = Gk(10378),
-       Mk = Gk(10389),
-       nk = Gk(10381),
-       ek = Gk(5844),
-       Xk = Gk(5869),
-       Uk = Gk(7863),
-       gk = Gk(10393),
-       lk = Gk(10414),
- ... (15 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(7961),
+       lV = FV(2019),
+       fV = FV(7957),
+       KV = FV(10336),
+       yV = FV(1472);
+     const IV = "shaderPackListingView",
+       dV = "shaderPackListingFilterOpen";
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L40-L46` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L20-L23) · [Before (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L40-L46)

```diff
-     function Ik(kk, mk) {
-       return kk ? "checking" : !1 === mk ? "noWebGpu" : "unchecked"
-     }
- 
-     function Tk(kk, mk) {
-       const Gk = (0, Zk.storedPackOutcome)(kk, mk);
-       return "none" !== Gk.kind || "noCompiler" === Gk.reason || "presetOff" === Gk.reason && null !== kk && null !== mk && (0, Zk.shaderPackNeedsCheck)(kk, mk)
+     function XV() {
+       var VV;
+       const [GV, FV] = (0, KV.c)(IV, iV.O[0]);
+       return [null !== (VV = iV.O.find((VV => VV === GV))) && void 0 !== VV ? VV : iV.O[0], FV]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L72-L107` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L26-L29) · [Before (L72-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L72-L107)

```diff
-     function uk(kk) {
-       let {
-         value: mk,
-         onChange: Gk,
-         busy: Qk,
-         presetsDisabled: hk,
-         lowOffered: ck = !1,
-         onlyNone: xk,
-         ownPackName: Hk,
-         t: Jk
-       } = kk;
-       const dk = Pk.map((kk => {
-         const mk = Sk[kk];
-         return {
-           value: kk,
-           label: (0, vk.jsxs)(vk.Fragment, {
- ... (20 more removed lines; see GitHub link above)
+     function MV() {
+       (0, kV.useEffect)((() => () => {
+         window.location.pathname.startsWith(fV.N) || (0, fV.k)()
+       }), [])
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L121-L124` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L33) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L121-L124)

```diff
-       const {
-         gameState: kk
-       } = (0, Ek.o)(["gameState"]);
-       return "landingPage" === kk || "studio" === kk ? "inPlace" : xk.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
+       return (0, KV.c)(dV, !1)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L129-L157` → after: `L38-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L38-L46) · [Before (L129-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L129-L157)

```diff
-         pathname: kk,
-         search: mk
-       } = (0, ak.n)();
-       return function() {
-         let {
-           returnPath: Gk = `${kk}${mk}`,
-           leavesGame: Qk = !1
-         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         (0, Uk.G)(Gk, !Qk && (0, bk.h)(Kk.f.stack())), (0, Ok.h)()
-       }
-     }
- 
-     function Vk(kk) {
-       const mk = Wk(),
-         Gk = (0, wk.useNavigatePreserveSearch)(),
-         hk = (0, Qk.useRef)(!1);
- ... (13 more removed lines; see GitHub link above)
+         userContext: VV,
+         isUserContextUpdating: GV
+       } = (0, yV.e)(), [FV, iV] = (0, kV.useState)(null), fV = (0, kV.useRef)(new Set);
+ 
+       function KV(VV, GV) {
+         iV((FV => {
+           const kV = new Set(FV);
+           return GV ? kV.add(VV) : kV.delete(VV), kV
+         }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L360-L410` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L49) · [Before (L360-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L360-L410)

```diff
-         function mk() {
-           Gk(kk())
-         }
-         return mk(), (0, Xk.subscribeShaderPackPresetV2)(mk)
-       }), [kk]), mk
-     }
- 
-     function Zm(kk) {
-       return null !== kk && void 0 === kk.preset ? kk : null
-     }
- 
-     function jm(kk) {
-       var mk;
-       let {
-         setApplySettingsCallback: Gk
-       } = kk;
- ... (35 more removed lines; see GitHub link above)
+         if (GV) return;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L412-L432` → after: `L51-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L51-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L51-L54) · [Before (L412-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L412-L432)

```diff
-         return async function() {
-           const mk = (0, xk.hasUsableWebGpuAdapter)(),
-             [Gk, Qk] = await Promise.all([(0, Mk.g)(), (0, Zk.loadOwnShaderPack)()]);
-           if (kk) return;
-           Rk(Gk), wk(Qk), Fk(!0), Ak(!1);
-           const hk = null !== Gk ? (0, Hk.loadPageShaderPackCompiler)() : null,
-             ck = await mk;
-           if (kk) return;
-           Kk(ck), ck || (0, Hm.e)().then((mk => {
-             kk || Bk(mk)
-           }));
-           const Jk = await hk;
-           if (kk) return;
-           if (Yk(Jk), null === Gk || null === Jk) return;
-           const dk = await (0, nk.withCurrentPreset)(Gk, Jk),
-             ek = ck && !(0, cm.d)() && (0, Zk.shaderPackNeedsCheck)(dk, Jk) ? await (0, jk.g)(dk, Jk) : dk;
- ... (5 more removed lines; see GitHub link above)
+         return lV.e.getFavouriteShaderPacks(VV).then((VV => {
+           FV || iV(new Set(VV))
+         })).catch((VV => {
+           console.error("Failed to get favourite shader packs", VV), FV || iV(new Set)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L436-L721` → after: `L58-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L58-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L58-L68) · [Before (L436-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L436-L721)

```diff
-       }), []);
-       const Xm = null !== rk && void 0 !== rk ? rk : Wk ? null : Lk(Ck, Pk),
-         Um = Zm(Ck),
-         gm = null !== Um && void 0 !== Um ? Um : ak,
-         lm = {
-           checking: yk,
-           webGpuUsable: Ok,
-           changePending: (0, dk.b)(),
-           compiler: Ek,
-           t: pk
-         };
-       return (0, vk.jsxs)("div", {
-         className: "ShaderPackCategory SettingsMenuRightInner",
-         children: [(0, vk.jsx)("div", {
-           className: "ShaderPackIntro",
-           children: pk("shaderPack:intro")
- ... (270 more removed lines; see GitHub link above)
+       }), [VV, GV]), {
+         isFavourite: VV => null === FV ? null : FV.has(VV),
+         toggle: function(GV) {
+           if (null === FV || fV.current.has(GV)) return;
+           fV.current.add(GV);
+           const kV = !FV.has(GV);
+           KV(GV, kV), (kV ? lV.e.favouriteShaderPack(VV, GV) : lV.e.unfavouriteShaderPack(VV, GV)).catch((VV => {
+             console.error("Failed to change a favourite shader pack", VV), KV(GV, !kV)
+           })).finally((() => {
+             fV.current.delete(GV)
+           }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L726-L777` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L73) · [Before (L726-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L726-L777)

```diff
-   10393: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => Mk
-     });
-     var Qk = Gk(68),
-       hk = Gk(7872),
-       ck = Gk(1424),
-       xk = Gk(7863),
-       Hk = Gk(1322);
-     const Jk = "\ue000",
-       dk = "\ue001",
-       Zk = new RegExp(`([${Jk}${dk}])`);
- 
-     function jk(kk) {
-       let {
-         href: mk,
- ... (36 more removed lines; see GitHub link above)
+   7957: (VV, GV, FV) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L783` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L78-L79) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L783)

```diff
-       G: () => jk,
+       H: () => eV,
+       I: () => ZV,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L785-L786` → after: `L81-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L81-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L81-L84) · [Before (L785-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L785-L786)

```diff
-       O: () => Uk,
-       S: () => bk,
+       N: () => fV,
+       Q: () => rV,
+       T: () => IV,
+       U: () => KV,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L789` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L87) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L789)

```diff
-       _: () => Kk,
+       Z: () => oV,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L791-L792` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L89) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L791-L792)

```diff
-       db: () => Hk,
-       eb: () => Ek,
+       e: () => wV,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L794-L799` → after: `L91-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L91-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L91-L94) · [Before (L794-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L794-L799)

```diff
-       h: () => Ik,
-       hb: () => Yk,
-       i: () => gk,
-       ib: () => qk,
-       jb: () => Sk,
-       l: () => nk,
+       j: () => gV,
+       k: () => LV,
+       n: () => MV,
+       o: () => DV,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L802-L804` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L98-L100) · [Before (L802-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L802-L804)

```diff
-       u: () => ek,
-       w: () => ak,
-       x: () => tk
+       v: () => RV,
+       y: () => YV,
+       z: () => aV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L806-L808` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L102-L104) · [Before (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L806-L808)

```diff
-     var Qk = Gk(7872),
-       hk = Gk(730),
-       ck = Gk(6992);
+     var kV = FV(7961),
+       iV = FV(453),
+       lV = FV(7061);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L810` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L106) · [Before (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L810)

```diff
-       Hk = `${xk}/publish`,
+       KV = `${fV}/publish`,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L814` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L110) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L814)

```diff
-       return `${xk}/${encodeURIComponent(kk)}`
+       return `${fV}/${encodeURIComponent(VV)}`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L877` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L173) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L877)

```diff
-         Hk = (null !== (mk = kk.get(Pk)) && void 0 !== mk ? mk : Tk).split(","),
+         KV = (null !== (GV = VV.get(qV)) && void 0 !== GV ? GV : pV).split(","),
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L880-L883` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L176-L179) · [Before (L880-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L880-L883)

```diff
-         section: "favourites" === xk || "mine" === xk ? xk : "explore",
-         sort: null !== (Gk = Qk.H.find((mk => mk === kk.get(Rk)))) && void 0 !== Gk ? Gk : Ik,
-         withFeatures: Xk.filter((kk => Hk.includes(kk) && !Hk.includes(`-${kk}`))),
-         withoutFeatures: Xk.filter((kk => Hk.includes(`-${kk}`))),
+         section: "favourites" === fV || "mine" === fV ? fV : "explore",
+         sort: null !== (FV = kV.H.find((GV => GV === VV.get(tV)))) && void 0 !== FV ? FV : cV,
+         withFeatures: RV.filter((VV => KV.includes(VV) && !KV.includes(`-${VV}`))),
+         withoutFeatures: RV.filter((VV => KV.includes(`-${VV}`))),
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L885` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L181) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L885)

```diff
-         pageNumber: (0, ck.c)(kk.get(ck.b)),
+         pageNumber: (0, lV.e)(VV.get(lV.d)),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L893` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L189) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L893)

```diff
-       (0, ck.f)(kk, Ck, "explore" === mk.section ? null : mk.section), (0, ck.f)(kk, Rk, mk.sort === Ik ? null : mk.sort), (0, ck.f)(kk, Pk, Qk === Tk ? null : Qk), (0, ck.f)(kk, Lk, mk.searchQuery), (0, ck.f)(kk, ik, null !== (Gk = pk(mk.banned)) && void 0 !== Gk ? Gk : null), ( … [truncated]
+       (0, lV.h)(VV, OV, "explore" === GV.section ? null : GV.section), (0, lV.h)(VV, tV, GV.sort === cV ? null : GV.sort), (0, lV.h)(VV, qV, kV === pV ? null : kV), (0, lV.h)(VV, AV, GV.searchQuery), (0, lV.h)(VV, TV, null !== (FV = wV(GV.banned)) && void 0 !== FV ? FV : null), ( … [truncated]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L906` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L202) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L906)

```diff
-       }), `${xk}?${mk.toString()}`
+       }), `${fV}?${GV.toString()}`
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L920` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L216) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L920)

```diff
-         return "with" === Gk ? [mk] : "without" === Gk ? [`-${mk}`] : []
+         return "with" === FV ? [GV] : "without" === FV ? [`-${GV}`] : []
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L957` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L253) · [Before (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L957)

```diff
-         detail: (0, Qk.o)(xk.error) ? null : xk.error
+         detail: (0, kV.q)(fV.error) ? null : fV.error
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L983-L1008` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L279) · [Before (L983-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L983-L1008)

```diff
-       return kk instanceof hk.b && kk.errorMessageForUser ? kk.errorMessageForUser : mk(Gk)
-     }
-   },
-   10371: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => xk,
-       shaderPackTextures: () => Hk
-     });
-     var Qk = Gk(8058);
-     let hk = null,
-       ck = null;
- 
-     function xk() {
-       return ck ??= Promise.all([Gk.e(100), Gk.e(175)]).then((() => Gk(43909))).then((kk => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: mk,
- ... (10 more removed lines; see GitHub link above)
+       return VV instanceof iV.e && VV.errorMessageForUser ? VV.errorMessageForUser : GV(FV)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1011` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L282) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L1011)

```diff
-   10378: (kk, mk, Gk) => {
+   10336: (VV, GV, FV) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1013-L1015` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L284) · [Before (L1013-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L1013-L1015)

```diff
-       c: () => Zk,
-       g: () => nk,
-       i: () => jk
+       c: () => lV
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1017-L1023` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L286-L287) · [Before (L1017-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L1017-L1023)

```diff
-     var Qk = Gk(5878),
-       hk = Gk(10381),
-       ck = Gk(10383),
-       xk = Gk(10371),
-       Hk = Gk(787);
-     const Jk = 100,
-       dk = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var kV = FV(76),
+       iV = FV(36);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1025` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L289) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L1025)

```diff
-     function Zk(kk) {
+     function lV(VV, GV) {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1027-L1116` → after: `L291-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L291-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L291-L294) · [Before (L1027-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L1027-L1116)

```diff
-       const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
-         Qk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && dk.some((mk => kk.message.includes(mk))) && Gk.some((mk => mk.file === kk.file && mk.line === kk.line))));
-       return Qk ? {
-         forWarnings: Qk,
-         errors: Gk,
-         warnings: []
-       } : {
-         forWarnings: Qk,
-         errors: kk.errors,
-         warnings: Gk
-       }
-     }
- 
-     function jk(kk, mk, Gk) {
-       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hk.v)();
-       return Mk(kk, kk.JN(mk, (0, xk.shaderPackTextures)()), Gk, Qk)
- ... (74 more removed lines; see GitHub link above)
+       const [lV, fV] = (0, kV.useState)(null !== (FV = iV.j.getItem(VV)) && void 0 !== FV ? FV : GV);
+       return [lV, GV => {
+         iV.j.setItem(VV, GV), fV(GV)
+       }]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1119` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L297) · [Before (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L1119)

```diff
-   7872: (kk, mk, Gk) => {
+   7961: (VV, GV, FV) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1129` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L307-L308) · [Before (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L1129)

```diff
-       X: () => Ck,
+       U: () => OV,
+       V: () => XV,
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1133-L1134` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L311) · [Before (L1133-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L1133-L1134)

```diff
-       f: () => gk,
-       h: () => Uk,
+       i: () => gV,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1136` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L313-L314) · [Before (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L1136)

```diff
-       o: () => qk,
+       n: () => LV,
+       q: () => oV,
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1138-L1139` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L316-L317) · [Before (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L1138-L1139)

```diff
-       s: () => Pk,
-       w: () => Jk
+       v: () => qV,
+       y: () => yV
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1187` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L365) · [Before (L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L1187)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1198` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L376) · [Before (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L1198)

```diff
-       return `shaderPacks/${kk}/${mk}.json`
+       return `shaderPacks/${VV}/${GV}.json`
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1202` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L380) · [Before (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L1202)

```diff
-       return null === mk.renderId ? Pk(kk, mk.baselineVersion, Gk, Qk) : `${kk}/${function(kk,mk,Gk,Qk){return`shaderPacks/${kk}/${mk}/${Gk}-${Qk}.webp`}(mk.packId,mk.renderId,Gk,Qk)}`
+       return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1206` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/137.js#L384) · [Before (L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/137.js#L1206)

```diff
-       return `${kk}/${function(kk,mk,Gk){return`shaderPacks/baseline/${kk}/${mk}-${Gk}.webp`}(mk,Gk,Qk)}`
+       return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [138];
+ export const ids = [138, 202];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L4-L7)

```diff
-   43920: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => nk,
-       installListedShaderPack: () => Mk
+   44575: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       ShaderPackCategory: () => dG
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9-L27` → after: `L8-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L8-L68) · [Before (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L9-L27)

```diff
-     var Qk = Gk(7872),
-       hk = Gk(8058),
-       ck = Gk(1439),
-       xk = Gk(10349),
-       Hk = Gk(8050),
-       Jk = Gk(5865),
-       dk = Gk(5869),
-       Zk = Gk(10383),
-       jk = Gk(10378);
-     async function Mk(kk) {
-       const mk = await (0, xk.loadPageShaderPackCompiler)();
-       if (null === mk) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const Gk = await nk(kk, mk);
- ... (3 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(1979),
+       lV = FV(1565),
+       fV = FV(116),
+       KV = FV(10375),
+       yV = FV(1035),
+       IV = FV(5846),
+       dV = FV(10411),
+       XV = FV(10405),
+       MV = FV(10419),
+       LV = FV(10409),
+       jV = FV(5822),
+       RV = FV(5860),
+       eV = FV(7957),
+       gV = FV(10423),
+       YV = FV(10440),
+ ... (45 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L30-L31` → after: `L109-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L109-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L109-L132) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L30-L31)

```diff
-     async function nk(kk, mk) {
-       const Gk = await async function(kk) {
+     var DV = FV(10369),
+       CV = FV(2054),
+       UV = FV(2043),
+       JV = FV(21),
+       EV = FV(2645),
+       uV = FV(2208),
+       rV = FV(1422),
+       ZV = FV(1428),
+       WV = FV(130),
+       vV = FV(10231);
+ 
+     function SV() {
+       const {
+         gameState: VV
+       } = (0, JV.l)(["gameState"]);
+       return "landingPage" === VV || "studio" === VV ? "inPlace" : fV.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L33-L35` → after: `L134-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L134-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L134-L402) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L33-L35)

```diff
-           packId: mk,
-           sourceHash: Gk
-         } = kk;
+           returnPath: FV = `${VV}${GV}`,
+           leavesGame: kV = !1
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         (0, eV.D)(FV, !kV && (0, ZV.n)(rV.f.stack())), (0, uV.g)()
+       }
+     }
+ 
+     function HV(VV) {
+       const GV = PV(),
+         FV = (0, UV.useNavigatePreserveSearch)(),
+         iV = (0, kV.useRef)(!1);
+       return kV => {
+         if ("newTab" !== VV) return "inPlace" === VV ? (GV(), void FV(kV)) : void(iV.current || (iV.current = !0, async function() {
+           const VV = "shaderPackListing:leaveGameToBrowse";
+           return EV.gameBridge.latest("connectedGame").replay ? (0, vV.e)(VV) : (0, vV.i)(VV)
+         }().then((VV => {
+ ... (253 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L37-L44` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L404) · [Before (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L37-L44)

```diff
-           const kk = await fetch(`${ck.clientSideServerUrls.s3Url}/${(0,Qk.X)(mk,Gk)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!kk.ok) return console.error(`Failed to download shader pack ${mk} (${kk.status})`), null;
-           const hk = await kk.json();
-           return "object" !== typeof hk || null === hk ? (console.error(`Shader pack ${mk}'s source isn't an object`), null) : hk
+           await GV()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L46` → after: `L406-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L406-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/138.js#L406-L408) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/138.js#L46)

```diff
-           return console.error(`Failed to download shader pack ${mk}`, hk), null
+           console.error("Failed to change the shader pack", FV), dG(wV("shaderPack:unexpectedError"))
+         } finally {
+           xV(!1), hV(null)
```
