# Changed — Bundle Modifications Report (Part 021 / 087)

- **Updated at**: `2026-12-24T23:15 JST`
- **Part**: `21 / 87` (**276** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/326.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/326.js` (85 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea)

#### 60. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1041-L1043` → after: `L1686-L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1686-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L1686-L1710) · [Before (L1041-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1041-L1043)

```diff
-     function eV(VV) {
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [lV(GV.qf, IV), GV.Af];
-       var GV
+     function mi() {
+       const ii = (0, Ri.o)("lobbyManage"),
+         [ui, Ui] = (0, ei.useReducer)((ii => ii + 1), 0),
+         [mi] = (0, ei.useState)((() => new Wi.d(Ui)));
+       return (0, ei.useEffect)((() => {
+         const ii = mi.nextDeadline();
+         if (null === ii) return;
+         const ui = setTimeout((() => {
+           mi.expire(Date.now()), Ui()
+         }), Math.max(0, ii - Date.now()));
+         return () => {
+           clearTimeout(ui)
+         }
+       })), (0, ei.useMemo)((() => null === ii ? null : {
+         state: ii,
+         send: (ii, ui, ei) => {
+ ... (9 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1046-L1048` → after: `L1713-L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1713-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L1713-L1725) · [Before (L1046-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1046-L1048)

```diff
-     function gV(VV) {
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [lV(GV.Pf, (VV => fV(VV))), fV(GV.Hf), GV.nf];
-       var GV
+     function li() {
+       const [ii, ui] = (0, ei.useState)(new Map);
+       return {
+         get: ui => ii.get(ui),
+         hold: (0, ei.useCallback)(((ii, Ui, ei) => {
+           ui((ui => new Map(ui).set(ii, Ui))), ei.then((() => {
+             ui((ui => {
+               const Ui = new Map(ui);
+               return Ui.delete(ii), Ui
+             }))
+           }))
+         }), [])
+       }
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1052-L1053` → after: `L1735-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1735-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L1735-L1822) · [Before (L1052-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1052-L1053)

```diff
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [lV(GV.Lf, IV), fV(GV.jf), fV(GV.Rf), GV.ef];
-       var GV
+       let {
+         pages: ui,
+         bodyRef: Ui,
+         innerRef: Ri,
+         tabsRef: Wi,
+         mountedCount: mi,
+         lastMounted: li,
+         placeFocused: Gi
+       } = ii;
+       const Ii = (0, ei.useRef)(new Map),
+         [vi, Si] = (0, ei.useState)(null),
+         Pi = (0, ei.useRef)(vi),
+         Di = (0, ei.useRef)(0),
+         [Zi, Xi] = (0, ei.useState)(ui[0]),
+         Qi = null !== vi && void 0 !== vi ? vi : ui.includes(Zi) ? Zi : ui[0],
+         zi = (0, ei.useRef)(Gi);
+ ... (72 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1057-L1058` → after: `L1839-L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1839-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L1839-L1896) · [Before (L1057-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1057-L1058)

```diff
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Ii), fV(GV.di)];
-       var GV
+       let {
+         label: ui,
+         icon: Ui,
+         placeholder: Ri,
+         onSubmit: Si
+       } = ii;
+       const Pi = (0, ei.useRef)(null),
+         [Di, Zi] = (0, ei.useState)(""),
+         [Xi, Qi] = (0, ei.useState)("Enter"),
+         [zi, Yi] = (0, ei.useState)(null);
+       (0, ei.useEffect)((() => {
+         if ("Success" !== Xi && "Error" !== Xi) return;
+         const ii = setTimeout((() => {
+           "Success" === Xi && Pi.current && (Pi.current.value = "", Zi("")), Qi("Enter")
+         }), "Success" === Xi ? 1e3 : 4e3);
+         return () => {
+ ... (42 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1062-L1063` → after: `L1918-L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1918-L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L1918-L1968) · [Before (L1062-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1062-L1063)

```diff
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Qd)];
-       var GV
+       let {
+         visibility: ui,
+         onPick: Ui
+       } = ii;
+       const {
+         t: Ri
+       } = (0, mi.H)(), Si = (0, ei.useRef)([]);
+       return (0, Gi.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": Ri("worldSocial:whoCanJoin"),
+         children: vi.map(((ii, ei) => {
+           const mi = ii === ui;
+           return (0, Gi.jsxs)("button", {
+             ref: ii => {
+               Si.current[ei] = ii
+ ... (35 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1067` → after: `L1981-L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1981-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L1981-L2017) · [Before (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1067)

```diff
-       return fV(VV)
+       let {
+         xS: ui,
+         children: Ui,
+         ...li
+       } = ii;
+       const {
+         t: Gi
+       } = (0, ei.H)();
+       return (0, mi.jsx)("div", {
+         className: "WhitelistTickRow",
+         onClick: () => {
+           ui.onChange(!ui.on)
+         },
+         children: (0, mi.jsx)(Ri.d, {
+           ...li,
+           opensProfileCard: !1,
+ ... (21 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1071-L1072` → after: `L2041-L2125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2041-L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2041-L2125) · [Before (L1071-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1071-L1072)

```diff
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.GK), fV(GV.FK), fV(GV.policy), fV(GV.Bf), lV(GV.kK, (VV => fV(VV)))];
-       var GV
+       let {
+         worldCode: ui,
+         message: Ui,
+         discordInvite: Ri,
+         pending: Yi
+       } = ii;
+       const {
+         t: di
+       } = (0, mi.H)(), {
+         isTouchScreen: si
+       } = (0, Ii.j)(["isTouchScreen"]), [Oi] = (0, ei.useState)(si), ti = Gi.featureFlags.canUseInviteLinks || (0, Si.d)(), Ti = (0, Di.f)(ti && null === Ui), [qi, gi] = (0, Si.k)(), ri = (0, ei.useRef)(null);
+       if (null !== Ui) return (0, zi.jsxs)("div", {
+         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
+         children: [(0, zi.jsx)(Xi.e, {
+           name: "lock"
+         }), (0, zi.jsx)("span", {
+ ... (69 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1075-L1076` → after: `L2143-L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2143-L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2143-L2154) · [Before (L1075-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1075-L1076)

```diff
-     function qV(VV) {
-       return XV(VV)
+     function Si(ii, ui) {
+       var Ui;
+       return {
+         isError: !1,
+         name: ii,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== ui && void 0 !== ui ? ui : {},
+         nameColour: null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.nameColour) && void 0 !== Ui ? Ui : ei.d,
+         location: {
+           status: "offline"
+         }
+       }
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1080` → after: `L2158-L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2158-L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2158-L2200) · [Before (L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1080)

```diff
-       return XV(VV)
+       let {
+         player: ui,
+         isFriend: Ui = !1,
+         status: ei,
+         showLocation: Gi = void 0 === ei,
+         xS: Si,
+         onSendFriendRequest: Pi,
+         actions: Di,
+         zIndex: Zi
+       } = ii;
+       const {
+         t: Xi
+       } = (0, Ri.H)();
+       let Qi = ei;
+       null !== Si && void 0 !== Si && Si.on && (Qi = (0, vi.jsxs)(vi.Fragment, {
+         children: [null !== ei && void 0 !== ei ? ei : (0, vi.jsx)(li.e, {
+ ... (27 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1084-L1085` → after: `L2204-L2230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2204-L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2204-L2230) · [Before (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1084-L1085)

```diff
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Ff)];
-       var GV
+       let {
+         row: ui,
+         xS: Ui,
+         canInvite: ei,
+         pending: Wi,
+         invited: mi,
+         onInvite: li,
+         zIndex: Ii
+       } = ii;
+       const {
+         t: Si
+       } = (0, Ri.H)(), Di = "online" === ui.place ? Gi.e : Gi.f;
+       return (0, vi.jsx)(Pi, {
+         player: ui.friend,
+         isFriend: !0,
+         status: "here" === ui.place ? Si("worldSocial:inThisWorld") : void 0,
+ ... (11 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1089` → after: `L2246-L2253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2246-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2246-L2253) · [Before (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1089)

```diff
-       return VV
+       const ui = {
+         lobbyName: ii,
+         answer: null,
+         response: Ri.e.getSocialSettings(ii)
+       };
+       return ui.response.then((ii => {
+         ui.answer = ii
+       })), ui
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1093-L1094` → after: `L2258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2258) · [Before (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1093-L1094)

```diff
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.wy), fV(GV.oy)];
-       var GV
+       Ii.set(ii.lobbyName, ii)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1097-L1098` → after: `L2262-L2264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2262-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2262-L2264) · [Before (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1097-L1098)

```diff
-     function aV(VV) {
-       return fV(VV)
+     function Pi() {
+       var ii, ui;
+       return null !== (ii = null === (ui = mi.userContextManager.peekCurrentUserContextOwner()) || void 0 === ui ? void 0 : ui.whamm) && void 0 !== ii ? ii : null
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1102` → after: `L2268-L2363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2268-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2268-L2363) · [Before (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1102)

```diff
-       return MV(VV)
+       const [ui] = (0, ei.useState)((() => function(ii) {
+         var ui;
+         const Ui = null !== (ui = Ii.get(ii)) && void 0 !== ui ? ui : null;
+         return null !== Ui && void 0 !== Ui && Ui.answer && "error" in Ui.answer ? null : Ui
+       }(ii))), [Ui] = (0, ei.useState)((() => function(ii, ui) {
+         if (null !== ui && void 0 !== ui && ui.answer && "settings" in ui.answer) return {
+           settings: ui.answer.settings,
+           cached: !1
+         };
+         const Ui = function(ii) {
+           var ui;
+           if (!ii) return null;
+           const Ui = "owner" === ii.you.role || "coOwner" === ii.you.role;
+           return {
+             visibility: ii.visibility,
+             canManage: Ui,
+ ... (80 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1104-L1106` → after: `L2365-L2371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2365-L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2365-L2371) · [Before (L1104-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1104-L1106)

```diff
- 
-     function mV(VV) {
-       return MV(VV)
+   },
+   42419: (ii, ui, Ui) => {
+     function ei(ii, ui) {
+       const Ui = ui.toLowerCase();
+       for (const ei of ii)
+         if (ei.toLowerCase() === Ui) return !0;
+       return !1
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1109-L1111` → after: `L2374-L2388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2374-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2374-L2388) · [Before (L1109-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1109-L1111)

```diff
-     function DV(VV) {
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Mf)];
-       var GV
+     function Ri(ii, ui, Ui) {
+       const Ri = [],
+         Wi = [],
+         mi = [];
+       for (const li of ii) !li.isError && li.name && ("inGame" === li.location.status && li.location.inLobbyName === ui || ei(Ui, li.name) ? Wi.push({
+         friend: li,
+         place: "here"
+       }) : "offline" === li.location.status ? mi.push({
+         friend: li,
+         place: "offline"
+       }) : Ri.push({
+         friend: li,
+         place: "online"
+       }));
+       return [...Ri, ...Wi, ...mi]
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1114-L1118` → after: `L2391-L2395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2391-L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2391-L2395) · [Before (L1114-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1114-L1118)

```diff
-     function CV(VV) {
-       return (dV ??= (0, kV.d)().map((VV => VV.name)), dV).map((GV => {
-         return "string" === typeof(FV = VV[GV]) ? fV(FV) : lV(FV, IV);
-         var FV
-       }))
+     function Wi(ii, ui, Ui) {
+       const Ri = [],
+         Wi = ii.flatMap((ii => "here" === ii.place ? [ii.friend.name] : []));
+       for (const mi of [...Wi, ...ui]) ei(Ri, mi) || ei(Ui, mi) || Ri.push(mi);
+       return Ri
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1121-L1122` → after: `L2398-L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2398-L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2398-L2399) · [Before (L1121-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1121-L1122)

```diff
-     function UV(VV) {
-       return fV(VV)
+     function mi(ii, ui) {
+       return null === ii || void 0 === ii || !ii.canManage || ei(ii.whitelist, ui) ? "none" : "whitelist" === ii.visibility ? "required" : "quiet"
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1126-L1127` → after: `L2403-L2407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2403-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2403-L2407) · [Before (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1126-L1127)

```diff
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.RX), fV(GV.eX)];
-       var GV
+       if (null === ii) return !0;
+       const {
+         visibility: ui
+       } = ii;
+       return "public" === ui || "unlisted" === ui || "whitelist" === ui && ii.canManage
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1130-L1132` → after: `L2410-L2421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2410-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2410-L2421) · [Before (L1130-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1130-L1132)

```diff
-     function EV(VV) {
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.xK), GV.accepted, GV.sK];
-       var GV
+     function Gi(ii, ui, Ui) {
+       if (Ui) {
+         const Ui = ui.filter((ui => !ei(ii.whitelist, ui)));
+         return {
+           ...ii,
+           whitelist: [...ii.whitelist, ...Ui]
+         }
+       }
+       return {
+         ...ii,
+         whitelist: ii.whitelist.filter((ii => !ei(ui, ii)))
+       }
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1135-L1137` → after: `L2424-L2427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2424-L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2424-L2427) · [Before (L1135-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1135-L1137)

```diff
-     function uV(VV) {
-       return null === (GV = VV) || "object" !== typeof GV ? GV : [GV.sf, GV.Nf, GV.zf];
-       var GV
+     function Ii(ii, ui) {
+       const Ui = [];
+       for (let ei = 0; ei < ii.length; ei += ui) Ui.push(ii.slice(ei, ei + ui));
+       return Ui
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1143-L1171` → after: `L2432-L2436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2432-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2432-L2436) · [Before (L1143-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1143-L1171)

```diff
-       h: () => iV
-     });
-     const kV = ["creative", "useCreativeInventory"];
- 
-     function iV(VV) {
-       return Boolean(VV("creative")) || Boolean(VV("useCreativeInventory"))
-     }
-   },
-   42640: (VV, GV, FV) => {
-     function kV(VV) {
-       return VV.includes("Leaf Bed")
-     }
- 
-     function iV(VV) {
-       return / Bed(?: Head)?(?:\||$)/.test(VV) && !kV(VV)
-     }
- ... (13 more removed lines; see GitHub link above)
+       e: () => Ri,
+       g: () => ei,
+       k: () => Ii,
+       n: () => mi,
+       q: () => Gi
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1174` → after: `L2439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2439) · [Before (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1174)

```diff
-   42632: (VV, GV, FV) => {
+   42694: (ii, ui, Ui) => {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1176` → after: `L2441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2441) · [Before (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1176)

```diff
-       b: () => KV
+       e: () => Wi
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1178-L1180` → after: `L2443-L2444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2443-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2443-L2444) · [Before (L1178-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1178-L1180)

```diff
-     var kV = FV(42640),
-       iV = FV(9799);
-     let lV = null;
+     var ei = Ui(80),
+       Ri = Ui(4538);
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1183-L1213` → after: `L2447-L2459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L2447-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/326.js#L2447-L2459) · [Before (L1183-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/326.js#L1183-L1213)

```diff
-       if (null !== lV) return lV;
-       const VV = [],
-         GV = [],
-         FV = [],
-         fV = [];
-       for (const lV of Object.keys(iV.r))(0, kV.f)(lV) ? VV.push(lV) : (0, kV.k)(lV) && GV.push(lV), (0, kV.h)(lV) && FV.push(lV), (lV.includes(" Bed Head") || lV.includes(" Strongbed Head")) && fV.push(lV);
-       return lV = {
-         leafBeds: VV,
-         woolBeds: GV,
-         strongBeds: FV,
-         beds: [...VV, ...GV, ...FV],
-         bedHeads: fV
-       }, lV
-     }
-     const KV = {
-       get leafBeds() {
- ... (15 more removed lines; see GitHub link above)
+       const ii = (0, Ri.o)("lobbyLeaderboardInfo");
+       return (0, ei.useMemo)((() => function(ii) {
+         if (null === ii) return null;
+         const ui = Object.entries(ii),
+           Ui = ui.filter((ii => {
+             let [, ui] = ii;
+             return void 0 !== ui
+           }));
+         if (Ui.length === ui.length) return ii;
+         const ei = Object.fromEntries(Ui),
+           Ri = Object.keys(ii).filter((ii => !Object.hasOwn(ei, ii)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Ri.join(", ")}`), ei
+       }(ii)), [ii])
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L4-L7)

```diff
-   42656: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => jk,
-       ungzip: () => Lk
+   43244: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => wi
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11-L348` → after: `L69-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L69-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L69-L101) · [Before (L11-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L11-L348)

```diff
-       let GV = VV.length;
-       for (; --GV >= 0;) VV[GV] = 0
-     }
-     const iV = 256,
-       lV = 286,
-       fV = 30,
-       KV = 15,
-       yV = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]),
-       IV = new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]),
-       dV = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]),
-       XV = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
-       MV = new Array(576);
-     kV(MV);
-     const LV = new Array(60);
-     kV(LV);
-     const jV = new Array(512);
- ... (322 more removed lines; see GitHub link above)
+       let {
+         heatmap: ui,
+         scale: Ui,
+         fullyOpaqueFrom: Ei,
+         bounds: ci,
+         fitBounds: oi,
+         schematic: Fi,
+         controls: xi,
+         onStepTime: ai,
+         onShowAllTime: Ai,
+         onTogglePlaying: Mi,
+         getReadout: Ji = null
+       } = ii;
+       const {
+         t: wi
+       } = (0, Xi.H)(), {
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L351-L379` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L104-L107) · [Before (L351-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L351-L379)

```diff
-         } while ((GV = XV[GV & dV]) > yV && 0 !== --iV);
-         return fV <= VV.lookahead ? fV : VV.lookahead
-       },
-       CG = VV => {
-         const GV = VV.w_size;
-         let FV, kV, iV, lV, fV;
-         do {
-           if (lV = VV.window_size - VV.lookahead - VV.strstart, VV.strstart >= GV + (GV - YG)) {
-             VV.window.set(VV.window.subarray(GV, GV + GV), 0), VV.match_start -= GV, VV.strstart -= GV, VV.block_start -= GV, kV = VV.hash_size, FV = kV;
-             do {
-               iV = VV.head[--FV], VV.head[FV] = iV >= GV ? iV - GV : 0
-             } while (--kV);
-             kV = GV, FV = kV;
-             do {
-               iV = VV.prev[--FV], VV.prev[FV] = iV >= GV ? iV - GV : 0
-             } while (--kV);
- ... (13 more removed lines; see GitHub link above)
+           return {
+             positions: Int32Array.from(Ui),
+             values: Float64Array.from(ei),
+             count: ei.length
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L381-L399` → after: `L109-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L109-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L109-L115) · [Before (L381-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L381-L399)

```diff
-           if (FV = 0, VV.lookahead >= 3 && (VV.ins_h = TG(VV, VV.ins_h, VV.window[VV.strstart + 3 - 1]), FV = VV.prev[VV.strstart & VV.w_mask] = VV.head[VV.ins_h], VV.head[VV.ins_h] = VV.strstart), 0 !== FV && VV.strstart - FV <= VV.w_size - YG && (VV.match_length = DG(VV, FV)),  … [truncated]
-             if (kV = bV(VV, VV.strstart - VV.match_start, VV.match_length - 3), VV.lookahead -= VV.match_length, VV.match_length <= VV.max_lazy_match && VV.lookahead >= 3) {
-               VV.match_length--;
-               do {
-                 VV.strstart++, VV.ins_h = TG(VV, VV.ins_h, VV.window[VV.strstart + 3 - 1]), FV = VV.prev[VV.strstart & VV.w_mask] = VV.head[VV.ins_h], VV.head[VV.ins_h] = VV.strstart
-               } while (0 !== --VV.match_length);
-               VV.strstart++
-             } else VV.strstart += VV.match_length, VV.match_length = 0, VV.ins_h = VV.window[VV.strstart], VV.ins_h = TG(VV, VV.ins_h, VV.window[VV.strstart + 1]);
-           else kV = bV(VV, 0, VV.window[VV.strstart]), VV.lookahead--, VV.strstart++;
-           if (kV && (pG(VV, !1), 0 === VV.strm.avail_out)) return 1
-         }
-         return VV.insert = VV.strstart < 2 ? VV.strstart : 2, GV === FG ? (pG(VV, !0), 0 === VV.strm.avail_out ? 3 : 4) : VV.last_lit && (pG(VV, !1), 0 === VV.strm.avail_out) ? 1 : 2
-       },
-       JG = (VV, GV) => {
-         let FV, kV, iV;
-         for (;;) {
- ... (3 more removed lines; see GitHub link above)
+         }(ui, nu)), [ui, nu]),
+         Nu = gi * lu.cameraFOV / 100,
+         yu = Du.height > 0 ? Du.width / Du.height : 1,
+         Ku = (0, ei.useMemo)((() => function(ii, ui) {
+           return {
+             min: [ii.min[0] - ui[0], ii.min[1] - ui[1], ii.min[2] - ui[2]],
+             max: [ii.max[0] - ui[0] + 1, ii.max[1] - ui[1] + 1, ii.max[2] - ui[2] + 1]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L401-L452` → after: `L117-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L117-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L117-L130) · [Before (L401-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L401-L452)

```diff
-           if (FV = 0, VV.lookahead >= 3 && (VV.ins_h = TG(VV, VV.ins_h, VV.window[VV.strstart + 3 - 1]), FV = VV.prev[VV.strstart & VV.w_mask] = VV.head[VV.ins_h], VV.head[VV.ins_h] = VV.strstart), VV.prev_length = VV.match_length, VV.prev_match = VV.match_start, VV.match_length  … [truncated]
-             iV = VV.strstart + VV.lookahead - 3, kV = bV(VV, VV.strstart - 1 - VV.prev_match, VV.prev_length - 3), VV.lookahead -= VV.prev_length - 1, VV.prev_length -= 2;
-             do {
-               ++VV.strstart <= iV && (VV.ins_h = TG(VV, VV.ins_h, VV.window[VV.strstart + 3 - 1]), FV = VV.prev[VV.strstart & VV.w_mask] = VV.head[VV.ins_h], VV.head[VV.ins_h] = VV.strstart)
-             } while (0 !== --VV.prev_length);
-             if (VV.match_available = 0, VV.match_length = 2, VV.strstart++, kV && (pG(VV, !1), 0 === VV.strm.avail_out)) return 1
-           } else if (VV.match_available) {
-             if (kV = bV(VV, 0, VV.window[VV.strstart - 1]), kV && pG(VV, !1), VV.strstart++, VV.lookahead--, 0 === VV.strm.avail_out) return 1
-           } else VV.match_available = 1, VV.strstart++, VV.lookahead--
-         }
-         return VV.match_available && (kV = bV(VV, 0, VV.window[VV.strstart - 1]), VV.match_available = 0), VV.insert = VV.strstart < 2 ? VV.strstart : 2, GV === FG ? (pG(VV, !0), 0 === VV.strm.avail_out ? 3 : 4) : VV.last_lit && (pG(VV, !1), 0 === VV.strm.avail_out) ? 1 : 2
-       };
- 
-     function EG(VV, GV, FV, kV, iV) {
-       this.good_length = VV, this.max_lazy = GV, this.nice_length = FV, this.max_chain = kV, this.func = iV
-     }
- ... (36 more removed lines; see GitHub link above)
+         }(oi, nu)), [oi, nu]),
+         cu = Ru(Ku, yu, Nu),
+         ou = null !== ku && void 0 !== ku ? ku : cu,
+         Fu = (0, ei.useRef)({
+           fittedView: cu,
+           fieldOfView: Nu,
+           mouseSensitivity: lu.mouseSensitivity,
+           canLock: Yu
+         });
+       Fu.current = {
+         fittedView: cu,
+         fieldOfView: Nu,
+         mouseSensitivity: lu.mouseSensitivity,
+         canLock: Yu
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L454-L512` → after: `L132-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L132-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L132-L148) · [Before (L454-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L454-L512)

```diff
-     var SG = {
-       deflateInit: (VV, GV) => vG(VV, GV, eG, 15, 8, jG),
-       deflateInit2: vG,
-       deflateReset: WG,
-       deflateResetKeep: ZG,
-       deflateSetHeader: (VV, GV) => VV && VV.state ? 2 !== VV.state.wrap ? fG : (VV.state.gzhead = GV, iG) : fG,
-       deflate: (VV, GV) => {
-         let FV, kV;
-         if (!VV || !VV.state || GV > kG || GV < 0) return VV ? tG(VV, fG) : fG;
-         const iV = VV.state;
-         if (!VV.output || !VV.input && 0 !== VV.avail_in || iV.status === OG && GV !== FG) return tG(VV, 0 === VV.avail_out ? yG : fG);
-         iV.strm = VV;
-         const lV = iV.last_flush;
-         if (iV.last_flush = GV, 42 === iV.status)
-           if (2 === iV.wrap) VV.adler = 0, aG(iV, 31), aG(iV, 139), aG(iV, 8), iV.gzhead ? (aG(iV, (iV.gzhead.text ? 1 : 0) + (iV.gzhead.hcrc ? 2 : 0) + (iV.gzhead.extra ? 4 : 0) + (iV.gzhead.name ? 8 : 0) + (iV.gzhead.comment ? 16 : 0)), aG(iV, 255 & iV.gzhead.time), aG(iV, iV.g … [truncated]
-           else {
- ... (43 more removed lines; see GitHub link above)
+       const xu = (0, ei.useMemo)((() => {
+           if (!Tu) return null;
+           const ii = (ii, Ui, ei) => {
+               var Ri, Wi, mi;
+               return null !== (Ri = null === (Wi = ui.frequencies[ii + nu[0]]) || void 0 === Wi || null === (mi = Wi[Ui + nu[1]]) || void 0 === mi ? void 0 : mi[ei + nu[2]]) && void 0 !== Ri ? Ri : 0
+             },
+             ei = function(ii, ui, Ui, ei) {
+               let Ri = 0,
+                 Wi = 1 / 0;
+               for (const Si of [0, 1, 2]) {
+                 if (0 === ui[Si]) {
+                   if (ii[Si] < 0 || ii[Si] > Ui[Si]) return null;
+                   continue
+                 }
+                 const ei = (0 - ii[Si]) / ui[Si],
+                   mi = (Ui[Si] - ii[Si]) / ui[Si];
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L514-L523` → after: `L150-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L150-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L150-L165) · [Before (L514-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L514-L523)

```diff
-               if (VV.match_length = 0, FV = bV(VV, 0, VV.window[VV.strstart]), VV.lookahead--, VV.strstart++, FV && (pG(VV, !1), 0 === VV.strm.avail_out)) return 1
-             }
-             return VV.insert = 0, GV === FG ? (pG(VV, !0), 0 === VV.strm.avail_out ? 3 : 4) : VV.last_lit && (pG(VV, !1), 0 === VV.strm.avail_out) ? 1 : 2
-           })(iV, GV) : iV.strategy === MG ? ((VV, GV) => {
-             let FV, kV, iV, lV;
-             const fV = VV.window;
-             for (;;) {
-               if (VV.lookahead <= gG) {
-                 if (CG(VV), VV.lookahead <= gG && GV === QV) return 1;
-                 if (0 === VV.lookahead) break
+               if (Ri > Wi) return null;
+               const mi = [0, 1, 2].map((ei => Math.min(Ui[ei] - 1, Math.max(0, Math.floor(ii[ei] + ui[ei] * Ri))))),
+                 li = [0, 1, 2].map((ii => Math.sign(ui[ii]))),
+                 Gi = [0, 1, 2].map((Ui => {
+                   if (0 === li[Ui]) return 1 / 0;
+                   return ((li[Ui] > 0 ? mi[Ui] + 1 : mi[Ui]) - ii[Ui]) / ui[Ui]
+                 })),
+                 Ii = [0, 1, 2].map((ii => 0 === li[ii] ? 1 / 0 : Math.abs(1 / ui[ii])));
+               let vi = null;
+               for (;;) {
+                 const ii = ei(mi[0], mi[1], mi[2]);
+                 if (ii >= 1) return mi;
+                 ii > 0 && (vi = [mi[0], mi[1], mi[2]]);
+                 const ui = Gi[0] < Gi[1] ? Gi[0] < Gi[2] ? 0 : 2 : Gi[1] < Gi[2] ? 1 : 2;
+                 if (Gi[ui] > Wi) return vi;
+                 if (mi[ui] += li[ui], Gi[ui] += Ii[ui], mi[ui] < 0 || mi[ui] >= Ui[ui]) return vi
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L525-L528` → after: `L167-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L167-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L167-L186) · [Before (L525-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L525-L528)

```diff
-               if (VV.match_length = 0, VV.lookahead >= 3 && VV.strstart > 0 && (iV = VV.strstart - 1, kV = fV[iV], kV === fV[++iV] && kV === fV[++iV] && kV === fV[++iV])) {
-                 lV = VV.strstart + gG;
-                 do {} while (kV === fV[++iV] && kV === fV[++iV] && kV === fV[++iV] && kV === fV[++iV] && kV === fV[++iV] && kV === fV[++iV] && kV === fV[++iV] && kV === fV[++iV] && iV < lV);
-                 VV.match_length = gG - (lV - iV), VV.match_length > VV.lookahead && (VV.match_length = VV.lookahead)
+             }(ou.position, Uu(ou), Eu, ((ui, ei, Ri) => (0, si.w)(ii(ui, ei, Ri), Ui, Ei)));
+           return null === ei ? null : {
+             x: ei[0] + nu[0],
+             y: ei[1] + nu[1],
+             z: ei[2] + nu[2],
+             value: ii(ei[0], ei[1], ei[2])
+           }
+         }), [Tu, ui, nu, ou, Eu, Ui, Ei]),
+         {
+           keyHandlers: au
+         } = (0, Oi.e)({
+           isEnabled: Tu,
+           claimedKeyCodes: Vi,
+           pN: ii => {
+             ju((ui => function(ii, ui) {
+               const Ui = [Math.sin(ii.heading), 0, Math.cos(ii.heading)],
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L530-L535` → after: `L188-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L188-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L188-L249) · [Before (L530-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L530-L535)

```diff
-               if (VV.match_length >= 3 ? (FV = bV(VV, 1, VV.match_length - 3), VV.lookahead -= VV.match_length, VV.strstart += VV.match_length, VV.match_length = 0) : (FV = bV(VV, 0, VV.window[VV.strstart]), VV.lookahead--, VV.strstart++), FV && (pG(VV, !1), 0 === VV.strm.avail_o … [truncated]
-             }
-             return VV.insert = 0, GV === FG ? (pG(VV, !0), 0 === VV.strm.avail_out ? 3 : 4) : VV.last_lit && (pG(VV, !1), 0 === VV.strm.avail_out) ? 1 : 2
-           })(iV, GV) : uG[iV.level].func(iV, GV);
-           if (3 !== FV && 4 !== FV || (iV.status = OG), 1 === FV || 3 === FV) return 0 === VV.avail_out && (iV.last_flush = -1), iG;
-           if (2 === FV && (GV === VG ? hV(iV) : GV !== kG && (NV(iV, 0, 0, !1), GV === GG && (AG(iV.head), 0 === iV.lookahead && (iV.strstart = 0, iV.block_start = 0, iV.insert = 0))), cG(VV), 0 === VV.avail_out)) return iV.last_flush = -1, iG
+             }(null !== ui && void 0 !== ui ? ui : Fu.current.fittedView, ii)))
+           },
+           onZoomChange: hu
+         });
+       (0, ei.useEffect)((() => {
+         const ii = Su.current;
+         if (!ii) return;
+         let ui;
+         try {
+           ui = function(ii, ui) {
+             const Ui = new Ri.c(ii, !0, {
+                 stencil: !1
+               }, !0),
+               ei = new Wi.c(Ui),
+               [Di, Zi, Xi] = si.O;
+             ei.clearColor = new Ii.e(Di / 255, Zi / 255, Xi / 255, 1);
+ ... (46 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L537-L553` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L251-L255) · [Before (L537-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L537-L553)

```diff
-         return GV !== FG ? iG : iV.wrap <= 0 ? lG : (2 === iV.wrap ? (aG(iV, 255 & VV.adler), aG(iV, VV.adler >> 8 & 255), aG(iV, VV.adler >> 16 & 255), aG(iV, VV.adler >> 24 & 255), aG(iV, 255 & VV.total_in), aG(iV, VV.total_in >> 8 & 255), aG(iV, VV.total_in >> 16 & 255), aG(iV … [truncated]
-       },
-       deflateEnd: VV => {
-         if (!VV || !VV.state) return fG;
-         const GV = VV.state.status;
-         return 42 !== GV && 69 !== GV && 73 !== GV && 91 !== GV && GV !== wG && GV !== oG && GV !== OG ? tG(VV, fG) : (VV.state = null, GV === oG ? tG(VV, KG) : iG)
-       },
-       deflateSetDictionary: (VV, GV) => {
-         let FV = GV.length;
-         if (!VV || !VV.state) return fG;
-         const kV = VV.state,
-           iV = kV.wrap;
-         if (2 === iV || 1 === iV && 42 !== kV.status || kV.lookahead) return fG;
-         if (1 === iV && (VV.adler = SV(VV.adler, GV, FV, 0)), kV.wrap = 0, FV >= kV.w_size) {
-           0 === iV && (AG(kV.head), kV.strstart = 0, kV.block_start = 0, kV.insert = 0);
-           let VV = new Uint8Array(kV.w_size);
- ... (1 more removed lines; see GitHub link above)
+         return Pu.current = ui, ui.engine.runRenderLoop((() => {
+           const ii = ui.camera;
+           ii.fov !== ui.targetFieldOfView && (ii.fov += (ui.targetFieldOfView - ii.fov) * (ii.fov > ui.targetFieldOfView ? .3 : .2), Math.abs(ui.targetFieldOfView - ii.fov) < 5e-4 && (ii.fov = ui.targetFieldOfView), ui.needsRender = !0), ui.needsRender && (ui.OR.render(), ui.need … [truncated]
+         })), () => {
+           Pu.current = null, ui.engine.dispose()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L555-L564` → after: `L257-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L257-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L257-L280) · [Before (L555-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L555-L564)

```diff
-         const lV = VV.avail_in,
-           fV = VV.next_in,
-           KV = VV.input;
-         for (VV.avail_in = FV, VV.next_in = 0, VV.input = GV, CG(kV); kV.lookahead >= 3;) {
-           let VV = kV.strstart,
-             GV = kV.lookahead - 2;
-           do {
-             kV.ins_h = TG(kV, kV.ins_h, kV.window[VV + 3 - 1]), kV.prev[VV & kV.w_mask] = kV.head[kV.ins_h], kV.head[kV.ins_h] = VV, VV++
-           } while (--GV);
-           kV.strstart = VV, kV.lookahead = 2, CG(kV)
+       }), []), (0, ei.useEffect)((() => {
+         const ii = Su.current;
+         if (!ii) return;
+         const ui = () => {
+             su.current = !1, zu(document.pointerLockElement === ii)
+           },
+           Ui = () => {
+             su.current && (su.current = !1, du(!1))
+           },
+           ei = ui => {
+             const Ui = !Fu.current.canLock && document.activeElement === ii && 0 !== (1 & ui.buttons);
+             if (document.pointerLockElement !== ii && !Ui) return;
+             const ei = Fu.current.mouseSensitivity * Ti.f;
+             ju((ii => function(ii, ui, Ui) {
+               const ei = 2 * Math.PI;
+               return {
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L566-L577` → after: `L282-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L282-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L282-L387) · [Before (L566-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L566-L577)

```diff
-         return kV.strstart += kV.lookahead, kV.block_start = kV.strstart, kV.insert = kV.lookahead, kV.lookahead = 0, kV.match_length = kV.prev_length = 2, kV.match_available = 0, VV.next_in = fV, VV.input = KV, VV.avail_in = lV, kV.wrap = iV, iG
-       },
-       deflateInfo: "pako deflate (from Nodeca project)"
-     };
-     const PG = (VV, GV) => Object.prototype.hasOwnProperty.call(VV, GV);
-     var HG = function(VV) {
-         const GV = Array.prototype.slice.call(arguments, 1);
-         for (; GV.length;) {
-           const FV = GV.shift();
-           if (FV) {
-             if ("object" !== typeof FV) throw new TypeError(FV + "must be non-object");
-             for (const GV in FV) PG(FV, GV) && (VV[GV] = FV[GV])
+       }), []), (0, ei.useEffect)((() => {
+         const ii = Pu.current;
+         null !== ii && 0 !== Du.width && 0 !== Du.height && (ii.engine.resize(), ii.needsRender = !0)
+       }), [Du.width, Du.height]), (0, ei.useEffect)((() => {
+         const ii = Pu.current;
+         null !== ii && (ii.targetFieldOfView = Nu * (qu ? ri : 1))
+       }), [Nu, qu]), (0, ei.useEffect)((() => {
+         const ii = Pu.current;
+         null !== ii && function(ii, ui, Ui, ei) {
+           const Ri = [],
+             Wi = [],
+             mi = [],
+             li = [];
+           for (let Gi = 0; Gi < ui.count; Gi++) {
+             const ii = ui.values[Gi],
+               Ii = (0, si.w)(ii, Ui, ei);
+ ... (90 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L581-L588` → after: `L576-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L576-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L576-L590) · [Before (L581-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L581-L588)

```diff
-       },
-       nG = VV => {
-         let GV = 0;
-         for (let kV = 0, iV = VV.length; kV < iV; kV++) GV += VV[kV].length;
-         const FV = new Uint8Array(GV);
-         for (let kV = 0, iV = 0, lV = VV.length; kV < lV; kV++) {
-           let GV = VV[kV];
-           FV.set(GV, iV), iV += GV.length
+       })), Qi = -Ri[1], zi = [];
+       for (const Ii of Xi) zi.push([new vi.c(Di[0], Qi, Ii), new vi.c(Di[Di.length - 1], Qi, Ii)]);
+       for (const Ii of Di) zi.push([new vi.c(Ii, Qi, Xi[0]), new vi.c(Ii, Qi, Xi[Xi.length - 1])]);
+       const Yi = (0, Pi.c)("Heatmap3DChunkGrid", {
+         lines: zi
+       }, ii.OR);
+       Yi.color = new Ii.b(.45, .6, .78), Yi.GK = !1, Yi.isVisible = Si, ii.chunkGrid = Yi, ii.chunkGridCentre = li, ii.needsRender = !0
+     }
+ 
+     function Ci(ii, ui, Ui, ei) {
+       ii.YK("matrix", function(ii, ui) {
+         const Ui = new Float32Array(16 * ui);
+         for (let ei = 0; ei < ui; ei++) {
+           const ui = 16 * ei;
+           Ui[ui] = 1, Ui[ui + 5] = 1, Ui[ui + 10] = 1, Ui[ui + 12] = ii[3 * ei], Ui[ui + 13] = ii[3 * ei + 1], Ui[ui + 14] = ii[3 * ei + 2], Ui[ui + 15] = 1
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L591-L596` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L593) · [Before (L591-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L591-L596)

```diff
-       };
-     let xG = !0;
-     try {
-       String.fromCharCode.apply(null, new Uint8Array(1))
-     } catch (Rk) {
-       xG = !1
+       }(ui, ei), 16, !0), ii.YK("color", Ui, 4, !0), ii.isVisible = ei > 0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L657-L672` → after: `L597-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L597-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L597-L609) · [Before (L657-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L657-L672)

```diff
-       this.options = HG({
-         level: fF,
-         method: yF,
-         UX: 16384,
-         windowBits: 15,
-         memLevel: 8,
-         strategy: KF
-       }, VV || {});
-       let GV = this.options;
-       GV.raw && GV.windowBits > 0 ? GV.windowBits = -GV.windowBits : GV.gzip && GV.windowBits > 0 && GV.windowBits < 16 && (GV.windowBits += 16), this.err = 0, this.Nd = "", this.ended = !1, this.chunks = [], this.strm = new hG, this.strm.avail_out = 0;
-       let FV = SG.deflateInit2(this.strm, GV.level, GV.method, GV.windowBits, GV.memLevel, GV.strategy);
-       if (FV !== iF) throw new Error(nV[FV]);
-       if (GV.header && SG.deflateSetHeader(this.strm, GV.header), GV.dictionary) {
-         let VV;
-         if (VV = "string" === typeof GV.dictionary ? NG(GV.dictionary) : "[object ArrayBuffer]" === QG.call(GV.dictionary) ? new Uint8Array(GV.dictionary) : GV.dictionary, FV = SG.deflateSetDictionary(this.strm, VV), FV !== iF) throw new Error(nV[FV]);
-         this._dict_set = !0
+       const {
+         camera: ui,
+         translucent: Ui
+       } = ii, ei = [ui.position.x, ui.position.y, ui.position.z], Ri = ii.translucentSortedFrom;
+       if (null !== Ri && Math.hypot(ei[0] - Ri[0], ei[1] - Ri[1], ei[2] - Ri[2]) < Ei) return;
+       ii.translucentSortedFrom = ei;
+       const Wi = new Float64Array(Ui.count),
+         mi = new Uint32Array(Ui.count);
+       for (let Ii = 0; Ii < Ui.count; Ii++) {
+         const ii = Ui.qE[3 * Ii] - ei[0],
+           ui = Ui.qE[3 * Ii + 1] - ei[1],
+           Ri = Ui.qE[3 * Ii + 2] - ei[2];
+         Wi[Ii] = ii * ii + ui * ui + Ri * Ri, mi[Ii] = Ii
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L677-L679` → after: `L620-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L620-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L620-L624) · [Before (L677-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L677-L679)

```diff
-       const FV = new IF(GV);
-       if (FV.push(VV, !0), FV.err) throw FV.Nd || nV[FV.err];
-       return FV.result
+       const Ui = (Ui, ei, Ri) => new vi.c(0 === Ui ? ii[0] : ui[0], 0 === ei ? ii[1] : ui[1], 0 === Ri ? ii[2] : ui[2]),
+         ei = [];
+       for (const Ri of [0, 1])
+         for (const ii of [0, 1]) ei.push([Ui(0, Ri, ii), Ui(1, Ri, ii)], [Ui(Ri, 0, ii), Ui(Ri, 1, ii)], [Ui(Ri, ii, 0), Ui(Ri, ii, 1)]);
+       return ei
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L681-L790` → after: `L626-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L626-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L626-L652) · [Before (L681-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L681-L790)

```diff
-     IF.prototype.push = function(VV, GV) {
-       const FV = this.strm,
-         kV = this.options.UX;
-       let iV, lV;
-       if (this.ended) return !1;
-       for (lV = GV === ~~GV ? GV : !0 === GV ? kF : VF, "string" === typeof VV ? FV.input = NG(VV) : "[object ArrayBuffer]" === QG.call(VV) ? FV.input = new Uint8Array(VV) : FV.input = VV, FV.next_in = 0, FV.avail_in = FV.input.length;;)
-         if (0 === FV.avail_out && (FV.output = new Uint8Array(kV), FV.next_out = 0, FV.avail_out = kV), (lV === GF || lV === FF) && FV.avail_out <= 6) this.onData(FV.output.subarray(0, FV.next_out)), FV.avail_out = 0;
-         else {
-           if (iV = SG.deflate(FV, lV), iV === lF) return FV.next_out > 0 && this.onData(FV.output.subarray(0, FV.next_out)), iV = SG.deflateEnd(this.strm), this.onEnd(iV), this.ended = !0, iV === iF;
-           if (0 !== FV.avail_out) {
-             if (lV > 0 && FV.next_out > 0) this.onData(FV.output.subarray(0, FV.next_out)), FV.avail_out = 0;
-             else if (0 === FV.avail_in) break
-           } else this.onData(FV.output)
-         } return !0
-     }, IF.prototype.onData = function(VV) {
-       this.chunks.push(VV)
- ... (94 more removed lines; see GitHub link above)
+ 
+     function Uu(ii) {
+       return [Math.sin(ii.heading) * Math.cos(ii.pitch), -Math.sin(ii.pitch), Math.cos(ii.heading) * Math.cos(ii.pitch)]
+     }
+ 
+     function eu(ii) {
+       return [Math.cos(ii), 0, -Math.sin(ii)]
+     }
+ 
+     function Ru(ii, ui, Ui) {
+       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: ci,
+         pitch: oi
+       };
+       const Ri = [ii.max[0] - ii.min[0], ii.max[1] - ii.min[1], ii.max[2] - ii.min[2]],
+         Wi = Uu(ei),
+ ... (11 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L792-L845` → after: `L654-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L654-L657) · [Before (L792-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L792-L845)

```diff
-           break
-         }
-       } while (FV < kV && iV < fV);
-       oV = LV >> 3, FV -= oV, LV -= oV << 3, MV &= (1 << LV) - 1, VV.next_in = FV, VV.next_out = iV, VV.avail_in = FV < kV ? kV - FV + 5 : 5 - (FV - kV), VV.avail_out = iV < fV ? fV - iV + 257 : 257 - (iV - fV), cV.hold = MV, cV.bits = LV
-     };
-     const LF = 15,
-       jF = new Uint16Array([3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0]),
-       RF = new Uint8Array([16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78]),
-       eF = new Uint16Array([1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0]),
-       gF = new Uint8Array([16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64]);
-     var YF = (VV, GV, FV, kV, iV, lV, fV, KV) => {
-       const yV = KV.bits;
-       let IV, dV, XV, MV, LV, jV, RV = 0,
-         eV = 0,
-         gV = 0,
-         YV = 0,
- ... (38 more removed lines; see GitHub link above)
+       return {
+         position: Gu([ii.min[0] + Ri[0] / 2, ii.min[1] + Ri[1] / 2, ii.min[2] + Ri[2] / 2], Iu(Wi, -vi * Fi)),
+         heading: ei.heading,
+         pitch: ei.pitch
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L847-L861` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L659) · [Before (L847-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L847-L861)

```diff
-       return 0 !== AV && (iV[LV + AV] = RV - OV << 24 | 64 << 16), KV.bits = wV, 0
-     };
-     const {
-       Z_FINISH: wF,
-       Z_BLOCK: oF,
-       Z_TREES: OF,
-       Z_OK: tF,
-       Z_STREAM_END: qF,
-       Z_NEED_DICT: AF,
-       Z_STREAM_ERROR: TF,
-       Z_DATA_ERROR: cF,
-       Z_MEM_ERROR: pF,
-       Z_BUF_ERROR: aF,
-       Z_DEFLATED: BF
-     } = xV, mF = 12, DF = 30, CF = VV => (VV >>> 24 & 255) + (VV >>> 8 & 65280) + ((65280 & VV) << 8) + ((255 & VV) << 24);
+     }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L863-L864` → after: `L661-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L661-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L661-L674) · [Before (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L863-L864)

```diff
-     function UF() {
-       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
+     function Wu(ii, ui, Ui) {
+       const ei = lu(ii),
+         Ri = lu(Ui),
+         Wi = Gu(ii.position, Iu(ui, -1)),
+         mi = [0, 1, 2].reduce(((ii, ui) => Gu(ii, Iu(Ri[ui], vu(Wi, ei[ui])))), [0, 0, 0]);
+       return {
+         position: Gu(ui, mi),
+         heading: Ui.heading,
+         pitch: Ui.pitch
+       }
+     }
+ 
+     function mu(ii) {
+       return Iu(Gu(ii.min, ii.max), .5)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1327-L1336` → after: `L678-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L678-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L678-L680) · [Before (L1327-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L1327-L1336)

```diff
-       this.options = HG({
-         UX: 65536,
-         windowBits: 15,
-         to: ""
-       }, VV || {});
-       const GV = this.options;
-       GV.raw && GV.windowBits >= 0 && GV.windowBits < 16 && (GV.windowBits = -GV.windowBits, 0 === GV.windowBits && (GV.windowBits = -15)), !(GV.windowBits >= 0 && GV.windowBits < 16) || VV && VV.windowBits || (GV.windowBits += 32), GV.windowBits > 15 && GV.windowBits < 48 && 0 = … [truncated]
-       let FV = HF.inflateInit2(this.strm, GV.windowBits);
-       if (FV !== zF) throw new Error(nV[FV]);
-       if (this.header = new nF, HF.inflateGetHeader(this.strm, this.header), GV.dictionary && ("string" === typeof GV.dictionary ? GV.dictionary = NG(GV.dictionary) : "[object ArrayBuffer]" === xF.call(GV.dictionary) && (GV.dictionary = new Uint8Array(GV.dictionary)), GV.raw && ( … [truncated]
+       const ui = Uu(ii),
+         Ui = eu(ii.heading);
+       return [ui, Ui, Su(ui, Ui)]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1340-L1342` → after: `L684-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L684-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/327.js#L684-L771) · [Before (L1340-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/327.js#L1340-L1342)

```diff
-       const FV = new Fk(GV);
-       if (FV.push(VV), FV.err) throw FV.Nd || nV[FV.err];
-       return FV.result
+       return [ii[0] + ui[0], ii[1] + ui[1], ii[2] + ui[2]]
+     }
+ 
+     function Iu(ii, ui) {
+       return [ii[0] * ui, ii[1] * ui, ii[2] * ui]
+     }
+ 
+     function vu(ii, ui) {
+       return ii[0] * ui[0] + ii[1] * ui[1] + ii[2] * ui[2]
+     }
+ 
+     function Su(ii, ui) {
+       return [ii[1] * ui[2] - ii[2] * ui[1], ii[2] * ui[0] - ii[0] * ui[2], ii[0] * ui[1] - ii[1] * ui[0]]
+     }
+   },
+   42378: (ii, ui, Ui) => {
+ ... (72 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/328.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/328.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L4` → after: `L4-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L4-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/328.js#L4-L161) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/328.js#L4)

```diff
-   42719: (VV, GV, FV) => {
+   42599: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Oi,
+       h: () => si
+     });
+     var ei = Ui(4024),
+       Ri = Ui(1928),
+       Wi = Ui(80),
+       mi = Ui(42605),
+       li = Ui(3985),
+       Gi = Ui(1598),
+       Ii = Ui(2616),
+       vi = Ui(2579),
+       Si = Ui(1939),
+       Pi = Ui(1470),
+       Di = Ui(42613),
+ ... (142 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L6` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/328.js#L163) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/328.js#L6)

```diff
-       default: () => eV
+       startWasmPadGameplay: () => wu
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L8-L17` → after: `L165-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L165-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/328.js#L165-L930) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/328.js#L8-L17)

```diff
-     FV(42713);
-     var kV = FV(76),
-       iV = FV(2084),
-       lV = FV(1565),
-       fV = FV(1863),
-       KV = FV(1558),
-       yV = FV(7336),
-       IV = FV(2043),
-       dV = FV(1649);
-     let XV;
+     var ei = Ui(13374);
+     var Ri = Ui(31),
+       Wi = Ui(13269),
+       mi = Ui(13285),
+       li = Ui(12587),
+       Gi = Ui(12619),
+       Ii = Ui(12595),
+       vi = Ui(12562);
+     class Si {
+       constructor() {
+         this.fullTiltSinceMs = null
+       }
+       update(ii, ui, Ui) {
+         const ei = (0, vi.q)(ii, ui.lookDeadzone);
+         if (Math.hypot(ei.x, ei.y) < .9 || Math.abs(ei.x) < Math.abs(ei.y)) return this.fullTiltSinceMs = null, 1;
+         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Ui);
+ ... (750 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L21` → after: `L934-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L934-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/328.js#L934-L1007) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/328.js#L21)

```diff
-       void 0 === XV && (XV = null !== (VV = window.bloxdGiftCardCode) && void 0 !== VV ? VV : null, delete window.bloxdGiftCardCode);
+       null === (ii = ei) || void 0 === ii || ii()
+     }
+   },
+   43931: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       B: () => Ni,
+       C: () => ki,
+       G: () => gi,
+       K: () => Ti,
+       O: () => ni,
+       R: () => si,
+       S: () => Oi,
+       V: () => Qi,
+       Y: () => ri,
+       ab: () => Hi,
+       e: () => Ri,
+ ... (58 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L25-L26` → after: `L1013-L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1013-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/328.js#L1013-L1058) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/328.js#L25-L26)

```diff
-     function LV() {
-       XV = null
+     function Ii(ii) {
+       return ii
+     }
+     let vi;
+ 
+     function Si(ii) {
+       return null === ii || "object" !== typeof ii ? ii : [mi(ii.policy), mi(ii.GI)]
+     }
+ 
+     function Pi(ii) {
+       return null === ii || "object" !== typeof ii ? ii : [Wi(ii.Ue, Ii), Wi(ii.iI, Ii)]
+     }
+ 
+     function Di(ii) {
+       return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.Bv), mi(ui.pv)];
+       var ui
+ ... (30 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L28-L29` → after: `L1060-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1060-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/328.js#L1060-L1180) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/328.js#L28-L29)

```diff
-     var jV = FV(39106),
-       RV = FV(1444);
+ 
+     function si(ii) {
+       return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.Fv)];
+       var ui
+     }
+ 
+     function Oi(ii) {
+       return mi(ii)
+     }
+ 
+     function ti(ii) {
+       return null === (ui = ii) || "object" !== typeof ui ? ui : [mi(ui.xv), mi(ui.av), mi(ui.policy), mi(ui.GI), Wi(ui.Av, (ii => mi(ii)))];
+       var ui
+     }
+ 
+     function Ti(ii) {
+ ... (105 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L32-L56` → after: `L1183-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1183-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/328.js#L1183-L1213) · [Before (L32-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/328.js#L32-L56)

```diff
-       const {
-         t: VV
-       } = (0, lV.D)(), [GV] = (0, kV.useState)(MV);
-       return (0, kV.useEffect)((() => LV), []), (0, RV.jsxs)(yV.b, {
-         children: [(0, RV.jsxs)("main", {
-           className: "GiftCardPageBody GiftCardRedeemPage",
-           children: [(0, RV.jsx)("header", {
-             className: "GiftCardPageHeader",
-             children: (0, RV.jsx)("h1", {
-               className: "FullyFancyText",
-               children: VV("giftCard:heading")
-             })
-           }), (0, RV.jsx)(dV.e, {
-             level: 2,
-             surface: "panel",
-             className: "GiftCardRedeemPanel",
- ... (9 more removed lines; see GitHub link above)
+       if (null !== Wi) return Wi;
+       const ii = [],
+         ui = [],
+         Ui = [],
+         mi = [];
+       for (const Wi of Object.keys(Ri.u))(0, ei.i)(Wi) ? ii.push(Wi) : (0, ei.p)(Wi) && ui.push(Wi), (0, ei.l)(Wi) && Ui.push(Wi), (Wi.includes(" Bed Head") || Wi.includes(" Strongbed Head")) && mi.push(Wi);
+       return Wi = {
+         leafBeds: ii,
+         woolBeds: ui,
+         strongBeds: Ui,
+         beds: [...ii, ...ui, ...Ui],
+         bedHeads: mi
+       }, Wi
+     }
+     const li = {
+       get leafBeds() {
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L59` → after: `L1216-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1216-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/328.js#L1216-L1248) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/328.js#L59)

```diff
-   42713: () => {}
+   42605: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi,
+       d: () => Ri,
+       e: () => Gi,
+       i: () => Wi,
+       j: () => Ii,
+       n: () => ei,
+       o: () => li
+     });
+     let ei = function(ii) {
+         return ii[ii.DEFAULT = 0] = "DEFAULT", ii[ii.BOAT = 1] = "BOAT", ii[ii.GLIDER = 2] = "GLIDER", ii[ii.BALLOON = 3] = "BALLOON", ii[ii.SLEEPING = 4] = "SLEEPING", ii[ii.RIDING_MOB = 5] = "RIDING_MOB", ii[ii.CAR = 6] = "CAR", ii[ii.HOVERCRAFT = 7] = "HOVERCRAFT", ii
+       }({}),
+       Ri = function(ii) {
+         return ii[ii.WOOD = 0] = "WOOD", ii[ii.OBSIDIAN = 1] = "OBSIDIAN", ii[ii.SPEED = 2] = "SPEED", ii
+       }({}),
+ ... (17 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/329.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/329.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L4)

```diff
-   42824: (VV, GV, FV) => {
+   42634: (ii, ui, Ui) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L6)

```diff
-       b: () => IV
+       b: () => Qe,
+       ungzip: () => Xe
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L12-L18` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L11-L12) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L12-L18)

```diff
-       return new Promise(((GV, FV) => {
-         VV.onsuccess = () => {
-           GV(VV.result)
-         }, VV.onerror = () => {
-           FV(VV.error)
-         }
-       }))
+       let ui = ii.length;
+       for (; --ui >= 0;) ii[ui] = 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L21-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L34-L35) · [Before (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L21-L35)

```diff
-     function fV(VV) {
-       return new Promise(((GV, FV) => {
-         VV.oncomplete = () => {
-           GV()
-         }, VV.onerror = () => {
-           FV(VV.error)
-         }, VV.onabort = () => {
-           var GV;
-           FV(null !== (GV = VV.error) && void 0 !== GV ? GV : new Error("IndexedDB transaction aborted"))
-         }
-       }))
-     }
- 
-     function KV(VV) {
-       return IDBKeyRange.bound([VV], [VV, []])
+     function Yi(ii, ui, Ui, ei, Ri) {
+       this.static_tree = ii, this.extra_bits = ui, this.extra_base = Ui, this.elems = ei, this.max_length = Ri, this.has_stree = ii && ii.length
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L39` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L40) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L39)

```diff
-       return IDBKeyRange.bound([VV, GV], [VV, GV, []])
+       this.dyn_tree = ii, this.max_code = 0, this.stat_desc = ui
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L41-L52` → after: `L42-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L42-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L42-L66) · [Before (L41-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L41-L52)

```diff
-     class IV {
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
-       }
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
+     ei(zi);
+     const Ti = ii => ii < 256 ? Zi[ii] : Zi[256 + (ii >>> 7)],
+       qi = (ii, ui) => {
+         ii.pending_buf[ii.pending++] = 255 & ui, ii.pending_buf[ii.pending++] = ui >>> 8 & 255
+       },
+       gi = (ii, ui, Ui) => {
+         ii.bi_valid > 16 - Ui ? (ii.bi_buf |= ui << ii.bi_valid & 65535, qi(ii, ii.bi_buf), ii.bi_buf = ui >> 16 - ii.bi_valid, ii.bi_valid += Ui - 16) : (ii.bi_buf |= ui << ii.bi_valid & 65535, ii.bi_valid += Ui)
+       },
+       ri = (ii, ui, Ui) => {
+         gi(ii, Ui[2 * ui], Ui[2 * ui + 1])
+       },
+       ki = (ii, ui) => {
+         let Ui = 0;
+         do {
+           Ui |= 1 & ii, ii >>>= 1, Ui <<= 1
+         } while (--ui > 0);
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L54-L83` → after: `L68-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L68-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L68-L128) · [Before (L54-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L54-L83)

```diff
-       }
-       putRecording(VV) {
-         this.write(["recordings"], (GV => {
-           GV.objectStore("recordings").put(VV)
-         }))
-       }
-       putVideoSequence(VV, GV, FV) {
-         this.write(["recordings", "videoSequences"], (kV => {
-           kV.objectStore("recordings").put(VV), kV.objectStore("videoSequences").put({
-             recordingId: VV.recordingId,
-             segmentId: GV,
-             sequence: FV
-           })
-         }))
-       }
-       appendVideo(VV, GV) {
- ... (14 more removed lines; see GitHub link above)
+       },
+       ni = ii => {
+         let ui;
+         for (ui = 0; ui < Wi; ui++) ii.dyn_ltree[2 * ui] = 0;
+         for (ui = 0; ui < mi; ui++) ii.dyn_dtree[2 * ui] = 0;
+         for (ui = 0; ui < 19; ui++) ii.bl_tree[2 * ui] = 0;
+         ii.dyn_ltree[512] = 1, ii.opt_len = ii.static_len = 0, ii.last_lit = ii.matches = 0
+       },
+       Vi = ii => {
+         ii.bi_valid > 8 ? qi(ii, ii.bi_buf) : ii.bi_valid > 0 && (ii.pending_buf[ii.pending++] = ii.bi_buf), ii.bi_buf = 0, ii.bi_valid = 0
+       },
+       Hi = (ii, ui, Ui, ei) => {
+         const Ri = 2 * ui,
+           Wi = 2 * Ui;
+         return ii[Ri] < ii[Wi] || ii[Ri] === ii[Wi] && ei[ui] <= ei[Ui]
+       },
+ ... (45 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L85-L170` → after: `L130-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L130-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L130-L208) · [Before (L85-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L85-L170)

```diff
-         }))
-       }
-       removeVideoChunks(VV, GV) {
-         this.write(["videoChunks"], (FV => {
-           FV.objectStore("videoChunks").delete(yV(VV, GV))
-         }))
-       }
-       removeVideo(VV, GV) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (FV => {
-           FV.objectStore("videoHeaders").delete([VV, GV]), FV.objectStore("videoChunks").delete(yV(VV, GV)), FV.objectStore("videoSequences").delete([VV, GV]), FV.objectStore("videoProgress").delete([VV, GV])
-         }))
-       }
-       putTelemetry(VV) {
-         this.write(["telemetry"], (GV => {
-           GV.objectStore("telemetry").put(VV)
-         }))
- ... (70 more removed lines; see GitHub link above)
+         })(ii, ui), ji(Ui, vi, ii.bl_count)
+       },
+       yi = (ii, ui, Ui) => {
+         let ei, Ri, Wi = -1,
+           mi = ui[1],
+           li = 0,
+           Gi = 7,
+           Ii = 4;
+         for (0 === mi && (Gi = 138, Ii = 3), ui[2 * (Ui + 1) + 1] = 65535, ei = 0; ei <= Ui; ei++) Ri = mi, mi = ui[2 * (ei + 1) + 1], ++li < Gi && Ri === mi || (li < Ii ? ii.bl_tree[2 * Ri] += li : 0 !== Ri ? (Ri !== Wi && ii.bl_tree[2 * Ri]++, ii.bl_tree[32]++) : li <= 10 ? ii. … [truncated]
+       },
+       Ki = (ii, ui, Ui) => {
+         let ei, Ri, Wi = -1,
+           mi = ui[1],
+           li = 0,
+           Gi = 7,
+           Ii = 4;
+ ... (63 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L172-L203` → after: `L210-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L210-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L210-L349) · [Before (L172-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L172-L203)

```diff
-       }
-       async deleteRecording(VV) {
-         const GV = (await this.open()).transaction([...iV], "readwrite");
-         GV.objectStore("recordings").delete(VV);
-         for (const FV of iV.slice(1)) GV.objectStore(FV).delete(KV(VV));
-         await fV(GV)
-       }
-       async forgetSent(VV, GV) {
-         const FV = (await this.open()).transaction([...iV], "readwrite"),
-           {
-             recordingId: kV
-           } = VV;
-         FV.objectStore("recordings").put(VV);
-         for (const iV of GV.videoSegmentIds) FV.objectStore("videoHeaders").delete([kV, iV]), FV.objectStore("videoChunks").delete(yV(kV, iV)), FV.objectStore("videoSequences").delete([kV, iV]), FV.objectStore("videoProgress").delete([kV, iV]);
-         for (const iV of GV.telemetrySequences) FV.objectStore("telemetry").delete([kV, iV]);
-         for (const iV of GV.domSequences) FV.objectStore("dom").delete([kV, iV]);
- ... (16 more removed lines; see GitHub link above)
+       };
+     var ai = (ii, ui, Ui, ei) => {
+       let Ri = 65535 & ii,
+         Wi = ii >>> 16 & 65535,
+         mi = 0;
+       for (; 0 !== Ui;) {
+         mi = Ui > 2e3 ? 2e3 : Ui, Ui -= mi;
+         do {
+           Ri = Ri + ui[ei++] | 0, Wi = Wi + Ri | 0
+         } while (--mi);
+         Ri %= 65521, Wi %= 65521
+       }
+       return Ri | Wi << 16
+     };
+     const Ai = new Uint32Array((() => {
+       let ii, ui = [];
+ ... (124 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L205-L223` → after: `L351-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L351-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L351-L390) · [Before (L205-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L205-L223)

```diff
-         };
-         null === this.db ? this.open().then(kV, (VV => {
-           this.fail(VV)
-         })) : kV(this.db)
-       }
-       fail(VV) {
-         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", VV), this.dropTails())
-       }
-       dropTails() {
-         if (null === this.db || 0 === this.tailRecordings.size) return;
-         const VV = VV => {
-           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", VV)
-         };
-         try {
-           const GV = this.db.transaction(["domTail"], "readwrite");
-           for (const VV of this.tailRecordings) GV.objectStore("domTail").delete(KV(VV));
- ... (3 more removed lines; see GitHub link above)
+         } while ((ui = Si[ui & vi]) > Gi && 0 !== --Ri);
+         return mi <= ii.lookahead ? mi : ii.lookahead
+       },
+       fu = ii => {
+         const ui = ii.w_size;
+         let Ui, ei, Ri, Wi, mi;
+         do {
+           if (Wi = ii.window_size - ii.lookahead - ii.strstart, ii.strstart >= ui + (ui - su)) {
+             ii.window.set(ii.window.subarray(ui, ui + ui), 0), ii.match_start -= ui, ii.strstart -= ui, ii.block_start -= ui, ei = ii.hash_size, Ui = ei;
+             do {
+               Ri = ii.head[--Ui], ii.head[Ui] = Ri >= ui ? Ri - ui : 0
+             } while (--ei);
+             ei = ui, Ui = ei;
+             do {
+               Ri = ii.prev[--Ui], ii.prev[Ui] = Ri >= ui ? Ri - ui : 0
+             } while (--ei);
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L225-L260` → after: `L392-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L392-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L392-L399) · [Before (L225-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L225-L260)

```diff
-       }
-       open() {
-         return this.opening ??= new Promise(((VV, GV) => {
-           const FV = indexedDB.open(kV.g, 5);
-           FV.onupgradeneeded = VV => {
-             const GV = FV.result;
-             VV.oldVersion < 1 && (GV.createObjectStore("recordings", {
-               keyPath: "recordingId"
-             }), GV.createObjectStore("videoHeaders", {
-               keyPath: ["recordingId", "segmentId"]
-             }), GV.createObjectStore("videoChunks", {
-               keyPath: ["recordingId", "segmentId", "index"]
-             }), GV.createObjectStore("videoSequences", {
-               keyPath: ["recordingId", "segmentId"]
-             }), GV.createObjectStore("telemetry", {
-               keyPath: ["recordingId", "sequence"]
- ... (20 more removed lines; see GitHub link above)
+         return ii.insert = ii.strstart < 2 ? ii.strstart : 2, ui === Ru ? (ju(ii, !0), 0 === ii.strm.avail_out ? 3 : 4) : ii.last_lit && (ju(ii, !1), 0 === ii.strm.avail_out) ? 1 : 2
+       },
+       yu = (ii, ui) => {
+         let Ui, ei, Ri;
+         for (;;) {
+           if (ii.lookahead < su) {
+             if (fu(ii), ii.lookahead < su && ui === uu) return 1;
+             if (0 === ii.lookahead) break
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L262-L307` → after: `L401-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L401-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L401-L409) · [Before (L262-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L262-L307)

```diff
-         })), this.opening
-       }
-     }
-   },
-   42778: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => yV,
-       g: () => lV,
-       h: () => KV
-     });
-     var kV = FV(42766);
-     const iV = new TextEncoder;
- 
-     function lV(VV, GV) {
-       return new Blob([iV.encode(`${JSON.stringify(VV)}\n`), GV], {
-         type: "text/plain"
- ... (30 more removed lines; see GitHub link above)
+           if (Ui = 0, ii.lookahead >= 3 && (ii.ins_h = ru(ii, ii.ins_h, ii.window[ii.strstart + 3 - 1]), Ui = ii.prev[ii.strstart & ii.w_mask] = ii.head[ii.ins_h], ii.head[ii.ins_h] = ii.strstart), ii.prev_length = ii.match_length, ii.prev_match = ii.match_start, ii.match_length  … [truncated]
+             Ri = ii.strstart + ii.lookahead - 3, ei = Ci(ii, ii.strstart - 1 - ii.prev_match, ii.prev_length - 3), ii.lookahead -= ii.prev_length - 1, ii.prev_length -= 2;
+             do {
+               ++ii.strstart <= Ri && (ii.ins_h = ru(ii, ii.ins_h, ii.window[ii.strstart + 3 - 1]), Ui = ii.prev[ii.strstart & ii.w_mask] = ii.head[ii.ins_h], ii.head[ii.ins_h] = ii.strstart)
+             } while (0 !== --ii.prev_length);
+             if (ii.match_available = 0, ii.match_length = 2, ii.strstart++, ei && (ju(ii, !1), 0 === ii.strm.avail_out)) return 1
+           } else if (ii.match_available) {
+             if (ei = Ci(ii, 0, ii.window[ii.strstart - 1]), ei && ju(ii, !1), ii.strstart++, ii.lookahead--, 0 === ii.strm.avail_out) return 1
+           } else ii.match_available = 1, ii.strstart++, ii.lookahead--
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L309-L347` → after: `L411-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L411-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L411-L412) · [Before (L309-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L309-L347)

```diff
-         return "refused" === IV.outcome ? (console.info(`Session replay's part joiner refused to relay (${IV.reason}); uploading straight to storage.`), this.refused = !0, null) : IV.status
-       }
-       beacon(VV, GV, FV, kV) {
-         if (this.goesDirect(GV, FV)) return null;
-         const iV = lV({
-           token: this.token,
-           contentType: FV,
-           target: VV
-         }, GV);
-         return kV.sendUploadBeacon(this.relay.url, iV, iV.size)
-       }
-       goesDirect(VV, GV) {
-         return this.refused || this.nowMs() < this.skipUntilMs || VV.byteLength > this.relay.maxBytes || "video/mp4" === GV
-       }
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+         return ii.match_available && (ei = Ci(ii, 0, ii.window[ii.strstart - 1]), ii.match_available = 0), ii.insert = ii.strstart < 2 ? ii.strstart : 2, ui === Ru ? (ju(ii, !0), 0 === ii.strm.avail_out ? 3 : 4) : ii.last_lit && (ju(ii, !1), 0 === ii.strm.avail_out) ? 1 : 2
+       };
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L349-L350` → after: `L414-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L414-L415) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L349-L350)

```diff
-     function KV(VV) {
-       return 6e4 + Math.ceil(VV / 16384 * 1e3)
+     function Ku(ii, ui, Ui, ei, Ri) {
+       this.good_length = ii, this.max_lazy = ui, this.nice_length = Ui, this.max_chain = ei, this.func = Ri
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L352-L361` → after: `L417-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L417-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L417-L427) · [Before (L352-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L352-L361)

```diff
- 
-     function yV(VV, GV, FV) {
-       const iV = new FormData;
-       let lV = GV.byteLength + fV;
-       for (const [fV, KV] of Object.entries(VV.fields)) iV.append(fV, KV), lV += (0, kV.h)(fV) + (0, kV.h)(KV);
-       return iV.append("file", new Blob([GV], {
-         type: FV
-       })), {
-         form: iV,
-         byteLength: lV
+     const cu = [new Ku(0, 0, 0, 0, ((ii, ui) => {
+       let Ui = 65535;
+       for (Ui > ii.pending_buf_size - 5 && (Ui = ii.pending_buf_size - 5);;) {
+         if (ii.lookahead <= 1) {
+           if (fu(ii), 0 === ii.lookahead && ui === uu) return 1;
+           if (0 === ii.lookahead) break
+         }
+         ii.strstart += ii.lookahead, ii.lookahead = 0;
+         const ei = ii.block_start + Ui;
+         if ((0 === ii.strstart || ii.strstart >= ei) && (ii.lookahead = ii.strstart - ei, ii.strstart = ei, ju(ii, !1), 0 === ii.strm.avail_out)) return 1;
+         if (ii.strstart - ii.block_start >= ii.w_size - su && (ju(ii, !1), 0 === ii.strm.avail_out)) return 1
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L363-L371` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L429-L430) · [Before (L363-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L363-L371)

```diff
-     }
- 
-     function IV(VV, GV, FV) {
-       return new lV.d(`Segment ${VV} failed with ${GV}${null===FV?"":` (${FV})`}`, GV, FV)
-     }
- 
-     function dV(VV) {
-       if (VV < 200 || VV > 299) throw IV("POST", VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
-     }
+       return ii.insert = 0, ui === Ru ? (ju(ii, !0), 0 === ii.strm.avail_out ? 3 : 4) : (ii.strstart > ii.block_start && (ju(ii, !1), ii.strm.avail_out), 1)
+     })), new Ku(4, 4, 8, 4, Nu), new Ku(4, 5, 16, 8, Nu), new Ku(4, 6, 32, 32, Nu), new Ku(4, 4, 16, 16, yu), new Ku(8, 16, 32, 32, yu), new Ku(8, 16, 128, 128, yu), new Ku(8, 32, 128, 256, yu), new Ku(32, 128, 258, 1024, yu), new Ku(32, 258, 258, 4096, yu)];
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L373-L385` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L432-L433) · [Before (L373-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L373-L385)

```diff
-     function XV(VV, GV) {
-       if ((VV < 200 || VV > 299) && (!GV || 412 !== VV)) throw IV("PUT", VV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }
-     async function MV(VV) {
-       var GV, FV;
-       if (VV.ok) return null;
-       let kV;
-       try {
-         kV = await VV.text()
-       } catch (iV) {
-         return console.warn("Session replay couldn't read storage's error answer", iV), null
-       }
-       return null !== (GV = null === (FV = /<Code>([^<]+)<\/Code>/.exec(kV)) || void 0 === FV ? void 0 : FV[1]) && void 0 !== GV ? GV : null
+     function ou() {
+       this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = Yu, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, thi … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L387-L388` → after: `L435-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L435-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L435-L442) · [Before (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L387-L388)

```diff
-     class LV {
-       constructor(VV) {
+     const Fu = ii => {
+         if (!ii || !ii.state) return qu(ii, Gu);
+         ii.total_in = ii.total_out = 0, ii.data_type = zu;
+         const ui = ii.state;
+         return ui.pending = 0, ui.pending_out = 0, ui.wrap < 0 && (ui.wrap = -ui.wrap), ui.status = ui.wrap ? 42 : tu, ii.adler = 2 === ui.wrap ? 0 : 1, ui.last_flush = uu, wi(ui), mu
+       },
+       xu = ii => {
+         const ui = Fu(ii);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L390-L461` → after: `L444-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L444-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L444-L535) · [Before (L390-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L390-L461)

```diff
-         let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = VV, this.deadline = void 0, this.relay = void 0, this.deadline = FV.deadline, this.relay = null !== (GV = FV.relay) && void 0 !== GV ? GV : null
-       }
-       requestPutUrl(VV) {
-         return this.presign(VV)
-       }
-       requestPostTargets(VV) {
-         return this.presign(VV)
-       }
-       async presign(VV) {
-         const GV = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
-           },
-           body: JSON.stringify(VV),
- ... (56 more removed lines; see GitHub link above)
+         return ui === mu && ((Ui = ii.state).window_size = 2 * Ui.w_size, gu(Ui.head), Ui.max_lazy_match = cu[Ui.level].max_lazy, Ui.good_match = cu[Ui.level].good_length, Ui.nice_match = cu[Ui.level].nice_length, Ui.max_chain_length = cu[Ui.level].max_chain, Ui.strstart = 0, Ui. … [truncated]
+       },
+       au = (ii, ui, Ui, ei, Ri, Wi) => {
+         if (!ii) return Gu;
+         let mi = 1;
+         if (ui === Su && (ui = 6), ei < 0 ? (mi = 0, ei = -ei) : ei > 15 && (mi = 2, ei -= 16), Ri < 1 || Ri > 9 || Ui !== Yu || ei < 8 || ei > 15 || ui < 0 || ui > 9 || Wi < 0 || Wi > Xu) return qu(ii, Gu);
+         8 === ei && (ei = 9);
+         const li = new ou;
+         return ii.state = li, li.strm = ii, li.wrap = mi, li.gzhead = null, li.w_bits = ei, li.w_size = 1 << li.w_bits, li.w_mask = li.w_size - 1, li.hash_bits = Ri + 7, li.hash_size = 1 << li.hash_bits, li.hash_mask = li.hash_size - 1, li.hash_shift = ~~((li.hash_bits + 3 - 1) / … [truncated]
+       };
+     var Au = {
+       deflateInit: (ii, ui) => au(ii, ui, Yu, 15, 8, Qu),
+       deflateInit2: au,
+       deflateReset: xu,
+       deflateResetKeep: Fu,
+       deflateSetHeader: (ii, ui) => ii && ii.state ? 2 !== ii.state.wrap ? Gu : (ii.state.gzhead = ui, mu) : Gu,
+ ... (76 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L463-L472` → after: `L537-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L537-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L537-L553) · [Before (L463-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L463-L472)

```diff
-       }
-       async requestPostTargets(VV) {
-         return {
-           targets: Array.from({
-             length: VV.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
+         return ui !== Ru ? mu : Ri.wrap <= 0 ? lu : (2 === Ri.wrap ? (nu(Ri, 255 & ii.adler), nu(Ri, ii.adler >> 8 & 255), nu(Ri, ii.adler >> 16 & 255), nu(Ri, ii.adler >> 24 & 255), nu(Ri, 255 & ii.total_in), nu(Ri, ii.total_in >> 8 & 255), nu(Ri, ii.total_in >> 16 & 255), nu(Ri … [truncated]
+       },
+       deflateEnd: ii => {
+         if (!ii || !ii.state) return Gu;
+         const ui = ii.state.status;
+         return 42 !== ui && 69 !== ui && 73 !== ui && 91 !== ui && ui !== Ou && ui !== tu && ui !== Tu ? qu(ii, Gu) : (ii.state = null, ui === tu ? qu(ii, Iu) : mu)
+       },
+       deflateSetDictionary: (ii, ui) => {
+         let Ui = ui.length;
+         if (!ii || !ii.state) return Gu;
+         const ei = ii.state,
+           Ri = ei.wrap;
+         if (2 === Ri || 1 === Ri && 42 !== ei.status || ei.lookahead) return Gu;
+         if (1 === Ri && (ii.adler = ai(ii.adler, ui, Ui, 0)), ei.wrap = 0, Ui >= ei.w_size) {
+           0 === Ri && (gu(ei.head), ei.strstart = 0, ei.block_start = 0, ei.insert = 0);
+           let ii = new Uint8Array(ei.w_size);
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L474-L526` → after: `L555-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L555-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L555-L564) · [Before (L474-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L474-L526)

```diff
-       }
-       put() {
-         return Promise.resolve()
-       }
-       post() {
-         return Promise.resolve()
-       }
-     }
-   },
-   42742: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => fV
-     });
-     var kV = FV(41449),
-       iV = FV.n(kV);
- 
- ... (37 more removed lines; see GitHub link above)
+         const Wi = ii.avail_in,
+           mi = ii.next_in,
+           li = ii.input;
+         for (ii.avail_in = Ui, ii.next_in = 0, ii.input = ui, fu(ei); ei.lookahead >= 3;) {
+           let ii = ei.strstart,
+             ui = ei.lookahead - 2;
+           do {
+             ei.ins_h = ru(ei, ei.ins_h, ei.window[ii + 3 - 1]), ei.prev[ii & ei.w_mask] = ei.head[ei.ins_h], ei.head[ei.ins_h] = ii, ii++
+           } while (--ui);
+           ei.strstart = ii, ei.lookahead = 2, fu(ei)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L528-L561` → after: `L566-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L566-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L566-L577) · [Before (L528-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L528-L561)

```diff
-         return this.worker.onmessage = VV => {
-           const {
-             id: GV,
-             bytes: FV,
-             inflatedBytes: kV
-           } = VV.data, iV = this.waiting.get(GV);
-           this.waiting.delete(GV), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === iV || void 0 === iV || iV.resolve({
-             bytes: FV,
-             inflatedBytes: kV
-           })
-         }, this.worker.onerror = VV => {
-           this.broke(VV.message || "it didn't load")
-         }, this.worker.onmessageerror = () => {
-           this.broke("a reply couldn't be read")
-         }, this.worker
-       }
- ... (18 more removed lines; see GitHub link above)
+         return ei.strstart += ei.lookahead, ei.block_start = ei.strstart, ei.insert = ei.lookahead, ei.lookahead = 0, ei.match_length = ei.prev_length = 2, ei.match_available = 0, ii.next_in = mi, ii.input = li, ii.avail_in = Wi, ei.wrap = Ri, mu
+       },
+       deflateInfo: "pako deflate (from Nodeca project)"
+     };
+     const Mu = (ii, ui) => Object.prototype.hasOwnProperty.call(ii, ui);
+     var bu = function(ii) {
+         const ui = Array.prototype.slice.call(arguments, 1);
+         for (; ui.length;) {
+           const Ui = ui.shift();
+           if (Ui) {
+             if ("object" !== typeof Ui) throw new TypeError(Ui + "must be non-object");
+             for (const ui in Ui) Mu(Ui, ui) && (ii[ui] = Ui[ui])
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L563-L565` → after: `L579-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L579-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L579-L596) · [Before (L563-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L563-L565)

```diff
-           of this.waiting.values()) FV(VV);
-         this.waiting.clear()
-       }
+         }
+         return ii
+       },
+       Ju = ii => {
+         let ui = 0;
+         for (let ei = 0, Ri = ii.length; ei < Ri; ei++) ui += ii[ei].length;
+         const Ui = new Uint8Array(ui);
+         for (let ei = 0, Ri = 0, Wi = ii.length; ei < Wi; ei++) {
+           let ui = ii[ei];
+           Ui.set(ui, Ri), Ri += ui.length
+         }
+         return Ui
+       };
+     let wu = !0;
+     try {
+       String.fromCharCode.apply(null, new Uint8Array(1))
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L567-L572` → after: `L598-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L598-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L598-L654) · [Before (L567-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L567-L572)

```diff
-   },
-   42730: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => iV
-     });
-     var kV = FV(42732);
+     const Bu = new Uint8Array(256);
+     for (let Ye = 0; Ye < 256; Ye++) Bu[Ye] = Ye >= 252 ? 6 : Ye >= 248 ? 5 : Ye >= 240 ? 4 : Ye >= 224 ? 3 : Ye >= 192 ? 2 : 1;
+     Bu[254] = Bu[254] = 1;
+     var pu = ii => {
+         if ("function" === typeof TextEncoder && TextEncoder.prototype.encode) return (new TextEncoder).encode(ii);
+         let ui, Ui, ei, Ri, Wi, mi = ii.length,
+           li = 0;
+         for (Ri = 0; Ri < mi; Ri++) Ui = ii.charCodeAt(Ri), 55296 === (64512 & Ui) && Ri + 1 < mi && (ei = ii.charCodeAt(Ri + 1), 56320 === (64512 & ei) && (Ui = 65536 + (Ui - 55296 << 10) + (ei - 56320), Ri++)), li += Ui < 128 ? 1 : Ui < 2048 ? 2 : Ui < 65536 ? 3 : 4;
+         for (ui = new Uint8Array(li), Wi = 0, Ri = 0; Wi < li; Ri++) Ui = ii.charCodeAt(Ri), 55296 === (64512 & Ui) && Ri + 1 < mi && (ei = ii.charCodeAt(Ri + 1), 56320 === (64512 & ei) && (Ui = 65536 + (Ui - 55296 << 10) + (ei - 56320), Ri++)), Ui < 128 ? ui[Wi++] = Ui : Ui < 20 … [truncated]
+         return ui
+       },
+       Lu = (ii, ui) => {
+         const Ui = ui || ii.length;
+         if ("function" === typeof TextDecoder && TextDecoder.prototype.decode) return (new TextDecoder).decode(ii.subarray(0, ui));
+         let ei, Ri;
+         const Wi = new Array(2 * Ui);
+ ... (41 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L575-L578` → after: `L657-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L657-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L657-L672) · [Before (L575-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L575-L578)

```diff
-       const GV = (new TextEncoder).encode(VV);
-       return {
-         bytes: (0, kV.b)(GV),
-         inflatedBytes: GV.byteLength
+       this.options = bu({
+         level: GU,
+         method: vU,
+         HS: 16384,
+         windowBits: 15,
+         memLevel: 8,
+         strategy: IU
+       }, ii || {});
+       let ui = this.options;
+       ui.raw && ui.windowBits > 0 ? ui.windowBits = -ui.windowBits : ui.gzip && ui.windowBits > 0 && ui.windowBits < 16 && (ui.windowBits += 16), this.err = 0, this.Bv = "", this.ended = !1, this.chunks = [], this.strm = new iU, this.strm.avail_out = 0;
+       let Ui = Au.deflateInit2(this.strm, ui.level, ui.method, ui.windowBits, ui.memLevel, ui.strategy);
+       if (Ui !== mU) throw new Error(bi[Ui]);
+       if (ui.header && Au.deflateSetHeader(this.strm, ui.header), ui.dictionary) {
+         let ii;
+         if (ii = "string" === typeof ui.dictionary ? pu(ui.dictionary) : "[object ArrayBuffer]" === uU.call(ui.dictionary) ? new Uint8Array(ui.dictionary) : ui.dictionary, Ui = Au.deflateSetDictionary(this.strm, ii), Ui !== mU) throw new Error(bi[Ui]);
+         this._dict_set = !0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L589-L592` → after: `L676-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L676-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L676-L679) · [Before (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L589-L592)

```diff
-     function lV() {
-       const VV = performance.now(),
-         GV = Date.now();
-       return Math.abs(GV - (VV + iV)) > kV && (iV = GV - VV), VV + iV
+     function PU(ii, ui) {
+       const Ui = new SU(ui);
+       if (Ui.push(ii, !0), Ui.err) throw Ui.Bv || bi[Ui.err];
+       return Ui.result
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L594-L610` → after: `L681-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L681-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L681-L844) · [Before (L594-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L594-L610)

```diff
-   },
-   42749: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => fV
-     });
-     var kV = FV(42754),
-       iV = FV(42759),
-       lV = FV(1572);
- 
-     function fV() {
-       return {
-         segmentUploadUrl: `${lV.clientSideServerUrls.indexUrl}${kV.o}`,
-         manifestUrl: `${lV.clientSideServerUrls.indexUrl}${kV.i}`,
-         timeline: {
-           url: `${lV.clientSideServerUrls.indexUrl}${iV.k}`,
-           maxEvents: iV.d,
- ... (1 more removed lines; see GitHub link above)
+     SU.prototype.push = function(ii, ui) {
+       const Ui = this.strm,
+         ei = this.options.HS;
+       let Ri, Wi;
+       if (this.ended) return !1;
+       for (Wi = ui === ~~ui ? ui : !0 === ui ? WU : UU, "string" === typeof ii ? Ui.input = pu(ii) : "[object ArrayBuffer]" === uU.call(ii) ? Ui.input = new Uint8Array(ii) : Ui.input = ii, Ui.next_in = 0, Ui.avail_in = Ui.input.length;;)
+         if (0 === Ui.avail_out && (Ui.output = new Uint8Array(ei), Ui.next_out = 0, Ui.avail_out = ei), (Wi === eU || Wi === RU) && Ui.avail_out <= 6) this.onData(Ui.output.subarray(0, Ui.next_out)), Ui.avail_out = 0;
+         else {
+           if (Ri = Au.deflate(Ui, Wi), Ri === lU) return Ui.next_out > 0 && this.onData(Ui.output.subarray(0, Ui.next_out)), Ri = Au.deflateEnd(this.strm), this.onEnd(Ri), this.ended = !0, Ri === mU;
+           if (0 !== Ui.avail_out) {
+             if (Wi > 0 && Ui.next_out > 0) this.onData(Ui.output.subarray(0, Ui.next_out)), Ui.avail_out = 0;
+             else if (0 === Ui.avail_in) break
+           } else this.onData(Ui.output)
+         } return !0
+     }, SU.prototype.onData = function(ii) {
+       this.chunks.push(ii)
+ ... (148 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L613-L622` → after: `L847-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L847-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L847-L861) · [Before (L613-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L613-L622)

```diff
-     }
-   },
-   42766: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => iV,
-       f: () => fV,
-       h: () => lV
-     });
-     var kV = FV(2290);
-     const iV = 32768;
+       return 0 !== qi && (Ri[Di + qi] = Xi - Oi << 24 | 64 << 16), li.bits = di, 0
+     };
+     const {
+       Z_FINISH: OU,
+       Z_BLOCK: tU,
+       Z_TREES: TU,
+       Z_OK: qU,
+       Z_STREAM_END: hU,
+       Z_NEED_DICT: gU,
+       Z_STREAM_ERROR: rU,
+       Z_DATA_ERROR: kU,
+       Z_MEM_ERROR: jU,
+       Z_BUF_ERROR: nU,
+       Z_DEFLATED: VU
+     } = Ji, HU = 12, EU = 30, fU = ii => (ii >>> 24 & 255) + (ii >>> 8 & 65280) + ((65280 & ii) << 8) + ((255 & ii) << 24);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L624-L625` → after: `L863-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L863-L864) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L624-L625)

```diff
-     function lV(VV) {
-       return (new TextEncoder).encode(VV).byteLength
+     function NU() {
+       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L627-L636` → after: `L866-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L866-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L866-L876) · [Before (L627-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L627-L636)

```diff
-     const fV = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(VV, GV, FV, iV, lV) {
-         if (this.inFlightBytes + FV > 49152) return await fetch(VV, GV);
-         this.inFlightBytes += FV, this.countLabel(iV, 1), null === lV || void 0 === lV || lV(!0);
-         const fV = () => {
-           this.inFlightBytes -= FV, this.countLabel(iV, -1)
-         };
+     const yU = ii => {
+         if (!ii || !ii.state) return rU;
+         const ui = ii.state;
+         return ii.total_in = ii.total_out = ui.total = 0, ii.Bv = "", ui.wrap && (ii.adler = 1 & ui.wrap), ui.mode = 1, ui.last = 0, ui.havedict = 0, ui.dmax = 32768, ui.head = null, ui.hold = 0, ui.bits = 0, ui.lencode = ui.lendyn = new Int32Array(852), ui.distcode = ui.distdyn  … [truncated]
+       },
+       KU = ii => {
+         if (!ii || !ii.state) return rU;
+         const ui = ii.state;
+         return ui.wsize = 0, ui.whave = 0, ui.wnext = 0, yU(ii)
+       },
+       cU = (ii, ui) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L638-L646` → after: `L878-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L878-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L878-L903) · [Before (L638-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L638-L646)

```diff
-         try {
-           KV = await fetch(VV, {
-             ...GV,
-             keepalive: !0
-           })
-         } catch (IV) {
-           var yV;
-           if (fV(), null !== (yV = GV.signal) && void 0 !== yV && yV.aborted || (0, kV.e)()) throw IV;
-           return console.info("Session replay keepalive request failed; retrying without keepalive.", IV), null === lV || void 0 === lV || lV(!1), await fetch(VV, GV)
+         if (!ii || !ii.state) return rU;
+         const ei = ii.state;
+         return ui < 0 ? (Ui = 0, ui = -ui) : (Ui = 1 + (ui >> 4), ui < 48 && (ui &= 15)), ui && (ui < 8 || ui > 15) ? rU : (null !== ei.window && ei.wbits !== ui && (ei.window = null), ei.wrap = Ui, ei.wbits = ui, KU(ii))
+       },
+       oU = (ii, ui) => {
+         if (!ii) return rU;
+         const Ui = new NU;
+         ii.state = Ui, Ui.window = null;
+         const ei = cU(ii, ui);
+         return ei !== qU && (ii.state = null), ei
+       };
+     let FU, xU, aU = !0;
+     const AU = ii => {
+         if (aU) {
+           FU = new Int32Array(512), xU = new Int32Array(32);
+           let ui = 0;
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L648-L710` → after: `L905-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L905-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L905-L1324) · [Before (L648-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L648-L710)

```diff
-         return fV(), KV
-       }
-       isInFlight(VV) {
-         var GV;
-         return (null !== (GV = this.inFlightLabels.get(VV)) && void 0 !== GV ? GV : 0) > 0
-       }
-       sendBeacon(VV, GV) {
-         const FV = lV(GV);
-         return !(this.inFlightBytes + FV > 57344) && this.beaconSent(navigator.sendBeacon(VV, new Blob([GV], {
-           type: "text/plain"
-         })), FV)
-       }
-       sendUploadBeacon(VV, GV, FV) {
-         return !(this.inFlightBytes + FV > 40960) && this.beaconSent(navigator.sendBeacon(VV, GV), FV)
-       }
-       countLabel(VV, GV) {
- ... (47 more removed lines; see GitHub link above)
+         ii.lencode = FU, ii.lenbits = 9, ii.distcode = xU, ii.distbits = 5
+       },
+       MU = (ii, ui, Ui, ei) => {
+         let Ri;
+         const Wi = ii.state;
+         return null === Wi.window && (Wi.wsize = 1 << Wi.wbits, Wi.wnext = 0, Wi.whave = 0, Wi.window = new Uint8Array(Wi.wsize)), ei >= Wi.wsize ? (Wi.window.set(ui.subarray(Ui - Wi.wsize, Ui), 0), Wi.wnext = 0, Wi.whave = Wi.wsize) : (Ri = Wi.wsize - Wi.wnext, Ri > ei && (Ri =  … [truncated]
+       };
+     var bU = {
+       inflateReset: KU,
+       inflateReset2: cU,
+       inflateResetKeep: yU,
+       inflateInit: ii => oU(ii, 15),
+       inflateInit2: oU,
+       inflate: (ii, ui) => {
+         let Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si, Pi, Di, Zi, Xi, Qi, zi, Yi, di, si, Oi, ti, Ti, qi = 0;
+         const gi = new Uint8Array(4);
+ ... (404 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L712-L745` → after: `L1326-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L1326-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L1326-L1336) · [Before (L712-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L712-L745)

```diff
-     function KV(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iV;
-       const {
-         domSegments: KV,
-         ...yV
-       } = VV.manifest, IV = () => ({
-         ...VV,
-         manifest: {
-           ...yV,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), dV = (0, kV.h)(JSON.stringify(IV())), XV = [];
-       let MV = {
- ... (18 more removed lines; see GitHub link above)
+     function Re(ii) {
+       this.options = bu({
+         HS: 65536,
+         windowBits: 15,
+         to: ""
+       }, ii || {});
+       const ui = this.options;
+       ui.raw && ui.windowBits >= 0 && ui.windowBits < 16 && (ui.windowBits = -ui.windowBits, 0 === ui.windowBits && (ui.windowBits = -15)), !(ui.windowBits >= 0 && ui.windowBits < 16) || ii && ii.windowBits || (ui.windowBits += 32), ui.windowBits > 15 && ui.windowBits < 48 && 0 = … [truncated]
+       let Ui = bU.inflateInit2(this.strm, ui.windowBits);
+       if (Ui !== LU) throw new Error(bi[Ui]);
+       if (this.header = new JU, bU.inflateGetHeader(this.strm, this.header), ui.dictionary && ("string" === typeof ui.dictionary ? ui.dictionary = pu(ui.dictionary) : "[object ArrayBuffer]" === wU.call(ui.dictionary) && (ui.dictionary = new Uint8Array(ui.dictionary)), ui.raw && ( … [truncated]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L748-L773` → after: `L1339-L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L1339-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L1339-L1342) · [Before (L748-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L748-L773)

```diff
-     function yV(VV) {
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV;
-       return KV(VV, function(VV) {
-         var GV;
-         return [...VV.creatorGrants.map((VV => ({
-           list: "creatorGrants",
-           value: VV
-         }))), ...VV.manifest.games.map((VV => ({
-           list: "games",
-           value: VV
-         }))), ...VV.manifest.videoSegments.map((VV => ({
-           list: "videoSegments",
-           value: VV
-         }))), ...VV.manifest.telemetrySegments.map((VV => ({
-           list: "telemetrySegments",
-           value: VV
- ... (10 more removed lines; see GitHub link above)
+     function We(ii, ui) {
+       const Ui = new Re(ui);
+       if (Ui.push(ii), Ui.err) throw Ui.Bv || bi[Ui.err];
+       return Ui.result
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L775-L783` → after: `L1344-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L1344-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L1344-L1369) · [Before (L775-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L775-L783)

```diff
-   },
-   42783: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => kV
-     });
-     class kV extends Error {
-       constructor(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(VV), this.status = GV, this.storageCode = FV
+     Re.prototype.push = function(ii, ui) {
+       const Ui = this.strm,
+         ei = this.options.HS,
+         Ri = this.options.dictionary;
+       let Wi, mi, li;
+       if (this.ended) return !1;
+       for (mi = ui === ~~ui ? ui : !0 === ui ? pU : BU, "[object ArrayBuffer]" === wU.call(ii) ? Ui.input = new Uint8Array(ii) : Ui.input = ii, Ui.next_in = 0, Ui.avail_in = Ui.input.length;;) {
+         for (0 === Ui.avail_out && (Ui.output = new Uint8Array(ei), Ui.next_out = 0, Ui.avail_out = ei), Wi = bU.inflate(Ui, mi), Wi === ie && Ri && (Wi = bU.inflateSetDictionary(Ui, Ri), Wi === LU ? Wi = bU.inflate(Ui, mi) : Wi === Ue && (Wi = ie)); Ui.avail_in > 0 && Wi === CU  … [truncated]
+         switch (Wi) {
+           case ue:
+           case Ue:
+           case ie:
+           case ee:
+             return this.onEnd(Wi), this.ended = !0, !1
+         }
+         if (li = Ui.avail_out, Ui.next_out && (0 === Ui.avail_out || Wi === CU))
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L785-L817` → after: `L1371-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L1371-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/329.js#L1371-L1407) · [Before (L785-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/329.js#L785-L817)

```diff
-     }
-   },
-   42759: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => iV,
-       d: () => lV,
-       g: () => fV,
-       i: () => KV,
-       k: () => kV
-     });
-     const kV = "/index/replay/timeline",
-       iV = 102400,
-       lV = 100,
-       fV = 64,
-       KV = 32768
-   },
- ... (17 more removed lines; see GitHub link above)
+       return !0
+     }, Re.prototype.onData = function(ii) {
+       this.chunks.push(ii)
+     }, Re.prototype.onEnd = function(ii) {
+       ii === LU && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = Ju(this.chunks)), this.chunks = [], this.err = ii, this.Bv = this.strm.Bv
+     };
+     var me = {
+       Inflate: Re,
+       inflate: We,
+       inflateRaw: function(ii, ui) {
+         return (ui = ui || {}).raw = !0, We(ii, ui)
+       },
+       ungzip: We,
+       constants: Ji
+     };
+     const {
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/330.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/330.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L4-L29` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/330.js#L4-L6) · [Before (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/330.js#L4-L29)

```diff
-   44135: (VV, GV, FV) => {
-     FV.d(GV, {
-       A: () => CV,
-       B: () => SV,
-       C: () => mV,
-       G: () => NV,
-       H: () => EV,
-       K: () => ZV,
-       O: () => rV,
-       R: () => yG,
-       T: () => JV,
-       X: () => vV,
-       _: () => WV,
-       ab: () => UV,
-       bb: () => QV,
-       d: () => iG,
- ... (10 more removed lines; see GitHub link above)
+   42719: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => Qi
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L31-L56` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/330.js#L8-L17) · [Before (L31-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/330.js#L31-L56)

```diff
-     var kV = FV(1909),
-       iV = FV(1194),
-       lV = FV(27),
-       fV = FV(1690),
-       KV = FV(4268),
-       yV = FV(7735),
-       IV = FV(7847),
-       dV = FV(1016),
-       XV = FV(6453);
-     let MV, LV = !1,
-       jV = !1,
-       RV = !1,
-       eV = !1;
-     const gV = 1300,
-       YV = 3e3;
-     let wV = 0,
- ... (10 more removed lines; see GitHub link above)
+     Ui(42712);
+     var ei = Ui(80),
+       Ri = Ui(2051),
+       Wi = Ui(1470),
+       mi = Ui(1803),
+       li = Ui(1466),
+       Gi = Ui(7566),
+       Ii = Ui(2013),
+       vi = Ui(1557);
+     let Si;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L63` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/330.js#L26) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/330.js#L63)

```diff
-       return tV
+       Si = null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L67-L198` → after: `L32-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L32-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/330.js#L32-L56) · [Before (L67-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/330.js#L67-L198)

```diff
-       return pV
-     }
- 
-     function UV() {
-       return (0, fV.z)() && !pV
-     }
- 
-     function JV(VV) {
-       let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (VV !== pV) {
-         pV = VV;
-         for (const VV of [...BV]) VV(pV);
-         GV && FG()
-       }
-     }
- 
- ... (116 more removed lines; see GitHub link above)
+       const {
+         t: ii
+       } = (0, Wi.H)(), [ui] = (0, ei.useState)(Pi);
+       return (0, ei.useEffect)((() => Di), []), (0, Xi.jsxs)(Gi.e, {
+         children: [(0, Xi.jsxs)("main", {
+           className: "GiftCardPageBody GiftCardRedeemPage",
+           children: [(0, Xi.jsx)("header", {
+             className: "GiftCardPageHeader",
+             children: (0, Xi.jsx)("h1", {
+               className: "FullyFancyText",
+               children: ii("giftCard:heading")
+             })
+           }), (0, Xi.jsx)(vi.e, {
+             level: 2,
+             surface: "panel",
+             className: "GiftCardRedeemPanel",
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L201-L467` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/330.js#L59) · [Before (L201-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/330.js#L201-L467)

```diff
-   42815: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => RV,
-       g: () => eV,
-       h: () => gV,
-       k: () => dV,
-       o: () => jV,
-       p: () => MV,
-       r: () => IV,
-       t: () => LV,
-       w: () => XV
-     });
-     var kV = FV(41457);
-     const iV = {
-       memoryBytes: () => 0,
-       busy: () => !1
- ... (251 more removed lines; see GitHub link above)
+   42712: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/331.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/331.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824)

#### 1. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L4)

```diff
-   42846: (VV, GV, FV) => {
+   42817: (ii, ui, Ui) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L6-L7)

```diff
-       e: () => oI,
-       g: () => NL
+       b: () => Ii
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L9-L131` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L8-L9) · [Before (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L9-L131)

```diff
-     const kV = "0.9.4",
-       iV = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: kV
-       };
-     var lV = iV;
-     const fV = "$early_access_features",
-       KV = "$active_feature_flags",
-       yV = "$feature_flag_details",
-       IV = "$feature_flag_errors",
-       dV = "$feature_flag_evaluated_at",
-       XV = "$feature_flag_request_id",
-       MV = "$minimal_flag_called_events",
-       LV = "$enabled_feature_flags",
- ... (107 more removed lines; see GitHub link above)
+     var ei = Ui(7554);
+     const Ri = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L133-L134` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L11-L18) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L133-L134)

```diff
-     function MF(VV, GV) {
-       return -1 !== VV.indexOf(GV)
+     function Wi(ii) {
+       return new Promise(((ui, Ui) => {
+         ii.onsuccess = () => {
+           ui(ii.result)
+         }, ii.onerror = () => {
+           Ui(ii.error)
+         }
+       }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L144-L159` → after: `L22-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L22-L29) · [Before (L144-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L144-L159)

```diff
-       var GV;
-       const FV = [];
-       return null !== (GV = JSON.stringify(VV, (function(VV, GV) {
-         if ("bigint" == typeof GV) return GV.toString();
-         if ("function" != typeof GV && "symbol" != typeof GV) {
-           if (GV instanceof Error) return {
-             name: GV.name,
-             message: GV.message,
-             stack: GV.stack
-           };
-           if (GV && "object" == typeof GV) {
-             for (; FV.length > 0 && FV[FV.length - 1] !== this;) FV.pop();
-             if (FV.includes(GV)) return "[Circular]";
-             FV.push(GV)
-           }
-           return GV
+       return new Promise(((ui, Ui) => {
+         ii.oncomplete = () => {
+           ui()
+         }, ii.onerror = () => {
+           Ui(ii.error)
+         }, ii.onabort = () => {
+           var ui;
+           Ui(null !== (ui = ii.error) && void 0 !== ui ? ui : new Error("IndexedDB transaction aborted"))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L161` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L31) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L161)

```diff
-       }))) && void 0 !== GV ? GV : "null"
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L191` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L35) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L191)

```diff
-       return null === VV || "object" != typeof VV
+       return IDBKeyRange.bound([ii], [ii, []])
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L195` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L39) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L195)

```diff
-       return {}.toString.call(VV) === `[object ${GV}]`
+       return IDBKeyRange.bound([ii, ui], [ii, ui, []])
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L197-L207` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L41-L43) · [Before (L197-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L197-L207)

```diff
- 
-     function EF(VV) {
-       switch ({}.toString.call(VV)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return rF(VV, Error)
+     class Ii {
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L209-L219` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L45-L46) · [Before (L209-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L209-L219)

```diff
-     }
- 
-     function uF(VV) {
-       return "u" > typeof Event && rF(VV, Event)
-     }
- 
-     function rF(VV, GV) {
-       try {
-         return VV instanceof GV
-       } catch (VV) {
-         return !1
+       get working() {
+         return !this.failed
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L221-L231` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L48-L53) · [Before (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L221-L231)

```diff
-     }
-     const ZF = [!0, "true", 1, "1", "yes"],
-       WF = VV => MF(ZF, VV),
-       vF = [!1, "false", 0, "0", "no"];
- 
-     function SF(VV, GV, FV, kV, iV, lV, fV) {
-       try {
-         var KV = VV[lV](fV),
-           yV = KV.value
-       } catch (VV) {
-         return void FV(VV)
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
+         }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L233-L248` → after: `L55-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L55-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L55-L83) · [Before (L233-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L233-L248)

```diff
-       KV.done ? GV(yV) : Promise.resolve(yV).then(kV, iV)
-     }
- 
-     function PF(VV) {
-       return function() {
-         var GV = this,
-           FV = arguments;
-         return new Promise((function(kV, iV) {
-           var lV = VV.apply(GV, FV);
- 
-           function fV(VV) {
-             SF(lV, kV, iV, fV, KV, "next", VV)
-           }
- 
-           function KV(VV) {
-             SF(lV, kV, iV, fV, KV, "throw", VV)
+       putRecording(ii) {
+         this.write(["recordings"], (ui => {
+           ui.objectStore("recordings").put(ii)
+         }))
+       }
+       putVideoSequence(ii, ui, Ui) {
+         this.write(["recordings", "videoSequences"], (ei => {
+           ei.objectStore("recordings").put(ii), ei.objectStore("videoSequences").put({
+             recordingId: ii.recordingId,
+             segmentId: ui,
+             sequence: Ui
+           })
+         }))
+       }
+       appendVideo(ii, ui) {
+         this.write(["videoHeaders", "videoChunks"], (Ui => {
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L253-L279` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L87-L90) · [Before (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L253-L279)

```diff
-     }
-     const HF = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       nF = new Map,
-       xF = function(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!VV) return !1;
-         const FV = function(VV, GV) {
-             let FV = "";
-             for (let kV = 0; GV.length > kV; kV++) {
-               const VV = GV[kV];
-               FV += VV.length + ":" + VV
-             }
-             return VV.length + ":" + VV + "|" + GV.length + ":" + FV
-           }(VV, GV),
-           kV = nF.get(FV);
-         if (void 0 !== kV) return kV;
- ... (11 more removed lines; see GitHub link above)
+       removeVideoChunks(ii, ui) {
+         this.write(["videoChunks"], (Ui => {
+           Ui.objectStore("videoChunks").delete(Gi(ii, ui))
+         }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L281-L283` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L92-L95) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L281-L283)

```diff
-       _applyRefill(VV, GV) {
-         const FV = Math.floor((GV - VV.lastAccess) / this._refillInterval);
-         FV > 0 && (VV.tokens = Math.min(VV.tokens + FV * this._refillRate, this._bucketSize), VV.lastAccess = VV.lastAccess + FV * this._refillInterval)
+       removeVideo(ii, ui) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Ui => {
+           Ui.objectStore("videoHeaders").delete([ii, ui]), Ui.objectStore("videoChunks").delete(Gi(ii, ui)), Ui.objectStore("videoSequences").delete([ii, ui]), Ui.objectStore("videoProgress").delete([ii, ui])
+         }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L285-L293` → after: `L97-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L97-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L97-L145) · [Before (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L285-L293)

```diff
-       consumeRateLimit(VV) {
-         var GV;
-         const FV = Date.now(),
-           kV = String(VV);
-         let iV = this._buckets[kV];
-         return iV ? this._applyRefill(iV, FV) : (iV = {
-           tokens: this._bucketSize,
-           lastAccess: FV
-         }, this._buckets[kV] = iV), 0 === iV.tokens || (iV.tokens--, 0 === iV.tokens && (null === (GV = this._onBucketRateLimited) || void 0 === GV || GV.call(this, VV)), 0 === iV.tokens)
+       putTelemetry(ii) {
+         this.write(["telemetry"], (ui => {
+           ui.objectStore("telemetry").put(ii)
+         }))
+       }
+       removeTelemetry(ii, ui) {
+         this.write(["telemetry"], (Ui => {
+           Ui.objectStore("telemetry").delete([ii, ui])
+         }))
+       }
+       putDom(ii) {
+         this.write(["dom"], (ui => {
+           ui.objectStore("dom").put(ii)
+         }))
+       }
+       queueDom(ii, ui, Ui) {
+ ... (33 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L295-L296` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L147-L149) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L295-L296)

```diff
-       stop() {
-         this._buckets = {}
+       async listRecordings() {
+         const ii = await this.open();
+         return await Wi(ii.transaction("recordings", "readonly").objectStore("recordings").getAll())
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L298-L404` → after: `L151-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L151-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L151-L170) · [Before (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L298-L404)

```diff
-     };
-     const zF = "Mobile",
-       bF = "Android",
-       hF = "Tablet",
-       QF = "Android Tablet",
-       Vk = "iPad",
-       Gk = "Apple Watch",
-       Fk = "Safari",
-       kk = "BlackBerry",
-       ik = "Samsung Internet",
-       lk = "Chrome",
-       fk = "Chrome iOS",
-       Kk = "Internet Explorer",
-       yk = "Internet Explorer Mobile",
-       Ik = "Opera",
-       dk = "Microsoft Edge",
- ... (91 more removed lines; see GitHub link above)
+       async read(ii) {
+         const ui = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
+           Ui = li(ii.recordingId),
+           ei = ii => Wi(ui.objectStore(ii).getAll(Ui)),
+           [Ri, mi, Gi, Ii, vi, Si, Pi, Di] = await Promise.all([ei("videoHeaders"), ei("videoChunks"), ei("videoSequences"), ei("videoProgress"), ei("telemetry"), ei("dom"), ei("domTail"), ei("timeline")]);
+         return {
+           recording: ii,
+           telemetry: vi,
+           dom: Si,
+           domTails: Pi,
+           timeline: Di,
+           video: Ri.map((ii => {
+             var ui, Ui, ei;
+             return {
+               header: ii,
+               sequence: null !== (ui = null === (Ui = Gi.find((ui => ui.segmentId === ii.segmentId))) || void 0 === Ui ? void 0 : Ui.sequence) && void 0 !== ui ? ui : null,
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L406-L419` → after: `L172-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L172-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L172-L203) · [Before (L406-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L406-L419)

```diff
-         return null
-       },
-       zk = [
-         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), VV => [Rk, VV && VV[1] || ""]],
-         [new RegExp(Lk, "i"), [Lk, ""]],
-         [new RegExp(jk, "i"), [jk, ""]],
-         [Hk, [kk, ""]],
-         [new RegExp(Yk, "i"), (VV, GV) => {
-           if (/Phone/.test(GV) || /WPDesktop/.test(GV)) return [wk, ""];
-           if (new RegExp(zF).test(GV) && !/IEMobile\b/.test(GV)) return ["Windows Mobile", ""];
-           const FV = /Windows NT ([0-9.]+)/i.exec(GV);
-           if (FV && FV[1]) {
-             let VV = nk[FV[1]] || "";
-             return /arm/i.test(GV) && (VV = "RT"), [Yk, VV]
+       }
+       async deleteRecording(ii) {
+         const ui = (await this.open()).transaction([...Ri], "readwrite");
+         ui.objectStore("recordings").delete(ii);
+         for (const Ui of Ri.slice(1)) ui.objectStore(Ui).delete(li(ii));
+         await mi(ui)
+       }
+       async forgetSent(ii, ui) {
+         const Ui = (await this.open()).transaction([...Ri], "readwrite"),
+           {
+             recordingId: ei
+           } = ii;
+         Ui.objectStore("recordings").put(ii);
+         for (const Ri of ui.videoSegmentIds) Ui.objectStore("videoHeaders").delete([ei, Ri]), Ui.objectStore("videoChunks").delete(Gi(ei, Ri)), Ui.objectStore("videoSequences").delete([ei, Ri]), Ui.objectStore("videoProgress").delete([ei, Ri]);
+         for (const Ri of ui.telemetrySequences) Ui.objectStore("telemetry").delete([ei, Ri]);
+         for (const Ri of ui.domSequences) Ui.objectStore("dom").delete([ei, Ri]);
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L421-L483` → after: `L205-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L205-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L205-L223) · [Before (L421-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L421-L483)

```diff
-           return [Yk, ""]
-         }],
-         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, VV => VV && VV[3] ? ["iOS", [VV[3], VV[4], VV[5] || "0"].join(".")] : ["iOS", ""]],
-         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, VV => {
-           let GV = "";
-           return VV && VV.length >= 3 && (GV = qF(VV[2]) ? VV[3] : VV[2]), ["watchOS", GV]
-         }],
-         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), VV => VV && VV[2] ? [bF, [VV[2], VV[3], VV[4] || "0"].join(".")] : [bF, ""]],
-         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, VV => {
-           const GV = ["Mac OS X", ""];
-           return VV && VV[1] && (GV[1] = [VV[1], VV[2], VV[3] || "0"].join(".")), GV
-         }],
-         [/Mac/i, ["Mac OS X", ""]],
-         [/CrOS/, ["Chrome OS", ""]],
-         [/Linux|debian/i, ["Linux", ""]]
-       ],
- ... (47 more removed lines; see GitHub link above)
+         };
+         null === this.db ? this.open().then(ei, (ii => {
+           this.fail(ii)
+         })) : ei(this.db)
+       }
+       fail(ii) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", ii), this.dropTails())
+       }
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const ii = ii => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", ii)
+         };
+         try {
+           const ui = this.db.transaction(["domTail"], "readwrite");
+           for (const ii of this.tailRecordings) ui.objectStore("domTail").delete(li(ii));
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L486` → after: `L226-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L226-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L226-L263) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L486)

```diff
-       return GV
+       open() {
+         return this.opening ??= new Promise(((ii, ui) => {
+           const Ui = indexedDB.open(ei.k, 5);
+           Ui.onupgradeneeded = ii => {
+             const ui = Ui.result;
+             ii.oldVersion < 1 && (ui.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), ui.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), ui.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), ui.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), ui.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+             })), ii.oldVersion < 2 && ui.createObjectStore("videoProgress", {
+ ... (22 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L490-L495` → after: `L276-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L276-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L276-L283) · [Before (L490-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L490-L495)

```diff
-       if (!GV) return VV;
-       let FV = [];
-       try {
-         FV = Object.keys(GV)
-       } catch (VV) {
-         FV = []
+       return new Blob([Ri.encode(`${JSON.stringify(ii)}\n`), ui], {
+         type: "text/plain"
+       })
+     }
+     class mi {
+       constructor(ii, ui) {
+         let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.token = ii, this.relay = ui, this.nowMs = Ui, this.refused = !1, this.skipUntilMs = 0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L497` → after: `L285-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L285-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L285-L299) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L497)

```diff
-       for (const kV of FV) {
+       async send(ii, ui, Ui, Ri, mi) {
+         if (this.goesDirect(ui, Ui)) return null;
+         const li = Wi({
+             token: this.token,
+             contentType: Ui,
+             target: ii
+           }, ui),
+           Gi = {
+             method: "POST",
+             headers: {
+               "Content-Type": "text/plain"
+             },
+             body: li,
+             signal: Ri
+           };
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L500` → after: `L302-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L302-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L302-L304) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L500)

```diff
-           FV = GV[kV]
+           const ii = ui.byteLength <= ei.c ? await ei.f.fetch(this.relay.url, Gi, li.size, Ui) : await fetch(this.relay.url, Gi);
+           if (!ii.ok) throw new Error(`HTTP ${ii.status}`);
+           if (Ii = await ii.json(), "refused" !== Ii.outcome && ("forwarded" !== Ii.outcome || !Number.isInteger(Ii.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(Ii)}`)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L502` → after: `L306-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L306-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L306-L307) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L502)

```diff
-           FV = ki
+           if (!0 === (null === mi || void 0 === mi ? void 0 : mi.aborted)) throw vi;
+           return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", vi), this.skipUntilMs = this.nowMs() + 12e4, null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L504-L509` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L309) · [Before (L504-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L504-L509)

```diff
-         Object.defineProperty(VV, kV, {
-           value: FV,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
+         return "refused" === Ii.outcome ? (console.info(`Session replay's part joiner refused to relay (${Ii.reason}); uploading straight to storage.`), this.refused = !0, null) : Ii.status
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L511-L536` → after: `L311-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L311-L318) · [Before (L511-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L511-L536)

```diff
-       return VV
-     }
-     Date, Date;
-     const fi = 3e5;
-     var Ki = class {
-       record(VV) {
-         if ("too-large" === VV.kind) return;
-         if ("retry-later" !== VV.kind) return void this.reset();
-         if (!VV.retryAfterMs) return;
-         const GV = this.isOpen(),
-           FV = Date.now(),
-           kV = Math.min(VV.retryAfterMs, fi);
-         if (!GV) return this._installedAt = FV, void(this._until = FV + kV);
-         this._until = Math.max(this._until, Math.min(FV + kV, this._installedAt + fi))
-       }
-       remainingMs() {
- ... (10 more removed lines; see GitHub link above)
+       beacon(ii, ui, Ui, ei) {
+         if (this.goesDirect(ui, Ui)) return null;
+         const Ri = Wi({
+           token: this.token,
+           contentType: Ui,
+           target: ii
+         }, ui);
+         return ei.sendUploadBeacon(this.relay.url, Ri, Ri.size)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L538-L539` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L320-L321) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L538-L539)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
+       goesDirect(ii, ui) {
+         return this.refused || this.nowMs() < this.skipUntilMs || ii.byteLength > this.relay.maxBytes || "video/mp4" === ui
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L563` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L326) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L563)

```diff
-       return VV ? VV.split("#")[0] : VV
+       return void 0 === (null === ii || void 0 === ii ? void 0 : ii.relay) ? null : new mi(ii.token, ii.relay)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L565-L570` → after: `L328-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L328-L334) · [Before (L565-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L565-L570)

```diff
- 
-     function Mi(VV) {
-       try {
-         return VV()
-       } catch (VV) {
-         return
+     class Gi {
+       constructor() {
+         this.relays = new Map
+       }
+       for (ii) {
+         let ui = this.relays.get(ii.recordingId);
+         return void 0 === ui && (ui = li(ii.partJoiner), this.relays.set(ii.recordingId, ui)), ui
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L573-L600` → after: `L337-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L337-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L337-L347) · [Before (L573-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L573-L600)

```diff
- 
-     function Li(VV, GV) {
-       const FV = setTimeout(VV, GV);
-       return null != FV && FV.unref && (null == FV || FV.unref()), FV
-     }
- 
-     function ji(VV, GV, FV) {
-       return Ri.apply(this, arguments)
-     }
- 
-     function Ri() {
-       return (Ri = PF((function*(VV, GV, FV) {
-         let kV;
-         try {
-           return yield Promise.race([VV, new Promise(((VV, iV) => {
-             kV = Li((() => {
- ... (12 more removed lines; see GitHub link above)
+   },
+   42796: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Zi,
+       d: () => Di,
+       e: () => Gi
+     });
+     var ei = Ui(42773),
+       Ri = Ui(1495),
+       Wi = Ui(42791);
+     const mi = 1024;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L603-L607` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L350) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L603-L607)

```diff
-       return ei = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
-         return typeof VV
-       } : function(VV) {
-         return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
-       }, ei(VV)
+       return 6e4 + Math.ceil(ii / 16384 * 1e3)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L611-L637` → after: `L354-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L354-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L354-L361) · [Before (L611-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L611-L637)

```diff
-       return (GV = function(VV) {
-         var GV = function(VV) {
-           if ("object" != ei(VV) || !VV) return VV;
-           var GV = VV[Symbol.toPrimitive];
-           if (void 0 !== GV) {
-             var FV = GV.call(VV, "string");
-             if ("object" != ei(FV)) return FV;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(VV)
-         }(VV);
-         return "symbol" == ei(GV) ? GV : GV + ""
-       }(GV)) in VV ? Object.defineProperty(VV, GV, {
-         value: FV,
-         enumerable: !0,
-         configurable: !0,
- ... (11 more removed lines; see GitHub link above)
+       const Ri = new FormData;
+       let Wi = ui.byteLength + mi;
+       for (const [mi, li] of Object.entries(ii.fields)) Ri.append(mi, li), Wi += (0, ei.j)(mi) + (0, ei.j)(li);
+       return Ri.append("file", new Blob([ui], {
+         type: Ui
+       })), {
+         form: Ri,
+         byteLength: Wi
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L642-L651` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L365-L366) · [Before (L642-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L642-L651)

```diff
-     function wi(VV) {
-       for (var GV = 1; arguments.length > GV; GV++) {
-         var FV = null != arguments[GV] ? arguments[GV] : {};
-         GV % 2 ? Yi(Object(FV), !0).forEach((function(GV) {
-           gi(VV, GV, FV[GV])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : Yi(Object(FV)).forEach((function(GV) {
-           Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
-         }))
-       }
-       return VV
+     function Ii(ii, ui, Ui) {
+       return new Wi.c(`Segment ${ii} failed with ${ui}${null===Ui?"":` (${Ui})`}`, ui, Ui)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L656-L684` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L370) · [Before (L656-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L656-L684)

```diff
-       var GV;
-       const FV = globalThis._posthogChunkIds,
-         kV = globalThis._debugIds;
-       if (!FV && !kV) return;
-       const iV = FV ? Object.keys(FV) : [],
-         lV = kV ? Object.keys(kV) : [];
-       if (qi && Ti(FV, iV, Oi) && Ti(kV, lV, ti)) return qi;
-       Oi = FV ? wi({}, FV) : void 0, ti = kV ? wi({}, kV) : void 0, qi = {}, null !== (GV = oi) && void 0 !== GV || (oi = {});
-       const fV = (GV, FV) => {
-         for (const iV of GV) {
-           const GV = FV[iV];
-           if (!GV) continue;
-           const lV = null == oi ? void 0 : oi[iV];
-           if (lV) {
-             qi[lV] = GV;
-             continue
- ... (13 more removed lines; see GitHub link above)
+       if (ii < 200 || ii > 299) throw Ii("POST", ii, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L687-L688` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L373-L374) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L687-L688)

```diff
-     function Ti(VV, GV, FV) {
-       return VV && FV ? GV.length === Object.keys(FV).length && GV.every((GV => VV[GV] === FV[GV])) : VV === FV
+     function Si(ii, ui) {
+       if ((ii < 200 || ii > 299) && (!ui || 412 !== ii)) throw Ii("PUT", ii, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L690-L693` → after: `L376-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L376-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L376-L383) · [Before (L690-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L690-L693)

```diff
-     var ci = class {
-       constructor(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = VV, this.stackParser = GV, this.modifiers = FV
+     async function Pi(ii) {
+       var ui, Ui;
+       if (ii.ok) return null;
+       let ei;
+       try {
+         ei = await ii.text()
+       } catch (Ri) {
+         return console.warn("Session replay couldn't read storage's error answer", Ri), null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L695` → after: `L385-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L385-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L385-L389) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L695)

```diff
-       buildFromUnknown(VV) {
+       return null !== (ui = null === (Ui = /<Code>([^<]+)<\/Code>/.exec(ei)) || void 0 === Ui ? void 0 : Ui[1]) && void 0 !== ui ? ui : null
+     }
+     class Di {
+       constructor(ii) {
+         var ui;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L697-L707` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L391) · [Before (L697-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L697-L707)

```diff
-         const FV = GV && GV.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           kV = this.buildCoercingContext(FV, GV, 0).apply(VV),
-           iV = this.buildParsingContext(GV),
-           lV = this.parseStacktrace(kV, iV);
-         return {
-           $exception_list: this.convertToExceptionList(lV, FV),
-           $exception_level: "error"
-         }
+         this.segmentUploadUrl = ii, this.deadline = void 0, this.relay = void 0, this.deadline = Ui.deadline, this.relay = null !== (ui = Ui.relay) && void 0 !== ui ? ui : null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L709-L714` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L393-L394) · [Before (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L709-L714)

```diff
-       modifyFrames(VV) {
-         var GV = this;
-         return PF((function*() {
-           for (const FV of VV) FV.stacktrace && FV.stacktrace.frames && wF(FV.stacktrace.frames) && (FV.stacktrace.frames = yield GV.applyModifiers(FV.stacktrace.frames));
-           return VV
-         }))()
+       requestPutUrl(ii) {
+         return this.presign(ii)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L716-L723` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L396-L397) · [Before (L716-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L716-L723)

```diff
-       coerceFallback(VV) {
-         var GV;
-         return {
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (GV = VV.syntheticException) || void 0 === GV ? void 0 : GV.stack,
-           synthetic: !0
-         }
+       requestPostTargets(ii) {
+         return this.presign(ii)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L725-L735` → after: `L399-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L399-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L399-L430) · [Before (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L725-L735)

```diff
-       parseStacktrace(VV, GV) {
-         var FV;
-         let kV, iV;
-         if (null != VV.cause && (kV = this.parseStacktrace(VV.cause, GV)), "" != VV.stack && null != VV.stack) try {
-           iV = this.applyChunkIds(this.stackParser(VV.stack, VV.synthetic ? GV.skipFirstLines : 0), GV.chunkIdMap)
-         } catch (VV) {}
-         return wi(wi({}, VV), {}, {
-           cause: kV,
-           stack: iV,
-           errors: null === (FV = VV.errors) || void 0 === FV ? void 0 : FV.map((VV => this.parseStacktrace(VV, GV)))
-         })
+       async presign(ii) {
+         const ui = await fetch(this.segmentUploadUrl, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
+           },
+           body: JSON.stringify(ii),
+           signal: this.signal(6e4)
+         });
+         if (!ui.ok) throw new Wi.c(`Segment presign failed with ${ui.status}`, ui.status);
+         return await ui.json()
+       }
+       async put(ii, ui, Ui, Ri) {
+         const Wi = await this.sendThroughRelay({
+           method: "PUT",
+           url: ii,
+ ... (16 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L737-L738` → after: `L432-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L432-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L432-L447) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L737-L738)

```diff
-       applyChunkIds(VV, GV) {
-         return VV.map((VV => (VV.filename && GV && (VV.chunk_id = GV[VV.filename]), VV)))
+       async post(ii, ui, Ui) {
+         const Ri = await this.sendThroughRelay({
+           method: "POST",
+           url: ii.url,
+           fields: ii.fields
+         }, ui, Ui);
+         if (null !== Ri) return void vi(Ri);
+         const {
+           form: Wi,
+           byteLength: mi
+         } = Gi(ii, ui, Ui), Ii = {
+           method: "POST",
+           body: Wi,
+           signal: this.signal(li(mi))
+         }, Si = mi <= ei.c ? await ei.f.fetch(ii.url, Ii, mi, Ui) : await fetch(ii.url, Ii);
+         vi(Si.status, await Pi(Si))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L740-L743` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L449-L450) · [Before (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L740-L743)

```diff
-       applyCoercers(VV, GV) {
-         for (const FV of this.coercers)
-           if (FV.match(VV)) return FV.coerce(VV, GV);
-         return this.coerceFallback(GV)
+       async sendThroughRelay(ii, ui, Ui) {
+         return null === this.relay ? null : await this.relay.send(ii, ui, Ui, this.signal(li(ui.byteLength)), this.deadline)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L745-L751` → after: `L452-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L452-L454) · [Before (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L745-L751)

```diff
-       applyModifiers(VV) {
-         var GV = this;
-         return PF((function*() {
-           let FV = VV;
-           for (const VV of GV.modifiers) FV = yield VV(FV);
-           return FV
-         }))()
+       signal(ii) {
+         const ui = (0, Ri.o)(ii);
+         return void 0 === this.deadline ? ui : (0, Ri.k)([this.deadline, ui])
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L753-L785` → after: `L456-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L456-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L456-L462) · [Before (L753-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L753-L785)

```diff
-       convertToExceptionList(VV, GV) {
-         const FV = [],
-           kV = (VV, iV, lV) => {
-             var fV;
-             const KV = FV.length,
-               yV = void 0 === iV ? wi(wi({
-                 type: "string" == typeof GV.type && GV.type.length > 0 ? GV.type : "generic"
-               }, "boolean" == typeof GV.handled ? {
-                 handled: GV.handled
-               } : void 0 === GV.handled ? {
-                 handled: !0
-               } : {}), {}, {
-                 synthetic: "boolean" == typeof GV.synthetic ? GV.synthetic : VV.synthetic,
-                 exception_id: KV
-               }) : {
-                 type: "chained",
- ... (17 more removed lines; see GitHub link above)
+     }
+     class Zi {
+       async requestPutUrl(ii) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
+         }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L787-L788` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L464) · [Before (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L787-L788)

```diff
-       buildParsingContext(VV) {
-         var GV;
+       async requestPostTargets(ii) {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L790-L791` → after: `L466-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L466-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L466-L472) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L790-L791)

```diff
-           chunkIdMap: Ai(this.stackParser),
-           skipFirstLines: null !== (GV = VV.skipFirstLines) && void 0 !== GV ? GV : 1
+           targets: Array.from({
+             length: ii.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L794-L808` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L475-L476) · [Before (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L794-L808)

```diff
-       getAggregateErrors(VV) {
-         try {
-           if (EF(VV)) {
-             let FV = Object.getPrototypeOf(VV);
-             for (let kV = 0; FV && 100 > kV; kV++) {
-               var GV;
-               const kV = null === (GV = Object.getOwnPropertyDescriptor(FV, "constructor")) || void 0 === GV ? void 0 : GV.value;
-               if ("function" == typeof kV && "AggregateError" === kV.name) {
-                 const GV = VV.errors;
-                 return wF(GV) ? GV : void 0
-               }
-               FV = Object.getPrototypeOf(FV)
-             }
-           }
-         } catch (VV) {}
+       put() {
+         return Promise.resolve()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L810-L885` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L478-L479) · [Before (L810-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L810-L885)

```diff
-       buildCoercingContext(VV, GV) {
-         var FV = this;
-         let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           iV = 0,
-           lV = 0,
-           fV = !1;
-         const KV = new Set,
-           yV = [],
-           IV = {},
-           dV = function(VV, GV) {
-             let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const dV = XV(GV, kV),
-               MV = dV.apply;
-             if (dV.apply = GV => {
-                 yV.push(VV);
-                 try {
- ... (60 more removed lines; see GitHub link above)
+       post() {
+         return Promise.resolve()
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L897-L904` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L490-L491) · [Before (L897-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L897-L904)

```diff
-     function Di(VV, GV, FV, kV, iV) {
-       const lV = {
-         platform: VV,
-         filename: GV,
-         function: "<anonymous>" === FV ? "?" : FV,
-         in_app: mi(GV)
-       };
-       return qF(kV) || (lV.lineno = kV), qF(iV) || (lV.colno = iV), lV
+     function Wi() {
+       return Ri()('(()=>{var ii={8:(ii,ui,Ui)=>{function ei(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Ri(ii){return ii instanceof Uint8Array&&(!ei()||!Buffer.isBuffer(ii))}function Wi(ii){return ii i … [truncated]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L906-L927` → after: `L493-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L493-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L493-L526) · [Before (L906-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L906-L927)

```diff
-     const Ci = (VV, GV) => {
-         const FV = -1 !== VV.indexOf("safari-extension"),
-           kV = -1 !== VV.indexOf("safari-web-extension");
-         return FV || kV ? [-1 !== VV.indexOf("@") ? VV.split("@")[0] : "?", FV ? `safari-extension:${GV}` : `safari-web-extension:${GV}`] : [VV, GV]
-       },
-       Ui = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
-       Ji = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
-       Ei = /\((\S*)(?::(\d+))(?::(\d+))\)/,
-       ui = (VV, GV) => {
-         const FV = Ui.exec(VV);
-         if (FV) {
-           const [, VV, kV, iV] = FV;
-           return Di(GV, VV, "?", +kV, +iV)
-         }
-         const kV = Ji.exec(VV);
-         if (kV) {
- ... (6 more removed lines; see GitHub link above)
+     class mi {
+       constructor() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = ii, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(ii) {
+         return new Promise(((ui, Ui) => {
+           var ei;
+           const Ri = null !== (ei = this.worker) && void 0 !== ei ? ei : this.start();
+           if (null === Ri) return void Ui(this.failure);
+           const Wi = this.nextId++;
+           this.waiting.set(Wi, {
+             resolve: ui,
+             reject: Ui
+           });
+           const mi = {
+ ... (18 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L929-L937` → after: `L528-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L528-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L528-L561) · [Before (L929-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L929-L937)

```diff
-       },
-       ri = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
-       Zi = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
-       Wi = (VV, GV) => {
-         const FV = ri.exec(VV);
-         if (FV) {
-           if (FV[3] && FV[3].indexOf(" > eval") > -1) {
-             const VV = Zi.exec(FV[3]);
-             VV && (FV[1] = FV[1] || "eval", FV[3] = VV[1], FV[4] = VV[2], FV[5] = "")
+         return this.worker.onmessage = ii => {
+           const {
+             id: ui,
+             bytes: Ui,
+             inflatedBytes: ei
+           } = ii.data, Ri = this.waiting.get(ui);
+           this.waiting.delete(ui), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Ri || void 0 === Ri || Ri.resolve({
+             bytes: Ui,
+             inflatedBytes: ei
+           })
+         }, this.worker.onerror = ii => {
+           this.broke(ii.message || "it didn't load")
+         }, this.worker.onmessageerror = () => {
+           this.broke("a reply couldn't be read")
+         }, this.worker
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L939-L947` → after: `L563-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L563-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L563-L565) · [Before (L939-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L939-L947)

```diff
-           let VV = FV[3],
-             kV = FV[1] || "?";
-           return [kV, VV] = Ci(kV, VV), Di(GV, VV, kV, FV[4] ? +FV[4] : void 0, FV[5] ? +FV[5] : void 0)
-         }
-       },
-       vi = /\(error: (.*)\)/;
- 
-     function Si(VV, GV) {
-       return VV.filename === GV.filename && VV.function === GV.function && VV.module === GV.module && VV.lineno === GV.lineno && VV.colno === GV.colno
+           of this.waiting.values()) Ui(ii);
+         this.waiting.clear()
+       }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L951-L965` → after: `L575-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L575-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L575-L578) · [Before (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L951-L965)

```diff
-       for (let GV = 1; 10 >= GV; GV++) {
-         const FV = VV.length - 2 * GV;
-         if (0 > FV) break;
-         let kV = !0;
-         for (let iV = 0; GV > iV; iV++)
-           if (!Si(VV[FV + iV], VV[FV + GV + iV])) {
-             kV = !1;
-             break
-           } if (kV) {
-           for (let kV = 0; GV > kV; kV++) VV[FV + kV] = VV[FV + GV + kV];
-           return VV.length = FV + GV, {
-             start: FV,
-             length: GV
-           }
-         }
+       const ui = (new TextEncoder).encode(ii);
+       return {
+         bytes: (0, ei.c)(ui),
+         inflatedBytes: ui.byteLength
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L969-L972` → after: `L589-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L589-L592) · [Before (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L969-L972)

```diff
-     function Hi(VV, GV) {
-       const FV = GV.start + GV.length,
-         kV = xi(VV, GV);
-       kV && VV.splice(FV + kV === VV.length ? FV : GV.start, kV)
+     function Wi() {
+       const ii = performance.now(),
+         ui = Date.now();
+       return Math.abs(ui - (ii + Ri)) > ei && (Ri = ui - ii), ii + Ri
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L975-L1102` → after: `L603-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L603-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L603-L610) · [Before (L975-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L975-L1102)

```diff
-     function ni(VV, GV) {
-       let FV = GV.start;
-       for (; FV > 0 && Si(VV[FV - 1], VV[FV - 1 + GV.length]);) FV--;
-       return GV.start - FV
-     }
- 
-     function xi(VV, GV) {
-       const FV = GV.start + GV.length;
-       let kV = FV;
-       for (; VV.length > kV && Si(VV[kV], VV[kV - GV.length]);) kV++;
-       return kV - FV
-     }
- 
-     function si(VV, GV) {
-       const FV = GV[0];
-       let kV = VV.length - (FV ? ni(VV, FV) : 0);
- ... (112 more removed lines; see GitHub link above)
+     function mi() {
+       return {
+         segmentUploadUrl: `${Wi.clientSideServerUrls.indexUrl}${ei.j}`,
+         manifestUrl: `${Wi.clientSideServerUrls.indexUrl}${ei.e}`,
+         timeline: {
+           url: `${Wi.clientSideServerUrls.indexUrl}${Ri.i}`,
+           maxEvents: Ri.e,
+           maxBodyBytes: Ri.d
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1124-L1245` → after: `L614-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L614-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L614-L622) · [Before (L1124-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1124-L1245)

```diff
-     var il = class {
-         match(VV) {
-           return "object" == typeof VV && null !== VV
-         }
-         coerce(VV, GV) {
-           var FV, kV;
-           const iV = this.getErrorPropertyFromObject(VV);
-           return iV ? GV.apply(iV) : {
-             type: this.getType(VV),
-             value: this.getValue(VV),
-             stack: null !== (FV = this.getStack(VV)) && void 0 !== FV ? FV : null === (kV = GV.syntheticException) || void 0 === kV ? void 0 : kV.stack,
-             level: this.isSeverityLevel(VV.level) ? VV.level : "error",
-             synthetic: !0
-           }
-         }
-         getType(VV) {
- ... (106 more removed lines; see GitHub link above)
+   },
+   42773: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Ri,
+       f: () => mi,
+       j: () => Wi
+     });
+     var ei = Ui(2252);
+     const Ri = 32768;
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1248-L1318` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L625) · [Before (L1248-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1248-L1318)

```diff
-       var GV;
-       return VV ? {
-         enabled: null !== (GV = VV.enabled) && void 0 !== GV ? GV : Xl.enabled,
-         max_bytes: jl(VV.max_bytes, Xl.max_bytes)
-       } : wi({}, Xl)
-     }
-     var Ll = class {
-       constructor(VV) {
-         this._entries = [], this._totalBytes = 0, this._config = Ml(VV)
-       }
-       setConfig(VV) {
-         this._config = Ml(VV), this._trimToMaxBytes()
-       }
-       add(VV) {
-         const GV = function(VV) {
-           let GV;
- ... (55 more removed lines; see GitHub link above)
+       return (new TextEncoder).encode(ii).byteLength
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1320-L1325` → after: `L627-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L627-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L627-L629) · [Before (L1320-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1320-L1325)

```diff
-     const Rl = VV => {
-       if ("string" != typeof VV) return VV;
-       try {
-         return JSON.parse(VV)
-       } catch (iV) {
-         return VV
+     const mi = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1327-L1375` → after: `L631-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L631-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L631-L637) · [Before (L1327-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1327-L1375)

```diff
-     };
- 
-     function el(VV) {
-       return "string" == typeof VV || VV
-     }
- 
-     function gl(VV) {
-       return "string" == typeof VV ? VV : void 0
-     }
-     const Yl = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       wl = "NativeGzipValidationError",
-       ol = VV => VV.length >= 2 && 31 === VV[0] && 139 === VV[1],
-       Ol = (VV, GV) => VV === IF.GZipJS || GV === IF.GZipJS || "gzip" === GV,
-       tl = VV => !(!VV || "object" != typeof VV) && "NotReadableError" === ("name" in VV ? String(VV.name) : "");
-     let ql;
-     const Al = VV => {
- ... (33 more removed lines; see GitHub link above)
+       async fetch(ii, ui, Ui, Ri, Wi) {
+         if (this.inFlightBytes + Ui > 49152) return await fetch(ii, ui);
+         this.inFlightBytes += Ui, this.countLabel(Ri, 1), null === Wi || void 0 === Wi || Wi(!0);
+         const mi = () => {
+           this.inFlightBytes -= Ui, this.countLabel(Ri, -1)
+         };
+         let li;
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1377-L1390` → after: `L639-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L639-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L639-L642) · [Before (L1377-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1377-L1390)

```diff
-           const GV = (new TextEncoder).encode(VV),
-             FV = new globalThis.CompressionStream("gzip"),
-             iV = FV.writable.getWriter(),
-             lV = iV.write(GV).then((() => iV.close())).catch((kV = PF((function*(VV) {
-               try {
-                 yield iV.abort(VV)
-               } catch (VV) {}
-               throw VV
-             })), function(VV) {
-               return kV.apply(this, arguments)
-             })),
-             fV = new Response(FV.readable).blob(),
-             [KV] = yield Promise.all([fV, lV]);
-           return yield Tl(KV, GV), KV
+           li = await fetch(ii, {
+             ...ui,
+             keepalive: !0
+           })
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1392-L1393` → after: `L644-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L644-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L644-L646) · [Before (L1392-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1392-L1393)

```diff
-           if (null == FV ? void 0 : FV.rethrow) throw VV;
-           return GV && console.error("Failed to gzip compress data", VV), null
+           var Gi;
+           if (mi(), null !== (Gi = ui.signal) && void 0 !== Gi && Gi.aborted || (0, ei.b)()) throw Ii;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", Ii), null === Wi || void 0 === Wi || Wi(!1), await fetch(ii, ui)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1395-L1470` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L648) · [Before (L1395-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1395-L1470)

```diff
-         var kV
-       })), pl.apply(this, arguments)
-     }
- 
-     function al(VV, GV) {
-       if (null == VV) return {};
-       var FV, kV, iV = function(VV, GV) {
-         if (null == VV) return {};
-         var FV = {};
-         for (var kV in VV)
-           if ({}.hasOwnProperty.call(VV, kV)) {
-             if (GV.includes(kV)) continue;
-             FV[kV] = VV[kV]
-           } return FV
-       }(VV, GV);
-       if (Object.getOwnPropertySymbols) {
- ... (60 more removed lines; see GitHub link above)
+         return mi(), li
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1472-L1475` → after: `L650-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L650-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L650-L652) · [Before (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1472-L1475)

```diff
-       return {
-         changed: kV,
-         lastFieldSensitive: iV,
-         serialized: FV.toString()
+       isInFlight(ii) {
+         var ui;
+         return (null !== (ui = this.inFlightLabels.get(ii)) && void 0 !== ui ? ui : 0) > 0
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1477-L1487` → after: `L654-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L654-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L654-L658) · [Before (L1477-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1477-L1487)

```diff
-     }
- 
-     function Kf(VV, GV) {
-       if (!VV.includes("=")) return {
-         value: yf(VV, GV),
-         lastFieldSensitive: !1
-       };
-       const FV = ff(VV, GV);
-       return {
-         value: FV.changed ? FV.serialized : VV,
-         lastFieldSensitive: FV.lastFieldSensitive
+       sendBeacon(ii, ui) {
+         const Ui = Wi(ui);
+         return !(this.inFlightBytes + Ui > 57344) && this.beaconSent(navigator.sendBeacon(ii, new Blob([ui], {
+           type: "text/plain"
+         })), Ui)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1489-L1523` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L660-L661) · [Before (L1489-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1489-L1523)

```diff
-     }
- 
-     function yf(VV, GV) {
-       return GV ? Xf(VV, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : Wl.test(VV) ? Bl : VV
-     }
- 
-     function If(VV, GV, FV) {
-       return "#" === VV ? !GV.fragment && (GV.fragment = !0) : "?" === VV && (GV.fragment ? "=" !== FV && !GV.fragmentQuery && (GV.fragmentQuery = !0) : !GV.query && (GV.query = !0))
-     }
- 
-     function df(VV, GV) {
-       var FV;
-       if (VV.length > 8192 && Sl.test(VV)) return Bl;
- ... (19 more removed lines; see GitHub link above)
+       sendUploadBeacon(ii, ui, Ui) {
+         return !(this.inFlightBytes + Ui > 40960) && this.beaconSent(navigator.sendBeacon(ii, ui), Ui)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1525-L1598` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L663-L665) · [Before (L1525-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1525-L1598)

```diff
-       const fV = lV.search.slice(1),
-         KV = "" !== lV.hash,
-         yV = function(VV) {
-           const GV = VV.slice(1),
-             FV = GV.indexOf("?");
-           return 0 > FV ? {
-             head: GV,
-             tail: null
-           } : {
-             head: GV.slice(0, FV),
-             tail: GV.slice(FV + 1)
-           }
-         }(lV.hash);
-       if (kf(fV) || kf(yV.head) || kf(null !== (FV = yV.tail) && void 0 !== FV ? FV : "")) return Bl + iV;
-       let IV = !1;
-       (lV.username || lV.password) && (lV.username = Bl, lV.password = "", IV = !0);
- ... (58 more removed lines; see GitHub link above)
+       countLabel(ii, ui) {
+         var Ui;
+         void 0 !== ii && this.inFlightLabels.set(ii, (null !== (Ui = this.inFlightLabels.get(ii)) && void 0 !== Ui ? Ui : 0) + ui)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1600-L1617` → after: `L667-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L667-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L667-L670) · [Before (L1600-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1600-L1617)

```diff
-       return GV % 10 == 0
-     }
- 
-     function jf(VV) {
-       const GV = [];
-       for (let lV = Ql.exec(VV); null !== lV; lV = Ql.exec(VV)) GV.push({
-         digits: lV[0],
-         start: lV.index,
-         end: lV.index + lV[0].length
-       });
-       let FV = "",
-         kV = 0,
-         iV = 0;
-       for (; GV.length > iV;) {
-         let lV = "",
-           fV = -1;
- ... (2 more removed lines; see GitHub link above)
+       beaconSent(ii, ui) {
+         return ii && (this.inFlightBytes += ui, setTimeout((() => {
+           this.inFlightBytes -= ui
+         }), 1e4)), ii
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1621-L1623` → after: `L673-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L673-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L673-L682) · [Before (L1621-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1621-L1623)

```diff
-     const Rf = {}.propertyIsEnumerable;
- 
-     function ef(VV, GV) {
+   },
+   42775: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => mi
+     });
+     var ei = Ui(42773),
+       Ri = Ui(1495);
+     const Wi = 6e4;
+     async function mi(ii, ui) {
+       const Ui = JSON.stringify(ui);
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1625-L1628` → after: `L684-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L684-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L684-L696) · [Before (L1625-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1625-L1628)

```diff
-         return wf(VV, GV, {
-           ancestors: new WeakSet,
-           remainingNodes: 1e4
-         }, 0)
+         const ui = await ei.f.fetch(ii, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+           },
+           body: Ui,
+           signal: (0, Ri.o)(Wi)
+         }, (0, ei.j)(Ui));
+         return await async function(ii) {
+           if (!ii.ok) return 413 === ii.status ? "refused" : "retryLater";
+           const ui = await ii.json();
+           return "rejected" in ui ? (console.warn(`Session replay manifest refused: ${ui.reason}`), ui.retryable ? "retryLater" : "refused") : "uploaded"
+         }(ui)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1630` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L698) · [Before (L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1630)

```diff
-         return []
+         return console.warn("Session replay manifest upload failed.", mi), "retryLater"
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1634-L1716` → after: `L712-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L712-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L712-L773) · [Before (L1634-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1634-L1716)

```diff
-     function gf(VV, GV, FV, kV) {
-       if (0 >= FV.remainingNodes) return {
-         stringValue: Fi
-       };
-       if (FV.remainingNodes--, mF(VV)) return {
-         boolValue: VV
-       };
-       if ("bigint" == typeof VV) return function(VV, GV) {
-         const FV = VV.toString(),
-           kV = BigInt("9223372036854775808");
-         return VV >= kV || -kV > VV ? (null == GV || GV.debug(`Attribute ${FV} is outside the int64 range; encoding it as a string`), {
-           stringValue: FV
-         }) : {
-           intValue: FV
-         }
-       }(VV, GV);
- ... (67 more removed lines; see GitHub link above)
+     function li(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ri;
+       const {
+         domSegments: li,
+         ...Gi
+       } = ii.manifest, Ii = () => ({
+         ...ii,
+         manifest: {
+           ...Gi,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), vi = (0, ei.j)(JSON.stringify(Ii())), Si = [];
+       let Pi = {
+ ... (46 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1718-L1730` → after: `L775-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L775-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L775-L783) · [Before (L1718-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1718-L1730)

```diff
- 
-     function Yf(VV, GV, FV, kV) {
-       const iV = [],
-         lV = Math.min(VV.length, 1e3);
-       let fV = 0;
-       for (; lV > fV && FV.remainingNodes > 0; fV++) try {
-         const lV = fV in VV ? VV[fV] : void 0;
-         if (pF(lV)) continue;
-         iV.push(gf(lV, GV, FV, kV))
-       } catch (VV) {
-         iV.push({
-           stringValue: ki
-         })
+   },
+   42791: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => ei
+     });
+     class ei extends Error {
+       constructor(ii, ui) {
+         let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(ii), this.status = ui, this.storageCode = Ui
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1787-L1827` → after: `L786-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L786-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L786-L812) · [Before (L1787-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1787-L1827)

```diff
-     const qf = {
-         darwin: "macOS",
-         win32: "Windows",
-         cygwin: "Windows",
-         linux: "Linux",
-         android: "Android",
-         freebsd: "FreeBSD",
-         openbsd: "OpenBSD",
-         netbsd: "NetBSD",
-         sunos: "SunOS",
-         aix: "AIX",
-         haiku: "Haiku",
-         "Mac OS X": "macOS"
-       },
-       Af = {
-         trace: {
- ... (25 more removed lines; see GitHub link above)
+   },
+   42769: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Ri,
+       e: () => Wi,
+       f: () => mi,
+       h: () => li,
+       i: () => ei
+     });
+     const ei = "/index/replay/timeline",
+       Ri = 102400,
+       Wi = 100,
+       mi = 64,
+       li = 32768
+   },
+   42767: (ii, ui, Ui) => {
+ ... (11 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1830-L1833` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L815-L817) · [Before (L1830-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1830-L1833)

```diff
-       try {
-         return ii(String(VV))
-       } catch (VV) {
-         return ki
+       return {
+         count: Math.ceil(ii.segmentDurationMs / ii.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * ii.bitrate / 8 * (ii.partDurationMs / 1e3)) + 32768
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L1836-L12783` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/331.js#L820-L821) · [Before (L1836-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/331.js#L1836-L12783)

```diff
- 
-     function af(VV, GV, FV, kV) {
-       const iV = VV.level || "info",
-         {
-           text: lV,
-           number: fV
-         } = Af[iV] || Tf,
-         KV = function() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-           return String(VV) + "000000"
-         }(aF(kV) ? kV : void 0),
-         yV = {};
-       GV.distinctId && (yV.posthogDistinctId = GV.distinctId), GV.sessionId && (yV.sessionId = GV.sessionId), GV.windowId && (yV["window.id"] = GV.windowId), pF(GV.sessionStartTimestamp) || (yV.sessionStartTimestamp = String(GV.sessionStartTimestamp)), pF(GV.lastActivityTimestamp … [truncated]
-       const IV = wi({}, yV),
-         dV = VV.attributes;
-       if (dV) {
- ... (10932 more removed lines; see GitHub link above)
+     const li = 24576,
+       Gi = (Math.ceil(li / 3), 432e5)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/332.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/332.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782)

#### 1. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L6` → after: `L4-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/332.js#L4-L29) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/332.js#L4-L6)

```diff
-   42984: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       playDocsSound: () => yV
+   44098: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       $: () => uu,
+       D: () => Vi,
+       H: () => Bi,
+       I: () => yi,
+       L: () => oi,
+       M: () => ci,
+       O: () => vu,
+       R: () => Ni,
+       T: () => xi,
+       W: () => Fi,
+       Z: () => fi,
+       b: () => mu,
+       bb: () => Wu,
+       db: () => Ru,
+ ... (10 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L8-L26` → after: `L31-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L31-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/332.js#L31-L79) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/332.js#L8-L26)

```diff
-     var kV = FV(7941),
-       iV = FV(13507),
-       lV = FV(1572),
-       fV = FV(13505);
-     const KV = new Map;
- 
-     function yV(VV, GV, FV, yV, IV) {
-       let dV, XV = 0;
-       if (GV) dV = new kV.Howl({
-         src: [`${lV.clientSideServerUrls.staticUrl}/sounds/music/${VV}.mp3`],
-         html5: !0,
-         volume: FV
-       });
-       else {
-         const GV = (0, iV.v)(VV);
-         XV = GV.ms / 1e3, dV = KV.get(VV), dV || (dV = new kV.Howl({
- ... (3 more removed lines; see GitHub link above)
+     var ei = Ui(1859),
+       Ri = Ui(1153),
+       Wi = Ui(31),
+       mi = Ui(1598),
+       li = Ui(4500),
+       Gi = Ui(7912),
+       Ii = Ui(8104),
+       vi = Ui(1e3),
+       Si = Ui(6747);
+     let Pi, Di = !1,
+       Zi = !1,
+       Xi = !1,
+       Qi = !1;
+     const zi = 1300,
+       Yi = 3e3;
+     let di = 0,
+ ... (33 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L28-L72` → after: `L81-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/332.js#L81-L85) · [Before (L28-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/332.js#L28-L72)

```diff
-       const MV = GV ? dV.play() : dV.play(fV.d);
-       (0, fV.f)(dV, FV, MV), yV > 0 && dV.seek(yV, MV);
-       const LV = () => {
-         const VV = dV.duration();
-         return GV || VV > 0 ? VV : XV
-       };
-       let jV = !1;
-       const RV = VV => {
-           jV || (jV = !0, dV.off("play", eV, MV), dV.off("end", gV, MV), dV.off("loaderror", wV), dV.off("playerror", YV, MV), GV && dV.unload(), IV.onEnd(VV))
-         },
-         eV = () => {
-           IV.onPlay(LV())
-         },
-         gV = () => {
-           RV(!1)
-         },
- ... (29 more removed lines; see GitHub link above)
+     }
+ 
+     function yi(ii) {
+       return ni.add(ii), () => {
+         ni.delete(ii)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (531 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L4)

```diff
-   43630: (VV, GV, FV) => {
+   42838: (ii, ui, Ui) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L8` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L7) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L8)

```diff
-       g: () => yV
+       e: () => AD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L10-L55` → after: `L9-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L9-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L9-L159) · [Before (L10-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L10-L55)

```diff
-     var kV = FV(43419),
-       iV = FV(43335),
-       lV = FV(43573),
-       fV = FV(43453);
-     class KV {
-       get gFV() {
-         return this._isDisposed
-       }
-       constructor(VV, GV, FV) {
-         let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           lV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           KV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           yV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           IV = arguments.length > 7 ? arguments[7] : void 0,
-           dV = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, fV.b)(), VV && VV.IFV ? this._engine = VV.IFV().JR() : this._engine = VV, this._updatable = FV, this._instanced = KV, this._divisor = IV || 1, this._label = dV, GV instanceof kV.c ? (this._data = null, this._buffer = G … [truncated]
- ... (30 more removed lines; see GitHub link above)
+     const ei = "0.9.4",
+       Ri = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: ei
+       };
+     var Wi = Ri;
+     const mi = "$early_access_features",
+       li = "$active_feature_flags",
+       Gi = "$feature_flag_details",
+       Ii = "$feature_flag_errors",
+       vi = "$feature_flag_evaluated_at",
+       Si = "$feature_flag_request_id",
+       Pi = "$minimal_flag_called_events",
+       Di = "$enabled_feature_flags",
+ ... (135 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L57-L70` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L161) · [Before (L57-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L57-L70)

```diff
-       }
-       update(VV) {
-         this.create(VV)
-       }
-       updateDirectly(VV, GV, FV) {
-         let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, VV, kV ? GV : GV * Float32Array.BYTES_PER_ELEMENT, FV ? FV * this.byteStride : void 0), this._data = 0 === GV && void 0 === FV ? VV : null)
-       }
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
-       }
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
-       }
+       }))) && void 0 !== ui ? ui : "null"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L72-L118` → after: `L163-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L163-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L163-L175) · [Before (L72-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L72-L118)

```diff
-     class yV {
-       get gFV() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(VV) {
-         const GV = 0 != VV;
-         this._instanceDivisor = VV, GV !== this._instanced && (this._instanced = GV, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const VV = this.getData();
-         return VV ? Array.isArray(VV) ? VV.length / (this.byteStride / 4) - this.byteOffset / 4 : (VV.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(VV, GV, FV, kV, iV, fV, XV, MV, LV, jV) {
- ... (31 more removed lines; see GitHub link above)
+     const YU = Object.prototype,
+       dU = YU.hasOwnProperty,
+       sU = YU.toString,
+       OU = Array.isArray || function(ii) {
+         return "[object Array]" === sU.call(ii)
+       },
+       tU = ii => "function" == typeof ii,
+       TU = ii => ii === Object(ii) && !OU(ii),
+       qU = ii => {
+         if (TU(ii)) {
+           for (const ui in ii)
+             if (dU.call(ii, ui)) return !1;
+           return !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L121-L138` → after: `L209-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L209-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L209-L219) · [Before (L121-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L121-L138)

```diff
-       _computeHashCode() {
-         this.hashCode = (yV._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
-       }
-       _rebuild() {
-         this._buffer?._rebuild()
-       }
-       getKind() {
-         return this._kind
-       }
-       isUpdatable() {
-         return this._buffer.isUpdatable()
-       }
-       getData() {
-         return this._buffer.getData()
-       }
-       getFloatData(VV, GV) {
- ... (2 more removed lines; see GitHub link above)
+     }
+ 
+     function cU(ii) {
+       return "u" > typeof Event && oU(ii, Event)
+     }
+ 
+     function oU(ii, ui) {
+       try {
+         return ii instanceof ui
+       } catch (ii) {
+         return !1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L140-L141` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L221-L231) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L140-L141)

```diff
-       getBuffer() {
-         return this._buffer.getBuffer()
+     }
+     const FU = [!0, "true", 1, "1", "yes"],
+       xU = ii => ZU(FU, ii),
+       aU = [!1, "false", 0, "0", "no"];
+ 
+     function AU(ii, ui, Ui, ei, Ri, Wi, mi) {
+       try {
+         var li = ii[Wi](mi),
+           Gi = li.value
+       } catch (ii) {
+         return void Ui(ii)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L143-L144` → after: `L233-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L233-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L233-L251) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L143-L144)

```diff
-       getWrapperBuffer() {
-         return this._buffer
+       li.done ? ui(Gi) : Promise.resolve(Gi).then(ei, Ri)
+     }
+ 
+     function MU(ii) {
+       return function() {
+         var ui = this,
+           Ui = arguments;
+         return new Promise((function(ei, Ri) {
+           var Wi = ii.apply(ui, Ui);
+ 
+           function mi(ii) {
+             AU(Wi, ei, Ri, mi, li, "next", ii)
+           }
+ 
+           function li(ii) {
+             AU(Wi, ei, Ri, mi, li, "throw", ii)
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L146-L147` → after: `L253-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L253-L279) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L146-L147)

```diff
-       getStrideSize() {
-         return this.byteStride / (0, lV.p)(this.type)
+     }
+     const bU = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       JU = new Map,
+       wU = function(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!ii) return !1;
+         const Ui = function(ii, ui) {
+             let Ui = "";
+             for (let ei = 0; ui.length > ei; ei++) {
+               const ii = ui[ei];
+               Ui += ii.length + ":" + ii
+             }
+             return ii.length + ":" + ii + "|" + ui.length + ":" + Ui
+           }(ii, ui),
+           ei = JU.get(Ui);
+         if (void 0 !== ei) return ei;
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L149-L150` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L281-L283) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L149-L150)

```diff
-       CFV() {
-         return this.byteOffset / (0, lV.p)(this.type)
+       _applyRefill(ii, ui) {
+         const Ui = Math.floor((ui - ii.lastAccess) / this._refillInterval);
+         Ui > 0 && (ii.tokens = Math.min(ii.tokens + Ui * this._refillRate, this._bucketSize), ii.lastAccess = ii.lastAccess + Ui * this._refillInterval)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L152-L153` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L285-L293) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L152-L153)

```diff
-       getSize() {
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, lV.p)(this.type) : this._size
+       consumeRateLimit(ii) {
+         var ui;
+         const Ui = Date.now(),
+           ei = String(ii);
+         let Ri = this._buckets[ei];
+         return Ri ? this._applyRefill(Ri, Ui) : (Ri = {
+           tokens: this._bucketSize,
+           lastAccess: Ui
+         }, this._buckets[ei] = Ri), 0 === Ri.tokens || (Ri.tokens--, 0 === Ri.tokens && (null === (ui = this._onBucketRateLimited) || void 0 === ui || ui.call(this, ii)), 0 === Ri.tokens)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L155-L156` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L295-L296) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L155-L156)

```diff
-       getIsInstanced() {
-         return this._instanced
+       stop() {
+         this._buckets = {}
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L158-L159` → after: `L298-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L298-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L298-L484) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L158-L159)

```diff
-       getInstanceDivisor() {
-         return this._instanceDivisor
+     };
+     const LU = "Mobile",
+       CU = "Android",
+       ie = "Tablet",
+       ue = "Android Tablet",
+       Ue = "iPad",
+       ee = "Apple Watch",
+       Re = "Safari",
+       We = "BlackBerry",
+       me = "Samsung Internet",
+       le = "Chrome",
+       Ge = "Chrome iOS",
+       Ie = "Internet Explorer",
+       ve = "Internet Explorer Mobile",
+       Se = "Opera",
+       Pe = "Microsoft Edge",
+ ... (171 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L161-L162` → after: `L486-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L486-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L486-L495) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L161-L162)

```diff
-       create(VV) {
-         this._buffer.create(VV), this._alignBuffer()
+       return ui
+     }
+ 
+     function mR(ii, ui) {
+       if (!ui) return ii;
+       let Ui = [];
+       try {
+         Ui = Object.keys(ui)
+       } catch (ii) {
+         Ui = []
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L164-L165` → after: `L497-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L497-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L497-L509) · [Before (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L164-L165)

```diff
-       update(VV) {
-         this._buffer.update(VV), this._alignBuffer()
+       for (const ei of Ui) {
+         let Ui;
+         try {
+           Ui = ui[ei]
+         } catch (ii) {
+           Ui = RR
+         }
+         Object.defineProperty(ii, ei, {
+           value: Ui,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L167-L169` → after: `L511-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L511-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L511-L533) · [Before (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L167-L169)

```diff
-       updateDirectly(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._buffer.updateDirectly(VV, GV, void 0, FV), this._alignBuffer()
+       return ii
+     }
+     Date, Date;
+     const lR = 3e5;
+     var GR = class {
+       record(ii) {
+         if ("too-large" === ii.kind) return;
+         if ("retry-later" !== ii.kind) return void this.reset();
+         if (!ii.retryAfterMs) return;
+         const ui = this.isOpen(),
+           Ui = Date.now(),
+           ei = Math.min(ii.retryAfterMs, lR);
+         if (!ui) return this._installedAt = Ui, void(this._until = Ui + ei);
+         this._until = Math.max(this._until, Math.min(Ui + ei, this._installedAt + lR))
+       }
+       remainingMs() {
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L171-L172` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L535-L536) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L171-L172)

```diff
-       dispose() {
-         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       reset() {
+         this._until = 0, this._installedAt = 0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L174-L177` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L538-L539) · [Before (L174-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L174-L177)

```diff
-       forEach(VV, GV) {
-         (0, lV.e)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, VV, this.normalized, ((VV, FV) => {
-           for (let kV = 0; kV < this._size; kV++) GV(VV[kV], FV + kV)
-         }))
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L179` → after: `L541-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L541-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L541-L546) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L179)

```diff
-       _alignBuffer() {}
+     };
+     const IR = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
+ 
+     function vR(ii, ui) {
+       return "string" == typeof(Ui = ii) && IR.test(Ui) ? ii : ui();
+       var Ui
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L182-L204` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L549-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L549-L559) · [Before (L182-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L182-L204)

```diff
-     function IV(VV) {
-       switch (VV) {
-         case yV.UVKind:
-         case yV.UV2Kind:
-         case yV.UV3Kind:
-         case yV.UV4Kind:
-         case yV.UV5Kind:
-         case yV.UV6Kind:
-           return 2;
-         case yV.NormalKind:
-         case yV.PositionKind:
-           return 3;
-         case yV.ColorKind:
-         case yV.ColorInstanceKind:
-         case yV.MatricesIndicesKind:
-         case yV.MatricesIndicesExtraKind:
- ... (7 more removed lines; see GitHub link above)
+     function SR(ii, ui) {
+       const Ui = new Error(ui);
+       try {
+         Object.defineProperty(Ui, "name", {
+           value: ii,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (ii) {}
+       return Ui
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L208` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L563) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L208)

```diff
-       return VV instanceof Int8Array ? yV.BYTE : VV instanceof Uint8Array ? yV.UNSIGNED_BYTE : VV instanceof Int16Array ? yV.SHORT : VV instanceof Uint16Array ? yV.UNSIGNED_SHORT : VV instanceof Int32Array ? yV.INT : VV instanceof Uint32Array ? yV.UNSIGNED_INT : yV.FLOAT
+       return ii ? ii.split("#")[0] : ii
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L224-L251` → after: `L566-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L566-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L566-L570) · [Before (L224-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L224-L251)

```diff
-     function lV(VV, GV, FV, kV) {
-       switch (GV) {
-         case 5120: {
-           let GV = VV.getInt8(FV);
-           return kV && (GV = Math.max(GV / 127, -1)), GV
-         }
-         case 5121: {
-           let GV = VV.getUint8(FV);
-           return kV && (GV /= 255), GV
-         }
-         case 5122: {
-           let GV = VV.getInt16(FV, !0);
-           return kV && (GV = Math.max(GV / 32767, -1)), GV
-         }
-         case 5123: {
-           let GV = VV.getUint16(FV, !0);
- ... (12 more removed lines; see GitHub link above)
+     function DR(ii) {
+       try {
+         return ii()
+       } catch (ii) {
+         return
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L255-L283` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L574-L576) · [Before (L255-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L255-L283)

```diff
-     function fV(VV, GV, FV, kV, lV) {
-       switch (GV) {
-         case 5120:
-           kV && (lV = Math.round(127 * lV)), VV.setInt8(FV, lV);
-           break;
-         case 5121:
-           kV && (lV = Math.round(255 * lV)), VV.setUint8(FV, lV);
-           break;
-         case 5122:
-           kV && (lV = Math.round(32767 * lV)), VV.setInt16(FV, lV, !0);
-           break;
-         case 5123:
-           kV && (lV = Math.round(65535 * lV)), VV.setUint16(FV, lV, !0);
-           break;
-         case 5131:
-           VV.setUint16(FV, (0, iV.j)(lV), !0);
- ... (13 more removed lines; see GitHub link above)
+     function ZR(ii, ui) {
+       const Ui = setTimeout(ii, ui);
+       return null != Ui && Ui.unref && (null == Ui || Ui.unref()), Ui
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L286-L301` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L579-L580) · [Before (L286-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L286-L301)

```diff
-     function KV(VV) {
-       switch (VV) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${VV}'`)
-       }
+     function XR(ii, ui, Ui) {
+       return QR.apply(this, arguments)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L304-L323` → after: `L583-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L583-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L583-L597) · [Before (L304-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L304-L323)

```diff
-     function yV(VV, GV, FV, kV, iV, yV, IV, dV) {
-       const XV = new Array(kV),
-         MV = new Array(kV);
-       if (VV instanceof Array) {
-         let iV = GV / 4;
-         const lV = FV / 4;
-         for (let GV = 0; GV < yV; GV += kV) {
-           for (let GV = 0; GV < kV; GV++) XV[GV] = MV[GV] = VV[iV + GV];
-           dV(MV, GV);
-           for (let GV = 0; GV < kV; GV++) XV[GV] !== MV[GV] && (VV[iV + GV] = MV[GV]);
-           iV += lV
-         }
-       } else {
-         const LV = ArrayBuffer.isView(VV) ? new DataView(VV.buffer, VV.byteOffset, VV.byteLength) : new DataView(VV),
-           jV = KV(iV);
-         for (let VV = 0; VV < yV; VV += kV) {
- ... (4 more removed lines; see GitHub link above)
+     function QR() {
+       return (QR = MU((function*(ii, ui, Ui) {
+         let ei;
+         try {
+           return yield Promise.race([ii, new Promise(((ii, Ri) => {
+             ei = ZR((() => {
+               try {
+                 null == Ui || Ui(), ii()
+               } catch (ii) {
+                 Ri(ii)
+               }
+             }), ui)
+           }))])
+         } finally {
+           clearTimeout(ei)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L325` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L599) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L325)

```diff
-       }
+       }))).apply(this, arguments)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L328-L348` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L602-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L602-L607) · [Before (L328-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L328-L348)

```diff
-     function IV(VV, GV, FV, iV, lV, fV, IV, dV) {
-       const XV = GV * KV(FV),
-         MV = IV * GV;
-       if (5126 !== FV || lV !== XV) {
-         const kV = new Float32Array(MV);
-         return yV(VV, iV, lV, GV, FV, MV, fV, ((VV, FV) => {
-           for (let iV = 0; iV < GV; iV++) kV[FV + iV] = VV[iV]
-         })), kV
-       }
-       if (!(VV instanceof Array || VV instanceof Float32Array) || 0 !== iV || VV.length !== MV) {
-         if (VV instanceof Array) {
-           const GV = iV / 4;
-           return VV.slice(GV, GV + MV)
-         }
-         if (ArrayBuffer.isView(VV)) {
-           const GV = VV.byteOffset + iV;
- ... (5 more removed lines; see GitHub link above)
+     function zR(ii) {
+       return zR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
+         return typeof ii
+       } : function(ii) {
+         return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
+       }, zR(ii)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L351-L402` → after: `L610-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L610-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L610-L628) · [Before (L351-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L351-L402)

```diff
-     function dV(VV, GV, FV, iV, lV, fV, IV) {
-       const dV = KV(FV),
-         XV = function(VV) {
-           switch (VV) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
- ... (36 more removed lines; see GitHub link above)
+     function YR(ii, ui, Ui) {
+       return (ui = function(ii) {
+         var ui = function(ii) {
+           if ("object" != zR(ii) || !ii) return ii;
+           var ui = ii[Symbol.toPrimitive];
+           if (void 0 !== ui) {
+             var Ui = ui.call(ii, "string");
+             if ("object" != zR(Ui)) return Ui;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(ii)
+         }(ii);
+         return "symbol" == zR(ui) ? ui : ui + ""
+       }(ui)) in ii ? Object.defineProperty(ii, ui, {
+         value: Ui,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L405-L423` → after: `L631-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L631-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L631-L639) · [Before (L405-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L405-L423)

```diff
-     function XV(VV, GV, FV, iV, lV, fV, IV, dV) {
-       const XV = GV * KV(FV),
-         MV = IV * GV;
-       if (dV.length !== MV) throw new Error("Output length is not valid");
-       if (5126 === FV && lV === XV)
-         if (VV instanceof Array) {
-           const GV = iV / 4;
-           dV.set(VV, GV)
-         } else if (ArrayBuffer.isView(VV)) {
-         const GV = VV.byteOffset + iV;
-         if (0 !== (3 & GV)) return kV.e.Warn("Float array must be aligned to 4-bytes border"), void dV.set(new Float32Array(VV.buffer.slice(GV, GV + MV * Float32Array.BYTES_PER_ELEMENT)));
-         const FV = new Float32Array(VV.buffer, GV, MV);
-         dV.set(FV)
-       } else {
-         const GV = new Float32Array(VV, iV, MV);
-         dV.set(GV)
- ... (3 more removed lines; see GitHub link above)
+     function dR(ii, ui) {
+       var Ui = Object.keys(ii);
+       if (Object.getOwnPropertySymbols) {
+         var ei = Object.getOwnPropertySymbols(ii);
+         ui && (ei = ei.filter((function(ui) {
+           return Object.getOwnPropertyDescriptor(ii, ui).enumerable
+         }))), Ui.push.apply(Ui, ei)
+       }
+       return Ui
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L427-L442` → after: `L643-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L643-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L643-L649) · [Before (L427-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L427-L442)

```diff
-       const GV = VV.buffer;
-       if (GV instanceof ArrayBuffer) return VV;
-       const FV = new ArrayBuffer(VV.byteLength);
-       return new Uint8Array(FV).set(new Uint8Array(GV, VV.byteOffset, VV.byteLength)), FV
-     }
-   },
-   43419: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => kV
-     });
-     class kV {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = kV._Counter++
+       for (var ui = 1; arguments.length > ui; ui++) {
+         var Ui = null != arguments[ui] ? arguments[ui] : {};
+         ui % 2 ? dR(Object(Ui), !0).forEach((function(ui) {
+           YR(ii, ui, Ui[ui])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : dR(Object(Ui)).forEach((function(ui) {
+           Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
+         }))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L445-L463` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L653-L655) · [Before (L445-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L445-L463)

```diff
-     kV._Counter = 0
-   },
-   43691: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => RV
-     });
-     var kV = FV(43514),
-       iV = FV(43523),
-       lV = FV(43614),
-       fV = FV(43319),
-       KV = FV(43467),
-       yV = FV(43700),
-       IV = FV(43335),
-       dV = FV(43380),
-       XV = FV(43703),
-       MV = FV(43670),
- ... (3 more removed lines; see GitHub link above)
+     let OR, tR, TR, qR;
+ 
+     function hR(ii) {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L465-L510` → after: `L657-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L657-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L657-L680) · [Before (L465-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L465-L510)

```diff
-       let GV, FV, RV, eV, gV, YV, wV, oV, OV, tV, qV, AV, TV, cV, pV, aV, BV, mV, DV = yV.d,
-         CV = [],
-         UV = [],
-         JV = [],
-         EV = [],
-         uV = [],
-         rV = [],
-         ZV = [],
-         WV = [],
-         vV = [],
-         SV = [],
-         PV = [],
-         HV = [],
-         nV = [],
-         xV = [],
-         sV = [],
- ... (30 more removed lines; see GitHub link above)
+       const Ui = globalThis._posthogChunkIds,
+         ei = globalThis._debugIds;
+       if (!Ui && !ei) return;
+       const Ri = Ui ? Object.keys(Ui) : [],
+         Wi = ei ? Object.keys(ei) : [];
+       if (qR && gR(Ui, Ri, tR) && gR(ei, Wi, TR)) return qR;
+       tR = Ui ? sR({}, Ui) : void 0, TR = ei ? sR({}, ei) : void 0, qR = {}, null !== (ui = OR) && void 0 !== ui || (OR = {});
+       const mi = (ui, Ui) => {
+         for (const Ri of ui) {
+           const ui = Ui[Ri];
+           if (!ui) continue;
+           const Wi = null == OR ? void 0 : OR[Ri];
+           if (Wi) {
+             qR[Wi] = ui;
+             continue
+           }
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L546-L547` → after: `L683-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L683-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L683-L706) · [Before (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L546-L547)

```diff
-         get inertia() {
-           return this._baseInertia
+       };
+       return ei && mi(Wi, ei), Ui && mi(Ri, Ui), qR
+     }
+ 
+     function gR(ii, ui, Ui) {
+       return ii && Ui ? ui.length === Object.keys(Ui).length && ui.every((ui => ii[ui] === Ui[ui])) : ii === Ui
+     }
+     var rR = class {
+       constructor(ii, ui) {
+         let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = ii, this.stackParser = ui, this.modifiers = Ui
+       }
+       buildFromUnknown(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Ui = ui && ui.mechanism || {
+             handled: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L549-L550` → after: `L708-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L708-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L708-L722) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L549-L550)

```diff
-         set inertia(VV) {
-           this._baseInertia = VV
+       }
+       modifyFrames(ii) {
+         var ui = this;
+         return MU((function*() {
+           for (const Ui of ii) Ui.stacktrace && Ui.stacktrace.frames && OU(Ui.stacktrace.frames) && (Ui.stacktrace.frames = yield ui.applyModifiers(Ui.stacktrace.frames));
+           return ii
+         }))()
+       }
+       coerceFallback(ii) {
+         var ui;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (ui = ii.syntheticException) || void 0 === ui ? void 0 : ui.stack,
+           synthetic: !0
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L552-L584` → after: `L724-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L724-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L724-L749) · [Before (L552-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L552-L584)

```diff
-         set mode(VV) {
-           this._mode = VV;
-           for (const GV of this._rigCameras) GV.mode = VV
-         }
-         get mode() {
-           return this._mode
-         }
-         get hasMoved() {
-           return this._hasMoved
-         }
-         constructor(GV, FV, iV) {
-           let yV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-           (0, LV.b)(), super(GV, iV, !1), this.inputs = (0, kV.n)(this, CV), this._position = (0, kV.n)(this, UV, KV.q.Zero()), this._upVector = ((0, kV.n)(this, JV), (0, kV.n)(this, EV, KV.q.Up())), this.oblique = ((0, kV.n)(this, uV), null), this._orthoLeft = null, this._orthoR … [truncated]
-         }
-         storeState() {
-           return this._stateStored = !0, this._storedFov = this.fov, this
- ... (17 more removed lines; see GitHub link above)
+       }
+       parseStacktrace(ii, ui) {
+         var Ui;
+         let ei, Ri;
+         if (null != ii.cause && (ei = this.parseStacktrace(ii.cause, ui)), "" != ii.stack && null != ii.stack) try {
+           Ri = this.applyChunkIds(this.stackParser(ii.stack, ii.synthetic ? ui.skipFirstLines : 0), ui.chunkIdMap)
+         } catch (ii) {}
+         return sR(sR({}, ii), {}, {
+           cause: ei,
+           stack: Ri,
+           errors: null === (Ui = ii.errors) || void 0 === Ui ? void 0 : Ui.map((ii => this.parseStacktrace(ii, ui)))
+         })
+       }
+       applyChunkIds(ii, ui) {
+         return ii.map((ii => (ii.filename && ui && (ii.chunk_id = ui[ii.filename]), ii)))
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L587-L592` → after: `L793-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L793-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L793-L918) · [Before (L587-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L587-L592)

```diff
-         applyVerticalCorrection() {
-           const VV = this.absoluteRotation.toEulerAngles();
-           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -VV.x : VV.x
-         }
-         get globalPosition() {
-           return this._globalPosition
+       }
+       getAggregateErrors(ii) {
+         try {
+           if (KU(ii)) {
+             let Ui = Object.getPrototypeOf(ii);
+             for (let ei = 0; Ui && 100 > ei; ei++) {
+               var ui;
+               const ei = null === (ui = Object.getOwnPropertyDescriptor(Ui, "constructor")) || void 0 === ui ? void 0 : ui.value;
+               if ("function" == typeof ei && "AggregateError" === ei.name) {
+                 const ui = ii.errors;
+                 return OU(ui) ? ui : void 0
+               }
+               Ui = Object.getPrototypeOf(Ui)
+             }
+           }
+         } catch (ii) {}
+ ... (110 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L594-L595` → after: `L920-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L920-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L920-L927) · [Before (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L594-L595)

```diff
-         getActiveMeshes() {
-           return this._activeMeshes
+         const ei = fR.exec(ii);
+         if (ei) {
+           if (ei[2] && 0 === ei[2].indexOf("eval")) {
+             const ii = NR.exec(ei[2]);
+             ii && (ei[2] = ii[1], ei[3] = ii[2], ei[4] = ii[3])
+           }
+           const [ii, Ui] = HR(ei[1] || "?", ei[2]);
+           return VR(ui, Ui, ii, ei[3] ? +ei[3] : void 0, ei[4] ? +ei[4] : void 0)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L597-L598` → after: `L929-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L929-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L929-L941) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L597-L598)

```diff
-         isActiveMesh(VV) {
-           return -1 !== this._activeMeshes.indexOf(VV)
+       },
+       KR = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       cR = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       oR = (ii, ui) => {
+         const Ui = KR.exec(ii);
+         if (Ui) {
+           if (Ui[3] && Ui[3].indexOf(" > eval") > -1) {
+             const ii = cR.exec(Ui[3]);
+             ii && (Ui[1] = Ui[1] || "eval", Ui[3] = ii[1], Ui[4] = ii[2], Ui[5] = "")
+           }
+           let ii = Ui[3],
+             ei = Ui[1] || "?";
+           return [ei, ii] = HR(ei, ii), VR(ui, ii, ei, Ui[4] ? +Ui[4] : void 0, Ui[5] ? +Ui[5] : void 0)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L600-L605` → after: `L943-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L943-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L943-L964) · [Before (L600-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L600-L605)

```diff
-         isReady() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (VV)
-             for (const GV of this._postProcesses)
-               if (GV && !GV.isReady()) return !1;
-           return super.isReady(VV)
+       },
+       FR = /\(error: (.*)\)/;
+ 
+     function xR(ii, ui) {
+       return ii.filename === ui.filename && ii.function === ui.function && ii.module === ui.module && ii.lineno === ui.lineno && ii.colno === ui.colno
+     }
+ 
+     function aR(ii) {
+       for (let ui = 1; 10 >= ui; ui++) {
+         const Ui = ii.length - 2 * ui;
+         if (0 > Ui) break;
+         let ei = !0;
+         for (let Ri = 0; ui > Ri; Ri++)
+           if (!xR(ii[Ui + Ri], ii[Ui + ui + Ri])) {
+             ei = !1;
+             break
+ ... (6 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L607-L608` → after: `L966-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L966-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L966-L1005) · [Before (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L607-L608)

```diff
-         _initCache() {
-           super._initCache(), this._cache.position = new KV.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new KV.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
+       }
+     }
+ 
+     function AR(ii, ui) {
+       const Ui = ui.start + ui.length,
+         ei = bR(ii, ui);
+       ei && ii.splice(Ui + ei === ii.length ? Ui : ui.start, ei)
+     }
+ 
+     function MR(ii, ui) {
+       let Ui = ui.start;
+       for (; Ui > 0 && xR(ii[Ui - 1], ii[Ui - 1 + ui.length]);) Ui--;
+       return ui.start - Ui
+     }
+ 
+     function bR(ii, ui) {
+ ... (24 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L610-L611` → after: `L1007-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1007-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1007-L1015) · [Before (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L610-L611)

```diff
-         _updateCache(VV) {
-           VV || super._updateCache(), this._cache.position.LGV(this.position), this._cache.upVector.LGV(this.upVector)
+         coerce(ii, ui) {
+           const Ui = gU(ii.stack);
+           return {
+             type: this.getType(ii),
+             value: this.getValue(ii),
+             stack: Ui ? ii.stack : void 0,
+             cause: ii.cause ? ui.next(ii.cause) : void 0,
+             synthetic: !1
+           }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L613-L614` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1017-L1018) · [Before (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L613-L614)

```diff
-         _isSynchronized() {
-           return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
+         getType(ii) {
+           return this.isDOMError(ii) ? "DOMError" : "DOMException"
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L616-L617` → after: `L1020-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1020-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1020-L1022) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L616-L617)

```diff
-         _isSynchronizedViewMatrix() {
-           return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
+         getValue(ii) {
+           const ui = ii.name || (this.isDOMError(ii) ? "DOMError" : "DOMException");
+           return ii.message ? `${ui}: ${ii.message}` : ui
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L619-L624` → after: `L1024-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1024-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1024-L1025) · [Before (L619-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L619-L624)

```diff
-         _isSynchronizedProjectionMatrix() {
-           const GV = this.ignoreCameraMaxZ ? 0 : this.maxZ;
-           let FV = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === GV;
-           if (!FV) return !1;
-           const kV = this.JR();
-           return this.mode === VV.PERSPECTIVE_CAMERA ? FV = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === kV.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (FV = this._cache.orthoLeft == … [truncated]
+         isDOMException(ii) {
+           return yU(ii, "DOMException")
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L626-L629` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1027-L1028) · [Before (L626-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L626-L629)

```diff
-         attachControl(VV, GV) {}
-         detachControl(VV) {}
-         update() {
-           this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== VV.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
+         isDOMError(ii) {
+           return yU(ii, "DOMError")
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L631-L632` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1030-L1033) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L631-L632)

```diff
-         _checkInputs() {
-           this.onAfterCheckInputsObservable.notifyObservers(this)
+       },
+       pR = class {
+         match(ii) {
+           return KU(ii)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L634-L635` → after: `L1035-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1035-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1035-L1046) · [Before (L634-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L634-L635)

```diff
-         get rigCameras() {
-           return this._rigCameras
+         coerce(ii, ui) {
+           var Ui;
+           const ei = this.getStack(ii),
+             Ri = void 0 === ei ? null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack : void 0,
+             Wi = !!Ri;
+           return {
+             type: this.getType(ii),
+             value: this.getMessage(ii, ui),
+             stack: null != ei ? ei : Ri,
+             cause: ii.cause ? ui.next(ii.cause) : void 0,
+             synthetic: Wi
+           }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L637-L638` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1048-L1049) · [Before (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L637-L638)

```diff
-         get rigPostProcess() {
-           return this._rigPostProcess
+         getType(ii) {
+           return ii.name || ii.constructor.name
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L640-L643` → after: `L1051-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1051-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1051-L1053) · [Before (L640-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L640-L643)

```diff
-         _getFirstPostProcess() {
-           for (let VV = 0; VV < this._postProcesses.length; VV++)
-             if (null !== this._postProcesses[VV]) return this._postProcesses[VV];
-           return null
+         getMessage(ii, ui) {
+           const Ui = ii.message;
+           return String(Ui.error && "string" == typeof Ui.error.message ? Ui.error.message : Ui)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L645-L653` → after: `L1055-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1055-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1055-L1062) · [Before (L645-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L645-L653)

```diff
-         _cascadePostProcessesToRigCams() {
-           const VV = this._getFirstPostProcess();
-           VV && VV.markTextureDirty();
-           for (let GV = 0, FV = this._rigCameras.length; GV < FV; GV++) {
-             const VV = this._rigCameras[GV],
-               FV = VV._rigPostProcess;
-             if (FV) {
-               "pass" === FV.getEffectName() && (VV.isIntermediate = 0 === this._postProcesses.length), VV._postProcesses = this._postProcesses.slice(0).concat(FV), FV.markTextureDirty()
-             } else VV._postProcesses = this._postProcesses.slice(0)
+         getStack(ii) {
+           try {
+             const ui = ii.stacktrace;
+             if ("string" == typeof ui && ui.length > 0) return ui;
+             const Ui = ii.stack;
+             return "string" == typeof Ui && Ui.length > 0 ? Ui : void 0
+           } catch (ii) {
+             return
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L656-L658` → after: `L1065-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1065-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1065-L1068) · [Before (L656-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L656-L658)

```diff
-         attachPostProcess(VV) {
-           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           return !VV.isReusable() && this._postProcesses.indexOf(VV) > -1 ? (IV.e.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == GV || GV < 0 ? this._postProcesses.push(VV) : null === this._postProcesses[GV] ? this._postProcesses[GV] = VV : … [truncated]
+       },
+       LR = class {
+         match(ii) {
+           return !!yU(ii, "ErrorEvent") && (null != ii.error || this._hasUsableMessage(ii))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L660-L661` → after: `L1070-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1070-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1070-L1077) · [Before (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L660-L661)

```diff
-         detachPostProcess(VV) {
-           const GV = this._postProcesses.indexOf(VV); - 1 !== GV && (this._postProcesses[GV] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.pFV(), this._cascadePostProcessesToRigCams()
+         coerce(ii, ui) {
+           var Ui;
+           if (null != ii.error) return ui.apply(ii.error);
+           const ei = ui.apply(ii.message);
+           return sR(sR({}, ei), {}, {
+             stack: null !== (Ui = this._buildLocationStack(ii)) && void 0 !== Ui ? Ui : ei.stack,
+             synthetic: !0
+           })
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L663-L664` → after: `L1079-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1079-L1080) · [Before (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L663-L664)

```diff
-         getWorldMatrix() {
-           return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
+         _hasUsableMessage(ii) {
+           return gU(ii.message) && ii.message.length > 0
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L666-L667` → after: `L1082-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1082-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1082-L1087) · [Before (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L666-L667)

```diff
-         _getViewMatrix() {
-           return KV.b.Identity()
+         _buildLocationStack(ii) {
+           var ui, Ui;
+           const ei = ii,
+             Ri = null !== (ui = ei.lineno) && void 0 !== ui ? ui : 0,
+             Wi = null !== (Ui = ei.colno) && void 0 !== Ui ? Ui : 0;
+           if (gU(ei.filename) && 0 !== ei.filename.length && 0 !== Ri) return `Error\n    at ${ei.filename}:${Ri}:${Wi}`
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L669-L670` → after: `L1089-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1089-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1089-L1102) · [Before (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L669-L670)

```diff
-         getViewMatrix(VV) {
-           return !VV && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.IFV().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams  … [truncated]
+       };
+     const CR = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
+     var iW = class {
+       match(ii) {
+         return "string" == typeof ii
+       }
+       coerce(ii, ui) {
+         var Ui;
+         const [ei, Ri] = this.getInfos(ii);
+         return {
+           type: null != ei ? ei : "Error",
+           value: null != Ri ? Ri : ii,
+           stack: null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack,
+           synthetic: !0
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L672-L673` → after: `L1104-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1104-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1104-L1161) · [Before (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L672-L673)

```diff
-         freezeProjectionMatrix(VV) {
-           this._doNotComputeProjectionMatrix = !0, void 0 !== VV && (this._projectionMatrix = VV)
+       }
+       getInfos(ii) {
+         let ui = "Error",
+           Ui = ii;
+         const ei = ii.match(CR);
+         return ei && (ui = ei[1], Ui = ei[2]), [ui, Ui]
+       }
+     };
+     const uW = ["fatal", "error", "warning", "log", "info", "debug"];
+ 
+     function UW(ii) {
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const Ui = Object.keys(ii);
+       if (Ui.sort(), !Ui.length) return "[object has no keys]";
+       for (let ei = Ui.length; ei > 0; ei--) {
+         const ii = Ui.slice(0, ei).join(", ");
+ ... (42 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L675-L676` → after: `L1163-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1163-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1163-L1168) · [Before (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L675-L676)

```diff
-         unfreezeProjectionMatrix() {
-           this._doNotComputeProjectionMatrix = !1
+         getErrorPropertyFromObject(ii) {
+           for (const ui in ii)
+             if ({}.hasOwnProperty.call(ii, ui)) {
+               const Ui = ii[ui];
+               if (KU(Ui)) return Ui
+             }
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L678-L691` → after: `L1170-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1170-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1170-L1175) · [Before (L678-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L678-L691)

```diff
-         getProjectionMatrix(GV) {
-           if (this._doNotComputeProjectionMatrix || !GV && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
-           const FV = this.ignoreCameraMaxZ ? 0 : this.maxZ;
-           this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = FV, this._refreshFrustumPlanes = !0;
-           const kV = this.JR(),
-             iV = this.IFV(),
-             lV = kV.UFV;
-           if (this.mode === VV.PERSPECTIVE_CAMERA) {
-             let GV;
-             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = kV.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), GV = iV.useRightHandedSystem ? KV.b.PerspectiveFovRHToRef … [truncated]
-           } else {
-             const VV = kV.getRenderWidth() / 2,
-               GV = kV.getRenderHeight() / 2;
-             iV.useRightHandedSystem ? this.oblique ? KV.b.ObliqueOffCenterRHToRef(this.orthoLeft ?? -VV, this.orthoRight ?? VV, this.orthoBottom ?? -GV, this.orthoTop ?? GV, lV ? FV : this.minZ, lV ? this.minZ : FV, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+         getObjectClassName(ii) {
+           try {
+             const ui = Object.getPrototypeOf(ii);
+             return ui ? ui.constructor.name : void 0
+           } catch (ii) {
+             return
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L695-L696` → after: `L1178-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1178-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1178-L1181) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L695-L696)

```diff
-         getTransformationMatrix() {
-           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
+       },
+       RW = class {
+         match(ii) {
+           return cU(ii)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L698-L699` → after: `L1183-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1183-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1183-L1191) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L698-L699)

```diff
-         _computeObliqueDistance(VV) {
-           return (this.radius || (this.target ? KV.q.Distance(this.position, this.target) : this.position.length())) + VV
+         coerce(ii, ui) {
+           var Ui;
+           const ei = ii.constructor.name;
+           return {
+             type: ei,
+             value: `${ei} captured as exception with keys: ${UW(ii)}`,
+             stack: null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack,
+             synthetic: !0
+           }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L701-L702` → after: `L1193-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1193-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1193-L1196) · [Before (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L701-L702)

```diff
-         _updateFrustumPlanes() {
-           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? MV.b.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = MV.b.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
+       },
+       WW = class {
+         match(ii) {
+           return NU(ii)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L704-L709` → after: `L1198-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1198-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1198-L1204) · [Before (L704-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L704-L709)

```diff
-         isInFrustum(VV) {
-           let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._updateFrustumPlanes(), GV && this.rigCameras.length > 0) {
-             let GV = !1;
-             for (const FV of this.rigCameras) FV._updateFrustumPlanes(), GV = GV || VV.isInFrustum(FV._frustumPlanes);
-             return GV
+         coerce(ii, ui) {
+           var Ui;
+           return {
+             type: "Error",
+             value: `Primitive value captured as exception: ${String(ii)}`,
+             stack: null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack,
+             synthetic: !0
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L713-L714` → after: `L1207-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1207-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1207-L1210) · [Before (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L713-L714)

```diff
-         isCompletelyInFrustum(VV) {
-           return this._updateFrustumPlanes(), VV.isCompletelyInFrustum(this._frustumPlanes)
+       },
+       mW = class {
+         match(ii) {
+           return yU(ii, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(ii)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L716-L717` → after: `L1212-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1212-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1212-L1219) · [Before (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L716-L717)

```diff
-         getForwardRay() {
-           throw (0, dV.l)("Ray")
+         isCustomEventWrappingRejection(ii) {
+           if (!cU(ii)) return !1;
+           try {
+             const ui = ii.detail;
+             return null != ui && "object" == typeof ui && "reason" in ui
+           } catch (ii) {
+             return !1
+           }
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L719-L720` → after: `L1221-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1221-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1221-L1236) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L719-L720)

```diff
-         getForwardRayToRef(VV) {
-           throw (0, dV.l)("Ray")
+         coerce(ii, ui) {
+           var Ui;
+           const ei = this.getUnhandledRejectionReason(ii);
+           return NU(ei) ? {
+             type: "UnhandledRejection",
+             value: `Non-Error promise rejection captured with value: ${String(ei)}`,
+             stack: null === (Ui = ui.syntheticException) || void 0 === Ui ? void 0 : Ui.stack,
+             synthetic: !0
+           } : ui.apply(ei)
+         }
+         getUnhandledRejectionReason(ii) {
+           try {
+             if ("reason" in ii) return ii.reason;
+             if ("detail" in ii && null != ii.detail && "object" == typeof ii.detail && "reason" in ii.detail) return ii.detail.reason
+           } catch (ii) {}
+           return ii
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L722-L730` → after: `L1238-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1238-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1238-L1267) · [Before (L722-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L722-L730)

```diff
-         dispose(GV) {
-           let FV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.IFV().stopAnimation(this), this.IFV().removeCame … [truncated]
-             const VV = this._rigCameras.pop();
-             VV && VV.dispose()
-           }
-           if (this._parentContainer) {
-             const VV = this._parentContainer.cameras.indexOf(this);
-             VV > -1 && this._parentContainer.cameras.splice(VV, 1), this._parentContainer = null
+       };
+     const lW = "$message",
+       GW = "$timestamp",
+       IW = new Set([lW, GW]),
+       vW = {
+         enabled: !0,
+         max_bytes: 32768
+       };
+ 
+     function SW(ii) {
+       var ui;
+       return ii ? {
+         enabled: null !== (ui = ii.enabled) && void 0 !== ui ? ui : vW.enabled,
+         max_bytes: DW(ii.max_bytes, vW.max_bytes)
+       } : sR({}, vW)
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L732-L738` → after: `L1269-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1269-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1269-L1279) · [Before (L732-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L732-L738)

```diff
-           if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
-           else if (this.cameraRigMode !== VV.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
-           else {
-             let VV = this._postProcesses.length;
-             for (; --VV >= 0;) {
-               const GV = this._postProcesses[VV];
-               GV && GV.dispose(this)
+           try {
+             const ii = JSON.parse(ui);
+             if (!TU(ii)) return;
+             const Ui = ii,
+               ei = Ui[lW],
+               Ri = Ui[GW];
+             if (!gU(ei) || 0 === ei.trim().length) return;
+             if (!gU(Ri) && !nU(Ri)) return;
+             return {
+               step: Ui,
+               json: ui
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L741-L761` → after: `L1284-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1284-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1284-L1310) · [Before (L741-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L741-L761)

```diff
-           let kV = this.customRenderTargets.length;
-           for (; --kV >= 0;) this.customRenderTargets[kV].dispose();
-           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.IFV().JR().releaseRenderPassId(this.renderPassId), super.dispose(GV, FV)
-         }
-         get isLeftCamera() {
-           return this._isLeftCamera
-         }
-         get isRightCamera() {
-           return this._isRightCamera
-         }
-         get leftCamera() {
-           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
-         }
-         get rightCamera() {
-           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
-         }
- ... (5 more removed lines; see GitHub link above)
+         }(ii);
+         if (!ui) return;
+         const Ui = function(ii) {
+           if ("u" > typeof TextEncoder) return (new TextEncoder).encode(ii).length;
+           const ui = encodeURIComponent(ii);
+           let Ui = 0;
+           for (let ei = 0; ui.length > ei; ei++) "%" === ui[ei] ? (Ui += 1, ei += 2) : Ui += 1;
+           return Ui
+         }(ui.json);
+         Ui > this._config.max_bytes || (this._entries.push({
+           step: ui.step,
+           bytes: Ui
+         }), this._totalBytes += Ui, this._trimToMaxBytes())
+       }
+       getAttachable() {
+         return this._entries.map((ii => ii.step))
+ ... (11 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L763-L773` → after: `L1312-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1312-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1312-L1357) · [Before (L763-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L763-L773)

```diff
-         setCameraRigMode(GV, FV) {
-           if (this.cameraRigMode !== GV) {
-             for (; this._rigCameras.length > 0;) {
-               const VV = this._rigCameras.pop();
-               VV && VV.dispose()
-             }
-             if (this.cameraRigMode = GV, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = FV.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== VV.RI … [truncated]
-               const VV = this.createRigCamera(this.name + "_L", 0);
-               VV && (VV._isLeftCamera = !0);
-               const GV = this.createRigCamera(this.name + "_R", 1);
-               GV && (GV._isRightCamera = !0), VV && GV && (this._rigCameras.push(VV), this._rigCameras.push(GV))
+       }
+     };
+ 
+     function DW(ii, ui) {
+       if (!nU(ii) || 1 / 0 === ii || -1 / 0 === ii) return ui;
+       const Ui = Math.floor(ii);
+       return 0 > Ui ? ui : Ui
+     }
+     const ZW = ii => {
+       if ("string" != typeof ii) return ii;
+       try {
+         return JSON.parse(ii)
+       } catch (Ri) {
+         return ii
+       }
+     };
+ ... (30 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L775-L804` → after: `L1359-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1359-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1359-L1393) · [Before (L775-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L775-L804)

```diff
-             this._setRigMode(FV), this._cascadePostProcessesToRigCams(), this.update()
-           }
-         }
-         _setRigMode(VV) {}
-         _getVRProjectionMatrix() {
-           return KV.b.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.JR().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
-         }
-         setCameraRigParameter(VV, GV) {
-           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[VV] = GV, "interaxialDistance" === VV && (this._cameraRigParams.stereoHalfAngle = GV / .0637 * (Math.PI / 180))
-         }
-         createRigCamera(VV, GV) {
-           return null
-         }
-         _updateRigCameras() {
-           for (let VV = 0; VV < this._rigCameras.length; VV++) this._rigCameras[VV].minZ = this.minZ, this._rigCameras[VV].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[VV].fov = this.fov, this._rigCameras[VV].upVector.LGV(this.upVector);
-           this.cameraRigMode === VV.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
- ... (14 more removed lines; see GitHub link above)
+             return tW
+           })();
+           let Ui = 4294967295;
+           for (let ei = 0; ii.length > ei; ei++) Ui = ui[255 & (Ui ^ ii[ei])] ^ Ui >>> 8;
+           return (4294967295 ^ Ui) >>> 0
+         })(ui) && TW("invalid-crc");
+         const Ri = ui.length >>> 0;
+         ei.getUint32(4, !0) !== Ri && TW("invalid-size")
+       })), function(ii, ui) {
+         return hW.apply(this, arguments)
+       });
+     var hW;
+ 
+     function gW() {
+       return gW = MU((function*(ii) {
+         let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+ ... (19 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L806-L1088` → after: `L1395-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1395-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1395-L1412) · [Before (L806-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L806-L1088)

```diff
-         get absoluteRotation() {
-           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
-         }
-         getDirectionToRef(VV, GV) {
-           KV.q.TransformNormalToRef(VV, this.getWorldMatrix(), GV)
-         }
-         static GetConstructorFromName(GV, FV, kV) {
-           let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-             lV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-           const fV = yV.d.Construct(GV, FV, kV, {
-             interaxial_distance: iV,
-             isStereoscopicSideBySide: lV
-           });
-           return fV || (() => VV._CreateDefaultParsedCamera(FV, kV))
-         }
-         computeWorldMatrix() {
- ... (267 more removed lines; see GitHub link above)
+         var ei
+       })), gW.apply(this, arguments)
+     }
+ 
+     function rW(ii, ui) {
+       if (null == ii) return {};
+       var Ui, ei, Ri = function(ii, ui) {
+         if (null == ii) return {};
+         var Ui = {};
+         for (var ei in ii)
+           if ({}.hasOwnProperty.call(ii, ei)) {
+             if (ui.includes(ei)) continue;
+             Ui[ei] = ii[ei]
+           } return Ui
+       }(ii, ui);
+       if (Object.getOwnPropertySymbols) {
+ ... (2 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1090-L1094` → after: `L1414-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1414-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1414-L1470) · [Before (L1090-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1090-L1094)

```diff
-       getFrameIndependentDecay(VV) {
-         const GV = this._scene.JR().getDeltaTime(),
-           FV = this._getEffectiveDeltaMs(GV),
-           kV = 1e3 / this.referenceFrameRate;
-         return Math.pow(VV, FV / kV)
+       return Ri
+     }
+     const kW = "[redacted]",
+       jW = /^[A-Za-z0-9+/\n\r]+=*$/,
+       nW = /^[A-Za-z0-9_-]+={0,2}$/,
+       VW = /[-_]/,
+       HW = /^data:[^,\s]*;base64,/i,
+       EW = /^[A-Za-z0-9+/_-]+={0,2}$/,
+       fW = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
+       NW = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
+       yW = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
+       KW = /[\s<>"]/,
+       cW = new RegExp(yW.source, "i"),
+       oW = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
+       FW = new RegExp(`^${oW.source}`, "i"),
+       xW = new RegExp(oW.source, "gi"),
+ ... (41 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1096-L1099` → after: `L1472-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1472-L1475) · [Before (L1096-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1096-L1099)

```diff
-       getFrameIndependentInputScale(VV) {
-         const GV = 1 - VV;
-         if (GV <= 0) return 1;
-         return (1 - this.getFrameIndependentDecay(VV)) / GV
+       return {
+         changed: ei,
+         lastFieldSensitive: Ri,
+         serialized: Ui.toString()
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1101-L1102` → after: `L1477-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1477-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1477-L1487) · [Before (L1101-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1101-L1102)

```diff
-       _getEffectiveDeltaMs(VV) {
-         return VV > 0 ? VV : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+     }
+ 
+     function Wm(ii, ui) {
+       if (!ii.includes("=")) return {
+         value: mm(ii, ui),
+         lastFieldSensitive: !1
+       };
+       const Ui = Rm(ii, ui);
+       return {
+         value: Ui.changed ? Ui.serialized : ii,
+         lastFieldSensitive: Ui.lastFieldSensitive
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1104-L1114` → after: `L1489-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1489-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1489-L1523) · [Before (L1104-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1104-L1114)

```diff
-       _calculateCurrentVelocity(VV, GV, FV) {
-         let kV = VV;
-         const iV = this._scene.JR().getDeltaTime(),
-           lV = this._getEffectiveDeltaMs(iV);
-         if (0 === lV) return kV;
-         const fV = this.getFrameIndependentDecay(FV);
-         if (kV *= fV, 0 !== GV || this.activeInput) {
-           const VV = 1 - FV;
-           kV += GV / lV * (VV > 0 ? (1 - fV) / VV : 1)
-         } else Math.abs(kV) < 1e-6 && (kV = 0);
-         return kV
+     }
+ 
+     function mm(ii, ui) {
+       return ui ? Im(ii, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : cW.test(ii) ? kW : ii
+     }
+ 
+     function lm(ii, ui, Ui) {
+       return "#" === ii ? !ui.fragment && (ui.fragment = !0) : "?" === ii && (ui.fragment ? "=" !== Ui && !ui.fragmentQuery && (ui.fragmentQuery = !0) : !ui.query && (ui.query = !0))
+     }
+ 
+     function Gm(ii, ui) {
+       var Ui;
+       if (ii.length > 8192 && FW.test(ii)) return kW;
+ ... (19 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1117-L1119` → after: `L1554-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1554-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1554-L1598) · [Before (L1117-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1117-L1119)

```diff
-     class dV {
-       constructor(VV, GV) {
-         this.inputMap = [], this.handlers = VV, this._createDefaultEntries = GV, this.resetInputMap()
+ 
+     function Im(ii, ui) {
+       return ii.replace(yW, (Ui => function(ii, ui) {
+         const Ui = function(ii) {
+           if (!ii.includes("://")) return [];
+           const ui = [...ii.matchAll(xW)].map((ii => ii.index)),
+             Ui = [],
+             ei = {
+               query: !1,
+               fragment: !1,
+               fragmentQuery: !1
+             };
+           let Ri = 0,
+             Wi = !1,
+             mi = "";
+           for (let li = 0; ii.length > li && ui.length > Ri; li++) {
+ ... (29 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1121-L1124` → after: `L1600-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1600-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1600-L1617) · [Before (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1121-L1124)

```diff
-       resolveInteraction(VV, GV) {
-         for (const FV of this.inputMap)
-           if (FV.source === VV && this._entryMatches(FV, GV)) return FV;
-         return null
+       return ui % 10 == 0
+     }
+ 
+     function Dm(ii) {
+       const ui = [];
+       for (let Wi = LW.exec(ii); null !== Wi; Wi = LW.exec(ii)) ui.push({
+         digits: Wi[0],
+         start: Wi.index,
+         end: Wi.index + Wi[0].length
+       });
+       let Ui = "",
+         ei = 0,
+         Ri = 0;
+       for (; ui.length > Ri;) {
+         let Wi = "",
+           mi = -1;
+ ... (2 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1126-L1127` → after: `L1619-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1619-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1619-L1630) · [Before (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1126-L1127)

```diff
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
+       return Ui + ii.slice(ei)
+     }
+     const Zm = {}.propertyIsEnumerable;
+ 
+     function Xm(ii, ui) {
+       try {
+         return Ym(ii, ui, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (ii) {
+         return []
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1129-L1133` → after: `L1632-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1632-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1632-L1647) · [Before (L1129-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1129-L1133)

```diff
-       getEntry(VV, GV, FV) {
-         const kV = this.inputMap;
-         for (let iV = 0; iV < kV.length; iV++) {
-           const lV = kV[iV];
-           if (lV.source === VV && lV.interaction === GV && this._entryConditionsMatch(lV, FV)) return lV
+     }
+ 
+     function Qm(ii, ui, Ui, ei) {
+       if (0 >= Ui.remainingNodes) return {
+         stringValue: eR
+       };
+       if (Ui.remainingNodes--, HU(ii)) return {
+         boolValue: ii
+       };
+       if ("bigint" == typeof ii) return function(ii, ui) {
+         const Ui = ii.toString(),
+           ei = BigInt("9223372036854775808");
+         return ii >= ei || -ei > ii ? (null == ui || ui.debug(`Attribute ${Ui} is outside the int64 range; encoding it as a string`), {
+           stringValue: Ui
+         }) : {
+           intValue: Ui
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1135-L1141` → after: `L1649-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1649-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1649-L1666) · [Before (L1135-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1135-L1141)

```diff
-       }
-       getEntries(VV, GV, FV) {
-         const kV = [],
-           iV = this.inputMap;
-         for (let lV = 0; lV < iV.length; lV++) {
-           const fV = iV[lV];
-           fV.source === VV && fV.interaction === GV && this._entryConditionsMatch(fV, FV) && kV.push(fV)
+       }(ii, ui);
+       if ("number" == typeof ii) {
+         if (!Number.isFinite(ii)) return {
+           stringValue: String(ii)
+         };
+         if (Number.isInteger(ii)) {
+           if (Number.isSafeInteger(ii)) return {
+             intValue: String(ii)
+           };
+           if (typeof BigInt > "u") return {
+             stringValue: String(ii)
+           };
+           const Ui = BigInt(ii).toString();
+           return ii >= 0x8000000000000000 || -0x8000000000000000 > ii ? (null == ui || ui.debug(`Attribute ${Ui} is outside the int64 range; encoding it as a string`), {
+             stringValue: Ui
+           }) : {
+ ... (2 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1143-L1172` → after: `L1668-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1668-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1668-L1669) · [Before (L1143-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1143-L1172)

```diff
-         return kV
-       }
-       addEntry(VV) {
-         const GV = this._entrySpecificity(VV);
-         let FV = this.inputMap.length;
-         for (let kV = 0; kV < this.inputMap.length; kV++)
-           if (this._entrySpecificity(this.inputMap[kV]) < GV) {
-             FV = kV;
-             break
-           } this.inputMap.splice(FV, 0, VV)
-       }
-       setInteraction(VV, GV, FV) {
-         const kV = this.resolveInteraction(VV, GV);
-         return kV && this._entryCoversAllConditionsOf(kV, GV) ? (kV.interaction = FV, !0) : (this.addEntry({
-           source: VV,
-           ...GV ?? {},
- ... (14 more removed lines; see GitHub link above)
+         return {
+           doubleValue: ii
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1176-L1181` → after: `L1672-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1672-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1672-L1693) · [Before (L1176-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1176-L1181)

```diff
-       setInteractions(VV, GV, FV) {
-         let kV = 0;
-         const iV = this.inputMap;
-         for (let lV = 0; lV < iV.length; lV++) {
-           const fV = iV[lV];
-           fV.source === VV && this._entryMatches(fV, GV) && (fV.interaction = FV, kV++)
+       if ("string" == typeof ii) return {
+         stringValue: WR(ii)
+       };
+       if ("function" == typeof ii) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof ii) return {
+         stringValue: String(ii)
+       };
+       if ("object" == typeof ii && null !== ii) {
+         if (Ui.ancestors.has(ii)) return {
+           stringValue: "[Circular]"
+         };
+         if (ei >= 20) return {
+           stringValue: eR
+         };
+ ... (6 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1183-L1209` → after: `L1695-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1695-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1695-L1703) · [Before (L1183-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1183-L1209)

```diff
-         return kV
-       }
-       _entryMatches(VV, GV) {
-         switch (VV.source) {
-           case "pointer":
-             return (void 0 === VV.button || VV.button === GV?.button) && this._matchModifiers(VV.modifiers, GV?.modifiers);
-           case "wheel":
-             return this._matchModifiers(VV.modifiers, GV?.modifiers);
-           case "touch":
-             return void 0 === VV.touchCount || VV.touchCount === GV?.touchCount;
-           case "keyboard":
-             return (void 0 === VV.key || (Array.isArray(VV.key) ? -1 !== VV.key.indexOf(GV?.key ?? -1) : VV.key === GV?.key)) && this._matchModifiers(VV.modifiers, GV?.modifiers)
-         }
-       }
-       _entryConditionsMatch(VV, GV) {
-         if (!GV) return !0;
- ... (11 more removed lines; see GitHub link above)
+         Ui.ancestors.add(ii);
+         try {
+           try {
+             const Ri = ii.toJSON;
+             if ("function" == typeof Ri) return Qm(Ri.call(ii), ui, Ui, ei + 1)
+           } catch (ii) {}
+           return OU(ii) ? {
+             arrayValue: {
+               values: zm(ii, ui, Ui, ei + 1)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1211` → after: `L1705-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1705-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1705-L1711) · [Before (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1211)

```diff
-             return !("modifiers" in GV) || this._entryModifiersMatch(VV.modifiers, GV.modifiers)
+           } : {
+             kvlistValue: {
+               values: Ym(ii, ui, Ui, ei + 1)
+             }
+           }
+         } finally {
+           Ui.ancestors.delete(ii)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1214-L1223` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1714-L1715) · [Before (L1214-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1214-L1223)

```diff
-       _entrySpecificity(VV) {
-         let GV = 0;
-         return "button" in VV && void 0 !== VV.button && GV++, "key" in VV && void 0 !== VV.key && GV++, "touchCount" in VV && void 0 !== VV.touchCount && GV++, "modifiers" in VV && VV.modifiers && GV++, GV
-       }
-       _matchModifiers(VV, GV) {
-         return !VV || (void 0 === VV.ctrl || VV.ctrl === (GV?.ctrl ?? !1)) && ((void 0 === VV.shift || VV.shift === (GV?.shift ?? !1)) && (void 0 === VV.alt || VV.alt === (GV?.alt ?? !1)))
-       }
-       _entryModifiersMatch(VV, GV) {
-         if (!GV) return !VV;
-         return void 0 !== GV.ctrl || void 0 !== GV.shift || void 0 !== GV.alt ? (void 0 === GV.ctrl || VV?.ctrl === GV.ctrl) && ((void 0 === GV.shift || VV?.shift === GV.shift) && (void 0 === GV.alt || VV?.alt === GV.alt)) : !VV || void 0 === VV.ctrl && void 0 === VV.shift && voi … [truncated]
+       return {
+         stringValue: WR(String(ii))
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1226-L1253` → after: `L1718-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1718-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1718-L1730) · [Before (L1226-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1226-L1253)

```diff
-     class XV extends IV {
-       constructor(VV, GV, FV) {
-         super(VV, GV, FV), this.input = new dV({
-           translate: (VV, GV, FV) => {
-             this.panAccumulatedPixels.x += VV, this.panAccumulatedPixels.y += GV, this.panAccumulatedPixels.z += FV
-           },
-           rotate: (VV, GV) => {
-             this.rotationAccumulatedPixels.x += VV, this.rotationAccumulatedPixels.y += GV
-           }
-         }, (() => this._createDefaultInputMap()))
-       }
-       _createDefaultInputMap() {
-         return [{
-           source: "pointer",
-           interaction: "rotate"
-         }, {
- ... (12 more removed lines; see GitHub link above)
+ 
+     function zm(ii, ui, Ui, ei) {
+       const Ri = [],
+         Wi = Math.min(ii.length, 1e3);
+       let mi = 0;
+       for (; Wi > mi && Ui.remainingNodes > 0; mi++) try {
+         const Wi = mi in ii ? ii[mi] : void 0;
+         if (jU(Wi)) continue;
+         Ri.push(Qm(Wi, ui, Ui, ei))
+       } catch (ii) {
+         Ri.push({
+           stringValue: RR
+         })
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1256-L1353` → after: `L1736-L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1736-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1736-L1743) · [Before (L1256-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1256-L1353)

```diff
-     const MV = lV.b.Zero(),
-       LV = lV.d.Identity();
-     let jV = (() => {
-       var VV;
-       let GV, FV, IV, dV, jV = fV.e,
-         RV = [],
-         eV = [],
-         gV = [],
-         YV = [],
-         wV = [],
-         oV = [],
-         OV = [],
-         tV = [];
-       return VV = class extends jV {
-         get inertia() {
-           return this._targetInertia
- ... (82 more removed lines; see GitHub link above)
+ 
+     function Ym(ii, ui, Ui, ei) {
+       const Ri = [];
+       for (const Wi in ii)
+         if (Zm.call(ii, Wi)) {
+           if (!Wi) {
+             null == ui || ui.debug("Dropping an attribute with an empty key");
+             continue
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1355-L1369` → after: `L1745-L1747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1745-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1745-L1747) · [Before (L1355-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1355-L1369)

```diff
-           this.cameraDirection.uFV(0), this.cameraRotation.set(0, 0), super._checkInputs()
-         }
-         _updateCameraRotationMatrix() {
-           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : lV.b.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
-         }
-         _rotateUpVectorWithCameraRotationMatrix() {
-           return lV.q.TransformNormalToRef(lV.q.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
-         }
-         _getViewMatrix() {
-           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
-         }
-         _computeViewMatrix(VV, GV, FV) {
-           if (this.IFV().useRightHandedSystem ? lV.b.LookAtRHToRef(VV, GV, FV, this._viewMatrix) : lV.b.LookAtLHToRef(VV, GV, FV, this._viewMatrix), this.parent) {
-             const VV = this.parent.getWorldMatrix();
-             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(VV, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+           if (Ri.length >= 1e3 || 0 >= Ui.remainingNodes) {
+             null == ui || ui.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1371-L1375` → after: `L1749-L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1749-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1749-L1762) · [Before (L1371-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1371-L1375)

```diff
-         }
-         createRigCamera(GV, FV) {
-           if (this.cameraRigMode !== fV.e.RIG_MODE_NONE) {
-             const FV = new VV(GV, this.position.clone(), this.IFV());
-             return FV.isRigCamera = !0, FV.rigParent = this, this.cameraRigMode === fV.e.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new lV.d), FV._cameraRigParams = {}, FV.rotationQuaternion = new lV.d), FV.mode = this.mode, FV.orthoLeft = this.orthoLef … [truncated]
+           try {
+             const mi = ii[Wi];
+             if (kU(mi) || hU(mi)) continue;
+             Ri.push({
+               key: WR(Wi),
+               value: Qm(mi, ui, Ui, ei)
+             })
+           } catch (ii) {
+             Ri.push({
+               key: WR(Wi),
+               value: {
+                 stringValue: RR
+               }
+             })
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1377-L1488` → after: `L1764-L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1764-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1764-L1824) · [Before (L1377-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1377-L1488)

```diff
-           return null
-         }
-         _updateRigCameras() {
-           const VV = this._rigCameras[0],
-             GV = this._rigCameras[1];
-           switch (this.computeWorldMatrix(), this.cameraRigMode) {
-             case fV.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-             case fV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-             case fV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-             case fV.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-             case fV.e.RIG_MODE_STEREOSCOPIC_INTERLACED: {
-               const FV = this.cameraRigMode === fV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
-                 kV = this.cameraRigMode === fV.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
-               this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * FV, VV), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * kV, GV);
-               break
-             }
- ... (96 more removed lines; see GitHub link above)
+         } return Ri
+     }
+ 
+     function dm(ii, ui, Ui) {
+       return sR(sR(sR(sR({}, mR({}, ii.resourceAttributes)), {}, {
+         "service.name": ii.serviceName || "unknown_service"
+       }, ii.environment && {
+         "deployment.environment": ii.environment
+       }), ii.serviceVersion && {
+         "service.version": ii.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": ui,
+         "telemetry.sdk.version": Ui
+       })
+     }
+     const sm = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];
+ ... (45 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1491-L1495` → after: `L1835-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1835-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1835-L1903) · [Before (L1491-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1491-L1495)

```diff
-       _addCheckInputs(VV) {
-         const GV = this.checkInputs;
-         return () => {
-           GV(), VV()
-         }
+     }
+ 
+     function gm(ii, ui, Ui, ei) {
+       const Ri = ii.level || "info",
+         {
+           text: Wi,
+           number: mi
+         } = Tm[Ri] || qm,
+         li = function() {
+           let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(ii) + "000000"
+         }(nU(ei) ? ei : void 0),
+         Gi = {};
+       ui.distinctId && (Gi.posthogDistinctId = ui.distinctId), ui.sessionId && (Gi.sessionId = ui.sessionId), ui.windowId && (Gi["window.id"] = ui.windowId), jU(ui.sessionStartTimestamp) || (Gi.sessionStartTimestamp = String(ui.sessionStartTimestamp)), jU(ui.lastActivityTimestamp … [truncated]
+       const Ii = sR({}, Gi),
+         vi = ii.attributes;
+ ... (53 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1497-L1498` → after: `L1905-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1905-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1905-L1908) · [Before (L1497-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1497-L1498)

```diff
-       attachInput(VV) {
-         this.attachedToElement && VV.attachControl(this.noPreventDefault)
+     }
+     var jm = class {
+       constructor(ii) {
+         this._onFire = ii, this._firesAt = 0
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1500-L1505` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1910-L1911) · [Before (L1500-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1500-L1505)

```diff
-       attachElement() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           VV = !fV.e.ForceAttachControlToAlwaysPreventDefault && VV, this.attachedToElement = !0, this.noPreventDefault = VV;
-           for (const GV in this.attached) this.attached[GV].attachControl(VV)
-         }
+       get pending() {
+         return !!this._timer
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1507-L1510` → after: `L1913-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1913-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1913-L1916) · [Before (L1507-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1507-L1510)

```diff
-       detachElement() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const GV in this.attached) this.attached[GV].detachControl(), VV && (this.attached[GV].camera = null);
-         this.attachedToElement = !1
+       arm(ii) {
+         this.clear(), this._firesAt = Date.now() + ii, this._timer = ZR((() => {
+           this._timer = void 0, this._onFire()
+         }), ii)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1512-L1517` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1918-L1919) · [Before (L1512-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1512-L1517)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const VV in this.attached) {
-           const GV = this.attached[VV];
-           GV.checkInputs && (this.checkInputs = this._addCheckInputs(GV.checkInputs.bind(GV)))
-         }
+       armNoEarlierThan(ii) {
+         this._timer && Date.now() + ii <= this._firesAt || this.arm(ii)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1520` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1922) · [Before (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1520)

```diff
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1522-L1527` → after: `L1924-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1924-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1924-L1975) · [Before (L1522-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1522-L1527)

```diff
-       serialize(VV) {
-         const GV = {};
-         for (const FV in this.attached) {
-           const VV = this.attached[FV],
-             kV = eV.b.Serialize(VV);
-           GV[VV.getClassName()] = kV
+     };
+ 
+     function nm() {
+       return .75 + .5 * Math.random()
+     }
+ 
+     function Vm(ii, ui, Ui, ei) {
+       const Ri = Math.min(Math.max(0, ui - 1), 6),
+         Wi = ii * Math.pow(2, Ri);
+       return Math.round((void 0 === ei ? Wi : Math.min(Wi, Math.max(ei, ii))) * Ui)
+     }
+     var Hm = class {
+       constructor(ii, ui, Ui, ei, Ri) {
+         let Wi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           mi = arguments.length > 6 ? arguments[6] : void 0;
+         var li;
+ ... (36 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1529` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1977) · [Before (L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1529)

```diff
-         VV.inputsmgr = GV
+         return ei
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1531-L1548` → after: `L1979-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L1979-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L1979-L2014) · [Before (L1531-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1531-L1548)

```diff
-       parse(VV) {
-         const GV = VV.inputsmgr;
-         if (GV) {
-           this.clear();
-           for (const VV in GV) {
-             const FV = gV[VV];
-             if (FV) {
-               const kV = GV[VV],
-                 iV = eV.b.Parse((() => new FV), kV, null);
-               this.add(iV)
-             }
-           }
-         } else
-           for (const FV in this.attached) {
-             const GV = gV[this.attached[FV].getClassName()];
-             if (GV) {
- ... (2 more removed lines; see GitHub link above)
+       _checkRateLimit() {
+         if (void 0 === this._maxLogsPerInterval) return !0;
+         const ii = Date.now(),
+           ui = ii - this._intervalWindowStart;
+         return this._rateCapWindowMs > ui && ui >= 0 || (this._intervalWindowStart = ii, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`capture … [truncated]
+       }
+       flush() {
+         var ii = this;
+         return MU((function*() {
+           if (!ii._instance.isDisabled) return ii._flushPromise || (ii._flushPromise = ii._flushInner().finally((() => {
+             ii._flushPromise = null
+           }))), ii._flushPromise
+         }))()
+       }
+       _flushInner() {
+         var ii = this;
+ ... (20 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1553-L1781` → after: `L2079-L2098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L2079-L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/333.js#L2079-L2098) · [Before (L1553-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/333.js#L1553-L1781)

```diff
-     var wV = FV(43662),
-       oV = FV(43599);
-     let OV = (() => {
-       var VV;
-       let GV, FV, fV, KV, yV, IV, dV, XV, MV, LV, jV, RV = [],
-         eV = [],
-         gV = [],
-         YV = [],
-         OV = [],
-         tV = [],
-         qV = [],
-         AV = [],
-         TV = [],
-         cV = [],
-         pV = [],
-         aV = [],
- ... (213 more removed lines; see GitHub link above)
+ 
+     function Nm(ii, ui, Ui, ei) {
+       let Ri = "";
+       return ei && (Ri = Object.keys(ei).sort().map((ii => `${JSON.stringify(ii)}:${JSON.stringify(ei[ii])}`)).join(",")), `${ii}\0${ui}\0${null!=Ui?Ui:""}\0${Ri}`
+     }
+     var ym = class {
+       constructor(ii, ui, Ui) {
+         this._instance = ii, this._config = ui, this._logger = Ui, this._series = new Map, this._flushTimer = new jm((() => this.flush().catch((ii => {
+           this._logger.error("Metrics flush failed:", ii)
+         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new GR, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
+       }
+       count(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           Ui = arguments.length > 2 ? arguments[2] : void 0;
+         this._capture({
+           name: ii,
+ ... (4 more added lines; see GitHub link above)
```
