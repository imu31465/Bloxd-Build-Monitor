# Changed — Bundle Modifications Report (Part 016 / 084)

- **Updated at**: `2026-12-08T00:10 JST`
- **Part**: `16 / 84` (**298** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (tjvbl.ddc90569 → c6caxy.bad429cd · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 48. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1714-L1721` → after: `L965-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L965-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L965-L969) · [Before (L1714-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1714-L1721)

```diff
-     const bF = {
-       gamemode: !1,
-       roles: [],
-       fixedRole: null,
-       kick: !1,
-       ban: !1,
-       unban: !1
-     };
+     const lb = 32,
+       Nb = 80,
+       sb = 60,
+       xb = 1,
+       zb = 1e6;
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1724-L1725` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L972) · [Before (L1724-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1724-L1725)

```diff
-       const cF = FF.can.roles.filter((cF => "none" !== cF || "none" !== FF.role));
-       return cF.some((cF => cF !== FF.role)) ? cF : []
+       return !0 === bb.publicOnly || "matchResults" === bb.counts || void 0 !== bb.mirrorsMatch
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1729-L1744` → after: `L976-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L976-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L976-L979) · [Before (L1729-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1729-L1744)

```diff
-       if ("banned" === FF.section) return {
-         ...bF,
-         unban: !0
-       };
-       if ("gone" === FF.section) return bF;
-       const {
-         player: IF
-       } = FF, KF = "here" === FF.section, sF = oF(IF), AF = KF && cF && null !== IF.gamemode && IF.can.gamemode;
-       return {
-         gamemode: AF,
-         roles: sF,
-         fixedRole: 0 !== sF.length || "none" === IF.role && !AF ? null : IF.role,
-         kick: KF && IF.can.kick,
-         ban: IF.can.ban,
-         unban: !1
-       }
+       var Qb;
+       const Yb = null === (Qb = Lb.progress) || void 0 === Qb ? void 0 : Qb.counter,
+         Vb = void 0 !== Yb && Object.hasOwn(bb.counters, Yb) ? bb.counters[Yb] : void 0;
+       return (bb.games === Ab || "anyLobby" === bb.earnIn) && void 0 !== Vb && Pb(Vb) ? Vb.skipsCreative ? "publicGamesNotCreative" : "publicGames" : null
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1748` → after: `L983-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L983-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L983-L986) · [Before (L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1748)

```diff
-       return FF.here.filter((FF => FF.name !== cF && "none" === FF.role && FF.can.kick)).length
+       var Qb, Yb;
+       const Vb = null === (Qb = Lb.progress) || void 0 === Qb ? void 0 : Qb.counter,
+         Hb = void 0 !== Vb && Object.hasOwn(bb.counters, Vb) ? bb.counters[Vb] : void 0;
+       return null !== Hb && void 0 !== Hb && Hb.showsMaxPerMinute && null !== (Yb = Hb.maxPerMinute) && void 0 !== Yb ? Yb : null
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1765-L1822` → after: `L990-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L990-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L990-L991) · [Before (L1765-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1765-L1822)

```diff
-       let {
-         label: cF,
-         icon: IF,
-         placeholder: sF,
-         onSubmit: GF
-       } = FF;
-       const kF = (0, KF.useRef)(null),
-         [QF, YF] = (0, KF.useState)(""),
-         [zF, BF] = (0, KF.useState)("Enter"),
-         [JF, SF] = (0, KF.useState)(null);
-       (0, KF.useEffect)((() => {
-         if ("Success" !== zF && "Error" !== zF) return;
-         const FF = setTimeout((() => {
-           "Success" === zF && kF.current && (kF.current.value = "", YF("")), BF("Enter")
-         }), "Success" === zF ? 1e3 : 4e3);
-         return () => {
- ... (42 more removed lines; see GitHub link above)
+       const Lb = [];
+       return (0 === bb.title.trim().length || bb.title.length > lb) && Lb.push(`title must be 1-${lb} characters`), (0 === bb.description.trim().length || bb.description.length > Nb) && Lb.push(`description must be 1-${Nb} characters`), void 0 !== bb.hint && (0 === bb.hint.trim() … [truncated]
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1843-L1894` → after: `L994-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L994-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L994-L995) · [Before (L1843-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1843-L1894)

```diff
-     function GF(FF) {
-       let {
-         visibility: cF,
-         onPick: IF
-       } = FF;
-       const {
-         t: sF
-       } = (0, uF.F)(), GF = (0, KF.useRef)([]);
-       return (0, bF.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": sF("worldSocial:whoCanJoin"),
-         children: rF.map(((FF, KF) => {
-           const uF = FF === cF;
-           return (0, bF.jsxs)("button", {
-             ref: FF => {
- ... (36 more removed lines; see GitHub link above)
+     function Kb(bb, Lb) {
+       return Number.isInteger(bb) && bb >= Lb && bb <= zb
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1907-L1943` → after: `L999-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L999-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L999-L1000) · [Before (L1907-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1907-L1943)

```diff
-       let {
-         mG: cF,
-         children: IF,
-         ...iF
-       } = FF;
-       const {
-         t: bF
-       } = (0, KF.F)();
-       return (0, uF.jsx)("div", {
-         className: "WhitelistTickRow",
-         onClick: () => {
-           cF.onChange(!cF.on)
-         },
-         children: (0, uF.jsx)(sF.g, {
-           ...iF,
-           opensProfileCard: !1,
- ... (21 more removed lines; see GitHub link above)
+       var Lb;
+       return null !== (Lb = bb.difficulty) && void 0 !== Lb ? Lb : "easy"
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1964-L2028` → after: `L1004-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L1004-L1005) · [Before (L1964-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L1964-L2028)

```diff
-       let {
-         worldCode: cF,
-         message: IF,
-         discordInvite: zF
-       } = FF;
-       const {
-         t: BF
-       } = (0, sF.F)(), {
-         isTouchScreen: JF
-       } = (0, iF.n)(["isTouchScreen"]), SF = uF.featureFlags.canUseInviteLinks, VF = (0, GF.j)(SF && null === IF), [tF, RF] = (0, oF.j)(), pF = (0, KF.useRef)(null);
-       if (null !== IF) return (0, YF.jsxs)("div", {
-         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
-         children: [(0, YF.jsx)(QF.b, {
-           name: "lock"
-         }), (0, YF.jsx)("span", {
-           children: IF
- ... (49 more removed lines; see GitHub link above)
+       var Lb;
+       return null !== (Lb = bb.xp) && void 0 !== Lb ? Lb : Hb[pb(bb)]
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L2049-L2056` → after: `L1013-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1013-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L1013-L1014) · [Before (L2049-L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L2049-L2056)

```diff
-         isError: !1,
-         name: FF,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== cF && void 0 !== cF ? cF : {},
-         nameColour: null !== (IF = null === cF || void 0 === cF ? void 0 : cF.nameColour) && void 0 !== IF ? IF : KF.e,
-         location: {
-           status: "offline"
-         }
+         currency: bb.reward.currency,
+         amount: null !== (Qb = Yb.reward) && void 0 !== Qb ? Qb : bb.reward.byDifficulty[pb(Yb)]
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L2060-L2222` → after: `L1018-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1018-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L1018-L1020) · [Before (L2060-L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L2060-L2222)

```diff
-     function kF(FF) {
-       let {
-         player: cF,
-         isFriend: IF = !1,
-         status: KF,
-         showLocation: bF = void 0 === KF,
-         mG: GF,
-         onSendFriendRequest: kF,
-         actions: QF,
-         zIndex: YF
-       } = FF;
-       const {
-         t: zF
-       } = (0, sF.F)();
-       let BF = KF;
-       null !== GF && void 0 !== GF && GF.on && (BF = (0, rF.jsxs)(rF.Fragment, {
- ... (147 more removed lines; see GitHub link above)
+     function jb(bb, Lb) {
+       var Qb;
+       return null !== (Qb = bb.counters[Lb].kind) && void 0 !== Qb ? Qb : "sum"
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L2235-L2236` → after: `L1025-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1025-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L1025-L1034) · [Before (L2235-L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L2235-L2236)

```diff
-       const KF = null !== (IF = sF.get(FF)) && void 0 !== IF ? IF : new Map;
-       KF.set(cF, Date.now()), sF.set(FF, KF)
+       const Yb = null === (Qb = bb.achievements[Lb].progress) || void 0 === Qb ? void 0 : Qb.counter;
+       if (bb.scope !== Fb) {
+         return "publicLobbies" === bb.earnIn || void 0 !== Yb && Pb(bb.counters[Yb]) ? "publicLobbies" : "anyLobby"
+       }
+       if (void 0 === Yb) return null;
+       if (Yb === wb) return "everywhere";
+       if (Yb === Gb) return "publicGameVisits";
+       if (Yb === Xb) return "publicGamesPlayed";
+       const Vb = bb.counters[Yb];
+       return Pb(Vb) || "publicLobbies" === bb.earnIn && "derived" !== Vb.kind ? !0 === Vb.skipsCreative ? "publicNonCreativeGames" : "publicGames" : null
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L2240-L2252` → after: `L1038-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L1038-L1039) · [Before (L2240-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L2240-L2252)

```diff
-       const cF = sF.get(FF);
-       if (!cF) return [];
-       const IF = Date.now();
-       for (const [sF, AF] of cF) IF - AF >= KF.o && cF.delete(sF);
-       return [...cF.keys()]
-     }
-   },
-   39751: (FF, cF, IF) => {
-     function KF(FF, cF) {
-       const IF = cF.toLowerCase();
-       for (const KF of FF)
-         if (KF.toLowerCase() === IF) return !0;
-       return !1
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       return !0 === bb.retired || void 0 !== bb.retiresAt && Lb >= Date.parse(bb.retiresAt)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L2255-L2269` → after: `L1042-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1042-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L1042-L1044) · [Before (L2255-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L2255-L2269)

```diff
-     function sF(FF, cF, IF) {
-       const sF = [],
-         AF = [],
-         uF = [];
-       for (const iF of FF) !iF.isError && iF.name && ("inGame" === iF.location.status && iF.location.inLobbyName === cF || KF(IF, iF.name) ? AF.push({
-         friend: iF,
-         place: "here"
-       }) : "offline" === iF.location.status ? uF.push({
-         friend: iF,
-         place: "offline"
-       }) : sF.push({
-         friend: iF,
-         place: "online"
-       }));
-       return [...sF, ...AF, ...uF]
+     function Ob(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       return Object.keys(bb.achievements).filter((Qb => !Eb(bb.achievements[Qb], Lb)))
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L2272-L2276` → after: `L1047-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1047-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L1047-L1051) · [Before (L2272-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L2272-L2276)

```diff
-     function AF(FF, cF, IF) {
-       const sF = [],
-         AF = FF.flatMap((FF => "here" === FF.place ? [FF.friend.name] : []));
-       for (const uF of [...AF, ...cF]) KF(sF, uF) || KF(IF, uF) || sF.push(uF);
-       return sF
+     function Bb(bb, Lb) {
+       return Object.keys(bb.achievements).filter((Qb => {
+         var Yb;
+         return (null === (Yb = bb.achievements[Qb].progress) || void 0 === Yb ? void 0 : Yb.counter) === Lb
+       })).sort(((Lb, Qb) => bb.achievements[Lb].progress.target - bb.achievements[Qb].progress.target))
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L2280` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L1055) · [Before (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L2280)

```diff
-       return null === FF || void 0 === FF || !FF.canManage || KF(FF.whitelist, cF) ? "none" : "whitelist" === FF.visibility ? "required" : "quiet"
+       return Bb(bb, Lb).filter((Lb => !Eb(bb.achievements[Lb])))
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L2307` → after: `L1060-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1060-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L1060-L1066) · [Before (L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L2307)

```diff
-       for (let KF = 0; KF < FF.length; KF += cF) IF.push(FF.slice(KF, KF + cF));
+       for (const Qb in bb.counters) {
+         const Yb = hb(bb, Qb);
+         Yb.length >= 2 && Lb.push({
+           counter: Qb,
+           ids: Yb
+         })
+       }
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L2320` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L1070) · [Before (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L2320)

```diff
-   39989: (FF, cF, IF) => {
+   39681: (bb, Lb, Qb) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L2324-L2341` → after: `L1074-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1074-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/283.js#L1074-L1076) · [Before (L2324-L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/283.js#L2324-L2341)

```diff
-     var KF = IF(83),
-       sF = IF(3761);
- 
-     function AF() {
-       const FF = (0, sF.e)("lobbyLeaderboardInfo");
-       return (0, KF.useMemo)((() => function(FF) {
-         if (null === FF) return null;
-         const cF = Object.entries(FF),
-           IF = cF.filter((FF => {
-             let [, cF] = FF;
-             return void 0 !== cF
-           }));
-         if (IF.length === cF.length) return FF;
-         const KF = Object.fromEntries(IF),
-           sF = Object.keys(FF).filter((FF => !Object.hasOwn(KF, FF)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${sF.join(", ")}`), KF
- ... (2 more removed lines; see GitHub link above)
+     var Yb = Qb(39660),
+       Vb = Qb(39650);
+     const Hb = ["create_party", "add_friend", "publish_game", "own_world", "youtube_visit", "discord_visit"].map((bb => (0, Yb.g)(Vb.db, bb)))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/284.js#L4)

```diff
-   39921: (FF, cF, IF) => {
+   39736: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/284.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/284.js#L6-L7)

```diff
-       b: () => RF,
-       d: () => tF
+       showInterestPopup: () => fb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L9-L26` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/284.js#L8-L13) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/284.js#L9-L26)

```diff
-     var KF = IF(3475),
-       sF = IF(1710),
-       AF = IF(83),
-       uF = IF(8275),
-       iF = IF(3343),
-       bF = IF(1496),
-       oF = IF(2300),
-       rF = IF(2249),
-       GF = IF(1714),
-       kF = IF(1393),
-       QF = IF(39926),
-       YF = IF(1294),
-       zF = IF.n(YF),
-       BF = IF(1576),
-       JF = IF(1625),
-       SF = IF(1473),
- ... (2 more removed lines; see GitHub link above)
+     Qb(6226);
+     var Yb = Qb(73),
+       Vb = Qb(1694),
+       Hb = Qb(6232),
+       Sb = Qb(5805),
+       rb = Qb(1569);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L29-L64` → after: `L16-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L16-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/284.js#L16-L22) · [Before (L29-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/284.js#L29-L64)

```diff
-       const {
-         t: FF
-       } = (0, kF.F)(), [cF, IF] = (0, AF.useState)(!1), [YF, RF] = (0, AF.useState)(null), [fF, MF] = (0, AF.useState)(1), [eF, DF] = (0, AF.useState)(!1), [LF, CF] = (0, AF.useState)(!1), xF = (0, AF.useRef)(0), aF = (0, AF.useRef)(!1), qF = (0, AF.useRef)(!1), PF = (0, AF.useRe … [truncated]
- 
-       function dF() {
-         const FF = null !== YF && void 0 !== YF ? YF : "Rested Speed";
-         oF.gameBridge.send("wakeUp", LF ? FF : null), TF.current = null, IF(!1), RF(null), MF(1), DF(!1), CF(!1)
-       }
- 
-       function XF() {
-         return !eF && (dF(), !0)
-       }
-       return (0, sF.e)("PlayerPhysicsTypeUpdate", (FF => {
-         FF !== TF.current && (TF.current = FF, FF === uF.n.SLEEPING ? (qF.current || (xF.current = oF.gameBridge.lookup("cameraZoom", null), qF.current = !0), aF.current = !0, oF.gameBridge.send("setCameraZoom", 3), IF(!0), MF(function() {
-           for (const FF of oF.gameBridge.lookup("blocksStandingOn", null)) {
-             if (QF.b.leafBeds.includes(FF)) return console.log(`Found leaf bed: ${FF}`), 1;
- ... (20 more removed lines; see GitHub link above)
+       const bb = {
+         saved: !1
+       };
+       return Vb.NotificationProvider.showCustomPopup({
+         body: Lb => (0, rb.jsx)(mb, {
+           onSave: Qb => {
+             bb.saved = !0, (0, Sb.n)(Qb), Lb()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L66-L138` → after: `L24-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L24-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/284.js#L24-L31) · [Before (L66-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/284.js#L66-L138)

```diff
-           children: (0, VF.jsxs)("div", {
-             className: "SleepingOverlayBody",
-             children: [(0, VF.jsx)("div", {
-               className: "SleepingOverlayPerkList",
-               children: iF.i.map((cF => (0, VF.jsxs)(pF, {
-                 restedEffect: cF,
-                 Kb: YF,
-                 setChosenRestedEffect: RF,
-                 children: [(0, VF.jsxs)("div", {
-                   className: "SleepingOverlayPerkTitle",
-                   children: [(0, VF.jsx)(rF.d, {
-                     text: [{
-                       icon: cF
-                     }]
-                   }), iF.f[cF].shortName]
-                 }), (0, VF.jsx)("div", {
- ... (57 more removed lines; see GitHub link above)
+           onSkip: Lb
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           bb.saved || (0, Sb.q)("popup")
+         }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L141` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/284.js#L34-L35) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/284.js#L141)

```diff
-     const pF = (0, AF.memo)((function(FF) {
+ 
+     function mb(bb) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L143-L146` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/284.js#L37-L38) · [Before (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/284.js#L143-L146)

```diff
-         children: cF,
-         restedEffect: IF,
-         Kb: KF,
-         setChosenRestedEffect: sF
+         onSave: Lb,
+         onSkip: Qb
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L148-L157` → after: `L40-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/284.js#L40-L45) · [Before (L148-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/284.js#L148-L157)

```diff
-       return IF === KF ? (0, VF.jsx)(GF.m, {
-         onClick: FF => {
-           FF.stopPropagation()
-         },
-         children: cF
-       }) : (0, VF.jsx)(GF.h, {
-         onClick: FF => {
-           sF(IF), FF.stopPropagation()
-         },
-         children: cF
+       return (0, Yb.useEffect)((() => {
+         (0, Sb.j)()
+       }), []), (0, rb.jsx)(Hb.d, {
+         onSave: Lb,
+         onSkip: Qb,
+         padDefaultFocus: !0
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L10` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L14) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L10)

```diff
-   43267: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       getBlockFaces: () => kF,
-       getIngameIconUrl: () => zF,
-       getItemIconUrl: () => YF,
-       getItemTextureUrl: () => QF,
-       getParticleTextureUrl: () => BF
+   39763: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => mL,
+       e: () => NL,
+       i: () => GL,
+       k: () => FL,
+       m: () => TL,
+       n: () => XL,
+       r: () => sL,
+       v: () => wL,
+       z: () => iL
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L12-L18` → after: `L16-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L16-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/285.js#L16-L147) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/285.js#L12-L18)

```diff
-     var KF = IF(5791),
-       sF = IF(40013),
-       AF = IF(11277),
-       uF = IF(4973);
-     const iF = new Set,
-       bF = new Set;
-     let oF = null;
+     const Yb = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       Vb = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       Hb = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       Sb = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       rb = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+       fb = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
+       mb = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
+       Ab = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
+       Fb = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
+       wb = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
+       Xb = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
+       Gb = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
+       Tb = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
+       kb = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
+       ib = JSON.parse('{"sounds":{"lavaEnter":{"src":["/sounds/generatedSounds/liquid/lavaEnter.4c0623ee7e.ogg","/sounds/generatedSounds/liquid/lavaEnter.0890be4f63.m4a"],"ms":1200},"lavaExit":{"src":["/sounds/generatedSounds/liquid/lavaExit.51ddfe025d.ogg","/sounds/generatedSoun … [truncated]
+       ab = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
+ ... (116 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L21-L23` → after: `L150-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/285.js#L150-L152) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/285.js#L21-L23)

```diff
-       iF.has(FF) || (iF.add(FF), bF.add(FF), oF ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${bF.size} names`, [...bF]), bF.clear(), oF = null
-       }), 1e3))
+       const Lb = fL.get(bb);
+       if (void 0 === Lb) throw new Error(`Invalid sound name ${bb} (not in any sound group)`);
+       return Lb
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L26-L31` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/285.js#L155-L156) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/285.js#L26-L31)

```diff
-     function GF(FF, cF) {
-       try {
-         return (0, AF.getDefaultTexture)(FF, cF).url
-       } catch {
-         return rF(FF), null
-       }
+     function FL(bb) {
+       return AL(bb).group
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L35-L49` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/285.js#L160) · [Before (L35-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/285.js#L35-L49)

```diff
-       var cF, IF;
-       const AF = sF.m[FF];
-       if (!AF || AF.itemTexture || !AF.textureInfo) return null;
-       const {
-         textureInfo: iF,
-         texturePerSide: bF
-       } = AF, oF = FF => {
-         return "string" === typeof(cF = bF && Array.isArray(iF) ? iF[bF[FF]] : iF) ? GF(cF, uF.f.BLOCK) : cF && "object" === typeof cF && "animTextures" in cF ? GF((0, KF.m)(cF), uF.f.BLOCK) : null;
-         var cF
-       }, rF = oF(2);
-       return rF ? {
-         top: rF,
-         left: null !== (cF = oF(4)) && void 0 !== cF ? cF : rF,
-         right: null !== (IF = oF(0)) && void 0 !== IF ? IF : rF
-       } : null
+       return AL(bb).file
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L53-L55` → after: `L164-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L164-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/285.js#L164-L168) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/285.js#L53-L55)

```diff
-       var cF;
-       const IF = sF.m[FF];
-       return GF(null !== (cF = null === IF || void 0 === IF ? void 0 : IF.itemTexture) && void 0 !== cF ? cF : "string" === typeof(null === IF || void 0 === IF ? void 0 : IF.textureInfo) ? IF.textureInfo : FF, uF.f.ITEM)
+       return fL.has(bb)
+     }
+ 
+     function GL(bb, Lb) {
+       return TL(bb).includes(Lb)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L59-L60` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/285.js#L172-L173) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/285.js#L59-L60)

```diff
-       var cF, IF;
-       return sF.m[FF] ? null !== (cF = null === (IF = kF(FF)) || void 0 === IF ? void 0 : IF.top) && void 0 !== cF ? cF : QF(FF) : null
+       if (!(bb in rL)) throw new Error(`Invalid sound group ${bb}`);
+       return Object.keys(rL[bb].sounds)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L64` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/285.js#L178-L179) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/285.js#L64)

```diff
-       return GF(FF, uF.f.ICON)
+       let Lb = kL.get(bb);
+       return void 0 === Lb && (Lb = [...fL.keys()].filter((Lb => Lb.startsWith(bb))), kL.set(bb, Lb)), Lb
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L68-L71` → after: `L185-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L185-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/285.js#L185-L193) · [Before (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/285.js#L68-L71)

```diff
-       try {
-         return IF(5090)(`./${FF}.png`)
-       } catch {
-         return rF(FF), null
+       const Lb = iL(bb),
+         Qb = Lb[Math.floor(Math.random() * Lb.length)];
+       if (Lb.length > 1) {
+         const Lb = function(bb, Lb) {
+           const Qb = `${Lb}\n${bb}`;
+           let Yb = lL.get(Qb);
+           return void 0 === Yb && (Yb = iL(bb).filter((bb => fL.get(bb).group === Lb)), lL.set(Qb, Yb)), Yb
+         }(bb, fL.get(Qb).group);
+         Lb.length > 1 ? aL.set(Qb, Lb) : aL.delete(Qb)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L75` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/285.js#L202) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/285.js#L75)

```diff
-   40040: (FF, cF, IF) => {
+   39766: (bb, Lb, Qb) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L77` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/285.js#L204-L205) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/285.js#L77)

```diff
-       b: () => KF
+       c: () => Yb,
+       g: () => Hb
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L79-L206` → after: `L207-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L207-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/285.js#L207-L216) · [Before (L79-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/285.js#L79-L206)

```diff
-     const KF = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
- ... (112 more removed lines; see GitHub link above)
+     const Yb = "__default",
+       Vb = ["end", "stop", "playerror"];
+ 
+     function Hb(bb, Lb) {
+       const Qb = () => {
+         if (function(bb) {
+             return "loaded" === bb.state() && !bb.playing() && !bb._playLock
+           }(bb)) {
+           for (const Lb of Vb) bb.off(Lb, Qb);
+           bb.unload(), null === Lb || void 0 === Lb || Lb()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L208-L236` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/285.js#L218-L220) · [Before (L208-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/285.js#L208-L236)

```diff
-       },
-       "skyblock:forged:iron-iron-iron": {
-         name: "Old Faithful",
-         lore: "It has never let anyone down. It never will.",
-         damageMultiplier: 1.15,
-         cooldownMultiplier: .94,
-         ability: "warcry"
-       },
-       "skyblock:forged:iron-wood-wood": {
-         name: "Militia Blade",
-         lore: "Handed out at the outpost gate when the rift first opened.",
-         damageMultiplier: 1.09,
-         cooldownMultiplier: .97,
-         ability: "warcry"
-       },
-       "skyblock:forged:stone-stone-stone": {
- ... (13 more removed lines; see GitHub link above)
+       };
+       for (const Yb of Vb) bb.on(Yb, Qb);
+       Qb()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/286.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/286.js#L4)

```diff
-   40076: (FF, cF, IF) => {
+   39901: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/286.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/286.js#L6-L8)

```diff
-       b: () => AF,
-       f: () => KF,
-       j: () => sF
+       settleGuestBackupConflict: () => Xb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L10-L17` → after: `L8-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L8-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/286.js#L8-L57) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/286.js#L10-L17)

```diff
-     const KF = 1 / 2.2,
-       sF = 2.2;
-     Math.sqrt(5);
-     let AF = .001
-   },
-   40104: (FF, cF, IF) => {
-     function KF(FF) {
-       return parseInt(FF.toString().replace(/\W/g, ""))
+     var Yb = Qb(1464),
+       Vb = Qb(2335),
+       Hb = Qb(1594),
+       Sb = Qb(2282),
+       rb = Qb(23),
+       fb = Qb(2684),
+       mb = Qb(1484),
+       Ab = Qb(1228),
+       Fb = Qb(1403),
+       wb = Qb(2699);
+     async function Xb() {
+       try {
+         await Sb.d;
+         const Lb = await Fb.userContextManager.getCurrentUserContext(),
+           Qb = Ab.b.heldConflict();
+         if (null === Qb) return;
+ ... (34 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L21-L27` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/286.js#L61-L65) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/286.js#L21-L27)

```diff
-       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(FF - cF) <= IF
-     }
- 
-     function AF(FF, cF, IF) {
-       let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
-       return FF < cF - KF || FF > IF + KF
+       let {
+         whamm: Qb,
+         type: Hb
+       } = bb;
+       return Qb === Lb.pageAccountId && null !== Hb && (Hb === Yb.e.ANONYMOUS || (0, Vb.d)(Hb)) && !(0, rb.e)(rb.c.get("gameState"))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L31-L227` → after: `L69-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L69-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/286.js#L69-L79) · [Before (L31-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/286.js#L31-L227)

```diff
-       return FF === cF ? FF : Math.random() * (cF - FF) + FF
-     }
- 
-     function iF(FF, cF, IF) {
-       return FF + (cF - FF) * IF
-     }
- 
-     function bF(FF, cF, IF) {
-       let KF = BF(cF - FF, 360);
-       return KF > 180 && (KF -= 360), FF + KF * kF(IF)
-     }
- 
-     function oF(FF, cF, IF) {
-       let KF;
-       return KF = FF != cF ? kF((IF - FF) / (cF - FF)) : 0, KF
-     }
- ... (181 more removed lines; see GitHub link above)
+       let {
+         unread: Qb,
+         pageAccountId: Yb,
+         backup: Vb
+       } = Lb;
+       (0, Hb.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: bb,
+         unread: Qb ? "1" : "0",
+         page: Yb,
+         backup: Vb.accountId
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/287.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/287.js#L3)

```diff
- export const ids = [287, 294];
+ export const ids = [287];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L5-L25` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L8) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/287.js#L5-L25)

```diff
-   41288: FF => {
-     FF.exports = function(FF) {
-       return null != FF && null != FF.constructor && "function" === typeof FF.constructor.isBuffer && FF.constructor.isBuffer(FF)
-     }
-   },
-   41269: (FF, cF, IF) => {
-     var KF = IF(41271),
-       sF = IF(41280),
-       AF = IF(41288);
-     IF.g.__TYPEDARRAY_POOL || (IF.g.__TYPEDARRAY_POOL = {
-       UINT8: sF([32, 0]),
-       UINT16: sF([32, 0]),
-       UINT32: sF([32, 0]),
-       INT8: sF([32, 0]),
-       INT16: sF([32, 0]),
-       INT32: sF([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   42901: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       reportShaderPackCouldntRun: () => Fb,
+       reportShaderPackFailedInGame: () => wb,
+       reportShaderPackSession: () => Xb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L27-L1106` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/287.js#L10-L17) · [Before (L27-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/287.js#L27-L1106)

```diff
-     var uF = "undefined" !== typeof Uint8ClampedArray,
-       iF = IF.g.__TYPEDARRAY_POOL;
-     iF.UINT8C || (iF.UINT8C = sF([32, 0])), iF.BUFFER || (iF.BUFFER = sF([32, 0]));
-     var bF = iF.DATA,
-       oF = iF.BUFFER;
- 
-     function rF(FF) {
-       if (FF) {
-         var cF = FF.length || FF.byteLength,
-           IF = KF.log2(cF);
-         bF[IF].push(FF)
-       }
-     }
- 
-     function GF(FF) {
-       FF = KF.nextPow2(FF);
- ... (1064 more removed lines; see GitHub link above)
+     var Yb = Qb(725),
+       Vb = Qb(885),
+       Hb = Qb(1858),
+       Sb = Qb(2219),
+       rb = Qb(1868),
+       fb = Qb(39928),
+       mb = Qb(1066),
+       Ab = Qb(4848);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1109-L1113` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/287.js#L20) · [Before (L1109-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/287.js#L1109-L1113)

```diff
-       var cF = -1,
-         IF = Array(FF.size);
-       return FF.forEach((function(FF) {
-         IF[++cF] = FF
-       })), IF
+       (0, Sb.reportClientError)("matchmake_failed", bb, Yb.m[Yb.m.SHADER_PACK])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1151-L1207` → after: `L23-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L23-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/287.js#L23-L33) · [Before (L1151-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/287.js#L1151-L1207)

```diff
-     function Lc(FF) {
-       var cF = -1,
-         IF = FF ? FF.length : 0;
-       for (this.clear(); ++cF < IF;) {
-         var KF = FF[cF];
-         this.set(KF[0], KF[1])
-       }
-     }
- 
-     function Cc(FF) {
-       var cF = -1,
-         IF = FF ? FF.length : 0;
-       for (this.clear(); ++cF < IF;) {
-         var KF = FF[cF];
-         this.set(KF[0], KF[1])
-       }
- ... (41 more removed lines; see GitHub link above)
+     function wb() {
+       Fb("shaderPack:failedToCompile"), Ab.shaderPackPage.loadActive().then((async bb => {
+         if (null !== bb && void 0 !== bb && bb.presetCopy) {
+           const {
+             turnOffFailedPreset: Lb
+           } = await Qb.e(162).then((() => Qb(8678)));
+           await Lb(bb.presetCopy)
+         }
+       })).catch((bb => {
+         console.error("Failed to turn off the shader pack preset", bb)
+       }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1209-L1210` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/287.js#L35) · [Before (L1209-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/287.js#L1209-L1210)

```diff
- 
-     function dc(FF, cF, IF, KF, sF, QF, SF) {
+     async function Xb(bb, Lb) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1212-L1461` → after: `L37-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L37-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/287.js#L37-L53) · [Before (L1212-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/287.js#L1212-L1461)

```diff
-       if (KF && (qF = QF ? KF(FF, sF, QF, SF) : KF(FF)), void 0 !== qF) return qF;
-       if (!Wc(FF)) return FF;
-       var PF = Nc(FF);
-       if (PF) {
-         if (qF = function(FF) {
-             var cF = FF.length,
-               IF = FF.constructor(cF);
-             cF && "string" == typeof FF[0] && cc.call(FF, "index") && (IF.index = FF.index, IF.input = FF.input);
-             return IF
-           }(FF), !cF) return function(FF, cF) {
-           var IF = -1,
-             KF = FF.length;
-           cF || (cF = Array(KF));
-           for (; ++IF < KF;) cF[IF] = FF[IF];
-           return cF
-         }(FF, qF)
- ... (234 more removed lines; see GitHub link above)
+       const Yb = null === (Qb = await Ab.shaderPackPage.preload()) || void 0 === Qb ? void 0 : Qb.listing,
+         Sb = (0, fb.e)();
+       Yb && null !== Sb && await rb.c.reportShaderPackSession(bb, {
+         packId: Yb.packId,
+         sourceHash: Yb.sourceHash,
+         game: (0, Hb.c)(Lb, Vb.x, "other"),
+         playSessionId: Sb,
+         visitSessionId: (0, mb.getVisitSessionId)()
+       })
+     }
+   },
+   39928: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => wb,
+       h: () => Ab,
+       j: () => Xb,
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1463-L1472` → after: `L55-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L55-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/287.js#L55-L65) · [Before (L1463-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/287.js#L1463-L1472)

```diff
-     var Nc = Array.isArray;
- 
-     function wc(FF) {
-       return null != FF && function(FF) {
-         return "number" == typeof FF && FF > -1 && FF % 1 == 0 && FF <= sF
-       }(FF.length) && !gc(FF)
-     }
-     var Ec = kc || function() {
-       return !1
-     };
+     var Yb = Qb(445),
+       Vb = Qb(1060),
+       Hb = Qb(1074),
+       Sb = Qb(40);
+     const rb = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       fb = "playSessionGameNameWithVariation",
+       mb = "wasMatchmakePlayer";
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1474-L1476` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/287.js#L67-L69) · [Before (L1474-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/287.js#L1474-L1476)

```diff
-     function gc(FF) {
-       var cF = Wc(FF) ? Ic.call(FF) : "";
-       return cF == bF || cF == oF
+     function Ab() {
+       let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m;
+       (0, Hb.l)(bb, rb)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1479-L1481` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/287.js#L72-L73) · [Before (L1479-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/287.js#L1479-L1481)

```diff
-     function Wc(FF) {
-       var cF = typeof FF;
-       return !!FF && ("object" == cF || "function" == cF)
+     function Fb() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m).setItem(mb, !0)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1779-L1782` → after: `L77-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L77-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/287.js#L77-L101) · [Before (L1779-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/287.js#L1779-L1782)

```diff
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
-         const cF = 16 * Math.random() | 0;
-         return ("x" === FF ? cF : 3 & cF | 8).toString(16)
-       }))
+       let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m;
+       return (0, Hb.e)(bb, rb)
+     }
+ 
+     function Xb(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sb.m;
+       const Qb = (0, Hb.e)(Lb, rb),
+         Ab = function(bb) {
+           const Lb = bb.getItem(fb);
+           return "string" !== typeof Lb ? null : Lb
+         }(Lb),
+         Fb = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m).getItem(mb)
+         }(Lb);
+       let wb;
+       return wb = null !== Qb && null !== Ab && (0, Hb.h)(Lb, rb) && function(bb, Lb, Qb) {
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L2)

```diff
- export const ids = [288, 294, 298];
+ export const ids = [288];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L7)

```diff
-   43700: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => uF,
-       f: () => iF
+   45175: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       LobbyManageView: () => lL
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9-L40` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L8-L27) · [Before (L9-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L9-L40)

```diff
-     var KF = IF(41720),
-       sF = IF(43481),
-       AF = IF(43672),
-       uF = {};
-     class iF {
-       constructor(FF) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = FF, this.checkInputs = () => {}
-       }
-       add(FF) {
-         const cF = FF.getSimpleName();
-         this.attached[cF] ? KF.e.Warn("camera input of type " + cF + " already exists on camera") : (this.attached[cF] = FF, FF.camera = this.camera, FF.checkInputs && (this.checkInputs = this._addCheckInputs(FF.checkInputs.bind(FF))), this.attachedToElement && FF.attachControl(t … [truncated]
-       }
-       remove(FF) {
-         for (const cF in this.attached) {
-           const IF = this.attached[cF];
-           if (IF === FF) return IF.detachControl(), IF.camera = null, delete this.attached[cF], void this.rebuildInputCheck()
- ... (16 more removed lines; see GitHub link above)
+     var Yb = Qb(73),
+       Vb = Qb(1852),
+       Hb = Qb(40528),
+       Sb = Qb(3838),
+       rb = Qb(3846),
+       fb = Qb(3813),
+       mb = Qb(40020);
+ 
+     function Ab() {
+       const [bb, Lb] = (0, Yb.useState)(new Map);
+       return {
+         get: Lb => bb.get(Lb),
+         hold: (0, Yb.useCallback)(((bb, Qb, Yb) => {
+           Lb((Lb => new Map(Lb).set(bb, Qb))), Yb.then((() => {
+             Lb((Lb => {
+               const Qb = new Map(Lb);
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L42-L46` → after: `L29-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L29-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L29-L227) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L42-L46)

```diff
-       attachElement() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           FF = !AF.d.ForceAttachControlToAlwaysPreventDefault && FF, this.attachedToElement = !0, this.noPreventDefault = FF;
-           for (const cF in this.attached) this.attached[cF].attachControl(FF)
+     }
+     var Fb = Qb(1385),
+       wb = Qb.n(Fb),
+       Xb = Qb(1477),
+       Gb = Qb(1729),
+       Tb = Qb(1821),
+       kb = Qb(4662),
+       ib = Qb(4449),
+       ab = Qb(5503);
+     var lb = Qb(2476),
+       Nb = Qb(1811),
+       sb = Qb(40028),
+       xb = Qb(4655),
+       zb = Qb(4755),
+       Pb = Qb(40278),
+       gb = Qb(5169),
+ ... (183 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L48-L58` → after: `L229-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L229-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L229-L558) · [Before (L48-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L48-L58)

```diff
-       }
-       detachElement() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const cF in this.attached) this.attached[cF].detachControl(), FF && (this.attached[cF].camera = null);
-         this.attachedToElement = !1
-       }
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const FF in this.attached) {
-           const cF = this.attached[FF];
-           cF.checkInputs && (this.checkInputs = this._addCheckInputs(cF.checkInputs.bind(cF)))
+       } else "banned" === rb.section ? null !== rb.bannedAt && (nb = Kb(kb, ib.code, "lobbyManage:bannedAgo", rb.bannedAt, tb)) : "banned" === fb && (nb = kb("lobbyManageEntry:unbanned"));
+       return (0, ob.jsx)("div", {
+         className: "LobbyManagePlayerRow",
+         "data-lobby-manage-row": Sb,
+         children: (0, ob.jsxs)(xb.h, {
+           playerSocialPreview: Wb,
+           isFriend: Db,
+           status: nb,
+           opensProfileCard: !mb && (0, zb.k)(!0, Sb, wb),
+           zIndex: Tb,
+           children: [null !== ab && (0, ob.jsxs)("div", {
+             className: "LobbyManageButtons",
+             children: ["ban" === ab.kind && (0, ob.jsxs)(Nb.S, {
+               className: "LobbyManageIconButton SmallTextLight",
+               analyticsClick: {
+                 id: "lobby_manage.ban",
+ ... (314 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L60-L69` → after: `L560-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L560-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L560-L577) · [Before (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L60-L69)

```diff
-       }
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
-       }
-       serialize(FF) {
-         const cF = {};
-         for (const IF in this.attached) {
-           const FF = this.attached[IF],
-             KF = sF.b.Serialize(FF);
-           cF[FF.getClassName()] = KF
+       }({
+         refused: Vb.refused.map((bb => bb.name)),
+         listed: Sb,
+         here: Vb.here.map((bb => bb.name)),
+         friends: ab.flatMap((bb => "here" === bb.place ? [] : [bb.friend.name])),
+         excluded: [...null === ib ? [] : [ib], ...[...Vb.here, ...Vb.away].flatMap((bb => "none" === bb.role || (0, Wb.i)(Sb, bb.name) ? [] : [bb.name]))]
+       }), [xb] = (0, Yb.useState)(sb), [gb, Jb] = (0, Yb.useState)([]), eb = function(bb, Lb, Qb) {
+         const Yb = nb(Qb),
+           Vb = nb([...Qb, ...bb.refused, ...bb.listed, ...bb.suggested]),
+           Hb = Qb => [...bb[Qb].filter((bb => !Yb.has(bb.toLowerCase()))), ...Lb[Qb].filter((bb => {
+             const Lb = bb.toLowerCase();
+             return !Vb.has(Lb) && (Vb.add(Lb), !0)
+           }))];
+         return {
+           added: [...Qb],
+           refused: Hb("refused"),
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L71-L82` → after: `L579-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L579-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L579-L600) · [Before (L71-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L71-L82)

```diff
-         FF.inputsmgr = cF
-       }
-       parse(FF) {
-         const cF = FF.inputsmgr;
-         if (cF) {
-           this.clear();
-           for (const FF in cF) {
-             const IF = uF[FF];
-             if (IF) {
-               const KF = cF[FF],
-                 AF = sF.b.Parse((() => new IF), KF, null);
-               this.add(AF)
+       }(xb, sb, gb), pb = (bb, Lb) => {
+         var Qb, Yb;
+         const Hb = bb.toLowerCase(),
+           Sb = Nb.get(Hb),
+           mb = Vb.here.find((bb => bb.name.toLowerCase() === Hb)),
+           Xb = Vb.refused.find((bb => bb.name.toLowerCase() === Hb)),
+           Gb = null !== (Qb = null === Ab || void 0 === Ab ? void 0 : Ab(bb)) && void 0 !== Qb ? Qb : null;
+         let Tb = null;
+         Gb ? Tb = (0, ob.jsx)(jb, {
+           status: Gb
+         }) : Xb ? Tb = Kb(Fb, wb.code, "lobbyManage:triedToJoinAgo", Xb.at, Date.now()) : Sb && mb ? Tb = Fb("lobbyManage:friendHere") : Sb ? Tb = "online" === Sb.place ? Fb("lobbyManage:friendOnline") : Fb("lobbyManage:friend") : mb && (Tb = Fb("lobbyManage:hereStatus"));
+         let kb = null !== (Yb = null === Sb || void 0 === Sb ? void 0 : Sb.friend) && void 0 !== Yb ? Yb : (0, Pb.j)(bb, null);
+         return !Sb && null !== mb && void 0 !== mb && mb.id && (kb = (0, zb.i)(mb.id, mb.name).playerSocialPreview), (0, ob.jsx)(Ub.e, {
+           playerSocialPreview: kb,
+           isFriend: void 0 !== Sb,
+           hideFriendBadge: !0,
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L85-L91` → after: `L603-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L603-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L603-L616) · [Before (L85-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L85-L91)

```diff
-         } else
-           for (const IF in this.attached) {
-             const cF = uF[this.attached[IF].getClassName()];
-             if (cF) {
-               const KF = sF.b.Parse((() => new cF), FF, null);
-               this.remove(this.attached[IF]), this.add(KF)
-             }
+         }, Hb)
+       }, Mb = [...eb.added, ...eb.refused];
+       return (0, ob.jsxs)("div", {
+         className: "LobbyManageBox",
+         children: [(0, ob.jsx)(kb.e, {
+           label: Fb("worldSocial:whitelist"),
+           meta: Sb.length
+         }), (0, ob.jsx)(Zb.b, {
+           label: Fb("lobbyManage:add"),
+           icon: "user-check",
+           placeholder: Fb("socialBar:enterPlayerName"),
+           onSubmit: async bb => {
+             const Lb = await mb(bb);
+             return Lb.ok && Jb((Lb => [bb, ...Lb])), Lb
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L93` → after: `L618-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L618-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L618-L638) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L93)

```diff
-       }
+         }), Mb.length > 0 && (0, ob.jsx)("div", {
+           className: "PlayerRows",
+           children: Mb.map(((bb, Lb) => pb(bb, Mb.length - Lb)))
+         }), (0, ob.jsx)(Ib, {
+           names: eb.listed,
+           cap: 8,
+           filterFrom: 8,
+           moreLabel: Fb("lobbyManage:allOnWhitelist", {
+             count: eb.listed.length
+           }),
+           renderRow: pb
+         }), (0, ob.jsx)(Ib, {
+           names: eb.suggested,
+           cap: 8,
+           filterFrom: null,
+           moreLabel: Fb("lobbyManage:allCount", {
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L95-L140` → after: `L640-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L640-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L640-L802) · [Before (L95-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L95-L140)

```diff
-   },
-   43705: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => KF.e
-     });
-     var KF = IF(43708);
-     (0, KF.g)()
-   },
-   43708: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => rF,
-       g: () => kF
-     });
-     var KF = IF(43459),
-       sF = IF(43467),
-       AF = IF(40071),
- ... (30 more removed lines; see GitHub link above)
+ 
+     function Rb(bb) {
+       let {
+         manage: Lb,
+         listing: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Xb.F)(), Hb = (bb, Qb) => ((0, Vb.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: bb
+       }), Lb.send({
+         type: "setListing",
+         field: bb,
+         value: Qb
+       }, `listing:${bb}`)), Sb = bb => {
+ ... (147 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L142-L144` → after: `L804-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L804-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L804-L1060) · [Before (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L142-L144)

```diff
-           transferToNodeMaterialEffect(FF, cF) {
-             const IF = AF.o.Normalize(this.direction);
-             return FF.setFloat3(cF, IF.x, IF.y, IF.z), this
+         }), Qb
+       }, zb = (bb, Lb) => {
+         null !== Lb && "error" in Lb && Qb.showStatus(bb, {
+           ok: !1,
+           text: [rb(Lb.error)]
+         })
+       }, Pb = async bb => {
+         if (null === fb || bb === fb.visibility) return;
+         (0, Vb.reportAnalyticsClick)({
+           id: "lobby_manage.set_mode",
+           value: bb
+         });
+         const Lb = "whitelist" === bb ? (0, Wb.d)((0, Wb.h)(Gb.friends, Hb, ib.here.map((bb => bb.name))), (0, Db.d)(Hb), fb.whitelist) : [],
+           Qb = await xb({
+             setVisibility: bb
+           }, (Lb => ({
+ ... (241 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L146-L147` → after: `L1062-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1062-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1062-L1168) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L146-L147)

```diff
-           computeWorldMatrix() {
-             return this._worldMatrix || (this._worldMatrix = AF.e.Identity()), this._worldMatrix
+         }), "action" === Qb.kind && (0, ob.jsxs)("div", {
+           className: "LobbyManageRuleInput",
+           children: [kb.length > 3 && (0, ob.jsx)(gb.e, {
+             options: kb,
+             value: {
+               value: "",
+               label: null !== Tb && void 0 !== Tb ? Tb : wb
+             },
+             disabled: Hb,
+             revealOnOpen: !0,
+             onChange: bb => {
+               Fb(bb.value)
+             }
+           }), kb.length > 0 && kb.length <= 3 && kb.map((bb => (0, ob.jsx)(Nb.f, {
+             className: "SmallTextLight",
+             disabled: Hb,
+ ... (91 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L149-L150` → after: `L1170-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1170-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1170-L1230) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L149-L150)

```diff
-           getTypeID() {
-             return iF.c.LIGHTTYPEID_HEMISPHERICLIGHT
+         }));
+         return {
+           group: Yb,
+           title: Vb,
+           items: Hb
+         }
+       }))
+     }
+ 
+     function FL(bb) {
+       return bb.flatMap((bb => {
+         let {
+           items: Lb
+         } = bb;
+         return Lb.flatMap((bb => {
+           let {
+ ... (45 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L152-L153` → after: `L1232-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1232-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1232-L1357) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L152-L153)

```diff
-           prepareLightSpecificDefines(FF, cF) {
-             FF["HEMILIGHT" + cF] = !0
+         }, `rule:${bb.key}`, void 0 === Yb ? Hb("lobbyManage:setJustNow") : void 0)
+       }), [Lb, Hb]), sb = bb => {
+         const Qb = `rule:${bb.key}`;
+         return (0, ob.jsx)(rL, {
+           rule: bb,
+           value: mb(bb),
+           status: Lb.statusOf(Qb),
+           pending: Lb.isPending(Qb),
+           hiddenNames: Sb,
+           Uy: ab,
+           onAction: Nb
+         }, bb.key)
+       };
+       return (0, ob.jsx)("div", {
+         className: "LobbyManagePage LobbyManageRules",
+         children: Fb.map((bb => {
+ ... (110 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L155-L186` → after: `L1359-L1384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1359-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1359-L1384) · [Before (L155-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L155-L186)

```diff
-         }, (() => {
-           const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(bF[Symbol.metadata] ?? null) : void 0;
-           cF = [(0, sF.k)()], IF = [(0, sF.I)()], (0, KF.f)(null, null, cF, {
-             kind: "field",
-             name: "groundColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: FF => "groundColor" in FF,
-               get: FF => FF.groundColor,
-               set: (FF, cF) => {
-                 FF.groundColor = cF
-               }
-             },
-             metadata: AF
-           }, oF, rF), (0, KF.f)(null, null, IF, {
- ... (16 more removed lines; see GitHub link above)
+         }), [Qb, Hb]), Hb ? 1 / 0 : Qb
+       }(1, eb.length), pb = eb.slice(0, Kb), Mb = new Set(pb), jb = Kb < eb.length, Ib = jb ? pb.filter((bb => "rules" === bb)).length * GL : 1 / 0, Eb = (0, Yb.useRef)(bb.focusRequest);
+       Eb.current = bb.focusRequest;
+       const Ob = bb => {
+           lb.current = bb, Tb(bb)
+         },
+         Bb = () => {
+           var bb, Lb;
+           fb.current.style.scrollPaddingTop = `${null!==(bb=null===(Lb=Ab.current)||void 0===Lb?void 0:Lb.offsetHeight)&&void 0!==bb?bb:0}px`
+         },
+         hb = bb => {
+           const Lb = fb.current,
+             Qb = Fb.current.get(bb);
+           if (void 0 === Qb) return;
+           const Yb = document.activeElement,
+             Vb = Eb.current,
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L189-L191` → after: `L1459-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1459-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1459-L1493) · [Before (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L189-L191)

```diff
-         })(), FF
-       })(),
-       GF = !1;
+         }), (0, ob.jsx)("div", {
+           ref: mb,
+           className: wb()("LobbyManageInner", {
+             Staging: jb
+           }),
+           children: Hb.filter((bb => Mb.has(bb))).map((Lb => {
+             const Qb = Lb === Gb;
+             return (0, ob.jsxs)("section", {
+               ref: bb => {
+                 bb ? Fb.current.set(Lb, bb) : Fb.current.delete(Lb)
+               },
+               className: "LobbyManageSection",
+               "data-pad-initial-area": Qb || void 0,
+               children: [Hb.length > 1 && (0, ob.jsx)("div", {
+                 className: "LobbyManageSectionHeading",
+                 "data-pad-focusable": Qb || void 0,
+ ... (19 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L193-L194` → after: `L1495-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1495-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1495-L1556) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L193-L194)

```diff
-     function kF() {
-       GF || (GF = !0, bF.c.AddNodeConstructor("Light_Type_3", ((FF, cF) => () => new rF(FF, AF.o.Zero(), cF))), (0, oF.i)("BABYLON.HemisphericLight", rF))
+     function aL(bb) {
+       return void 0 === (null === bb || void 0 === bb ? void 0 : bb.page) ? null : {
+         page: bb.page,
+         seq: bb.seq
+       }
+     }
+ 
+     function lL(bb) {
+       let {
+         leaderboard: Lb
+       } = bb;
+       const Qb = function() {
+           const bb = (0, fb.j)("lobbyManage"),
+             [Lb, Qb] = (0, Yb.useReducer)((bb => bb + 1), 0),
+             [Vb] = (0, Yb.useState)((() => new mb.d(Qb)));
+           return (0, Yb.useEffect)((() => {
+ ... (46 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L197-L205` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1559) · [Before (L197-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L197-L205)

```diff
-   40175: (FF, cF, IF) => {
-     IF.d(cF, {
-       Color3: () => KF.d,
-       c: () => KF.e
-     });
-     var KF = IF(40184);
-     (0, KF.h)()
-   },
-   40754: (FF, cF, IF) => {
+   40020: (bb, Lb, Qb) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L207` → after: `L1561-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1561-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1561-L1562) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L207)

```diff
-       d: () => sF
+       d: () => Ab,
+       f: () => fb
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L209` → after: `L1564-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1564-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1564-L1597) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L209)

```diff
-     var KF = IF(40762);
+     var Yb = Qb(1852),
+       Vb = Qb(2454),
+       Hb = Qb(2415);
+     const Sb = 1e4;
+     let rb = 0;
+ 
+     function fb(bb) {
+       const Lb = ++rb;
+       return new Promise((Qb => {
+         const rb = Lb => {
+             fb(), clearTimeout(mb), !1 === (null === Lb || void 0 === Lb ? void 0 : Lb.ok) && (0, Yb.reportAnalyticsClick)({
+               id: "lobby_manage.refused",
+               value: bb.type
+             }), Qb(Lb)
+           },
+           fb = Vb.b.subscribe("lobbyManage", (bb => {
+ ... (18 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L211-L234` → after: `L1599-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1599-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1599-L1601) · [Before (L211-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L211-L234)

```diff
-       static GetPlanes(FF) {
-         const cF = [];
-         for (let IF = 0; IF < 6; IF++) cF.push(new KF.d(0, 0, 0, 0));
-         return sF.GetPlanesToRef(FF, cF), cF
-       }
-       static GetNearPlaneToRef(FF, cF) {
-         const IF = FF.m;
-         cF.normal.x = IF[3] + IF[2], cF.normal.y = IF[7] + IF[6], cF.normal.z = IF[11] + IF[10], cF.d = IF[15] + IF[14], cF.normalize()
-       }
-       static GetFarPlaneToRef(FF, cF) {
-         const IF = FF.m;
-         cF.normal.x = IF[3] - IF[2], cF.normal.y = IF[7] - IF[6], cF.normal.z = IF[11] - IF[10], cF.d = IF[15] - IF[14], cF.normalize()
-       }
-       static GetLeftPlaneToRef(FF, cF) {
-         const IF = FF.m;
-         cF.normal.x = IF[3] + IF[0], cF.normal.y = IF[7] + IF[4], cF.normal.z = IF[11] + IF[8], cF.d = IF[15] + IF[12], cF.normalize()
- ... (8 more removed lines; see GitHub link above)
+       constructor(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fb;
+         this.onChange = bb, this.sendAction = Lb, this.pending = new Map, this.statuses = new Map
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L236-L238` → after: `L1603-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1603-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1603-L1637) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L236-L238)

```diff
-       static GetBottomPlaneToRef(FF, cF) {
-         const IF = FF.m;
-         cF.normal.x = IF[3] + IF[1], cF.normal.y = IF[7] + IF[5], cF.normal.z = IF[11] + IF[9], cF.d = IF[15] + IF[13], cF.normalize()
+       send(bb, Lb, Qb) {
+         var Yb;
+         return this.statuses.delete(Lb), this.pending.set(Lb, (null !== (Yb = this.pending.get(Lb)) && void 0 !== Yb ? Yb : 0) + 1), this.sendAction(bb).then((bb => {
+           var Yb;
+           const Vb = null !== bb && void 0 !== bb ? bb : {
+               requestId: -1,
+               ok: !1,
+               message: mb
+             },
+             Hb = (null !== (Yb = this.pending.get(Lb)) && void 0 !== Yb ? Yb : 1) - 1;
+           Hb > 0 ? this.pending.set(Lb, Hb) : this.pending.delete(Lb);
+           const Sb = !Vb.ok || Vb.message.length > 0 ? Vb.message : null === Qb ? null : [Qb];
+           return null !== Sb && this.statuses.set(Lb, {
+             ok: Vb.ok,
+             text: Sb,
+             until: Date.now() + 4e3
+ ... (19 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L240-L241` → after: `L1639-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1639-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1639-L1644) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L240-L241)

```diff
-       static GetPlanesToRef(FF, cF) {
-         sF.GetNearPlaneToRef(FF, cF[0]), sF.GetFarPlaneToRef(FF, cF[1]), sF.GetLeftPlaneToRef(FF, cF[2]), sF.GetRightPlaneToRef(FF, cF[3]), sF.GetTopPlaneToRef(FF, cF[4]), sF.GetBottomPlaneToRef(FF, cF[5])
+       statusOf(bb, Lb) {
+         const Qb = this.statuses.get(bb);
+         return !Qb || Qb.until <= Lb ? null : {
+           ok: Qb.ok,
+           text: Qb.text
+         }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L243-L246` → after: `L1646-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1646-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1646-L1647) · [Before (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L243-L246)

```diff
-       static IsPointInFrustum(FF, cF) {
-         for (let IF = 0; IF < 6; IF++)
-           if (cF[IF].dotCoordinate(FF) < 0) return !1;
-         return !0
+       isPending(bb) {
+         return this.pending.has(bb)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L250` → after: `L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1651) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L250)

```diff
-   40762: (FF, cF, IF) => {
+   40028: (bb, Lb, Qb) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L252` → after: `L1653-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1653-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1653-L1659) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L252)

```diff
-       d: () => sF
+       d: () => rb,
+       g: () => Fb,
+       h: () => Ab,
+       j: () => mb,
+       n: () => Sb,
+       o: () => Yb,
+       r: () => Hb
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L254-L319` → after: `L1661-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1661-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1661-L1676) · [Before (L254-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L254-L319)

```diff
-     var KF = IF(40071);
-     class sF {
-       constructor(FF, cF, IF, sF) {
-         this.normal = new KF.o(FF, cF, IF), this.d = sF
-       }
-       fuF() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new sF(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let FF = this.normal.getHashCode();
- ... (50 more removed lines; see GitHub link above)
+     const Yb = 2;
+ 
+     function Vb(bb, Lb, Qb) {
+       const Yb = bb.filter((bb => bb.name !== Lb)),
+         Vb = Yb.filter((bb => "none" === bb.role)).sort(((bb, Lb) => Lb.at - bb.at)),
+         Hb = Yb.filter((bb => "none" !== bb.role)).sort(((bb, Lb) => Qb.indexOf(bb.role) - Qb.indexOf(Lb.role) || Lb.at - bb.at));
+       return [...bb.some((bb => bb.name === Lb)) && null !== Lb ? [Lb] : [], ...[...Vb, ...Hb].map((bb => bb.name))]
+     }
+ 
+     function Hb(bb, Lb) {
+       const Qb = bb.banned.map((bb => bb.name)),
+         Yb = new Set(Qb);
+       return {
+         here: Vb(bb.here, Lb, bb.roles.map((bb => bb.role))),
+         away: bb.away.filter((bb => !Yb.has(bb.name))).map((bb => bb.name)),
+         banned: Qb
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L321-L323` → after: `L1678-L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1678-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1678-L1691) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L321-L323)

```diff
-       static FromPositionAndNormal(FF, cF) {
-         const IF = new sF(0, 0, 0, 0);
-         return this.FromPositionAndNormalToRef(FF, cF, IF)
+     }
+ 
+     function Sb(bb, Lb, Qb) {
+       const Yb = new Set([...bb.here, ...bb.away, ...bb.banned]),
+         Vb = Hb(Lb, Qb),
+         Sb = Lb => {
+           const Qb = Vb[Lb].filter((bb => !Yb.has(bb)));
+           for (const bb of Qb) Yb.add(bb);
+           return [...bb[Lb], ...Qb]
+         };
+       return {
+         here: Sb("here"),
+         away: Sb("away"),
+         banned: Sb("banned")
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L325-L326` → after: `L1693-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1693-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1693-L1711) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L325-L326)

```diff
-       static FromPositionAndNormalToRef(FF, cF, IF) {
-         return IF.normal.vy(cF), IF.normal.normalize(), IF.d = -FF.dot(IF.normal), IF
+     }
+ 
+     function rb(bb, Lb) {
+       const Qb = bb.here.find((bb => bb.name === Lb));
+       if (Qb) return {
+         section: "here",
+         player: Qb
+       };
+       const Yb = bb.banned.find((bb => bb.name === Lb));
+       if (Yb) return {
+         section: "banned",
+         bannedAt: Yb.at
+       };
+       const Vb = bb.away.find((bb => bb.name === Lb));
+       return Vb ? {
+         section: "away",
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L328-L330` → after: `L1713-L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1713-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1713-L1743) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L328-L330)

```diff
-       static SignedDistanceToPlaneFromPositionAndNormal(FF, cF, IF) {
-         const sF = -(cF.x * FF.x + cF.y * FF.y + cF.z * FF.z);
-         return KF.o.Dot(IF, cF) + sF
+     }
+     const fb = {
+       gamemode: !1,
+       roles: [],
+       fixedRole: null,
+       kick: !1,
+       ban: !1,
+       unban: !1
+     };
+ 
+     function mb(bb) {
+       const Lb = bb.can.roles.filter((Lb => "none" !== Lb || "none" !== bb.role));
+       return Lb.some((Lb => Lb !== bb.role)) ? Lb : []
+     }
+ 
+     function Ab(bb, Lb) {
+ ... (15 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L333` → after: `L1746-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1746-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1746-L1749) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L333)

```diff
-     sF._TmpMatrix = KF.e.Identity()
+ 
+     function Fb(bb, Lb) {
+       return bb.here.filter((bb => bb.name !== Lb && "none" === bb.role && bb.can.kick)).length
+     }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L335-L343` → after: `L1751-L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1751-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1751-L1753) · [Before (L335-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L335-L343)

```diff
-   40068: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       Matrix: () => KF.e,
-       Quaternion: () => KF.h,
-       RegisterMathVector: () => KF.i,
-       TmpVectors: () => KF.l,
-       Vector2: () => KF.n,
-       vY: () => KF.o,
-       Vector4: () => KF.r
+   40285: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Fb
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L345-L346` → after: `L1755-L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1755-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1755-L1823) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L345-L346)

```diff
-     var KF = IF(40071);
-     (0, KF.i)()
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(2100),
+       rb = Qb(1811),
+       fb = Qb(1821),
+       mb = Qb(1729),
+       Ab = Qb(1569);
+ 
+     function Fb(bb) {
+       let {
+         label: Lb,
+         icon: Qb,
+         placeholder: Vb,
+         onSubmit: Fb
+       } = bb;
+ ... (53 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L348` → after: `L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1825) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L348)

```diff
-   41073: (FF, cF, IF) => {
+   40275: (bb, Lb, Qb) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L352-L364` → after: `L1829-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1829-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1829-L1894) · [Before (L352-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L352-L364)

```diff
-     class KF {
-       constructor(FF, cF, IF, KF) {
-         this.x = FF, this.y = cF, this.width = IF, this.height = KF
-       }
-       toGlobal(FF, cF) {
-         return new KF(this.x * FF, this.y * cF, this.width * FF, this.height * cF)
-       }
-       toGlobalToRef(FF, cF, IF) {
-         return IF.x = this.x * FF, IF.y = this.y * cF, IF.width = this.width * FF, IF.height = this.height * cF, this
-       }
-       clone() {
-         return new KF(this.x, this.y, this.width, this.height)
-       }
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(1477),
+       rb = Qb(1729),
+       fb = Qb(1569);
+     const mb = {
+         unlisted: "link",
+         public: "globe",
+         whitelist: "user-check",
+         private: "lock"
+       },
+       Ab = ["unlisted", "public", "whitelist", "private"];
+ 
+     function Fb(bb) {
+       let {
+ ... (50 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L367` → after: `L1897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1897) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L367)

```diff
-   43860: (FF, cF, IF) => {
+   40282: (bb, Lb, Qb) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L369` → after: `L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1899) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L369)

```diff
-       b: () => oF
+       e: () => rb
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L371-L375` → after: `L1901-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1901-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1901-L1904) · [Before (L371-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L371-L375)

```diff
-     var KF = IF(40071),
-       sF = IF(40184),
-       AF = IF(43865),
-       uF = IF(43880),
-       iF = IF(43894);
+     var Yb = Qb(1477),
+       Vb = Qb(4655),
+       Hb = Qb(5878),
+       Sb = Qb(1569);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L378-L427` → after: `L1907-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1907-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1907-L1943) · [Before (L378-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L378-L427)

```diff
-       let cF = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const IF = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         AF = [],
-         bF = FF.width || FF.size || 1,
-         oF = FF.height || FF.size || 1,
-         rF = FF.depth || FF.size || 1,
-         GF = FF.wrap || !1;
-       let kF = void 0 === FF.topBaseAt ? 1 : FF.topBaseAt,
-         QF = void 0 === FF.bottomBaseAt ? 0 : FF.bottomBaseAt;
-       kF = (kF + 4) % 4, QF = (QF + 4) % 4;
-       let YF = [2, 0, 3, 1][kF],
-         zF = [2, 0, 1, 3][QF],
-         BF = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
-       if (GF) {
-         cF = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], BF = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
-         let FF = [
- ... (34 more removed lines; see GitHub link above)
+       let {
+         pF: Lb,
+         children: Qb,
+         ...rb
+       } = bb;
+       const {
+         t: fb
+       } = (0, Yb.F)();
+       return (0, Sb.jsx)("div", {
+         className: "WhitelistTickRow",
+         onClick: () => {
+           Lb.onChange(!Lb.on)
+         },
+         children: (0, Sb.jsx)(Vb.h, {
+           ...rb,
+           opensProfileCard: !1,
+ ... (21 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L431-L435` → after: `L1964-L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1964-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L1964-L2028) · [Before (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L431-L435)

```diff
-       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const KF = new AF.b(FF, IF);
-       cF.sideOrientation = AF.b._GetDefaultSideOrientation(cF.sideOrientation), KF._originalBuilderSideOrientation = cF.sideOrientation;
-       return bF(cF).applyToMesh(KF, cF.updatable), KF
+       let {
+         worldCode: Lb,
+         message: Qb,
+         discordInvite: Tb
+       } = bb;
+       const {
+         t: kb
+       } = (0, Vb.F)(), {
+         isTouchScreen: ib
+       } = (0, rb.m)(["isTouchScreen"]), ab = Sb.featureFlags.canUseInviteLinks, lb = (0, Fb.h)(ab && null === Qb), [Nb, sb] = (0, mb.k)(), xb = (0, Yb.useRef)(null);
+       if (null !== Qb) return (0, Gb.jsxs)("div", {
+         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
+         children: [(0, Gb.jsx)(Xb.b, {
+           name: "lock"
+         }), (0, Gb.jsx)("span", {
+           children: Qb
+ ... (49 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L446` → after: `L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2031) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L446)

```diff
-   43912: (FF, cF, IF) => {
+   40278: (bb, Lb, Qb) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L448` → after: `L2033-L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2033-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2033-L2035) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L448)

```diff
-       b: () => GF
+       d: () => Xb,
+       h: () => wb,
+       j: () => Fb
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L450-L455` → after: `L2037-L2044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2037-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2037-L2044) · [Before (L450-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L450-L455)

```diff
-     var KF = IF(40071),
-       sF = IF(43865),
-       AF = IF(43880),
-       uF = IF(43914),
-       iF = IF(43592),
-       bF = IF(41720);
+     var Yb = Qb(717),
+       Vb = Qb(1477),
+       Hb = Qb(2028),
+       Sb = Qb(4655),
+       rb = Qb(4343),
+       fb = Qb(1811),
+       mb = Qb(40282),
+       Ab = Qb(1569);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L457-L482` → after: `L2046-L2055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2046-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2046-L2055) · [Before (L457-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L457-L482)

```diff
-     function oF(FF) {
-       const cF = [],
-         IF = [],
-         KF = FF.lines,
-         sF = FF.colors,
-         uF = [];
-       let iF = 0;
-       for (let AF = 0; AF < KF.length; AF++) {
-         const FF = KF[AF];
-         for (let KF = 0; KF < FF.length; KF++) {
-           const {
-             x: bF,
-             y: oF,
-             z: rF
-           } = FF[KF];
-           if (IF.push(bF, oF, rF), sF) {
- ... (10 more removed lines; see GitHub link above)
+     function Fb(bb, Lb) {
+       var Qb;
+       return {
+         isError: !1,
+         name: bb,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== Lb && void 0 !== Lb ? Lb : {},
+         nameColour: null !== (Qb = null === Lb || void 0 === Lb ? void 0 : Lb.nameColour) && void 0 !== Qb ? Qb : Yb.d,
+         location: {
+           status: "offline"
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L490-L507` → after: `L2061-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2061-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2061-L2103) · [Before (L490-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L490-L507)

```diff
-       const cF = FF.dashSize || 3,
-         IF = FF.gapSize || 1,
-         sF = FF.dashNb || 200,
-         uF = FF.points,
-         iF = [],
-         bF = [],
-         oF = KF.o.Zero();
-       let rF, GF, kF, QF = 0,
-         YF = 0;
-       for (kF = 0; kF < uF.length - 1; kF++) uF[kF + 1].subtractToRef(uF[kF], oF), QF += oF.length();
-       const zF = QF / sF,
-         BF = cF * zF / (cF + IF);
-       for (kF = 0; kF < uF.length - 1; kF++) {
-         uF[kF + 1].subtractToRef(uF[kF], oF), rF = Math.floor(oF.length() / zF), oF.normalize();
-         for (let FF = 0; FF < rF; FF++) GF = zF * FF, iF.push(uF[kF].x + GF * oF.x, uF[kF].y + GF * oF.y, uF[kF].z + GF * oF.z), iF.push(uF[kF].x + (GF + BF) * oF.x, uF[kF].y + (GF + BF) * oF.y, uF[kF].z + (GF + BF) * oF.z), bF.push(YF, YF + 1), YF += 2
-       }
- ... (2 more removed lines; see GitHub link above)
+       let {
+         player: Lb,
+         isFriend: Qb = !1,
+         status: Yb,
+         showLocation: fb = void 0 === Yb,
+         pF: Fb,
+         onSendFriendRequest: wb,
+         actions: Xb,
+         zIndex: Gb
+       } = bb;
+       const {
+         t: Tb
+       } = (0, Vb.F)();
+       let kb = Yb;
+       null !== Fb && void 0 !== Fb && Fb.on && (kb = (0, Ab.jsxs)(Ab.Fragment, {
+         children: [null !== Yb && void 0 !== Yb ? Yb : (0, Ab.jsx)(rb.b, {
+ ... (27 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L510-L529` → after: `L2106-L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2106-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2106-L2132) · [Before (L510-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L510-L529)

```diff
-     function GF(FF, cF) {
-       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const KF = cF.instance,
-         sF = cF.lines,
-         AF = cF.colors;
-       if (KF) {
-         const FF = KF.getVerticesData(iF.o.PositionKind);
-         let cF, IF;
-         AF && (cF = KF.getVerticesData(iF.o.ColorKind));
-         let uF = 0,
-           bF = 0;
-         for (let KF = 0; KF < sF.length; KF++) {
-           const iF = sF[KF];
-           for (let sF = 0; sF < iF.length; sF++) FF[uF] = iF[sF].x, FF[uF + 1] = iF[sF].y, FF[uF + 2] = iF[sF].z, AF && cF && (IF = AF[KF], cF[bF] = IF[sF].r, cF[bF + 1] = IF[sF].g, cF[bF + 2] = IF[sF].b, cF[bF + 3] = IF[sF].a, bF += 4), uF += 3
-         }
-         return KF.updateVerticesData(iF.o.PositionKind, FF, !1, !1), AF && cF && KF.updateVerticesData(iF.o.ColorKind, cF, !1, !1), KF.refreshBoundingInfo(), KF
- ... (4 more removed lines; see GitHub link above)
+     function Xb(bb) {
+       let {
+         row: Lb,
+         pF: Qb,
+         canInvite: Yb,
+         invited: Hb,
+         onInvite: Sb,
+         zIndex: rb
+       } = bb;
+       const {
+         t: mb
+       } = (0, Vb.F)(), Fb = "online" === Lb.place ? fb.e : fb.f;
+       return (0, Ab.jsx)(wb, {
+         player: Lb.friend,
+         isFriend: !0,
+         status: "here" === Lb.place ? mb("worldSocial:inThisWorld") : void 0,
+ ... (11 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L532-L542` → after: `L2145-L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2145-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2145-L2153) · [Before (L532-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L532-L542)

```diff
-     function kF(FF, cF) {
-       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const KF = cF.colors ? [cF.colors] : null;
-       return GF(FF, {
-         lines: [cF.points],
-         updatable: cF.updatable,
-         instance: cF.instance,
-         colors: KF,
-         useVertexAlpha: cF.useVertexAlpha,
-         material: cF.material
-       }, IF)
+     function Sb(bb) {
+       const Lb = {
+         lobbyName: bb,
+         answer: null,
+         response: Vb.d.getSocialSettings(bb)
+       };
+       return Lb.response.then((bb => {
+         Lb.answer = bb
+       })), Lb
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L545-L565` → after: `L2157-L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2157-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2157-L2221) · [Before (L545-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L545-L565)

```diff
-     function QF(FF, cF) {
-       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const AF = cF.points,
-         iF = cF.instance,
-         oF = cF.gapSize || 1,
-         GF = cF.dashSize || 3;
-       if (iF) {
-         const FF = FF => {
-           const cF = KF.o.Zero(),
-             IF = FF.length / 6;
-           let sF, uF, bF, oF, rF = 0,
-             GF = 0;
-           for (bF = 0; bF < AF.length - 1; bF++) AF[bF + 1].subtractToRef(AF[bF], cF), rF += cF.length();
-           const kF = rF / IF,
-             QF = iF._creationDataStorage.dashSize,
-             YF = QF * kF / (QF + iF._creationDataStorage.gapSize);
- ... (5 more removed lines; see GitHub link above)
+     function fb(bb) {
+       rb.set(bb.lobbyName, bb)
+     }
+ 
+     function mb(bb) {
+       const [Lb] = (0, Yb.useState)((() => function(bb) {
+         var Lb;
+         const Qb = null !== (Lb = rb.get(bb)) && void 0 !== Lb ? Lb : null;
+         return null !== Qb && void 0 !== Qb && Qb.answer && "error" in Qb.answer ? null : Qb
+       }(bb))), [Qb, Sb] = (0, Yb.useState)((() => null !== Lb && void 0 !== Lb && Lb.answer && "settings" in Lb.answer ? Lb.answer.settings : null)), [fb, mb] = (0, Yb.useState)(!0), [Ab, Fb] = (0, Yb.useState)(null !== Qb), wb = (0, Yb.useRef)(Qb);
+       wb.current = Qb;
+       const Xb = (0, Yb.useRef)(0),
+         Gb = (0, Yb.useRef)(0),
+         Tb = (0, Yb.useRef)(!1),
+         kb = (0, Yb.useRef)(!0),
+         ib = (0, Yb.useCallback)((async Lb => {
+ ... (49 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L567-L586` → after: `L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2223) · [Before (L567-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L567-L586)

```diff
-       const kF = new uF.b(FF, IF, null, void 0, void 0, void 0, cF.useVertexAlpha, cF.material);
-       return rF(cF).applyToMesh(kF, cF.updatable), kF._creationDataStorage = new sF.g, kF._creationDataStorage.dashSize = GF, kF._creationDataStorage.gapSize = oF, kF
-     }
-     let YF = !1;
-     YF || (YF = !0, AF.d.CreateLineSystem = oF, AF.d.CreateDashedLines = rF, sF.b.CreateLines = function(FF, cF) {
-       return kF(FF, {
-         points: cF,
-         updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
-       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }, sF.b.CreateDashedLines = function(FF, cF, IF, KF, sF) {
-       return QF(FF, {
-         points: cF,
-         dashSize: IF,
-         gapSize: KF,
-         dashNb: sF,
- ... (4 more removed lines; see GitHub link above)
+     }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L588` → after: `L2225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2225) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L588)

```diff
-   43914: (FF, cF, IF) => {
+   40294: (bb, Lb, Qb) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L590-L591` → after: `L2227-L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2227-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2227-L2228) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L590-L591)

```diff
-       b: () => kF,
-       c: () => zF
+       d: () => Sb,
+       f: () => Hb
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L593-L700` → after: `L2230-L2236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2230-L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2230-L2236) · [Before (L593-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L593-L700)

```diff
-     var KF, sF, AF = IF(40184),
-       uF = IF(43592),
-       iF = IF(43865),
-       bF = IF(43922),
-       oF = IF(43757),
-       rF = IF(43926),
-       GF = IF(43351);
-     class kF extends iF.b {
-       _isShaderMaterial(FF) {
-         return !!FF && "ShaderMaterial" === FF.getClassName()
-       }
-       constructor(FF) {
-         let cF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           KF = arguments.length > 5 ? arguments[5] : void 0,
-           sF = arguments.length > 6 ? arguments[6] : void 0,
-           iF = arguments.length > 7 ? arguments[7] : void 0;
- ... (92 more removed lines; see GitHub link above)
+     var Yb = Qb(725);
+     const Vb = new Map;
+ 
+     function Hb(bb, Lb) {
+       var Qb;
+       const Yb = null !== (Qb = Vb.get(bb)) && void 0 !== Qb ? Qb : new Map;
+       Yb.set(Lb, Date.now()), Vb.set(bb, Yb)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L704-L706` → after: `L2239-L2245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2239-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2239-L2245) · [Before (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L704-L706)

```diff
-     function zF() {
-       YF || (YF = !0, iF.b._LinesMeshParser = (FF, cF) => kF.Parse(FF, cF))
-     }(KF = kF.prototype).enableEdgesRendering ?? (KF.enableEdgesRendering = (0, GF.h)("LinesMesh", "enableEdgesRendering")), (sF = QF.prototype).enableEdgesRendering ?? (sF.enableEdgesRendering = (0, GF.h)("InstancedLinesMesh", "enableEdgesRendering"))
+     function Sb(bb) {
+       const Lb = Vb.get(bb);
+       if (!Lb) return [];
+       const Qb = Date.now();
+       for (const [Vb, Hb] of Lb) Qb - Hb >= Yb.u && Lb.delete(Vb);
+       return [...Lb.keys()]
+     }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L708-L746` → after: `L2247-L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2247-L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2247-L2296) · [Before (L708-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L708-L746)

```diff
-   41713: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => AF
-     });
-     var KF = IF(41720);
-     const sF = (FF, cF, IF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : IF && "object" === typeof FF ? {
-       ...FF
-     } : null : FF.clone(cF) : null;
-     class AF {
-       static DeepCopy(FF, cF, IF, AF) {
-         let uF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const iF = function(FF) {
-           const cF = [];
-           do {
-             const IF = Object.getOwnPropertyNames(FF);
-             for (const FF of IF) - 1 === cF.indexOf(FF) && cF.push(FF)
- ... (23 more removed lines; see GitHub link above)
+   40262: (bb, Lb, Qb) => {
+     function Yb(bb, Lb) {
+       const Qb = Lb.toLowerCase();
+       for (const Yb of bb)
+         if (Yb.toLowerCase() === Qb) return !0;
+       return !1
+     }
+ 
+     function Vb(bb, Lb, Qb) {
+       const Vb = [],
+         Hb = [],
+         Sb = [];
+       for (const rb of bb) !rb.isError && rb.name && ("inGame" === rb.location.status && rb.location.inLobbyName === Lb || Yb(Qb, rb.name) ? Hb.push({
+         friend: rb,
+         place: "here"
+       }) : "offline" === rb.location.status ? Sb.push({
+ ... (34 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L750-L756` → after: `L2304-L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2304-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2304-L2308) · [Before (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L750-L756)

```diff
-   },
-   40896: (FF, cF, IF) => {
-     function KF() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
-         const cF = 16 * Math.random() | 0;
-         return ("x" === FF ? cF : 3 & cF | 8).toString(16)
-       }))
+ 
+     function mb(bb, Lb) {
+       const Qb = [];
+       for (let Yb = 0; Yb < bb.length; Yb += Lb) Qb.push(bb.slice(Yb, Yb + Lb));
+       return Qb
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L759` → after: `L2311-L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2311-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2311-L2317) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L759)

```diff
-       c: () => KF
+       b: () => rb,
+       d: () => Hb,
+       h: () => Vb,
+       i: () => Yb,
+       m: () => mb,
+       p: () => Sb,
+       r: () => fb
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L762` → after: `L2320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2320) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L762)

```diff
-   41720: (FF, cF, IF) => {
+   40528: (bb, Lb, Qb) => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L764` → after: `L2322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2322) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L764)

```diff
-       e: () => KF
+       b: () => Hb
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L766-L817` → after: `L2324-L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2324-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/288.js#L2324-L2340) · [Before (L766-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/288.js#L766-L817)

```diff
-     class KF {
-       static _CheckLimit(FF, cF) {
-         let IF = KF._LogLimitOutputs[FF];
-         return IF ? IF.current++ : (IF = {
-           limit: cF,
-           current: 1
-         }, KF._LogLimitOutputs[FF] = IF), IF.current <= IF.limit
-       }
-       static _GenerateLimitMessage(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const IF = KF._LogLimitOutputs[FF];
-         if (!IF || !KF.MessageLimitReached) return;
-         const sF = this._Levels[cF];
-         IF.current === IF.limit && KF[sF.name](KF.MessageLimitReached.replace(/%LIMIT%/g, "" + IF.limit).replace(/%TYPE%/g, sF.name ?? ""))
-       }
-       static _AddLogEntry(FF) {
- ... (36 more removed lines; see GitHub link above)
+     var Yb = Qb(73),
+       Vb = Qb(3813);
+ 
+     function Hb() {
+       const bb = (0, Vb.j)("lobbyLeaderboardInfo");
+       return (0, Yb.useMemo)((() => function(bb) {
+         if (null === bb) return null;
+         const Lb = Object.entries(bb),
+           Qb = Lb.filter((bb => {
+             let [, Lb] = bb;
+             return void 0 !== Lb
+           }));
+         if (Qb.length === Lb.length) return bb;
+         const Yb = Object.fromEntries(Qb),
+           Vb = Object.keys(bb).filter((bb => !Object.hasOwn(Yb, bb)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Vb.join(", ")}`), Yb
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L2)

```diff
- export const ids = [289, 294];
+ export const ids = [289];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L4-L6)

```diff
-   56663: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => uF
+   43986: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => Ub
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L8-L10` → after: `L8-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L8-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L8-L448) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L8-L10)

```diff
-     var KF = IF(56596),
-       sF = IF(43454);
-     let AF = !1;
+     Qb(8447);
+     var Yb = Qb(73),
+       Vb = Qb(43994),
+       Hb = Qb(44275),
+       Sb = Qb(44397),
+       rb = Qb(44442),
+       fb = Qb(44453),
+       mb = Qb(40741),
+       Ab = Qb(40620),
+       Fb = Qb(44596),
+       wb = Qb(44650),
+       Xb = (Qb(44679), Qb(424)),
+       Gb = Qb(901),
+       Tb = Qb(1477),
+       kb = Qb(23),
+       ib = Qb(4805),
+ ... (425 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L12-L21` → after: `L450-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L450-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L450-L490) · [Before (L12-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L12-L21)

```diff
-     function uF() {
-       AF || (AF = !0, sF.e.prototype._sphericalPolynomialTargetSize = 0, sF.e.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(sF.e.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = KF.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = FF, this._texture._sphericalPolynomialComputed = !0
-             }))), null
+     function Zb(bb) {
+       let {
+         heading: Lb,
+         pitch: Qb,
+         onViewFrom: Vb,
+         onTurn: Hb,
+         onFlip: Sb
+       } = bb;
+       const {
+         t: rb
+       } = (0, Tb.F)(), fb = (0, Yb.useRef)(null), mb = bL({
+         heading: Lb,
+         pitch: Qb
+       }), Ab = LL(Lb), Fb = mL(mb, Ab), wb = ub + cb + 2, Xb = qb.flatMap((bb => [1, -1].map((Lb => {
+         const Qb = rL(bb.direction, Lb);
+         return {
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L25-L26` → after: `L493-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L493-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L493-L502) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L25-L26)

```diff
-         set: function(FF) {
-           this._texture && (this._texture._sphericalPolynomial = FF)
+         onPointerMove: bb => {
+           const Lb = fb.current;
+           if (null === Lb || Lb.pointerId !== bb.pointerId) return;
+           const Qb = bb.clientX - Lb.x,
+             Yb = bb.clientY - Lb.y;
+           Lb.x = bb.clientX, Lb.y = bb.clientY, Lb.travel += Math.abs(Qb) + Math.abs(Yb), Lb.travel >= Db && Hb(Qb, Yb)
+         },
+         onPointerUp: bb => {
+           const Lb = fb.current;
+           fb.current = null, null === Lb || Lb.pointerId !== bb.pointerId || Lb.travel >= Db || (null !== Lb.side ? Vb(Lb.side) : Lb.isOnMiddle && Sb())
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L28-L30` → after: `L504-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L504-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L504-L556) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L28-L30)

```diff
-         enumerable: !0,
-         configurable: !0
-       }))
+         onPointerCancel: () => {
+           fb.current = null
+         },
+         children: [Xb.map(((bb, Lb) => {
+           const Qb = bb.sign > 0;
+           return (0, Pb.jsxs)("g", {
+             children: [(0, Pb.jsx)("line", {
+               x1: wb,
+               y1: wb,
+               x2: bb.endX,
+               y2: bb.endY,
+               stroke: bb.colour,
+               strokeOpacity: Qb ? 1 : .5,
+               strokeWidth: 2,
+               strokeLinecap: "round"
+             }), (0, Pb.jsx)("circle", {
+ ... (37 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L32-L47` → after: `L558-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L558-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L558-L572) · [Before (L32-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L32-L47)

```diff
-   },
-   40175: (FF, cF, IF) => {
-     IF.d(cF, {
-       Color3: () => KF.d,
-       c: () => KF.e
-     });
-     var KF = IF(40184);
-     (0, KF.h)()
-   },
-   40754: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => sF
-     });
-     var KF = IF(40762);
-     class sF {
-       static GetPlanes(FF) {
+ 
+     function nb(bb) {
+       var Lb, Qb, Yb;
+       const {
+         chunkGridOrigin: Vb,
+         camera: Hb
+       } = bb;
+       if (null === Vb) return;
+       const Sb = [Hb.position.x, Hb.position.y, Hb.position.z],
+         rb = [0, 2].map((bb => Math.floor((Sb[bb] + Vb[bb]) / Gb.f.aF))),
+         fb = bb.chunkGridCentre;
+       if (null !== fb && fb.every(((bb, Lb) => bb === rb[Lb]))) return;
+       const Fb = null === (Lb = null === (Qb = bb.chunkGrid) || void 0 === Qb ? void 0 : Qb.isVisible) || void 0 === Lb || Lb;
+       null === (Yb = bb.chunkGrid) || void 0 === Yb || Yb.dispose();
+       const [Xb, Tb] = [0, 2].map(((bb, Lb) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L49-L83` → after: `L574-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L574-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L574-L582) · [Before (L49-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L49-L83)

```diff
-         for (let IF = 0; IF < 6; IF++) cF.push(new KF.d(0, 0, 0, 0));
-         return sF.GetPlanesToRef(FF, cF), cF
-       }
-       static GetNearPlaneToRef(FF, cF) {
-         const IF = FF.m;
-         cF.normal.x = IF[3] + IF[2], cF.normal.y = IF[7] + IF[6], cF.normal.z = IF[11] + IF[10], cF.d = IF[15] + IF[14], cF.normalize()
-       }
-       static GetFarPlaneToRef(FF, cF) {
-         const IF = FF.m;
-         cF.normal.x = IF[3] - IF[2], cF.normal.y = IF[7] - IF[6], cF.normal.z = IF[11] - IF[10], cF.d = IF[15] - IF[14], cF.normalize()
-       }
-       static GetLeftPlaneToRef(FF, cF) {
-         const IF = FF.m;
-         cF.normal.x = IF[3] + IF[0], cF.normal.y = IF[7] + IF[4], cF.normal.z = IF[11] + IF[8], cF.d = IF[15] + IF[12], cF.normalize()
-       }
-       static GetRightPlaneToRef(FF, cF) {
- ... (19 more removed lines; see GitHub link above)
+         for (let Yb = rb[Lb] - Ib; Yb <= rb[Lb] + Ib + 1; Yb++) Qb.push(Yb * Gb.f.aF - Vb[bb]);
+         return Qb
+       })), kb = -Vb[1], ib = [];
+       for (const mb of Tb) ib.push([new Ab.jG(Xb[0], kb, mb), new Ab.jG(Xb[Xb.length - 1], kb, mb)]);
+       for (const mb of Xb) ib.push([new Ab.jG(mb, kb, Tb[0]), new Ab.jG(mb, kb, Tb[Tb.length - 1])]);
+       const ab = (0, wb.d)("Heatmap3DChunkGrid", {
+         lines: ib
+       }, bb.hT);
+       ab.color = new mb.Color3(.45, .6, .78), ab.CT = !1, ab.isVisible = Fb, bb.chunkGrid = ab, bb.chunkGridCentre = rb, bb.needsRender = !0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L85-L167` → after: `L584-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L584-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L584-L593) · [Before (L85-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L85-L167)

```diff
-   },
-   40762: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => sF
-     });
-     var KF = IF(40071);
-     class sF {
-       constructor(FF, cF, IF, sF) {
-         this.normal = new KF.o(FF, cF, IF), this.d = sF
-       }
-       fuF() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new sF(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
- ... (67 more removed lines; see GitHub link above)
+ 
+     function vb(bb, Lb, Qb, Yb) {
+       bb.yYb("matrix", function(bb, Lb) {
+         const Qb = new Float32Array(16 * Lb);
+         for (let Yb = 0; Yb < Lb; Yb++) {
+           const Lb = 16 * Yb;
+           Qb[Lb] = 1, Qb[Lb + 5] = 1, Qb[Lb + 10] = 1, Qb[Lb + 12] = bb[3 * Yb], Qb[Lb + 13] = bb[3 * Yb + 1], Qb[Lb + 14] = bb[3 * Yb + 2], Qb[Lb + 15] = 1
+         }
+         return Qb
+       }(Lb, Yb), 16, !0), bb.yYb("color", Qb, 4, !0), bb.isVisible = Yb > 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L169-L200` → after: `L595-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L595-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L595-L616) · [Before (L169-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L169-L200)

```diff
-     sF._TmpMatrix = KF.e.Identity()
-   },
-   40068: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       Matrix: () => KF.e,
-       Quaternion: () => KF.h,
-       RegisterMathVector: () => KF.i,
-       TmpVectors: () => KF.l,
-       Vector2: () => KF.n,
-       vY: () => KF.o,
-       Vector4: () => KF.r
-     });
-     var KF = IF(40071);
-     (0, KF.i)()
-   },
-   41073: (FF, cF, IF) => {
- ... (16 more removed lines; see GitHub link above)
+ 
+     function Rb(bb) {
+       const {
+         camera: Lb,
+         translucent: Qb
+       } = bb, Yb = [Lb.position.x, Lb.position.y, Lb.position.z], Vb = bb.translucentSortedFrom;
+       if (null !== Vb && Math.hypot(Yb[0] - Vb[0], Yb[1] - Vb[1], Yb[2] - Vb[2]) < jb) return;
+       bb.translucentSortedFrom = Yb;
+       const Hb = new Float64Array(Qb.count),
+         Sb = new Uint32Array(Qb.count);
+       for (let mb = 0; mb < Qb.count; mb++) {
+         const bb = Qb.Yk[3 * mb] - Yb[0],
+           Lb = Qb.Yk[3 * mb + 1] - Yb[1],
+           Vb = Qb.Yk[3 * mb + 2] - Yb[2];
+         Hb[mb] = bb * bb + Lb * Lb + Vb * Vb, Sb[mb] = mb
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L202-L215` → after: `L618-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L618-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L618-L624) · [Before (L202-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L202-L215)

```diff
-   },
-   56596: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => oF
-     });
-     var KF = IF(40071),
-       sF = IF(40104),
-       AF = IF(43446),
-       uF = IF(40076),
-       iF = IF(40184);
-     class bF {
-       constructor(FF, cF, IF, KF) {
-         this.name = FF, this.worldAxisForNormal = cF, this.worldAxisForFileX = IF, this.worldAxisForFileY = KF
-       }
+ 
+     function db(bb, Lb) {
+       const Qb = (Qb, Yb, Vb) => new Ab.jG(0 === Qb ? bb[0] : Lb[0], 0 === Yb ? bb[1] : Lb[1], 0 === Vb ? bb[2] : Lb[2]),
+         Yb = [];
+       for (const Vb of [0, 1])
+         for (const bb of [0, 1]) Yb.push([Qb(0, Vb, bb), Qb(1, Vb, bb)], [Qb(Vb, 0, bb), Qb(Vb, 1, bb)], [Qb(Vb, bb, 0), Qb(Vb, bb, 1)]);
+       return Yb
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L217-L283` → after: `L626-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L626-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L626-L652) · [Before (L217-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L217-L283)

```diff
-     class oF {
-       static _NearestPow2Floor(FF) {
-         return FF <= 1 ? 1 : 1 << Math.floor(Math.log2(FF))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(FF) {
-         if (!FF.isCube) return null;
-         FF.vN()?.gY().flushFramebuffer();
-         const cF = FF.getSize().width,
-           IF = FF._sphericalPolynomialTargetSize,
-           KF = IF > 0 ? this._NearestPow2Floor(IF) : 0,
-           sF = !FF.noMipmap && !0 === FF._texture?.generateMipMaps,
-           AF = KF > 0 && KF < cF && sF,
-           uF = AF ? Math.max(0, Math.round(Math.log2(cF / KF))) : 0,
-           iF = AF ? Math.max(1, Math.floor(cF / Math.pow(2, uF))) : cF,
-           bF = FF.readPixels(0, uF, void 0, !1),
-           oF = FF.readPixels(1, uF, void 0, !1);
- ... (51 more removed lines; see GitHub link above)
+ 
+     function bL(bb) {
+       return [Math.sin(bb.heading) * Math.cos(bb.pitch), -Math.sin(bb.pitch), Math.cos(bb.heading) * Math.cos(bb.pitch)]
+     }
+ 
+     function LL(bb) {
+       return [Math.cos(bb), 0, -Math.sin(bb)]
+     }
+ 
+     function QL(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: hb,
+         pitch: tb
+       };
+       const Vb = [bb.max[0] - bb.min[0], bb.max[1] - bb.min[1], bb.max[2] - bb.min[2]],
+         Hb = bL(Yb),
+ ... (11 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L285-L289` → after: `L654-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L654-L657) · [Before (L285-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L285-L289)

```diff
-         }
-         if (FF instanceof Float32Array) return uF;
-         const oF = new(0, FF.constructor)(AF);
-         for (let rF = 0; rF < AF; rF++) oF[rF] = uF[rF] + .5 | 0;
-         return oF
+       return {
+         position: SL([bb.min[0] + Vb[0] / 2, bb.min[1] + Vb[1] / 2, bb.min[2] + Vb[2] / 2], rL(Hb, -Ab * Cb)),
+         heading: Yb.heading,
+         pitch: Yb.pitch
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L291-L341` → after: `L659-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L659-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L659-L669) · [Before (L291-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L291-L341)

```diff
-       static ConvertCubeMapToSphericalPolynomial(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const IF = cF > 0 ? this._NearestPow2Floor(cF) : 0;
-         if (IF > 0 && FF.size > IF) {
-           const cF = 5 === FF.format ? 4 : 3,
-             KF = ["right", "left", "up", "down", "front", "back"],
-             sF = {};
-           for (const AF of KF) sF[AF] = this._DownsampleFace(FF[AF], FF.size, IF, cF);
-           FF = {
-             ...FF,
-             ...sF,
-             size: IF
-           }
-         }
-         const KF = new AF.c;
-         let bF = 0;
- ... (35 more removed lines; see GitHub link above)
+     }
+ 
+     function YL(bb, Lb, Qb) {
+       const Yb = HL(bb),
+         Vb = HL(Qb),
+         Hb = SL(bb.position, rL(Lb, -1)),
+         Sb = [0, 1, 2].reduce(((bb, Lb) => SL(bb, rL(Vb[Lb], fL(Hb, Yb[Lb])))), [0, 0, 0]);
+       return {
+         position: SL(Lb, Sb),
+         heading: Qb.heading,
+         pitch: Qb.pitch
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L344-L359` → after: `L672-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L672-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L672-L674) · [Before (L344-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L344-L359)

```diff
-     oF._FileFaces = [new bF("right", new KF.o(1, 0, 0), new KF.o(0, 0, -1), new KF.o(0, -1, 0)), new bF("left", new KF.o(-1, 0, 0), new KF.o(0, 0, 1), new KF.o(0, -1, 0)), new bF("up", new KF.o(0, 1, 0), new KF.o(1, 0, 0), new KF.o(0, 0, 1)), new bF("down", new KF.o(0, -1, 0), ne … [truncated]
-   },
-   56463: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => KF.h,
-       g: () => KF.o
-     });
-     var KF = IF(43507);
-     (0, KF.w)()
-   },
-   40896: (FF, cF, IF) => {
-     function KF() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
-         const cF = 16 * Math.random() | 0;
-         return ("x" === FF ? cF : 3 & cF | 8).toString(16)
-       }))
+ 
+     function VL(bb) {
+       return rL(SL(bb.min, bb.max), .5)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L361-L407` → after: `L676-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L676-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L676-L696) · [Before (L361-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L361-L407)

```diff
-     IF.d(cF, {
-       c: () => KF
-     })
-   },
-   56635: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => AF
-     });
-     var KF = IF(56626),
-       sF = IF(56637);
-     class AF {
-       static ExpandRGBDTexture(FF) {
-         const cF = FF._texture;
-         if (!cF || !FF.isRGBD) return;
-         const sF = cF.gY(),
-           AF = sF.getCaps(),
- ... (31 more removed lines; see GitHub link above)
+ 
+     function HL(bb) {
+       const Lb = bL(bb),
+         Qb = LL(bb.heading);
+       return [Lb, Qb, mL(Lb, Qb)]
+     }
+ 
+     function SL(bb, Lb) {
+       return [bb[0] + Lb[0], bb[1] + Lb[1], bb[2] + Lb[2]]
+     }
+ 
+     function rL(bb, Lb) {
+       return [bb[0] * Lb, bb[1] * Lb, bb[2] * Lb]
+     }
+ 
+     function fL(bb, Lb) {
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L410-L420` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L699) · [Before (L410-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L410-L420)

```diff
-   67016: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       AsyncLoop: () => KF.e,
-       RegisterTools: () => KF.i,
-       Tools: () => KF.l,
-       className: () => KF.n
-     });
-     var KF = IF(43558);
-     (0, KF.i)()
-   },
-   56678: (FF, cF, IF) => {
+   40235: (bb, Lb, Qb) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L422` → after: `L701-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L701-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L701-L712) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L422)

```diff
-       b: () => sF
+       b: () => Yb,
+       d: () => Vb,
+       h: () => Gb,
+       i: () => Xb,
+       l: () => rb,
+       n: () => kb,
+       o: () => wb,
+       q: () => mb,
+       r: () => ib,
+       s: () => Ab,
+       w: () => fb,
+       x: () => Fb
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L424-L452` → after: `L714-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L714-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L714-L720) · [Before (L424-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L424-L452)

```diff
-     class KF {
-       constructor(FF) {
-         this._pendingActions = new Array, this._workerInfos = FF.map((FF => ({
-           workerPromise: Promise.resolve(FF),
-           idle: !0
-         })))
-       }
-       dispose() {
-         for (const FF of this._workerInfos) FF.workerPromise.then((FF => {
-           FF.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(FF) {
-         this._executeOnIdleWorker(FF) || this._pendingActions.push(FF)
-       }
- ... (13 more removed lines; see GitHub link above)
+     const Yb = Math.PI / 2 - .001,
+       Vb = .0066 * Math.PI / 180,
+       Hb = 2 * Math.PI,
+       Sb = 1e-9;
+ 
+     function rb(bb, Lb) {
+       Lb.heading = bb.heading, Lb.pitch = bb.pitch
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L454-L480` → after: `L722-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L722-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L722-L725) · [Before (L454-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L454-L480)

```diff
-     class sF extends KF {
-       constructor(FF, cF) {
-         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sF.DefaultOptions;
-         super([]), this._maxWorkers = FF, this._createWorkerAsync = cF, this._options = IF
-       }
-       push(FF) {
-         if (!this._executeOnIdleWorker(FF))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const cF = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(cF), this._execute(cF, FF)
-           } else this._pendingActions.push(FF)
-       }
-       _execute(FF, cF) {
- ... (11 more removed lines; see GitHub link above)
+ 
+     function fb(bb, Lb) {
+       const Qb = Lb - bb;
+       return Qb - Hb * Math.floor((Qb + Math.PI) / Hb)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L482-L483` → after: `L727-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L727-L729) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L482-L483)

```diff
-     sF.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
+ 
+     function mb(bb, Lb, Qb) {
+       return bb + fb(bb, Lb) * Qb
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L485-L680` → after: `L731-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L731-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L731-L735) · [Before (L485-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L485-L680)

```diff
-   },
-   67046: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       AbstractThreeMfSerializer: () => Ei,
-       BVHExporter: () => Lu,
-       ContentTypeFileName: () => zi,
-       DefaultXmlSerializerFormatOptions: () => mu,
-       DefaultXmlSerializerNumberOptions: () => hu,
-       EXT_lights_area: () => Bs,
-       EXT_mesh_gpu_instancing: () => lK,
-       EXT_texture_avif: () => uu,
-       EXT_texture_webp: () => Iu,
-       GLTF2Export: () => dK,
-       GLTFData: () => oF,
-       GetXmlFieldMeta: () => yu,
-       GetXmlName: () => lu,
- ... (180 more removed lines; see GitHub link above)
+ 
+     function Ab(bb) {
+       if (!Number.isFinite(bb)) return bb;
+       const Lb = bb - Hb * Math.floor(bb / Hb);
+       return Lb < Hb ? Lb : 0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L682-L699` → after: `L737-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L737-L739) · [Before (L682-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L682-L699)

```diff
-     var iF = 0,
-       bF = IF(56463);
-     class oF {
-       constructor() {
-         this.files = {}
-       }
-       get glTFFiles() {
-         return this.files
-       }
-       downloadFiles() {
-         for (const FF in this.files) {
-           const cF = this.files[FF],
-             IF = new Blob([cF], {
-               type: (0, bF.e)(FF)
-             });
-           sF.Tools.Download(IF, FF)
- ... (2 more removed lines; see GitHub link above)
+ 
+     function Fb(bb, Lb) {
+       return bb + fb(bb, Lb)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L701-L14363` → after: `L741-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L741-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L741-L743) · [Before (L701-L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L701-L14363)

```diff
-     var rF = IF(44528),
-       GF = IF(44479),
-       kF = IF(56454),
-       QF = IF(44488),
-       YF = IF(43286),
-       zF = IF(40093),
-       BF = IF(40175),
-       JF = IF(40104);
-     const SF = JF.HighestCommonFactor,
-       VF = {
-         ...JF,
-         TwoPi: 2 * Math.PI,
-         Sign: Math.sign,
-         Log2: Math.log2,
-         HCF: SF
-       };
- ... (13647 more removed lines; see GitHub link above)
+ 
+     function wb(bb) {
+       return bb < .5 ? 4 * bb * bb * bb : 1 - (-2 * bb + 2) ** 3 / 2
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L14367` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L747) · [Before (L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L14367)

```diff
-       return "number" === typeof FF || "boolean" === typeof FF || "bigint" === typeof FF || Nu(FF)
+       return Math.max(-Yb, Math.min(Yb, bb))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L14369-L16059` → after: `L749-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L749-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L749-L752) · [Before (L14369-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L14369-L16059)

```diff
-     class Wu {
-       constructor(FF, cF) {
-         this._ns = new Map, this._prefixCount = 0, this._builder = FF, this._format = Zu(cF), this._nFmt = new ju(this._format)
-       }
-       withNamespace() {
-         for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
-         for (const KF of cF) this._assignNamespace(KF);
-         return this
-       }
-       serialize(FF, cF) {
-         if (!(cF = cF ?? lu(FF))) throw new Error("can not find name for given object");
-         const IF = Ou(cF);
-         IF.ns && this._assignNamespace(IF.ns, "xmlns"), this._gatherNamespaces(FF, new WeakSet);
-         const KF = this._builder.ele(null, IF.name);
-         for (const [sF, AF] of Array.from(this._ns.entries())) KF.att("xmlns", AF, sF);
-         this._writeObjectContent(KF, FF, (new WeakSet).add(FF)), this._builder.end()
- ... (1675 more removed lines; see GitHub link above)
+ 
+     function Gb(bb, Lb, Qb) {
+       const Yb = Math.cos(Lb);
+       return Qb[0] = Yb * Math.sin(bb), Qb[1] = -Math.sin(Lb), Qb[2] = Yb * Math.cos(bb), Qb
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L16061-L16073` → after: `L754-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L754-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L754-L757) · [Before (L16061-L16073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L16061-L16073)

```diff
-     class gi {
-       static async SerializeToMemoryAsync(FF) {
-         const cF = new Array;
-         let IF = 0;
-         for (var KF = arguments.length, sF = new Array(KF > 1 ? KF - 1 : 0), AF = 1; AF < KF; AF++) sF[AF - 1] = arguments[AF];
-         if (await FF.serializeAsync((function(FF, KF, sF) {
-             cF.push(KF), IF += KF.length
-           }), ...sF), !IF) return;
-         const uF = new Uint8Array(IF);
-         let iF = 0;
-         for (const bF of cF) uF.set(bF, iF), iF += bF.length;
-         return uF
-       }
+ 
+     function Tb(bb, Lb, Qb, Yb) {
+       const Vb = Math.sqrt(bb * bb + Qb * Qb);
+       return Vb < Sb && Math.abs(Lb) < Sb || (Vb >= Sb && (Yb.heading = Math.atan2(bb, Qb)), Yb.pitch = Xb(Math.atan2(-Lb, Vb) + 0)), Yb
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L16075-L16091` → after: `L759-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L759-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L759-L761) · [Before (L16075-L16091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L16075-L16091)

```diff
-     class Wi {}
-     Wi.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
-     class vi {
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
-           IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._from = FF, this._to = cF, this._step = IF, this._i = FF
-       }
-       next() {
-         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
-         const FF = this._i;
-         return this._i += this._step, FF
-       }
-       reset() {
-         return this._i = this._from, this
- ... (1 more removed lines; see GitHub link above)
+ 
+     function kb(bb, Lb) {
+       return Tb(bb[0], bb[1], bb[2], Lb)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L16093-L16192` → after: `L763-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L763-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/289.js#L763-L765) · [Before (L16093-L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/289.js#L16093-L16192)

```diff
-     class Fb extends Ei {
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         super({
-           ...Fb.DefaultOptions,
-           ...FF
-         })
-       }
-       toModel(FF) {
-         for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
-         IF = IF.filter((FF => FF instanceof oK.e || FF instanceof QF.b));
-         const sF = new vi,
-           AF = FF,
-           uF = new Map,
-           iF = this.options.exportInstances ? [] : null;
-         for (let bF = 0; bF < IF.length; bF++) {
- ... (84 more removed lines; see GitHub link above)
+ 
+     function ib(bb, Lb, Qb) {
+       return Tb(Lb[0] - bb[0], Lb[1] - bb[1], Lb[2] - bb[2], Qb)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L4)

```diff
-   40093: (FF, cF, IF) => {
+   45091: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L6)

```diff
-       e: () => sF
+       e: () => fb,
+       h: () => rb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8-L15` → after: `L9-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L9-L38) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L8-L15)

```diff
-     var KF = IF(40097);
-     class sF {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
+     var Yb = Qb(39650),
+       Vb = Qb(1477),
+       Hb = Qb(39669),
+       Sb = Qb(1569);
+ 
+     function rb(bb) {
+       return `AchievementDifficulty-${bb}`
+     }
+ 
+     function fb(bb) {
+       let {
+         difficulty: Lb,
+         labelShown: Qb = !0
+       } = bb;
+       const {
+         t: fb
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L19` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L41) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L19)

```diff
-   40085: (FF, cF, IF) => {
+   45109: (bb, Lb, Qb) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L21` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L43) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L21)

```diff
-       b: () => KF
+       c: () => rb
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L23-L33` → after: `L45-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L45-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L45-L84) · [Before (L23-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L23-L33)

```diff
-     class KF {
-       static SetMatrixPrecision(FF) {
-         if (KF.MatrixTrackPrecisionChange = !1, FF && !KF.MatrixUse64Bits && KF.MatrixTrackedMatrices)
-           for (let cF = 0; cF < KF.MatrixTrackedMatrices.length; ++cF) {
-             const FF = KF.MatrixTrackedMatrices[cF],
-               IF = FF._m;
-             FF._m = new Array(16);
-             for (let cF = 0; cF < 16; ++cF) FF._m[cF] = IF[cF]
-           }
-         KF.MatrixUse64Bits = FF, KF.MatrixCurrentType = KF.MatrixUse64Bits ? Array : Float32Array, KF.MatrixTrackedMatrices = null
-       }
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(1477),
+       Sb = Qb(1569);
+ 
+     function rb(bb) {
+       let {
+         value: Lb,
+         target: Qb,
+         compact: Yb = !1
+       } = bb;
+       const {
+         t: rb,
+         selectedLanguage: fb
+       } = (0, Hb.F)(), mb = rb("achievements:progress", {
+         value: Lb.toLocaleString(fb.code),
+ ... (24 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L37` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L87) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L37)

```diff
-   40106: (FF, cF, IF) => {
+   45114: (bb, Lb, Qb) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L39` → after: `L89-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L89-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L89-L118) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L39)

```diff
-       b: () => iF,
+       c: () => mb
+     });
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(1477),
+       Sb = Qb(1729),
+       rb = Qb(39669),
+       fb = Qb(1569);
+ 
+     function mb(bb) {
+       let {
+         rarity: Lb,
+         className: Qb
+       } = bb;
+       const {
+         t: Yb,
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L41` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L120-L122) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L41)

```diff
-       j: () => bF,
+       g: () => rb,
+       h: () => wb,
+       k: () => ib,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L43-L44` → after: `L124-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L124-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L124-L127) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L43-L44)

```diff
-       o: () => AF,
-       r: () => uF
+       n: () => Tb,
+       r: () => mb,
+       s: () => Gb,
+       t: () => Ab
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L46` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L129-L131) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L46)

```diff
-     class KF {}
+     var Yb = Qb(39650),
+       Vb = Qb(45034),
+       Hb = Qb(45078);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L49` → after: `L134-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L134-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L134-L145) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L49)

```diff
-       FF.updateFlag = KF._UpdateFlagSeed++
+       var Lb, Qb;
+       const Yb = bb.filter((bb => null !== bb.unlockedAt)),
+         Vb = null !== (Lb = Yb.at(-1)) && void 0 !== Lb ? Lb : bb[0],
+         Hb = null !== (Qb = bb.slice(null === Vb.unlockedAt ? 0 : bb.indexOf(Vb) + 1).find((bb => null === bb.unlockedAt))) && void 0 !== Qb ? Qb : null,
+         Sb = Yb.filter((bb => bb.toClaim));
+       return {
+         key: bb[0].key,
+         tiers: bb,
+         face: Vb,
+         next: Hb,
+         toClaim: Sb
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L52-L88` → after: `L148-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L148-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L148-L159) · [Before (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L52-L88)

```diff
-     function AF(FF, cF, IF) {
-       let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       const sF = FF.fuF(),
-         AF = cF.fuF(),
-         uF = sF[0],
-         iF = sF[1],
-         bF = sF[2],
-         oF = sF[3],
-         rF = sF[4],
-         GF = sF[5],
-         kF = sF[6],
-         QF = sF[7],
-         YF = sF[8],
-         zF = sF[9],
-         BF = sF[10],
-         JF = sF[11],
- ... (21 more removed lines; see GitHub link above)
+     function rb(bb) {
+       if (0 === bb.toClaim.length) return null;
+       const Lb = bb.toClaim.filter((bb => bb.claimableHere)),
+         Qb = Lb.length > 0 ? Lb : bb.toClaim;
+       let Yb = 0;
+       for (const Vb of Qb) Yb += Vb.xp;
+       return {
+         keys: Lb.map((bb => bb.key)),
+         xp: Yb,
+         rewards: (0, Vb.g)(Qb.map((bb => bb.reward))),
+         here: Lb.length > 0
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L91-L93` → after: `L162-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L162-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L162-L165) · [Before (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L91-L93)

```diff
-     function uF(FF, cF, IF) {
-       let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       AF(FF, cF, IF.fuF(), KF), sF(IF)
+     function fb(bb) {
+       let Lb = null;
+       for (const Qb of bb.toClaim) Qb.claimableHere && (null === Lb || Qb.unlockedAt > Lb) && (Lb = Qb.unlockedAt);
+       return Lb
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L97-L99` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L169-L170) · [Before (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L97-L99)

```diff
-       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const KF = FF.fuF();
-       cF[IF] = KF[0], cF[IF + 1] = KF[1], cF[IF + 2] = KF[2], cF[IF + 3] = KF[3], cF[IF + 4] = KF[4], cF[IF + 5] = KF[5], cF[IF + 6] = KF[6], cF[IF + 7] = KF[7], cF[IF + 8] = KF[8], cF[IF + 9] = KF[9], cF[IF + 10] = KF[10], cF[IF + 11] = KF[11], cF[IF + 12] = KF[12], cF[IF + 13]  … [truncated]
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return Fb((0, Hb.m)(bb, Lb, Qb).filter((bb => !(0, Yb.hb)(bb.definition, Qb) || (0, Hb.o)(bb.definition, Lb, Qb))), (0, Yb.W)(Lb))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L103-L104` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L174) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L103-L104)

```diff
-       const IF = oF(FF, cF.fuF());
-       return IF && sF(cF), IF
+       return (0, Yb.ab)(bb, Lb).length > 0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L108-L162` → after: `L178-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L178-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L178-L269) · [Before (L108-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L108-L162)

```diff
-       const IF = FF.fuF(),
-         KF = IF[0],
-         sF = IF[1],
-         AF = IF[2],
-         uF = IF[3],
-         iF = IF[4],
-         bF = IF[5],
-         oF = IF[6],
-         rF = IF[7],
-         GF = IF[8],
-         kF = IF[9],
-         QF = IF[10],
-         YF = IF[11],
-         zF = IF[12],
-         BF = IF[13],
-         JF = IF[14],
- ... (39 more removed lines; see GitHub link above)
+       const Qb = new Map(bb.map((bb => [bb.id, bb]))),
+         Yb = new Map;
+       for (const Hb of Lb) {
+         const bb = Hb.ids.flatMap((bb => {
+           var Lb;
+           return null !== (Lb = Qb.get(bb)) && void 0 !== Lb ? Lb : []
+         }));
+         for (const Lb of Hb.ids) Yb.set(Lb, bb)
+       }
+       const Vb = [];
+       for (const Hb of bb) {
+         const bb = Yb.get(Hb.id);
+         bb ? bb[0] === Hb && Vb.push(Sb(bb)) : Vb.push(Sb([Hb]))
+       }
+       return Vb
+     }
+ ... (76 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L166` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L272) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L166)

```diff
-   40071: (FF, cF, IF) => {
+   45064: (bb, Lb, Qb) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L168-L174` → after: `L274-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L274-L276) · [Before (L168-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L168-L174)

```diff
-       e: () => zF,
-       h: () => YF,
-       i: () => tF,
-       l: () => JF,
-       n: () => GF,
-       o: () => kF,
-       r: () => QF
+       b: () => Fb,
+       d: () => mb,
+       e: () => Xb
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L176-L487` → after: `L278-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L278-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L278-L294) · [Before (L176-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L176-L487)

```diff
-     var KF = IF(40076),
-       sF = IF(40083),
-       AF = IF(40085),
-       uF = IF(40093),
-       iF = IF(40104),
-       bF = IF(40106),
-       oF = IF(40111);
-     const rF = FF => parseInt(FF.toString().replace(/\W/g, ""));
-     class GF {
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.x = FF, this.y = cF
-       }
-       toString() {
-         return `{X: ${this.x} Y: ${this.y}}`
- ... (296 more removed lines; see GitHub link above)
+     var Yb = Qb(73),
+       Vb = Qb(45032);
+ 
+     function Hb(bb) {
+       let {
+         achRarities: Lb
+       } = bb;
+       return new Map(Object.entries(Lb).map((bb => {
+         let [Lb, {
+           achPercent: Qb,
+           achTier: Yb
+         }] = bb;
+         return [Lb, {
+           percent: Qb,
+           tier: Yb
+         }]
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L489-L579` → after: `L296-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L296-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L296-L309) · [Before (L489-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L489-L579)

```diff
-     GF._V8PerformanceHack = new GF(.5, .5), GF._ZeroReadOnly = GF.Zero();
-     class kF {
-       get x() {
-         return this._x
-       }
-       set x(FF) {
-         this._x = FF, this._isDirty = !0
-       }
-       get y() {
-         return this._y
-       }
-       set y(FF) {
-         this._y = FF, this._isDirty = !0
-       }
-       get z() {
-         return this._z
- ... (75 more removed lines; see GitHub link above)
+     var Sb = Qb(1868),
+       rb = Qb(1403),
+       fb = Qb(23);
+ 
+     function mb() {
+       const [bb, Lb] = (0, Yb.useState)((() => Vb.achievementClientState.getSnapshot()));
+       return (0, Yb.useEffect)((() => (Lb(Vb.achievementClientState.getSnapshot()), Vb.achievementClientState.subscribe((() => {
+         Lb(Vb.achievementClientState.getSnapshot())
+       })))), []), bb
+     }
+     const Ab = new class {
+       constructor(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.fetchRarities = bb, this.now = Lb, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L581-L582` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L311-L312) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L581-L582)

```diff
-       scaleToRef(FF, cF) {
-         return cF._x = this._x * FF, cF._y = this._y * FF, cF._z = this._z * FF, cF._isDirty = !0, cF
+       get() {
+         return this.rarities
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L584-L592` → after: `L314-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L314-L317) · [Before (L584-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L584-L592)

```diff
-       getNormalToRef(FF) {
-         const cF = this.length();
-         let IF = Math.acos(this._y / cF);
-         const KF = Math.atan2(this._z, this._x);
-         IF > Math.PI / 2 ? IF -= Math.PI / 2 : IF += Math.PI / 2;
-         const sF = cF * Math.sin(IF) * Math.cos(KF),
-           AF = cF * Math.cos(IF),
-           uF = cF * Math.sin(IF) * Math.sin(KF);
-         return FF.set(sF, AF, uF), FF
+       subscribe(bb) {
+         return this.listeners.add(bb), () => {
+           this.listeners.delete(bb)
+         }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L594-L605` → after: `L319-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L319-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L319-L327) · [Before (L594-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L594-L605)

```diff
-       applyRotationQuaternionToRef(FF, cF) {
-         const IF = this._x,
-           KF = this._y,
-           sF = this._z,
-           AF = FF._x,
-           uF = FF._y,
-           iF = FF._z,
-           bF = FF._w,
-           oF = 2 * (uF * sF - iF * KF),
-           rF = 2 * (iF * IF - AF * sF),
-           GF = 2 * (AF * KF - uF * IF);
-         return cF._x = IF + bF * oF + uF * GF - iF * rF, cF._y = KF + bF * rF + iF * oF - AF * GF, cF._z = sF + bF * GF + AF * rF - uF * oF, cF._isDirty = !0, cF
+       load() {
+         const bb = this.now();
+         this.mocked || this.fetching || null !== this.fetchedAtMs && bb - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = bb, this.fetchRarities().then((bb => {
+           this.mocked || this.set(Hb(bb))
+         }), (bb => {
+           console.error("Failed to load achievement rarities", bb)
+         })).finally((() => {
+           this.fetching = !1
+         })))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L607-L608` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L329-L330) · [Before (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L607-L608)

```diff
-       applyRotationQuaternionInPlace(FF) {
-         return this.applyRotationQuaternionToRef(FF, this)
+       setMock(bb) {
+         this.mocked = !0, this.set(Hb(bb))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L610-L611` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L332-L334) · [Before (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L610-L611)

```diff
-       applyRotationQuaternion(FF) {
-         return this.applyRotationQuaternionToRef(FF, new kF)
+       set(bb) {
+         this.rarities = bb;
+         for (const Lb of this.listeners) Lb()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L613-L614` → after: `L336-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L336-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L336-L386) · [Before (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L613-L614)

```diff
-       scaleAndAddToRef(FF, cF) {
-         return cF._x += this._x * FF, cF._y += this._y * FF, cF._z += this._z * FF, cF._isDirty = !0, cF
+     }((async () => Sb.c.makeSocialApiRequest("/social/get-achievement-rarity", await rb.userContextManager.getCurrentUserContext())));
+ 
+     function Fb() {
+       const [bb, Lb] = (0, Yb.useState)((() => Ab.get()));
+       return (0, Yb.useEffect)((() => (Ab.load(), Lb(Ab.get()), Ab.subscribe((() => {
+         Lb(Ab.get())
+       })))), []), bb
+     }
+     const wb = (0, Yb.createContext)(null);
+ 
+     function Xb() {
+       const bb = (0, Yb.useContext)(wb),
+         {
+           gameState: Lb
+         } = (0, fb.m)(["gameState"]),
+         {
+ ... (35 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L616-L617` → after: `L388-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L388-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L388-L409) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L616-L617)

```diff
-       projectOnPlane(FF, cF) {
-         return this.projectOnPlaneToRef(FF, cF, new kF)
+     }
+ 
+     function wb(bb) {
+       let {
+         retiresAt: Lb
+       } = bb;
+       return void 0 === Lb ? null : Date.parse(Lb)
+     }
+ 
+     function Xb(bb) {
+       return bb.retiresUnannounced ? null : wb(bb)
+     }
+ 
+     function Gb(bb, Lb) {
+       return (0, Vb.hb)(bb, Lb) ? null : Xb(bb)
+     }
+ ... (6 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L619-L629` → after: `L411-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L411-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L411-L477) · [Before (L619-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L619-L629)

```diff
-       projectOnPlaneToRef(FF, cF, IF) {
-         const KF = FF.normal,
-           sF = FF.d,
-           AF = BF.vY[0];
-         this.subtractToRef(cF, AF), AF.normalize();
-         const uF = kF.Dot(AF, KF);
-         if (Math.abs(uF) < 1e-10) IF.RIF(1 / 0);
-         else {
-           const FF = -(kF.Dot(cF, KF) + sF) / uF,
-             iF = AF.scaleInPlace(FF);
-           cF.addToRef(iF, IF)
+       return Qb
+     }
+ 
+     function kb(bb) {
+       const Lb = Object.values(bb.achievements).map((bb => {
+         var Lb;
+         return null !== (Lb = Xb(bb)) && void 0 !== Lb ? Lb : Number.NaN
+       }));
+       return Lb.length > 0 && !Number.isNaN(Lb[0]) && Lb.every((bb => bb === Lb[0])) ? Lb[0] : null
+     }
+ 
+     function ib(bb) {
+       if (void 0 === bb.retiresAt || bb.retiresUnannounced) return null;
+       const Lb = void 0 === bb.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(bb.addedAt);
+       return Math.max(Lb, Date.parse(bb.retiresAt) - Ab)
+     }
+ ... (51 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L631` → after: `L479-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L479-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L479-L566) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L631)

```diff
-         return IF
+       return (0, Yb.useEffect)((() => {
+         if (Hb === Number.POSITIVE_INFINITY) return;
+         const bb = setTimeout((() => {
+           Qb(Date.now())
+         }), Math.min(fb, Hb - Lb));
+         return () => {
+           clearTimeout(bb)
+         }
+       }), [Lb, Hb]), Lb
+     }
+   },
+   45078: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Xb,
+       f: () => xb,
+       g: () => kb,
+ ... (72 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L633-L634` → after: `L568-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L568-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L568-L593) · [Before (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L633-L634)

```diff
-       equals(FF) {
-         return FF && this._x === FF._x && this._y === FF._y && this._z === FF._z
+     }
+ 
+     function Xb(bb, Lb, Qb) {
+       var Vb, Hb;
+       const mb = (0, Yb.j)();
+       for (const Yb of Lb.achUnlocked) mb[Yb] = 0;
+       return {
+         hasRecord: !0,
+         releasedScopes: Qb,
+         shown: (0, rb.d)(Sb.e, Qb).shown,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: mb,
+         claims: mb,
+         counters: (0, Yb.j)(),
+         xp: null !== (Vb = bb.achXp) && void 0 !== Vb ? Vb : 0,
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L636-L1905` → after: `L595-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L595-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L595-L609) · [Before (L636-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L636-L1905)

```diff
-       equalsWithEpsilon(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF.b;
-         return FF && (0, iF.WithinEpsilon)(this._x, FF._x, cF) && (0, iF.WithinEpsilon)(this._y, FF._y, cF) && (0, iF.WithinEpsilon)(this._z, FF._z, cF)
-       }
-       goF(FF, cF, IF) {
-         return this._x === FF && this._y === cF && this._z === IF
-       }
-       multiplyInPlace(FF) {
-         return this._x *= FF._x, this._y *= FF._y, this._z *= FF._z, this._isDirty = !0, this
-       }
-       multiply(FF) {
-         return this.multiplyByFloats(FF._x, FF._y, FF._z)
-       }
-       multiplyToRef(FF, cF) {
-         return cF._x = this._x * FF._x, cF._y = this._y * FF._y, cF._z = this._z * FF._z, cF._isDirty = !0, cF
-       }
- ... (1254 more removed lines; see GitHub link above)
+     }
+ 
+     function Gb(bb, Lb) {
+       var Qb, Vb, Hb;
+       return null !== (Qb = (0, Yb.b)(null !== (Vb = null === (Hb = bb.otherPlayer) || void 0 === Hb ? void 0 : Hb.secrets) && void 0 !== Vb ? Vb : {}, Lb)) && void 0 !== Qb ? Qb : 0
+     }
+ 
+     function Tb(bb) {
+       const Lb = new Map;
+       for (const {
+           definition: Yb
+         }
+         of bb) {
+         var Qb;
+         if (Yb.hint) Lb.set(Yb.hint, (null !== (Qb = Lb.get(Yb.hint)) && void 0 !== Qb ? Qb : 0) + 1)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1908-L2733` → after: `L613-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L613-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L613-L654) · [Before (L1908-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L1908-L2733)

```diff
-     YF._V8PerformanceHack = new YF(.5, .5, .5, .5);
-     class zF {
-       static get Use64Bits() {
-         return AF.b.MatrixUse64Bits
-       }
-       get m() {
-         return this._m
-       }
-       markAsUpdated() {
-         this.updateFlag = bF.m._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
-       }
-       _updateIdentityStatus(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         this._isIdentity = FF, this._isIdentity3x2 = FF || IF, this._isIdentityDirty = !this._isIdentity && cF, this._isIdentity3x2Dirty = !this._isIdentity3x2 && KF
- ... (810 more removed lines; see GitHub link above)
+ 
+     function kb(bb, Lb) {
+       const Qb = (0, Hb.n)(Lb),
+         Yb = Qb && bb.shown.getAchievementSet(Qb.scope);
+       return Yb && Object.hasOwn(Yb.achievements, Qb.name) ? wb(bb, Yb, Qb.name) : null
+     }
+ 
+     function ib(bb, Lb, Qb) {
+       return !0 === bb.retiresUnannounced && (0, Vb.ab)(Lb, Qb).length > 0
+     }
+ 
+     function ab(bb, Lb) {
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return Object.keys(Lb.achievements).map((Qb => wb(bb, Lb, Qb))).filter((bb => !(0, Vb.hb)(bb.definition, Qb) || null !== bb.unlockedAt))
+     }
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L2744-L2780` → after: `L658-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L658-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L658-L682) · [Before (L2744-L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L2744-L2780)

```diff
-     function tF() {
-       VF || (VF = !0, Object.defineProperties(GF.prototype, {
-         dimension: {
-           value: [2]
-         },
-         rank: {
-           value: 1
-         }
-       }), Object.defineProperties(kF.prototype, {
-         dimension: {
-           value: [3]
-         },
-         rank: {
-           value: 1
-         }
-       }), Object.defineProperties(QF.prototype, {
- ... (21 more removed lines; see GitHub link above)
+     function Nb(bb) {
+       return null === bb.progress ? 0 : bb.progress.value / bb.progress.target
+     }
+ 
+     function sb(bb) {
+       return null === bb.unlockedAt && !bb.hidden && !(0, Vb.hb)(bb.definition) && null !== bb.progress && bb.progress.value > 0
+     }
+ 
+     function xb(bb, Lb) {
+       return Nb(Lb) - Nb(bb) || bb.xp - Lb.xp
+     }
+     const zb = [
+       [10, "X"],
+       [9, "IX"],
+       [5, "V"],
+       [4, "IV"],
+ ... (9 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L2783` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L685) · [Before (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L2783)

```diff
-   40097: (FF, cF, IF) => {
+   40351: (bb, Lb, Qb) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L2785` → after: `L687-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L687-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L687-L689) · [Before (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L2785)

```diff
-       c: () => uF
+       d: () => Vb,
+       h: () => Yb,
+       l: () => rb
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L2787-L2810` → after: `L691-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L691-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L691-L696) · [Before (L2787-L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L2787-L2810)

```diff
-     const KF = "undefined" !== typeof WeakRef;
-     class sF {
-       constructor(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           IF = arguments.length > 2 ? arguments[2] : void 0,
-           KF = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(FF, cF, IF, KF)
-       }
-       initialize(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           IF = arguments.length > 2 ? arguments[2] : void 0,
-           KF = arguments.length > 3 ? arguments[3] : void 0;
-         return this.mask = FF, this.skipNextObservers = cF, this.target = IF, this.currentTarget = KF, this
-       }
-     }
-     class AF {
- ... (8 more removed lines; see GitHub link above)
+     const Yb = "Plugin|Achievements",
+       Vb = 8,
+       Hb = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+ 
+     function Sb(bb) {
+       return "object" === typeof bb && null !== bb && !Array.isArray(bb)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L2812-L2916` → after: `L698-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L698-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L698-L700) · [Before (L2812-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L2812-L2916)

```diff
-     class uF {
-       static FromPromise(FF, cF) {
-         const IF = new uF;
-         return FF.then((FF => {
-           IF.notifyObservers(FF)
-         })).catch((FF => {
-           if (!cF) throw FF;
-           cF.notifyObservers(FF)
-         })), IF
-       }
-       get observers() {
-         return this._observers
-       }
-       constructor(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.notifyIfTriggered = cF, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new sF(0), FF && (this._onObserverAdded = FF)
- ... (89 more removed lines; see GitHub link above)
+ 
+     function rb(bb) {
+       return Sb(bb) && Hb.includes(bb.achKind) ? bb : (console.warn("Ignored a malformed achievements message"), null)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L2918` → after: `L702-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L702-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/290.js#L702-L703) · [Before (L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/290.js#L2918)

```diff
-   }
+   },
+   45118: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L4)

```diff
-   40184: (FF, cF, IF) => {
+   40455: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L6-L9` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L6-L7) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L6-L9)

```diff
-       d: () => GF,
-       e: () => kF,
-       h: () => zF,
-       j: () => QF
+       c: () => sb,
+       d: () => Nb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L11-L18` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L9-L26) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L11-L18)

```diff
-     var KF = IF(40083),
-       sF = IF(40076),
-       AF = IF(40104),
-       uF = IF(40111);
- 
-     function iF(FF) {
-       return Math.pow(FF, sF.j)
-     }
+     var Yb = Qb(3572),
+       Vb = Qb(1804),
+       Hb = Qb(73),
+       Sb = Qb(8465),
+       rb = Qb(3533),
+       fb = Qb(1577),
+       mb = Qb(2415),
+       Ab = Qb(2367),
+       Fb = Qb(1811),
+       wb = Qb(1477),
+       Xb = Qb(40458),
+       Gb = Qb(1385),
+       Tb = Qb.n(Gb),
+       kb = Qb(1664),
+       ib = Qb(1729),
+       ab = Qb(1551),
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L20-L22` → after: `L28-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L28-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L28-L31) · [Before (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L20-L22)

```diff
-     function bF(FF) {
-       return FF <= .04045 ? .0773993808 * FF : Math.pow(.947867299 * (FF + .055), 2.4)
-     }
+     function sb() {
+       const {
+         t: bb
+       } = (0, wb.F)(), [Lb, Qb] = (0, Hb.useState)(!1), [Gb, sb] = (0, Hb.useState)(null), [zb, Pb] = (0, Hb.useState)(1), [gb, Jb] = (0, Hb.useState)(!1), [eb, Kb] = (0, Hb.useState)(!1), pb = (0, Hb.useRef)(0), Mb = (0, Hb.useRef)(!1), ob = (0, Hb.useRef)(!1), jb = (0, Hb.useRe … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L24-L26` → after: `L33-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L33-L36) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L24-L26)

```diff
-     function oF(FF) {
-       return Math.pow(FF, sF.f)
-     }
+       function Eb() {
+         const bb = null !== Gb && void 0 !== Gb ? Gb : "Rested Speed";
+         mb.gameBridge.send("wakeUp", eb ? bb : null), Ib.current = null, Qb(!1), sb(null), Pb(1), Jb(!1), Kb(!1)
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L28-L30` → after: `L38-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L38-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L38-L187) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L28-L30)

```diff
-     function rF(FF) {
-       return FF <= .0031308 ? 12.92 * FF : 1.055 * Math.pow(FF, .41666) - .055
-     }
+       function Ob() {
+         return !gb && (Eb(), !0)
+       }
+       return (0, Vb.d)("PlayerPhysicsTypeUpdate", (bb => {
+         bb !== Ib.current && (Ib.current = bb, bb === Sb.p.SLEEPING ? (ob.current || (pb.current = mb.gameBridge.lookup("cameraZoom", null), ob.current = !0), Mb.current = !0, mb.gameBridge.send("setCameraZoom", 3), Qb(!0), Pb(function() {
+           for (const bb of mb.gameBridge.lookup("blocksStandingOn", null)) {
+             if (Xb.c.leafBeds.includes(bb)) return console.log(`Found leaf bed: ${bb}`), 1;
+             if (Xb.c.woolBeds.includes(bb)) return console.log(`Found woold bed: ${bb}`), 2;
+             if (Xb.c.strongBeds.includes(bb)) return console.log(`Found strong bed ${bb}`), 3
+           }
+           return 1
+         }())) : (ob.current = !1, Qb(!1), sb(null), Pb(1)))
+       })), (0, Hb.useEffect)((() => () => {
+         (0, fb.y)(Nb)
+       }), []), (0, Hb.useEffect)((() => {
+         Lb ? (0, fb.A)(Nb) : ((0, fb.y)(Nb), Mb.current && (mb.gameBridge.send("setCameraZoom", pb.current), Mb.current = !1))
+ ... (134 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L33-L188` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L190) · [Before (L33-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L33-L188)

```diff
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.r = FF, this.g = cF, this.b = IF
-       }
-       toString() {
-         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
-       }
-       getClassName() {
-         return "Color3"
-       }
-       getHashCode() {
-         let FF = 255 * this.r | 0;
-         return FF = 397 * FF ^ 255 * this.g, FF = 397 * FF ^ 255 * this.b, FF
-       }
-       toArray(FF) {
- ... (140 more removed lines; see GitHub link above)
+         this.lostAtMs = null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L190-L191` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L192-L193) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L190-L191)

```diff
-       RIF(FF) {
-         return this.r = this.g = this.b = FF, this
+       update(bb, Lb) {
+         return bb ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Lb, Lb - this.lostAtMs >= 250)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L193-L324` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L195-L196) · [Before (L193-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L193-L324)

```diff
-       toHexString() {
-         const FF = Math.round(255 * this.r),
-           cF = Math.round(255 * this.g),
-           IF = Math.round(255 * this.b);
-         return "#" + (0, AF.ToHex)(FF) + (0, AF.ToHex)(cF) + (0, AF.ToHex)(IF)
-       }
-       fromHexString(FF) {
-         return "#" !== FF.substring(0, 1) || 7 !== FF.length || (this.r = parseInt(FF.substring(1, 3), 16) / 255, this.g = parseInt(FF.substring(3, 5), 16) / 255, this.b = parseInt(FF.substring(5, 7), 16) / 255), this
-       }
-       toHSV() {
-         return this.toHSVToRef(new GF)
-       }
-       toHSVToRef(FF) {
-         const cF = this.r,
-           IF = this.g,
-           KF = this.b,
- ... (116 more removed lines; see GitHub link above)
+       reset() {
+         this.lostAtMs = null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L329-L560` → after: `L200-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L200-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L200-L286) · [Before (L329-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L329-L560)

```diff
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-         this.r = FF, this.g = cF, this.b = IF, this.a = KF
-       }
-       fuF() {
-         return [this.r, this.g, this.b, this.a]
-       }
-       toArray(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return FF[cF] = this.r, FF[cF + 1] = this.g, FF[cF + 2] = this.b, FF[cF + 3] = this.a, this
-       }
-       JG(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
- ... (216 more removed lines; see GitHub link above)
+       constructor(bb, Lb) {
+         this.press = bb, this.release = Lb, this.downAtMs = null, this.token = null, this.latched = !1
+       }
+       update(bb, Lb, Qb, Yb) {
+         if (bb && null === this.downAtMs) return this.downAtMs = Qb, this.latched = Yb, void(this.token = this.press(Yb));
+         null !== this.downAtMs && (this.latched ? bb && this.end() : !Lb && Qb - this.downAtMs >= 40 && this.end())
+       }
+       isLatched() {
+         return null !== this.downAtMs && this.latched
+       }
+       unlatch() {
+         this.latched = !1
+       }
+       cancel() {
+         null !== this.downAtMs && this.end()
+       }
+ ... (71 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L564-L578` → after: `L289-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L289-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L289-L329) · [Before (L564-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L564-L578)

```diff
-         return FF
-       }
-     }
-     kF._V8PerformanceHack = new kF(.5, .5, .5, .5);
-     class QF {}
-     QF.Color3 = (0, KF.b)(3, GF.Black), QF.Color4 = (0, KF.b)(3, (() => new kF(0, 0, 0, 0)));
-     let YF = !1;
- 
-     function zF() {
-       YF || (YF = !0, Object.defineProperties(GF.prototype, {
-         dimension: {
-           value: [3]
-         },
-         rank: {
-           value: 1
+       };
+     var Mb = Qb(10383);
+     var ob = Qb(44751),
+       jb = Qb(10935),
+       Ib = Qb(3852),
+       Eb = Qb(10420),
+       Ob = Qb(11029);
+     var Bb = Qb(44742),
+       hb = Qb(11034),
+       tb = Qb(44763),
+       Cb = Qb(11014),
+       qb = Qb(10938),
+       ub = Qb(10941),
+       cb = Qb(10948);
+     class yb {
+       constructor(bb) {
+ ... (25 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L580-L585` → after: `L331-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L331-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L331-L512) · [Before (L580-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L580-L585)

```diff
-       }), Object.defineProperties(kF.prototype, {
-         dimension: {
-           value: [4]
-         },
-         rank: {
-           value: 1
+       }), (bb => {
+         let {
+           bodies: Lb,
+           press: Yb
+         } = bb;
+         Qb(Lb, Yb)
+       })),
+       vb = {
+         running: !1,
+         latchedAtMs: -1 / 0
+       },
+       Rb = bb => {
+         const Lb = {
+           x: 0,
+           y: 0,
+           magnitude: 0,
+ ... (166 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L587-L588` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L514) · [Before (L587-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L587-L588)

```diff
-       }), (0, uF.i)("BABYLON.Color3", GF), (0, uF.i)("BABYLON.Color4", kF))
-     }
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L590` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L516) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L590)

```diff
-   40076: (FF, cF, IF) => {
+   44751: (bb, Lb, Qb) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L593-L594` → after: `L519-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L519-L520) · [Before (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L593-L594)

```diff
-       f: () => KF,
-       j: () => sF
+       e: () => kb,
+       g: () => Xb
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L596-L599` → after: `L522-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L522-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L522-L547) · [Before (L596-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L596-L599)

```diff
-     const KF = 1 / 2.2,
-       sF = 2.2;
-     Math.sqrt(5);
-     let AF = .001
+     var Yb = Qb(1577),
+       Vb = Qb(5713),
+       Hb = Qb(10976),
+       Sb = Qb(40455),
+       rb = Qb(2159),
+       fb = Qb(1469),
+       mb = Qb(10431),
+       Ab = Qb(10907),
+       Fb = Qb(11005);
+     const wb = {
+         emoteWheel: Hb.g,
+         quickChatWheel: Ab.d,
+         actionWheel: Fb.k
+       },
+       Xb = Object.keys(wb),
+       Gb = "dead",
+ ... (10 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L601-L748` → after: `L549-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L549-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L549-L658) · [Before (L601-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L601-L748)

```diff
-   40104: (FF, cF, IF) => {
-     function KF(FF) {
-       return parseInt(FF.toString().replace(/\W/g, ""))
-     }
- 
-     function sF(FF, cF) {
-       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(FF - cF) <= IF
-     }
- 
-     function AF(FF, cF, IF) {
-       let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
-       return FF < cF - KF || FF > IF + KF
-     }
- 
-     function uF(FF, cF) {
- ... (132 more removed lines; see GitHub link above)
+   44742: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Vb,
+       g: () => fb,
+       i: () => rb,
+       m: () => Ab,
+       n: () => Sb,
+       p: () => Hb,
+       r: () => mb,
+       v: () => Fb
+     });
+     var Yb = Qb(10385);
+     class Vb {
+       constructor() {
+         this.fullTiltSinceMs = null
+       }
+ ... (94 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L750-L759` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L660) · [Before (L750-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L750-L759)

```diff
-   40083: (FF, cF, IF) => {
-     function KF(FF, cF) {
-       const IF = [];
-       for (let KF = 0; KF < FF; ++KF) IF.push(cF());
-       return IF
-     }
- 
-     function sF(FF, cF) {
-       return KF(FF, cF)
-     }
+   44763: (bb, Lb, Qb) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L762-L763` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L663) · [Before (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L762-L763)

```diff
-       c: () => sF,
-       d: () => uF
+       e: () => Yb
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L765-L780` → after: `L665-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L665-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L665-L702) · [Before (L765-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L765-L780)

```diff
-     const AF = ["push", "splice", "pop", "shift", "unshift"];
- 
-     function uF(FF, cF) {
-       const IF = AF.map((IF => function(FF, cF, IF) {
-         const KF = FF[cF];
-         if ("function" !== typeof KF) return null;
-         const sF = function() {
-           const KF = FF.length,
-             AF = sF.previous.apply(FF, arguments);
-           return IF(cF, KF), AF
-         };
-         return KF.next = sF, sF.previous = KF, FF[cF] = sF, () => {
-           const IF = sF.previous;
-           if (!IF) return;
-           const KF = sF.next;
-           KF ? (IF.next = KF, KF.previous = IF) : (IF.next = void 0, FF[cF] = IF), sF.next = void 0, sF.previous = void 0
+     const Yb = bb => {
+       let {
+         mode: Lb,
+         sneakHeld: Qb,
+         sneakPressed: Yb,
+         sneakTogglePressed: Vb,
+         descending: Hb,
+         canCrouch: Sb,
+         toggled: rb
+       } = bb;
+       return Sb ? Hb ? {
+         crouchHeld: Qb,
+         toggled: !1
+       } : "hold" === Lb ? {
+         crouchHeld: Qb,
+         toggled: Vb ? !rb : rb
+ ... (22 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L788` → after: `L707-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L707-L710) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L788)

```diff
-   40111: (FF, cF, IF) => {
+   44738: (bb, Lb, Qb) => {
+     Qb(11034)
+   },
+   44740: (bb, Lb, Qb) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L790-L791` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L712) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L790-L791)

```diff
-       e: () => AF,
-       i: () => sF
+       e: () => lb
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L793-L801` → after: `L714-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L714-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/291.js#L714-L801) · [Before (L793-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/291.js#L793-L801)

```diff
-     const KF = {};
- 
-     function sF(FF, cF) {
-       KF[FF] = cF
-     }
- 
-     function AF(FF) {
-       return KF[FF]
-     }
+     var Yb = Qb(30),
+       Vb = Qb(10976),
+       Hb = Qb(10987),
+       Sb = Qb(10394),
+       rb = Qb(10423),
+       fb = Qb(10404),
+       mb = Qb(44742),
+       Ab = Qb(44751),
+       Fb = Qb(10431),
+       wb = Qb(10385),
+       Xb = Qb(10907),
+       Gb = Qb(11005);
+     const Tb = [{
+         isOpen: Vb.k,
+         openButton: () => (0, Sb.h)("emoteWheel"),
+         aim: bb => {
+ ... (72 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L6` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L10) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L6)

```diff
-   40093: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => sF
+   43966: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       getBlockFaces: () => wb,
+       getIngameIconUrl: () => Tb,
+       getItemIconUrl: () => Gb,
+       getItemTextureUrl: () => Xb,
+       getParticleTextureUrl: () => kb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L8-L11` → after: `L12-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L12-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/292.js#L12-L30) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/292.js#L8-L11)

```diff
-     var KF = IF(40097);
-     class sF {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+     var Yb = Qb(6028),
+       Vb = Qb(40555),
+       Hb = Qb(11503),
+       Sb = Qb(5234);
+     const rb = new Set,
+       fb = new Set;
+     let mb = null;
+ 
+     function Ab(bb) {
+       rb.has(bb) || (rb.add(bb), fb.add(bb), mb ??= setTimeout((() => {
+         console.warn(`Docs gallery: no default texture for ${fb.size} names`, [...fb]), fb.clear(), mb = null
+       }), 1e3))
+     }
+ 
+     function Fb(bb, Lb) {
+       try {
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L13-L14` → after: `L32-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L32-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/292.js#L32-L71) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/292.js#L13-L14)

```diff
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
+     }
+ 
+     function wb(bb) {
+       var Lb, Qb;
+       const Hb = Vb.n[bb];
+       if (!Hb || Hb.itemTexture || !Hb.textureInfo) return null;
+       const {
+         textureInfo: rb,
+         texturePerSide: fb
+       } = Hb, mb = bb => {
+         return "string" === typeof(Lb = fb && Array.isArray(rb) ? rb[fb[bb]] : rb) ? Fb(Lb, Sb.h.BLOCK) : Lb && "object" === typeof Lb && "animTextures" in Lb ? Fb((0, Yb.k)(Lb), Sb.h.BLOCK) : null;
+         var Lb
+       }, Ab = mb(2);
+       return Ab ? {
+         top: Ab,
+         left: null !== (Lb = mb(4)) && void 0 !== Lb ? Lb : Ab,
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L19-L144` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/292.js#L75) · [Before (L19-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/292.js#L19-L144)

```diff
-   41713: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => AF
-     });
-     var KF = IF(41720);
-     const sF = (FF, cF, IF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : IF && "object" === typeof FF ? {
-       ...FF
-     } : null : FF.clone(cF) : null;
-     class AF {
-       static DeepCopy(FF, cF, IF, AF) {
-         let uF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const iF = function(FF) {
-           const cF = [];
-           do {
-             const IF = Object.getOwnPropertyNames(FF);
-             for (const FF of IF) - 1 === cF.indexOf(FF) && cF.push(FF)
- ... (110 more removed lines; see GitHub link above)
+   40584: (bb, Lb, Qb) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L148-L154` → after: `L79-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L79-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/292.js#L79-L235) · [Before (L148-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/292.js#L148-L154)

```diff
-     const KF = "undefined" !== typeof WeakRef;
-     class sF {
-       constructor(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           IF = arguments.length > 2 ? arguments[2] : void 0,
-           KF = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(FF, cF, IF, KF)
+     const Yb = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+ ... (141 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L72` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/293.js#L4) · [Before (L4-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/293.js#L4-L72)

```diff
-   40135: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => iF,
-       g: () => uF,
-       i: () => sF
-     });
-     const KF = 1024,
-       sF = 16,
-       AF = 36e4;
-     class uF {
-       constructor(FF) {
-         this.boneCount = FF, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * FF), this.position = new Float64Array(3 * FF), this.scale = new Float64Array(3 * FF).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let FF = 0; FF < this.boneCount; FF++)
-           if (0 !== this.touched[FF])
- ... (53 more removed lines; see GitHub link above)
+   40630: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L75-L101` → after: `L7-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L7-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/293.js#L7-L207) · [Before (L75-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/293.js#L75-L101)

```diff
-       d: () => iF
-     });
-     var KF = IF(40123),
-       sF = IF(450),
-       AF = IF(2240),
-       uF = IF(40135);
- 
-     function iF(FF) {
-       if ("iF" in FF) return eF.createAnimationScript(FF);
-       return new rF(FF).createAnimationScript()
-     }
- 
-     function bF(FF, cF, IF, sF) {
-       const AF = FF.iF <= 0 ? 1 : cF + IF * Math.max(0, sF) / FF.iF;
-       return FF.bF === KF.l.LoopOnLastFrame ? AF % 1 : FF.bF === KF.l.NoLoop && AF >= 1 ? null : Math.min(1, AF)
-     }
- ... (11 more removed lines; see GitHub link above)
+       f: () => Yb,
+       i: () => Vb
+     });
+     const Yb = 1 / 2.2,
+       Vb = 2.2;
+     Math.sqrt(5);
+     let Hb = .001
+   },
+   40659: (bb, Lb, Qb) => {
+     function Yb(bb) {
+       return parseInt(bb.toString().replace(/\W/g, ""))
+     }
+ 
+     function Vb(bb, Lb) {
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(bb - Lb) <= Qb
+ ... (185 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L104-L372` → after: `L213-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/293.js#L213-L215) · [Before (L104-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/293.js#L104-L372)

```diff
-       createLoopMode(FF) {
-         switch (FF) {
-           case !1:
-             return KF.l.NoLoop;
-           case !0:
-             return KF.l.LoopOnLastFrame;
-           case "hold-on-last-frame":
-             return KF.l.HoldOnLastFrame
-         }
-         throw new Error(`Invalid loop mode schema: ${FF}`)
-       }
-       createNodeSkeletonAnimationScript(FF) {
-         if (null === FF) return null;
-         const cF = {};
-         for (const IF in FF) {
-           const KF = FF[IF];
- ... (253 more removed lines; see GitHub link above)
+     }
+   },
+   40674: (bb, Lb, Qb) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L375-L390` → after: `L218-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L218-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/293.js#L218-L228) · [Before (L375-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/293.js#L375-L390)

```diff
-       e: () => AF,
-       h: () => KF,
-       l: () => sF
-     });
-     let KF = function(FF) {
-         return FF[FF.Linear = 0] = "Linear", FF[FF.CatmullRomSpline = 1] = "CatmullRomSpline", FF
-       }({}),
-       sF = function(FF) {
-         return FF[FF.NoLoop = 0] = "NoLoop", FF[FF.LoopOnLastFrame = 1] = "LoopOnLastFrame", FF[FF.HoldOnLastFrame = 2] = "HoldOnLastFrame", FF
-       }({}),
-       AF = function(FF) {
-         return FF[FF.Movement = 0] = "Movement", FF[FF.Action = 1] = "Action", FF[FF.Emote = 2] = "Emote", FF[FF.Custom = 3] = "Custom", FF
-       }({}),
-       uF = function(FF) {
-         return FF[FF.Start = 0] = "Start", FF[FF.Stop = 1] = "Stop", FF
-       }({})
+       e: () => Vb
+     });
+     const Yb = {};
+ 
+     function Vb(bb, Lb) {
+       Yb[bb] = Lb
+     }
+ 
+     function Hb(bb) {
+       return Yb[bb]
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 1. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/294.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/294.js#L2)

```diff
- export const ids = [294];
+ export const ids = [294, 301];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L5-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L5-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/294.js#L5-L1607) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/294.js#L4)

```diff
-   40175: (FF, cF, IF) => {
+   41869: bb => {
+     bb.exports = function(bb) {
+       return null != bb && null != bb.constructor && "function" === typeof bb.constructor.isBuffer && bb.constructor.isBuffer(bb)
+     }
+   },
+   41848: (bb, Lb, Qb) => {
+     var Yb = Qb(41856),
+       Vb = Qb(41865),
+       Hb = Qb(41869);
+     Qb.g.__TYPEDARRAY_POOL || (Qb.g.__TYPEDARRAY_POOL = {
+       UINT8: Vb([32, 0]),
+       UINT16: Vb([32, 0]),
+       UINT32: Vb([32, 0]),
+       INT8: Vb([32, 0]),
+       INT16: Vb([32, 0]),
+       INT32: Vb([32, 0]),
+ ... (1587 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L6` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/294.js#L1609) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/294.js#L6)

```diff
-       Color3: () => KF.d,
+       Color3: () => Yb.c,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L9` → after: `L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/294.js#L1612) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/294.js#L9)

```diff
-     var KF = IF(40184);
+     var Yb = Qb(40749);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [295];
+ export const ids = [295, 301, 305];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L7)

```diff
-   67043: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       DEVTOOLS_SHADERS: () => AF,
-       registerDevtoolsShader: () => uF
+   44437: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb,
+       e: () => rb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L9-L15` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L9-L24) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L9-L15)

```diff
-     var KF = IF(43316),
-       sF = IF(40205);
-     const AF = {
-       devtoolsNormal: function(FF) {
-         return {
-           vertex: `\n\t\t\t${(0,sF.h)(FF,"position","vec3")}\n\t\t\t${(0,sF.h)(FF,"normal","vec3")}\n\t\t\t${(0,sF.Bb)(FF,"worldViewProjection","mat4")}\n\t\t\t${(0,sF.Bb)(FF,"world","mat4")}\n\t\t\t${(0,sF.Eb)(FF,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,sF.Hb)(FF,`\n\t\t\t\t${ … [truncated]
-           fragment: `\n\t\t\t${(0,sF.Eb)(FF,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,sF.R)(FF,`\n\t\t\t\t\n\t\t\t\t${(0,sF.G)(FF,"vec3","normalColor",`abs(${(0,sF.S)(FF,"vNormal")})`)}\n\t\t\t\t${(0,sF.P)(FF)} = ${(0,sF.r)(FF,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+     var Yb = Qb(42366),
+       Vb = Qb(44202),
+       Hb = Qb(44413),
+       Sb = {};
+     class rb {
+       constructor(bb) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = bb, this.checkInputs = () => {}
+       }
+       add(bb) {
+         const Lb = bb.getSimpleName();
+         this.attached[Lb] ? Yb.d.Warn("camera input of type " + Lb + " already exists on camera") : (this.attached[Lb] = bb, bb.camera = this.camera, bb.checkInputs && (this.checkInputs = this._addCheckInputs(bb.checkInputs.bind(bb))), this.attachedToElement && bb.attachControl(t … [truncated]
+       }
+       remove(bb) {
+         for (const Lb in this.attached) {
+           const Qb = this.attached[Lb];
+           if (Qb === bb) return Qb.detachControl(), Qb.camera = null, delete this.attached[Lb], void this.rebuildInputCheck()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L17-L21` → after: `L26-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L26-L30) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L17-L21)

```diff
-       },
-       devtoolsWhite: function(FF) {
-         return {
-           vertex: `\n\t\t\t${(0,sF.h)(FF,"position","vec3")}\n\t\t\t${(0,sF.Bb)(FF,"worldViewProjection","mat4")}\n\n\t\t\t${(0,sF.Hb)(FF,`\n\t\t\t\t${(0,sF.p)(FF)} = ${(0,sF.Db)(FF,"worldViewProjection")} * ${(0,sF.r)(FF,"vec4",(0,sF.Ib)(FF,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
-           fragment: `\n\t\t\t${(0,sF.R)(FF,`\n\t\t\t\t${(0,sF.P)(FF)} = ${(0,sF.r)(FF,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
+       }
+       removeByType(bb) {
+         for (const Lb in this.attached) {
+           const Qb = this.attached[Lb];
+           Qb.getClassName() === bb && (Qb.detachControl(), Qb.camera = null, delete this.attached[Lb], this.rebuildInputCheck())
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L23-L27` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L32-L36) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L23-L27)

```diff
-       },
-       devtoolsDepth: function(FF) {
-         return {
-           vertex: `\n\t\t\t${(0,sF.h)(FF,"position","vec3")}\n\t\t\t${(0,sF.Bb)(FF,"worldViewProjection","mat4")}\n\t\t\t${(0,sF.Bb)(FF,"world","mat4")}\n\t\t\t${(0,sF.Bb)(FF,"cameraPosition","vec3")}\n\t\t\t${(0,sF.Eb)(FF,"vDepth","float","mediump")}\n\n\t\t\t${(0,sF.Hb)(FF,`\n\ … [truncated]
-           fragment: `\n\t\t\t${(0,sF.Eb)(FF,"vDepth","float","mediump")}\n\t\t\t${(0,sF.Bb)(FF,"maxDepth","float")}\n\t\t\t${(0,sF.Bb)(FF,"minDepth","float")}\n\n\t\t\t${(0,sF.R)(FF,`\n\t\t\t\t\n\t\t\t\t${(0,sF.G)(FF,"float","normalizedDepth",`clamp((${(0,sF.S)(FF,"vDepth")} - ${ … [truncated]
+       }
+       _addCheckInputs(bb) {
+         const Lb = this.checkInputs;
+         return () => {
+           Lb(), bb()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L30-L37` → after: `L39-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L39-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L39-L93) · [Before (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L30-L37)

```diff
-     };
- 
-     function uF(FF, cF) {
-       const {
-         vertex: IF,
-         fragment: sF
-       } = AF[FF](cF), uF = KF.e.GetShadersStore(cF);
-       uF[`${FF}VertexShader`] = IF, uF[`${FF}FragmentShader`] = sF
+       attachInput(bb) {
+         this.attachedToElement && bb.attachControl(this.noPreventDefault)
+       }
+       attachElement() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           bb = !Hb.d.ForceAttachControlToAlwaysPreventDefault && bb, this.attachedToElement = !0, this.noPreventDefault = bb;
+           for (const Lb in this.attached) this.attached[Lb].attachControl(bb)
+         }
+       }
+       detachElement() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const Lb in this.attached) this.attached[Lb].detachControl(), bb && (this.attached[Lb].camera = null);
+         this.attachedToElement = !1
+       }
+       rebuildInputCheck() {
+ ... (39 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L40` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L96) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L40)

```diff
-   40205: (FF, cF, IF) => {
+   44442: (bb, Lb, Qb) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L42-L78` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L98) · [Before (L42-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L42-L78)

```diff
-       $: () => PF,
-       B: () => QF,
-       Bb: () => JF,
-       D: () => GF,
-       Db: () => xF,
-       Eb: () => BF,
-       G: () => rF,
-       Hb: () => VF,
-       Ib: () => DF,
-       K: () => MF,
-       L: () => qF,
-       Lb: () => LF,
-       O: () => AF,
-       P: () => dF,
-       Q: () => TF,
-       R: () => tF,
- ... (21 more removed lines; see GitHub link above)
+       e: () => Yb.b
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L80-L128` → after: `L100-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L100-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L100-L194) · [Before (L80-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L80-L128)

```diff
-     const KF = {
-       GLSL: 0,
-       WGSL: 1
-     };
- 
-     function sF(FF) {
-       return FF === KF.WGSL
-     }
- 
-     function AF(FF, cF, IF) {
-       return sF(FF) ? IF : cF
-     }
-     const uF = new Map([
-       ["int", "i32"],
-       ["float", "f32"],
-       ["vec2", "vec2f"],
- ... (33 more removed lines; see GitHub link above)
+     var Yb = Qb(44444);
+     (0, Yb.e)()
+   },
+   44444: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Ab,
+       e: () => wb
+     });
+     var Yb = Qb(44185),
+       Vb = Qb(44189),
+       Hb = Qb(40628),
+       Sb = Qb(40749),
+       rb = Qb(44450),
+       fb = Qb(44415),
+       mb = Qb(40674);
+     let Ab = (() => {
+ ... (79 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L130-L133` → after: `L196-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L196-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L196-L214) · [Before (L130-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L130-L133)

```diff
- 
-     function QF(FF, cF, IF, KF, AF) {
-       if (sF(FF)) {
-         return `fn ${IF}(${KF.map((cF=>`${cF.name}: ${iF(FF,cF.type)}`)).join(", ")}) -> ${iF(FF,cF)} {${AF}}`
+   },
+   40741: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       Color3: () => Yb.c,
+       c: () => Yb.e
+     });
+     var Yb = Qb(40749);
+     (0, Yb.h)()
+   },
+   41345: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Vb
+     });
+     var Yb = Qb(41349);
+     class Vb {
+       static GetPlanes(bb) {
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L135-L168` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L216-L218) · [Before (L135-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L135-L168)

```diff
-       return `${cF} ${IF}(${KF.map((FF=>`${FF.type} ${FF.name}`)).join(", ")}) {${AF}}`
-     }
- 
-     function YF(FF, cF) {
-       return !cF || sF(FF) ? "" : `${cF} `
-     }
- 
-     function zF(FF, cF, IF, KF) {
-       return sF(FF) ? `attribute ${cF}: ${iF(FF,IF)};` : `attribute ${YF(FF,KF)}${IF} ${cF};`
-     }
- 
-     function BF(FF, cF, IF, KF) {
-       return sF(FF) ? `varying ${cF}: ${iF(FF,IF)};` : `varying ${YF(FF,KF)}${IF} ${cF};`
-     }
- 
-     function JF(FF, cF, IF) {
- ... (18 more removed lines; see GitHub link above)
+       static GetNearPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[2], Lb.normal.y = Qb[7] + Qb[6], Lb.normal.z = Qb[11] + Qb[10], Lb.d = Qb[15] + Qb[14], Lb.normalize()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L170-L179` → after: `L220-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L220-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L220-L222) · [Before (L170-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L170-L179)

```diff
-       return `uniform highp ${"2dArray"===IF?"sampler2DArray":"sampler2D"} ${cF};`
-     }
- 
-     function pF(FF, cF, IF) {
-       return sF(FF) ? `textureSample(${cF}, ${cF}Sampler, ${IF})` : `texture2D(${cF}, ${IF})`
-     }
- 
-     function fF(FF, cF, IF, KF, AF) {
-       if (sF(FF)) {
-         return `${AF?"textureSampleLevel":"textureSample"}(${cF}, ${cF}Sampler, ${IF}, ${oF(FF,`round(${KF})`)}${AF?`, ${AF}`:""})`
+       static GetFarPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[2], Lb.normal.y = Qb[7] - Qb[6], Lb.normal.z = Qb[11] - Qb[10], Lb.d = Qb[15] - Qb[14], Lb.normalize()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L181-L193` → after: `L224-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L224-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L224-L246) · [Before (L181-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L181-L193)

```diff
-       const uF = bF(FF, "vec3", IF, KF);
-       return AF ? `textureLod(${cF}, ${uF}, ${AF})` : `texture(${cF}, ${uF})`
-     }
- 
-     function MF(FF) {
-       return sF(FF) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
-     }
- 
-     function eF(FF) {
-       return sF(FF) ? {
-         "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
-       } : {
-         "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
+       static GetLeftPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[0], Lb.normal.y = Qb[7] + Qb[4], Lb.normal.z = Qb[11] + Qb[8], Lb.d = Qb[15] + Qb[12], Lb.normalize()
+       }
+       static GetRightPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[0], Lb.normal.y = Qb[7] - Qb[4], Lb.normal.z = Qb[11] - Qb[8], Lb.d = Qb[15] - Qb[12], Lb.normalize()
+       }
+       static GetTopPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[1], Lb.normal.y = Qb[7] - Qb[5], Lb.normal.z = Qb[11] - Qb[9], Lb.d = Qb[15] - Qb[13], Lb.normalize()
+       }
+       static GetBottomPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[1], Lb.normal.y = Qb[7] + Qb[5], Lb.normal.z = Qb[11] + Qb[9], Lb.d = Qb[15] + Qb[13], Lb.normalize()
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L196-L210` → after: `L249-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L249-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L249-L331) · [Before (L196-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L196-L210)

```diff
- 
-     function DF(FF, cF) {
-       return sF(FF) ? `vertexInputs.${cF}` : cF
-     }
- 
-     function LF(FF, cF) {
-       return sF(FF) ? `vertexOutputs.${cF}` : cF
-     }
- 
-     function CF(FF, cF) {
-       return sF(FF) ? `fragmentInputs.${cF}` : cF
-     }
- 
-     function xF(FF, cF) {
-       return sF(FF) ? `uniforms.${cF}` : cF
+   },
+   41349: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Vb
+     });
+     var Yb = Qb(40628);
+     class Vb {
+       constructor(bb, Lb, Qb, Vb) {
+         this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
+       }
+       hrb() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new Vb(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+ ... (67 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L212-L214` → after: `L333-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L333-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L333-L364) · [Before (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L212-L214)

```diff
- 
-     function aF(FF, cF, IF) {
-       return sF(FF) ? `frame.${cF}` : IF
+     Vb._TmpMatrix = Yb.c.Identity()
+   },
+   40620: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       Matrix: () => Yb.c,
+       Quaternion: () => Yb.d,
+       RegisterMathVector: () => Yb.g,
+       TmpVectors: () => Yb.h,
+       Vector2: () => Yb.i,
+       jG: () => Yb.l,
+       Vector4: () => Yb.m
+     });
+     var Yb = Qb(40628);
+     (0, Yb.g)()
+   },
+   41678: (bb, Lb, Qb) => {
+ ... (16 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L218` → after: `L378-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L378-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L378-L427) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L218)

```diff
-       return sF(FF) ? "scene.vEyePosition" : "vEyePosition"
+       let Lb = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
+       const Qb = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
+         Hb = [],
+         fb = bb.width || bb.size || 1,
+         mb = bb.height || bb.size || 1,
+         Ab = bb.depth || bb.size || 1,
+         Fb = bb.wrap || !1;
+       let wb = void 0 === bb.topBaseAt ? 1 : bb.topBaseAt,
+         Xb = void 0 === bb.bottomBaseAt ? 0 : bb.bottomBaseAt;
+       wb = (wb + 4) % 4, Xb = (Xb + 4) % 4;
+       let Gb = [2, 0, 3, 1][wb],
+         Tb = [2, 0, 1, 3][Xb],
+         kb = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
+       if (Fb) {
+         Lb = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], kb = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
+         let bb = [
+ ... (34 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L222-L223` → after: `L431-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L431-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L431-L455) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L222-L223)

```diff
-       return sF(FF) ? "mesh.visibility" : "visibility"
-     }
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Yb = new Hb.b(bb, Qb);
+       Lb.sideOrientation = Hb.b._GetDefaultSideOrientation(Lb.sideOrientation), Yb._originalBuilderSideOrientation = Lb.sideOrientation;
+       return fb(Lb).applyToMesh(Yb, Lb.updatable), Yb
+     }
+     let Ab = !1;
+     Ab || (Ab = !0, Sb.c.CreateBox = fb, Hb.b.CreateBox = function(bb, Lb) {
+       return mb(bb, {
+         size: Lb,
+         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
+         updatable: arguments.length > 3 ? arguments[3] : void 0
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     })
+   },
+   44650: (bb, Lb, Qb) => {
+ ... (9 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L226` → after: `L458-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L458-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L458-L486) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L226)

```diff
-       return sF(FF) ? "fragmentInputs.position" : "gl_FragCoord"
+       const Lb = [],
+         Qb = [],
+         Yb = bb.lines,
+         Vb = bb.colors,
+         Sb = [];
+       let rb = 0;
+       for (let Hb = 0; Hb < Yb.length; Hb++) {
+         const bb = Yb[Hb];
+         for (let Yb = 0; Yb < bb.length; Yb++) {
+           const {
+             x: fb,
+             y: mb,
+             z: Ab
+           } = bb[Yb];
+           if (Qb.push(fb, mb, Ab), Vb) {
+             const bb = Vb[Hb],
+ ... (13 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L230` → after: `L490-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L490-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L490-L507) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L230)

```diff
-       return sF(FF) ? "fragmentOutputs.color" : "gl_FragColor"
+       const Lb = bb.dashSize || 3,
+         Qb = bb.gapSize || 1,
+         Vb = bb.dashNb || 200,
+         Sb = bb.points,
+         rb = [],
+         fb = [],
+         mb = Yb.l.Zero();
+       let Ab, Fb, wb, Xb = 0,
+         Gb = 0;
+       for (wb = 0; wb < Sb.length - 1; wb++) Sb[wb + 1].subtractToRef(Sb[wb], mb), Xb += mb.length();
+       const Tb = Xb / Vb,
+         kb = Lb * Tb / (Lb + Qb);
+       for (wb = 0; wb < Sb.length - 1; wb++) {
+         Sb[wb + 1].subtractToRef(Sb[wb], mb), Ab = Math.floor(mb.length() / Tb), mb.normalize();
+         for (let bb = 0; bb < Ab; bb++) Fb = Tb * bb, rb.push(Sb[wb].x + Fb * mb.x, Sb[wb].y + Fb * mb.y, Sb[wb].z + Fb * mb.z), rb.push(Sb[wb].x + (Fb + kb) * mb.x, Sb[wb].y + (Fb + kb) * mb.y, Sb[wb].z + (Fb + kb) * mb.z), fb.push(Gb, Gb + 1), Gb += 2
+       }
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L234` → after: `L511-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L511-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L511-L529) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L234)

```diff
-       return sF(FF) ? `dpdx(${cF})` : `dFdx(${cF})`
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Yb = Lb.instance,
+         Vb = Lb.lines,
+         Hb = Lb.colors;
+       if (Yb) {
+         const bb = Yb.getVerticesData(rb.j.PositionKind);
+         let Lb, Qb;
+         Hb && (Lb = Yb.getVerticesData(rb.j.ColorKind));
+         let Sb = 0,
+           fb = 0;
+         for (let Yb = 0; Yb < Vb.length; Yb++) {
+           const rb = Vb[Yb];
+           for (let Vb = 0; Vb < rb.length; Vb++) bb[Sb] = rb[Vb].x, bb[Sb + 1] = rb[Vb].y, bb[Sb + 2] = rb[Vb].z, Hb && Lb && (Qb = Hb[Yb], Lb[fb] = Qb[Vb].r, Lb[fb + 1] = Qb[Vb].g, Lb[fb + 2] = Qb[Vb].b, Lb[fb + 3] = Qb[Vb].a, fb += 4), Sb += 3
+         }
+         return Yb.updateVerticesData(rb.j.PositionKind, bb, !1, !1), Hb && Lb && Yb.updateVerticesData(rb.j.ColorKind, Lb, !1, !1), Yb.refreshBoundingInfo(), Yb
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L238` → after: `L533-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L533-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L533-L542) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L238)

```diff
-       return sF(FF) ? `dpdy(${cF})` : `dFdy(${cF})`
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Yb = Lb.colors ? [Lb.colors] : null;
+       return Fb(bb, {
+         lines: [Lb.points],
+         updatable: Lb.updatable,
+         instance: Lb.instance,
+         colors: Yb,
+         useVertexAlpha: Lb.useVertexAlpha,
+         material: Lb.material
+       }, Qb)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L242-L250` → after: `L546-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L546-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L546-L691) · [Before (L242-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L242-L250)

```diff
-       return sF(FF) ? `inverseSqrt(${cF})` : `inversesqrt(${cF})`
-     }
- 
-     function HF(FF, cF, IF, KF) {
-       return sF(FF) ? `select(${KF}, ${IF}, ${cF})` : `((${cF}) ? (${IF}) : (${KF}))`
-     }
- 
-     function OF(FF, cF, IF) {
-       return sF(FF) ? `((${cF}) - (${IF}) * floor((${cF}) / (${IF})))` : `mod(${cF}, ${IF})`
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Hb = Lb.points,
+         rb = Lb.instance,
+         mb = Lb.gapSize || 1,
+         Fb = Lb.dashSize || 3;
+       if (rb) {
+         const bb = bb => {
+           const Lb = Yb.l.Zero(),
+             Qb = bb.length / 6;
+           let Vb, Sb, fb, mb, Ab = 0,
+             Fb = 0;
+           for (fb = 0; fb < Hb.length - 1; fb++) Hb[fb + 1].subtractToRef(Hb[fb], Lb), Ab += Lb.length();
+           const wb = Ab / Qb,
+             Xb = rb._creationDataStorage.dashSize,
+             Gb = Xb * wb / (Xb + rb._creationDataStorage.gapSize);
+           for (fb = 0; fb < Hb.length - 1; fb++)
+ ... (130 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L252-L254` → after: `L693-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L693-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L693-L700) · [Before (L252-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L252-L254)

```diff
- 
-     function UF(FF, cF, IF) {
-       return sF(FF) ? `${cF} = vec4f(${IF}, ${cF}.a);` : `${cF}.rgb = ${IF};`
+     wb.ForceGLSL = !1;
+     class Xb extends fb.e {
+       constructor(bb, Lb) {
+         super(bb, Lb), this.intersectionThreshold = Lb.intersectionThreshold
+       }
+       getClassName() {
+         return "InstancedLinesMesh"
+       }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L257-L258` → after: `L704-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L704-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L704-L748) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L257-L258)

```diff
-     function hF(FF, cF, IF) {
-       return sF(FF) ? `${cF} = vec4f(${cF}.rgb * (${IF}), ${cF}.a);` : `${cF}.rgb *= ${IF};`
+     function Tb() {
+       Gb || (Gb = !0, rb.b._LinesMeshParser = (bb, Lb) => wb.Parse(bb, Lb))
+     }(Yb = wb.prototype).enableEdgesRendering ?? (Yb.enableEdgesRendering = (0, Fb.e)("LinesMesh", "enableEdgesRendering")), (Vb = Xb.prototype).enableEdgesRendering ?? (Vb.enableEdgesRendering = (0, Fb.e)("InstancedLinesMesh", "enableEdgesRendering"))
+   },
+   42357: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Hb
+     });
+     var Yb = Qb(42366);
+     const Vb = (bb, Lb, Qb) => bb ? bb.getClassName && "Mesh" === bb.getClassName() ? null : !bb.getClassName || "SubMesh" !== bb.getClassName() && "PhysicsBody" !== bb.getClassName() ? bb.clone ? bb.clone() : Array.isArray(bb) ? bb.slice() : Qb && "object" === typeof bb ? {
+       ...bb
+     } : null : bb.clone(Lb) : null;
+     class Hb {
+       static DeepCopy(bb, Lb, Qb, Hb) {
+         let Sb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const rb = function(bb) {
+ ... (29 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L260-L262` → after: `L750-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L750-L756) · [Before (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L260-L262)

```diff
- 
-     function mF(FF, cF, IF) {
-       return sF(FF) ? `${cF} = vec4f(${IF}, ${cF}.w);` : `${cF}.xyz = ${IF};`
+   },
+   41507: (bb, Lb, Qb) => {
+     function Yb() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
+         const Lb = 16 * Math.random() | 0;
+         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
+       }))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L265` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L762) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L265)

```diff
-   43316: (FF, cF, IF) => {
+   42366: (bb, Lb, Qb) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L267` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L764) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L267)

```diff
-       e: () => KF
+       d: () => Yb
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L270-L271` → after: `L767-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L767-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L767-L782) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L270-L271)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? KF.ShadersRepository : KF.ShadersRepositoryWGSL
+       static _CheckLimit(bb, Lb) {
+         let Qb = Yb._LogLimitOutputs[bb];
+         return Qb ? Qb.current++ : (Qb = {
+           limit: Lb,
+           current: 1
+         }, Yb._LogLimitOutputs[bb] = Qb), Qb.current <= Qb.limit
+       }
+       static _GenerateLimitMessage(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const Qb = Yb._LogLimitOutputs[bb];
+         if (!Qb || !Yb.MessageLimitReached) return;
+         const Vb = this._Levels[Lb];
+         Qb.current === Qb.limit && Yb[Vb.name](Yb.MessageLimitReached.replace(/%LIMIT%/g, "" + Qb.limit).replace(/%TYPE%/g, Vb.name ?? ""))
+       }
+       static _AddLogEntry(bb) {
+         Yb._LogCache = bb + Yb._LogCache, Yb.OnNewCacheEntry && Yb.OnNewCacheEntry(bb)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L273-L274` → after: `L784-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L784-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L784-L787) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L273-L274)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? KF.ShadersStore : KF.ShadersStoreWGSL
+       static _FormatMessage(bb) {
+         const Lb = bb => bb < 10 ? "0" + bb : "" + bb,
+           Qb = new Date;
+         return "[" + Lb(Qb.getHours()) + ":" + Lb(Qb.getMinutes()) + ":" + Lb(Qb.getSeconds()) + "]: " + bb
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L276-L277` → after: `L789-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L789-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L789-L816) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L276-L277)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? KF.IncludesShadersStore : KF.IncludesShadersStoreWGSL
+       static _LogDisabled(bb, Lb) {}
+       static _LogEnabled() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           Lb = arguments.length > 1 ? arguments[1] : void 0,
+           Qb = arguments.length > 2 ? arguments[2] : void 0;
+         const Vb = Array.isArray(Lb) ? Lb[0] : Lb;
+         if (void 0 !== Qb && !Yb._CheckLimit(Vb, Qb)) return;
+         const Hb = Yb._FormatMessage(Vb),
+           Sb = this._Levels[bb],
+           rb = Array.isArray(Lb) ? Lb.slice(1) : [];
+         Sb.logFunc && Sb.logFunc("BJS - " + Hb, ...rb);
+         const fb = `<div style='color:${Sb.color}'>${Hb}</div><br>`;
+         Yb._AddLogEntry(fb), Yb._GenerateLimitMessage(Vb, bb)
+       }
+       static get LogCache() {
+         return Yb._LogCache
+ ... (12 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L280` → after: `L819-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L819-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/295.js#L819-L838) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/295.js#L280)

```diff
-     KF.ShadersRepository = "src/Shaders/", KF.ShadersStore = {}, KF.IncludesShadersStore = {}, KF.ShadersRepositoryWGSL = "src/ShadersWGSL/", KF.ShadersStoreWGSL = {}, KF.IncludesShadersStoreWGSL = {}
+     Yb.NoneLogLevel = 0, Yb.MessageLogLevel = 1, Yb.WarningLogLevel = 2, Yb.ErrorLogLevel = 4, Yb.AllLogLevel = 7, Yb.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Yb._LogCache = "", Yb._LogLimitOutputs = {}, Yb._Levels =  … [truncated]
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
+     }], Yb.errorsCount = 0, Yb.Log = Yb._LogEnabled.bind(Yb, Yb.MessageLogLevel), Yb.Warn = Yb._LogEnabled.bind(Yb, Yb.WarningLogLevel), Yb.Error = Yb._LogEnabled.bind(Yb, Yb.ErrorLogLevel)
+   },
+   44275: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/296.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/296.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L2)

```diff
- export const ids = [296];
+ export const ids = [296, 301];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L4)

```diff
-   44424: (FF, cF, IF) => {
+   57452: (bb, Lb, Qb) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L6)

```diff
-       noaDevTools: () => GF
+       e: () => Sb
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L8-L12` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L8-L10) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L8-L12)

```diff
-     var KF = IF(40450),
-       sF = IF(40434),
-       AF = IF(2707),
-       uF = IF(2029),
-       iF = IF(44229);
+     var Yb = Qb(57397),
+       Vb = Qb(44180);
+     let Hb = !1;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L14-L26` → after: `L12-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L12-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L12-L23) · [Before (L14-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L14-L26)

```diff
-     function bF(FF) {
-       const {
-         UG: cF
-       } = FF, IF = cF.engine, KF = {
-         width: IF.getRenderWidth(),
-         height: IF.getRenderHeight()
-       };
-       return {
-         canvas: IF.getRenderingCanvas(),
-         maxTextureSize: IF.getCaps().maxTextureSize,
-         yG: () => !FF.hG,
-         resize: (FF, cF) => {
-           IF.setSize(FF, cF)
+     function Sb() {
+       Hb || (Hb = !0, Vb.e.prototype._sphericalPolynomialTargetSize = 0, Vb.e.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(Vb.e.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Yb.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+               this._texture._sphericalPolynomial = bb, this._texture._sphericalPolynomialComputed = !0
+             }))), null
+           }
+           return null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L28-L29` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L25-L26) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L28-L29)

```diff
-         restoreSize: () => {
-           IF.setSize(KF.width, KF.height), cF.resize()
+         set: function(bb) {
+           this._texture && (this._texture._sphericalPolynomial = bb)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L31-L228` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L28-L29) · [Before (L31-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L31-L228)

```diff
-         onFrameDrawn: IF => {
-           const KF = () => {
-             cF.YL && IF()
-           };
-           return FF.on("afterRender", KF), () => {
-             FF.off("afterRender", KF)
-           }
-         }
-       }
-     }
-     var oF = IF(36289);
- 
-     function rF(FF, cF) {
-       let {
-         width: oF,
-         height: rF,
- ... (182 more removed lines; see GitHub link above)
+         enumerable: !0,
+         configurable: !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L231-L233` → after: `L32-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L32-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L32-L50) · [Before (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L231-L233)

```diff
-     const GF = new class {
-       constructor() {
-         this.tools = oF.ALL_DEV_TOOLS
+   },
+   40741: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       Color3: () => Yb.c,
+       c: () => Yb.e
+     });
+     var Yb = Qb(40749);
+     (0, Yb.h)()
+   },
+   41345: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Vb
+     });
+     var Yb = Qb(41349);
+     class Vb {
+       static GetPlanes(bb) {
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L235-L236` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L52-L54) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L235-L236)

```diff
-       downloadScene(FF, cF) {
-         return rF(FF, cF)
+       static GetNearPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[2], Lb.normal.y = Qb[7] + Qb[6], Lb.normal.z = Qb[11] + Qb[10], Lb.d = Qb[15] + Qb[14], Lb.normalize()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L238-L242` → after: `L56-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L56-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L56-L74) · [Before (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L238-L242)

```diff
-       async setAmbientLightIntensity(FF) {
-         const {
-           Color3: cF
-         } = await Promise.all([IF.e(291), IF.e(294)]).then((() => IF(40175)));
-         (0, AF.h)().UG.vN().ambientColor = cF.FromArray([FF, FF, FF])
+       static GetFarPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[2], Lb.normal.y = Qb[7] - Qb[6], Lb.normal.z = Qb[11] - Qb[10], Lb.d = Qb[15] - Qb[14], Lb.normalize()
+       }
+       static GetLeftPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[0], Lb.normal.y = Qb[7] + Qb[4], Lb.normal.z = Qb[11] + Qb[8], Lb.d = Qb[15] + Qb[12], Lb.normalize()
+       }
+       static GetRightPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[0], Lb.normal.y = Qb[7] - Qb[4], Lb.normal.z = Qb[11] - Qb[8], Lb.d = Qb[15] - Qb[12], Lb.normalize()
+       }
+       static GetTopPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[1], Lb.normal.y = Qb[7] - Qb[5], Lb.normal.z = Qb[11] - Qb[9], Lb.d = Qb[15] - Qb[13], Lb.normalize()
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L244-L247` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L76-L77) · [Before (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L244-L247)

```diff
-       capturePhoto(FF, cF, IF) {
-         return function(FF, cF, IF, KF) {
-           return (0, iF.e)(bF(FF), cF, IF, KF)
-         }((0, AF.h)(), FF, cF, IF)
+       static GetPlanesToRef(bb, Lb) {
+         Vb.GetNearPlaneToRef(bb, Lb[0]), Vb.GetFarPlaneToRef(bb, Lb[1]), Vb.GetLeftPlaneToRef(bb, Lb[2]), Vb.GetRightPlaneToRef(bb, Lb[3]), Vb.GetTopPlaneToRef(bb, Lb[4]), Vb.GetBottomPlaneToRef(bb, Lb[5])
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L249-L250` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L79-L82) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L249-L250)

```diff
-       snapshotNextFrame() {
-         return (0, iF.i)(bF((0, AF.h)()))
+       static IsPointInFrustum(bb, Lb) {
+         for (let Qb = 0; Qb < 6; Qb++)
+           if (Lb[Qb].dotCoordinate(bb) < 0) return !1;
+         return !0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L254` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L86) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L254)

```diff
-   44229: (FF, cF, IF) => {
+   41349: (bb, Lb, Qb) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L256-L258` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L88) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L256-L258)

```diff
-       e: () => iF,
-       g: () => oF,
-       i: () => bF
+       e: () => Vb
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L260-L334` → after: `L90-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L90-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L90-L140) · [Before (L260-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L260-L334)

```diff
-     var KF = IF(2044);
-     const sF = 33177600,
-       AF = 3e4;
-     let uF = !1;
- 
-     function iF(FF, cF, IF) {
-       let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const {
-         scale: iF = 1,
-         type: bF = "image/png",
-         quality: oF
-       } = KF;
-       return FF.yG() ? uF ? Promise.reject(new Error("A screenshot is already being taken")) : (uF = !0, new Promise(((KF, rF) => {
-         let GF, kF = 2,
-           QF = null;
-         const YF = () => {
- ... (59 more removed lines; see GitHub link above)
+     var Yb = Qb(40628);
+     class Vb {
+       constructor(bb, Lb, Qb, Vb) {
+         this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
+       }
+       hrb() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new Vb(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+       getClassName() {
+         return "Plane"
+       }
+       getHashCode() {
+         let bb = this.normal.getHashCode();
+ ... (35 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L336-L349` → after: `L142-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L142-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L142-L166) · [Before (L336-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L336-L349)

```diff
-         const sF = FF.onFrameDrawn((() => {
-           sF(), clearTimeout(KF), createImageBitmap(FF.canvas).then(cF, IF)
-         }));
-         KF = setTimeout((() => {
-           sF(), IF(new Error("No frame was drawn to take"))
-         }), AF)
-       })) : Promise.reject(new Error("No game is drawing"))
-     }
-     async function oF(FF, cF, IF) {
-       try {
-         const sF = await iF(FF, cF, IF);
-         (0, KF.d)(sF.blob, `bloxd-screenshot-${sF.width}x${sF.height}-${Date.now()}.png`)
-       } catch (sF) {
-         console.error("Error taking screenshot:", sF)
+         return Xb = 0 !== wb ? 1 / wb : 0, this.normal.x = mb * Xb, this.normal.y = Ab * Xb, this.normal.z = Fb * Xb, this.d = -(this.normal.x * bb.x + this.normal.y * bb.y + this.normal.z * bb.z), this
+       }
+       isFrontFacingTo(bb, Lb) {
+         return Yb.l.Dot(this.normal, bb) <= Lb
+       }
+       signedDistanceTo(bb) {
+         return Yb.l.Dot(bb, this.normal) + this.d
+       }
+       static FromArray(bb) {
+         return new Vb(bb[0], bb[1], bb[2], bb[3])
+       }
+       static FromPoints(bb, Lb, Qb) {
+         const Yb = new Vb(0, 0, 0, 0);
+         return Yb.copyFromPoints(bb, Lb, Qb), Yb
+       }
+       static FromPositionAndNormal(bb, Lb) {
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L353` → after: `L171-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L171-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L171-L184) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L353)

```diff
-   40450: (FF, cF, IF) => {
+   40620: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       Matrix: () => Yb.c,
+       Quaternion: () => Yb.d,
+       RegisterMathVector: () => Yb.g,
+       TmpVectors: () => Yb.h,
+       Vector2: () => Yb.i,
+       jG: () => Yb.l,
+       Vector4: () => Yb.m
+     });
+     var Yb = Qb(40628);
+     (0, Yb.g)()
+   },
+   41678: (bb, Lb, Qb) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L355-L357` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L186) · [Before (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L355-L357)

```diff
-       d: () => oF,
-       h: () => iF,
-       j: () => uF
+       e: () => Yb
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L391-L392` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L189-L190) · [Before (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L391-L392)

```diff
-       constructor(FF, cF) {
-         this.qG = FF, this.engine = cF, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
+       constructor(bb, Lb, Qb, Yb) {
+         this.x = bb, this.y = Lb, this.width = Qb, this.height = Yb
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L394-L436` → after: `L192-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L192-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L192-L199) · [Before (L394-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L394-L436)

```diff
-       apply(FF, cF) {
-         if (!cF) return;
-         const IF = cF.getProjectionMatrix().m,
-           uF = 0 === AF && 0 === IF[15],
-           iF = cF.globalPosition,
-           {
-             engine: oF
-           } = this,
-           rF = uF ? (0, sF.c)(IF, oF.getRenderWidth(), oF.getRenderHeight()) : 0;
-         iF.x === this.eyeX && iF.y === this.eyeY && iF.z === this.eyeZ && rF === this.focalPx && uF === this.culling || (this.epoch++, this.eyeX = iF.x, this.eyeY = iF.y, this.eyeZ = iF.z, this.focalPx = rF, this.culling = uF);
-         const {
-           epoch: GF,
-           range: kF
-         } = this, QF = this.qG / 2, YF = QF * Math.sqrt(3), zF = FF.data, BF = FF.length;
-         let JF = 0;
-         for (let AF = 0; AF < BF; AF++) {
- ... (27 more removed lines; see GitHub link above)
+       toGlobal(bb, Lb) {
+         return new Yb(this.x * bb, this.y * Lb, this.width * bb, this.height * Lb)
+       }
+       toGlobalToRef(bb, Lb, Qb) {
+         return Qb.x = this.x * bb, Qb.y = this.y * Lb, Qb.width = this.width * bb, Qb.height = this.height * Lb, this
+       }
+       clone() {
+         return new Yb(this.x, this.y, this.width, this.height)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L440` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L203) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L440)

```diff
-   40434: (FF, cF, IF) => {
+   57397: (bb, Lb, Qb) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L442-L443` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L205) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L442-L443)

```diff
-       c: () => bF,
-       d: () => iF
+       b: () => mb
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L445-L455` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L207-L215) · [Before (L445-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L445-L455)

```diff
-     const KF = new WeakSet;
-     let sF = 0;
-     const AF = new Set;
- 
-     function uF(FF, cF) {
-       FF._data = cF
-     }
- 
-     function iF(FF) {
-       var cF, IF;
-       (null !== (cF = null === (IF = FF.getBuffer()) || void 0 === IF ? void 0 : IF.capacity) && void 0 !== cF ? cF : 0) > 0 && (KF.add(FF), 0 === sF ? uF(FF, null) : AF.add(FF))
+     var Yb = Qb(40628),
+       Vb = Qb(40659),
+       Hb = Qb(44178),
+       Sb = Qb(40630),
+       rb = Qb(40749);
+     class fb {
+       constructor(bb, Lb, Qb, Yb) {
+         this.name = bb, this.worldAxisForNormal = Lb, this.worldAxisForFileX = Qb, this.worldAxisForFileY = Yb
+       }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L457-L467` → after: `L217-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L217-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L217-L282) · [Before (L457-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L457-L467)

```diff
- 
-     function bF(FF) {
-       sF++;
-       for (const IF of function(FF) {
-           const cF = new Set;
-           for (const sF of FF) {
-             const FF = sF.geometry;
-             for (const sF of Object.values(null !== (IF = null === FF || void 0 === FF ? void 0 : FF.getVertexBuffers()) && void 0 !== IF ? IF : {})) {
-               var IF;
-               const FF = sF.getWrapperBuffer();
-               KF.has(FF) && cF.add(FF)
+     class mb {
+       static _NearestPow2Floor(bb) {
+         return bb <= 1 ? 1 : 1 << Math.floor(Math.log2(bb))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(bb) {
+         if (!bb.isCube) return null;
+         bb.N_()?.MG().flushFramebuffer();
+         const Lb = bb.getSize().width,
+           Qb = bb._sphericalPolynomialTargetSize,
+           Yb = Qb > 0 ? this._NearestPow2Floor(Qb) : 0,
+           Vb = !bb.noMipmap && !0 === bb._texture?.generateMipMaps,
+           Hb = Yb > 0 && Yb < Lb && Vb,
+           Sb = Hb ? Math.max(0, Math.round(Math.log2(Lb / Yb))) : 0,
+           rb = Hb ? Math.max(1, Math.floor(Lb / Math.pow(2, Sb))) : Lb,
+           fb = bb.readPixels(0, Sb, void 0, !1),
+           mb = bb.readPixels(1, Sb, void 0, !1);
+ ... (50 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L480-L487` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L344) · [Before (L480-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L480-L487)

```diff
- 
-     function oF(FF) {
-       const cF = FF.getBuffer();
-       if (!cF || !(cF.capacity > 0)) return;
-       const IF = FF._engine,
-         KF = new Uint8Array(cF.capacity);
-       IF.bindArrayBuffer(cF), IF._gl.getBufferSubData(IF._gl.ARRAY_BUFFER, 0, KF), IF._resetVertexBufferBinding(), uF(FF, KF)
-     }
+     mb._FileFaces = [new fb("right", new Yb.l(1, 0, 0), new Yb.l(0, 0, -1), new Yb.l(0, -1, 0)), new fb("left", new Yb.l(-1, 0, 0), new Yb.l(0, 0, 1), new Yb.l(0, -1, 0)), new fb("up", new Yb.l(0, 1, 0), new Yb.l(1, 0, 0), new Yb.l(0, 0, 1)), new fb("down", new Yb.l(0, -1, 0), ne … [truncated]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L489` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L346) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L489)

```diff
-   40443: (FF, cF, IF) => {
+   57268: (bb, Lb, Qb) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L491-L497` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L348-L349) · [Before (L491-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L491-L497)

```diff
-       c: () => uF,
-       e: () => AF,
-       g: () => bF,
-       k: () => KF,
-       l: () => iF,
-       m: () => sF,
-       n: () => oF
+       c: () => Yb.f,
+       e: () => Yb.n
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L499-L513` → after: `L351-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L351-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L351-L359) · [Before (L499-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L499-L513)

```diff
-     const KF = 6,
-       sF = [0, 2, 4, 1, 3, 5, 0, 2],
-       AF = 6,
-       uF = [1, 0, 3, 2, 5, 4];
-     for (let rF = AF; rF < sF.length; rF++)
-       if (sF[rF] !== sF[rF - AF]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
-     const iF = sF.length + 1,
-       bF = (() => {
-         const FF = [];
-         for (let cF = 0; cF < AF; cF++) FF[sF[cF]] = cF;
-         return FF
-       })();
- 
-     function oF(FF) {
-       return !!FF && FF.backFaceCulling && (0 === FF.transparencyMode || 1 === FF.transparencyMode)
+     var Yb = Qb(44226);
+     (0, Yb.p)()
+   },
+   41507: (bb, Lb, Qb) => {
+     function Yb() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
+         const Lb = 16 * Math.random() | 0;
+         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
+       }))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L516` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L365) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L516)

```diff
-   40456: (FF, cF, IF) => {
+   57424: (bb, Lb, Qb) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L518-L522` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L367) · [Before (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L518-L522)

```diff
-       c: () => iF,
-       d: () => bF,
-       e: () => rF,
-       f: () => oF,
-       h: () => YF
+       e: () => Hb
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L524-L531` → after: `L369-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L369-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L369-L407) · [Before (L524-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L524-L531)

```diff
-     var KF = IF(40443);
-     const sF = 1 / 16,
-       AF = 1 / 64,
-       uF = 2048;
-     KF.k;
- 
-     function iF(FF, cF, IF) {
-       return Math.min(Math.abs(FF[0] * cF), Math.abs(FF[5] * IF)) / 2
+     var Yb = Qb(57417),
+       Vb = Qb(57427);
+     class Hb {
+       static ExpandRGBDTexture(bb) {
+         const Lb = bb._texture;
+         if (!Lb || !bb.isRGBD) return;
+         const Vb = Lb.MG(),
+           Hb = Vb.getCaps(),
+           Sb = Lb.isReady;
+         let rb = !1;
+         Hb.textureHalfFloatRender && Hb.textureHalfFloatLinearFiltering ? (rb = !0, Lb.type = 2) : Hb.textureFloatRender && Hb.textureFloatLinearFiltering && (rb = !0, Lb.type = 1), rb && (Lb.isReady = !1, Lb._isRGBD = !1, Lb.invertY = !1);
+         const fb = async () => {
+           const Hb = Vb.isWebGPU,
+             Sb = Hb ? 1 : 0;
+           Lb.isReady = !1, Hb ? await Qb.e(702).then((() => Qb(68174))) : await Qb.e(684).then((() => Qb(68183)));
+           const rb = new Yb.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Vb, !1, void 0, Lb.type, void 0, null, !1, void 0, Sb);
+ ... (23 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L533-L535` → after: `L409-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L409-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L409-L452) · [Before (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L533-L535)

```diff
- 
-     function bF(FF, cF) {
-       return sF + AF * FF * FF / cF
+   },
+   68019: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       AsyncLoop: () => Yb.e,
+       RegisterTools: () => Yb.f,
+       Tools: () => Yb.g,
+       className: () => Yb.k
+     });
+     var Yb = Qb(44290);
+     (0, Yb.f)()
+   },
+   57466: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Vb
+     });
+     class Yb {
+ ... (28 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L537-L540` → after: `L454-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L454-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L454-L480) · [Before (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L537-L540)

```diff
- 
-     function oF(FF, cF, IF, sF, AF) {
-       const uF = KF.l;
-       return rF(FF[uF], FF[uF + 1], FF[uF + 2], FF[uF + 3], FF[uF + 4], FF[uF + 5], cF, IF, sF, AF)
+     class Vb extends Yb {
+       constructor(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vb.DefaultOptions;
+         super([]), this._maxWorkers = bb, this._createWorkerAsync = Lb, this._options = Qb
+       }
+       push(bb) {
+         if (!this._executeOnIdleWorker(bb))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const Lb = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(Lb), this._execute(Lb, bb)
+           } else this._pendingActions.push(bb)
+       }
+       _execute(bb, Lb) {
+ ... (11 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L542-L544` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L482-L483) · [Before (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L542-L544)

```diff
- 
-     function rF(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) {
-       return (uF <= FF - oF ? 0 : 1) | (uF >= cF + oF ? 0 : 2) | (iF <= IF - oF ? 0 : 4) | (iF >= KF + oF ? 0 : 8) | (bF <= sF - oF ? 0 : 16) | (bF >= AF + oF ? 0 : 32)
+     Vb.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L546` → after: `L485-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L485-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L485-L619) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L546)

```diff
-     const GF = (() => {
+   },
+   68045: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       AbstractThreeMfSerializer: () => Wr,
+       BVHExporter: () => gS,
+       ContentTypeFileName: () => Xr,
+       DefaultXmlSerializerFormatOptions: () => qS,
+       DefaultXmlSerializerNumberOptions: () => CS,
+       EXT_lights_area: () => kV,
+       EXT_mesh_gpu_instancing: () => hY,
+       EXT_texture_avif: () => VS,
+       EXT_texture_webp: () => bS,
+       GLTF2Export: () => EY,
+       GLTFData: () => mb,
+       GetXmlFieldMeta: () => ES,
+       GetXmlName: () => OS,
+ ... (119 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L548-L557` → after: `L621-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L621-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L621-L631) · [Before (L548-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L548-L557)

```diff
-         for (let cF = 0; cF < KF.m.length; cF++) {
-           let IF = 0;
-           for (let sF = cF + 1; sF <= KF.m.length; sF++) {
-             const AF = 1 << KF.m[sF - 1];
-             if (IF & AF) break;
-             IF |= AF, FF.push({
-               start: cF,
-               end: sF,
-               Ds: IF
-             })
+         let fb = 1,
+           mb = 1;
+         Lb && (Qb || (Qb = "mat"), rb.push("mtllib " + Qb + ".mtl"));
+         for (let Ab = 0; Ab < bb.length; Ab++) {
+           const Qb = bb[Ab],
+             Fb = Qb.name || `mesh${Ab}}`;
+           rb.push(`o ${Fb}`);
+           let wb = null;
+           if (Sb) {
+             const bb = Qb.computeWorldMatrix(!0);
+             wb = new Yb.Matrix, bb.invertToRef(wb), Qb.bakeTransformIntoVertices(bb)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L560-L566` → after: `L671-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L671-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L671-L680) · [Before (L560-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L560-L566)

```diff
-         return FF
-       })(),
-       kF = [];
- 
-     function QF(FF, cF) {
-       const IF = KF.g[cF];
-       return FF[IF + 1] - FF[IF]
+         return rb.join("\n")
+       }
+       static MTL(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
+         const Qb = [],
+           Yb = bb.material;
+         Qb.push("newmtl " + Lb), Qb.push("  Ns " + Yb.specularPower.toFixed(4)), Qb.push("  Ni 1.5000"), Qb.push("  d " + Yb.alpha.toFixed(4)), Qb.push("  Tr 0.0000"), Qb.push("  Tf 1.0000 1.0000 1.0000"), Qb.push("  illum 2"), Qb.push("  Ka " + Yb.ambientColor.r.toFixed(4) + " " … [truncated]
+         Yb.ambientTexture && Qb.push("  map_Ka " + Yb.ambientTexture.name), Yb.diffuseTexture && Qb.push("  map_Kd " + Yb.diffuseTexture.name), Yb.specularTexture && Qb.push("  map_Ks " + Yb.specularTexture.name), Yb.bumpTexture && Qb.push("  map_bump -imfchan z " + Yb.bumpTextur … [truncated]
+         return Qb.join("\n")
+       }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L568-L603` → after: `L682-L16192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L682-L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/296.js#L682-L16192) · [Before (L568-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/296.js#L568-L603)

```diff
- 
-     function YF(FF, cF, IF) {
-       let sF = 0;
-       for (let uF = 0; uF < KF.k; uF++) QF(FF, uF) > 0 && (sF |= 1 << uF);
-       if (0 === (cF &= sF)) return 0;
-       if (cF === sF) return IF[0] = 0, IF[1] = FF[KF.e], 1;
-       let AF = null,
-         iF = 1 / 0;
-       for (const oF of function(FF) {
-           let cF = kF[FF];
-           if (cF) return cF;
-           const IF = new Map,
-             KF = (FF, cF) => {
-               const KF = 4 * FF + cF.length / 2;
-               IF.has(KF) || IF.set(KF, {
-                 Ds: FF,
- ... (20 more removed lines; see GitHub link above)
+     var rb = 0,
+       fb = Qb(57268);
+     class mb {
+       constructor() {
+         this.files = {}
+       }
+       get glTFFiles() {
+         return this.files
+       }
+       downloadFiles() {
+         for (const bb in this.files) {
+           const Lb = this.files[bb],
+             Qb = new Blob([Lb], {
+               type: (0, fb.c)(bb)
+             });
+           Vb.Tools.Download(Qb, bb)
+ ... (15495 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (119 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L2)

```diff
- export const ids = [297, 298];
+ export const ids = [297];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L4)

```diff
-   43708: (FF, cF, IF) => {
+   40647: (bb, Lb, Qb) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L6-L7)

```diff
-       e: () => rF,
-       g: () => kF
+       e: () => Vb
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L9-L54` → after: `L8-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L8-L30) · [Before (L9-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L9-L54)

```diff
-     var KF = IF(43459),
-       sF = IF(43467),
-       AF = IF(40071),
-       uF = IF(40184),
-       iF = IF(43715),
-       bF = IF(43675),
-       oF = IF(40111);
-     let rF = (() => {
-         var FF;
-         let cF, IF, bF = iF.c,
-           oF = [],
-           rF = [],
-           GF = [],
-           kF = [];
-         return FF = class extends bF {
-           constructor(FF, cF, IF, sF) {
- ... (30 more removed lines; see GitHub link above)
+     var Yb = Qb(40655);
+     class Vb {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     Vb.Instances = [], Vb.OnEnginesDisposedObservable = new Yb.c, Vb._LastCreatedScene = null, Vb.UseFallbackTexture = !0, Vb.FallbackTexture = ""
+   },
+   40642: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Yb
+     });
+     class Yb {
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L56-L92` → after: `L32-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L32-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L32-L46) · [Before (L56-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L56-L92)

```diff
-         }, (() => {
-           const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(bF[Symbol.metadata] ?? null) : void 0;
-           cF = [(0, sF.k)()], IF = [(0, sF.I)()], (0, KF.f)(null, null, cF, {
-             kind: "field",
-             name: "groundColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: FF => "groundColor" in FF,
-               get: FF => FF.groundColor,
-               set: (FF, cF) => {
-                 FF.groundColor = cF
-               }
-             },
-             metadata: AF
-           }, oF, rF), (0, KF.f)(null, null, IF, {
- ... (21 more removed lines; see GitHub link above)
+         Yb.MatrixUse64Bits = bb, Yb.MatrixCurrentType = Yb.MatrixUse64Bits ? Array : Float32Array, Yb.MatrixTrackedMatrices = null
+       }
+     }
+     Yb.MatrixUse64Bits = !1, Yb.MatrixTrackPrecisionChange = !0, Yb.MatrixCurrentType = Float32Array, Yb.MatrixTrackedMatrices = []
+   },
+   40665: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => rb,
+       d: () => mb,
+       f: () => fb,
+       h: () => Yb,
+       j: () => Hb,
+       m: () => Sb
+     });
+     class Yb {}
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L94-L95` → after: `L48-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L48-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L48-L93) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L94-L95)

```diff
-     function kF() {
-       GF || (GF = !0, bF.c.AddNodeConstructor("Light_Type_3", ((FF, cF) => () => new rF(FF, AF.o.Zero(), cF))), (0, oF.i)("BABYLON.HemisphericLight", rF))
+     function Vb(bb) {
+       bb.updateFlag = Yb._UpdateFlagSeed++
+     }
+ 
+     function Hb(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const Vb = bb.hrb(),
+         Hb = Lb.hrb(),
+         Sb = Vb[0],
+         rb = Vb[1],
+         fb = Vb[2],
+         mb = Vb[3],
+         Ab = Vb[4],
+         Fb = Vb[5],
+         wb = Vb[6],
+         Xb = Vb[7],
+ ... (30 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L98` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L166) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L98)

```diff
-   40754: (FF, cF, IF) => {
+   40628: (bb, Lb, Qb) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L100` → after: `L168-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L168-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L168-L174) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L100)

```diff
-       d: () => sF
+       c: () => Tb,
+       d: () => Gb,
+       g: () => Nb,
+       h: () => ib,
+       i: () => Fb,
+       l: () => wb,
+       m: () => Xb
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L102` → after: `L176-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L176-L183) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L102)

```diff
-     var KF = IF(40762);
+     var Yb = Qb(40630),
+       Vb = Qb(40638),
+       Hb = Qb(40642),
+       Sb = Qb(40647),
+       rb = Qb(40659),
+       fb = Qb(40665),
+       mb = Qb(40674);
+     const Ab = bb => parseInt(bb.toString().replace(/\W/g, ""));
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L104-L107` → after: `L185-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L185-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L185-L674) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L104-L107)

```diff
-       static GetPlanes(FF) {
-         const cF = [];
-         for (let IF = 0; IF < 6; IF++) cF.push(new KF.d(0, 0, 0, 0));
-         return sF.GetPlanesToRef(FF, cF), cF
+       constructor() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.x = bb, this.y = Lb
+       }
+       toString() {
+         return `{X: ${this.x} Y: ${this.y}}`
+       }
+       getClassName() {
+         return "Vector2"
+       }
+       getHashCode() {
+         let bb = Ab(this.x);
+         return bb = 397 * bb ^ Ab(this.y), bb
+       }
+       toArray(bb) {
+ ... (474 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L109` → after: `L676-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L676-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L676-L908) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L109)

```diff
-       static GetNearPlaneToRef(FF, cF) {
+       isNonUniformWithinEpsilon(bb) {
+         const Lb = Math.abs(this._x),
+           Qb = Math.abs(this._y);
+         if (!(0, rb.WithinEpsilon)(Lb, Qb, bb)) return !0;
+         const Yb = Math.abs(this._z);
+         return !(0, rb.WithinEpsilon)(Lb, Yb, bb) || !(0, rb.WithinEpsilon)(Qb, Yb, bb)
+       }
+       get isNonUniform() {
+         const bb = Math.abs(this._x);
+         if (bb !== Math.abs(this._y)) return !0;
+         return bb !== Math.abs(this._z)
+       }
+       floorToRef(bb) {
+         return bb._x = Math.floor(this._x), bb._y = Math.floor(this._y), bb._z = Math.floor(this._z), bb._isDirty = !0, bb
+       }
+       floor() {
+ ... (217 more added lines; see GitHub link above)
```
