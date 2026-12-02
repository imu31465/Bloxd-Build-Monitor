# Changed — Bundle Modifications Report (Part 053 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `53 / 134` (**285** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 052](part-052.md) · [Part 054 →](part-054.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (108 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 56. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L934-L935` → after: `L1304-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1304-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1304-L1326) · [Before (L934-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L934-L935)

```diff
-           return HF.observe(oF), FF && HF.observe(FF), () => {
-             HF.disconnect(), pF.setTopBarBottom(0)
+           IV.observe(VV);
+           const SV = DX(pV),
+             gV = new MutationObserver((VV => {
+               VV.some((VV => {
+                 const XV = VV.target instanceof Element ? VV.target : VV.target.parentElement;
+                 return !(null !== XV && void 0 !== XV && XV.closest(".SecretSantaClock"))
+               })) && pV()
+             }));
+           gV.observe(VV, {
+             childList: !0,
+             subtree: !0,
+             characterData: !0
+           });
+           const jV = new MutationObserver((VV => {
+               VV.some((VV => VV.target instanceof Element && VV.target.classList.contains("Chat"))) && pV()
+             })),
+ ... (7 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L937-L939` → after: `L1328-L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1328-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1328-L1329) · [Before (L937-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L937-L939)

```diff
-         }), [oF, tF, KF, pF]), "round" !== jF.wire[0]) return null;
-       const [, CF, gF, iF, , lF] = jF.wire, sF = gF / iF * 100;
-       return (0, XF.jsxs)("div", {
+         }), [VV])
+       }(ZV), (0, hV.jsxs)("div", {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L941-L944` → after: `L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1331) · [Before (L941-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L941-L944)

```diff
-         className: zF()("FortsTopBar", `You-${CF}`, `Phase-${lF}`),
-         style: null === tF ? void 0 : {
-           top: tF
-         },
+         className: "SecretSantaTop",
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L946-L968` → after: `L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1333) · [Before (L946-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L946-L968)

```diff
-           className: "FortsCrest Ice",
-           children: [(0, XF.jsx)(QF, {
-             className: "FortsCrestIcon"
-           }), (0, XF.jsx)("span", {
-             children: HF("snowballFortsHud:ice")
-           }), "Ice" === CF && (0, XF.jsx)("em", {
-             children: HF("snowballFortsHud:you")
-           })]
-         }), (0, XF.jsxs)("div", {
-           className: "FortsTrack",
-           children: [(0, XF.jsx)("div", {
-             className: "FortsTrackIce",
-             style: {
-               width: `${sF}%`
-             }
-           }), (0, XF.jsx)("div", {
- ... (7 more removed lines; see GitHub link above)
+           className: "SecretSantaTopBar",
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L970-L974` → after: `L1335-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1335-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1335-L1350) · [Before (L970-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L970-L974)

```diff
-             className: "FortsCrestIcon"
-           }), (0, XF.jsx)("span", {
-             children: HF("snowballFortsHud:snow")
-           }), "Snow" === CF && (0, XF.jsx)("em", {
-             children: HF("snowballFortsHud:you")
+             endsAt: tV,
+             rush: SV
+           }), PV && (0, hV.jsxs)("span", {
+             className: "SecretSantaScore",
+             children: [(0, hV.jsxs)("span", {
+               className: "SecretSantaPoints",
+               children: [(0, hV.jsx)(AV.e, {
+                 name: "star"
+               }), " ", PV.santaStatusPoints]
+             }, PV.santaStatusPoints), (0, hV.jsx)("span", {
+               className: "SecretSantaRank",
+               children: jV("secretSantaHud:rank", {
+                 rank: PV.santaStatusRank,
+                 players: PV.santaStatusPlayers
+               })
+             })]
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L977` → after: `L1357-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1357-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1357-L1361) · [Before (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L977)

```diff
-           round: jF
+           controller: XV
+         }), (0, hV.jsx)(EX, {
+           shownAt: gV
+         }), (0, hV.jsx)(UX, {
+           controller: XV
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L984` → after: `L1368-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1368-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1368-L1369) · [Before (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L984)

```diff
-         round: jF
+         endsAt: XV,
+         rush: PV
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L986-L994` → after: `L1371-L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1371-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1371-L1377) · [Before (L986-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L986-L994)

```diff
-       const {
-         t: pF
-       } = (0, qF.C)(), HF = Math.max(0, Math.ceil((0, lF.e)(jF.endsAt)));
-       if ("round" !== jF.wire[0]) return null;
-       const oF = jF.wire[5],
-         vF = "starting" === oF ? Math.ceil(jF.wire[4] / 1e3) : HF;
-       return (0, XF.jsxs)("div", {
-         className: zF()("FortsClock", {
-           Urgent: "starting" !== oF && HF <= 10
+       const tV = (0, yV.g)(XV);
+       return 0 === XV ? (0, hV.jsx)("span", {
+         className: "SecretSantaClock"
+       }) : (0, hV.jsxs)("span", {
+         className: gV()("SecretSantaClock", {
+           Rush: PV,
+           Urgent: tV <= 30
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L996-L1005` → after: `L1379-L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1379-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1379-L1386) · [Before (L996-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L996-L1005)

```diff
-         children: ["blizzard" === oF && (0, XF.jsx)("span", {
-           className: "FortsClockTag",
-           children: pF("snowballFortsHud:blizzard")
-         }), "suddenDeath" === oF && (0, XF.jsx)("span", {
-           className: "FortsClockTag",
-           children: pF("snowballFortsHud:suddenDeath")
-         }), (0, XF.jsxs)("span", {
-           className: "FortsClockTime",
-           children: [Math.floor(vF / 60), ":", String(vF % 60).padStart(2, "0")]
-         })]
+         children: [(0, hV.jsx)(AV.e, {
+           name: "stopwatch",
+           className: "SecretSantaClockIcon",
+           "aria-hidden": "true"
+         }), (0, hV.jsx)("span", {
+           className: "SecretSantaClockBeat",
+           children: (0, yV.c)(tV)
+         }, PV ? tV : void 0)]
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1010` → after: `L1391-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1391-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1391-L1393) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1010)

```diff
-         reticle: jF
+         status: XV,
+         bells: PV,
+         treeLitAt: tV
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1012-L1032` → after: `L1395-L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1395-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1395-L1410) · [Before (L1012-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1012-L1032)

```diff
-       return (0, XF.jsxs)("div", {
-         className: "FortsReticle",
-         ref: jF.bindElement,
-         children: [(0, XF.jsxs)("svg", {
-           viewBox: "-20 -20 40 40",
-           children: [(0, XF.jsx)("circle", {
-             className: "FortsReticleTrack",
-             r: 15
-           }), (0, XF.jsx)("circle", {
-             className: "FortsReticleFill",
-             r: 15,
-             style: {
-               strokeDasharray: SF
-             }
-           }), (0, XF.jsx)("circle", {
-             className: "FortsReticleDot",
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: pV
+       } = (0, bV.F)(), fV = Math.min(2, Math.max(0, XV.santaStatusHunters)), IV = XV.santaStatusScarf, SV = (0, hV.jsx)(kX, {
+         scarf: IV,
+         hat: XV.santaStatusHat
+       });
+       let gV = (0, hV.jsx)("span", {
+         children: LX(pV("secretSantaHud:youWearLook", {
+           look: gX
+         }), SV)
+       });
+       if (XV.santaStatusKnown) {
+         const VV = XV.santaStatusHatKnown ? LX(pV("secretSantaHud:spottedLook", {
+           look: gX
+         }), SV) : LX(pV("secretSantaHud:spottedScarf", {
+           scarf: gX
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1034-L1039` → after: `L1412-L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1412-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1412-L1436) · [Before (L1034-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1034-L1039)

```diff
-           className: "FortsReticleHit"
-         }), (0, XF.jsx)("div", {
-           className: "FortsReticleFrost",
-           ref: jF.bindFrost
-         })]
-       })
+           scarf: IV
+         }));
+         gV = (0, hV.jsxs)("span", {
+           className: "SecretSantaSpotted",
+           children: [(0, hV.jsx)(AV.e, {
+             name: "eye"
+           }), " ", VV]
+         })
+       }
+       let jV = null;
+       return 0 !== tV ? jV = (0, hV.jsx)(OX, {
+         litAt: tV,
+         hunters: fV
+       }) : 0 !== PV ? jV = (0, hV.jsx)(dX, {
+         bells: PV
+       }) : fV > 0 && (jV = (0, hV.jsxs)("span", {
+ ... (9 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1042-L1069` → after: `L1447-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1447-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1447-L1457) · [Before (L1042-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1042-L1069)

```diff
-     function PF(FF) {
-       let {
-         self: jF
-       } = FF;
-       const {
-         frost: pF,
-         frostMax: HF,
-         frozenEndsAt: oF
-       } = jF;
-       return pF <= 0 || 0 !== oF ? null : (0, XF.jsxs)(XF.Fragment, {
-         children: [(0, XF.jsx)("div", {
-           className: "FortsChill",
-           style: {
-             opacity: pF / HF
-           }
-         }), (0, XF.jsx)("div", {
- ... (12 more removed lines; see GitHub link above)
+     function xX(VV, XV) {
+       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       return [{
+         timeFraction: 0,
+         minColor: [VV[0], VV[1], VV[2], PV],
+         maxColor: [XV[0], XV[1], XV[2], PV]
+       }, {
+         timeFraction: 1,
+         minColor: [VV[0], VV[1], VV[2], 0],
+         maxColor: [XV[0], XV[1], XV[2], 0]
+       }]
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1072-L1125` → after: `L1460-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1460-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1460-L1465) · [Before (L1072-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1072-L1125)

```diff
-     function NF(FF) {
-       let {
-         self: jF,
-         frozenByName: pF,
-         markers: HF
-       } = FF;
-       const {
-         t: oF
-       } = (0, qF.C)(), vF = (0, lF.e)(jF.frozenEndsAt), WF = 0 !== jF.frozenEndsAt && vF > 0, tF = (0, lF.e)(jF.protectedEndsAt) > 0 && 0 !== jF.protectedEndsAt;
-       return iF("FortsStateFrozen", WF), WF ? (0, XF.jsxs)("div", {
-         className: zF()("FortsFrozen", {
-           Thawing: jF.thawing
-         }),
-         children: [(0, XF.jsx)("div", {
-           className: "FortsFrost"
-         }), (0, XF.jsxs)("div", {
- ... (38 more removed lines; see GitHub link above)
+     function HX(VV, XV, PV) {
+       let [tV, pV, fV] = VV;
+       return {
+         pos1: [tV - XV, pV, fV - XV],
+         pos2: [tV + XV, pV + PV, fV + XV]
+       }
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1228-L1272` → after: `L1469-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1469-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1469-L1618) · [Before (L1228-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1228-L1272)

```diff
-       let {
-         toast: jF,
-         className: pF
-       } = FF;
-       const HF = function(FF) {
-         const [, jF] = (0, WF.useState)(0);
-         (0, WF.useEffect)((() => {
-           if (!FF) return;
-           const pF = [FF.until, FF.until + jj].map((FF => window.setTimeout((() => {
-             jF((FF => FF + 1))
-           }), Math.max(0, FF - performance.now()))));
-           return () => {
-             for (const FF of pF) window.clearTimeout(FF)
-           }
-         }), [FF]);
-         const pF = performance.now();
- ... (29 more removed lines; see GitHub link above)
+       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const PV = .45 * XV;
+       return [{
+         texture: "square_particle",
+         ...HX(VV, PV, 1.4 * XV),
+         dir1: [-.7, .5, -.7],
+         dir2: [.7, 1.4, .7],
+         minEmitPower: .5,
+         maxEmitPower: 1,
+         minLifeTime: .8,
+         maxLifeTime: 1.4,
+         minSize: .18 * XV,
+         maxSize: .34 * XV,
+         manualEmitCount: Math.round(26 * XV),
+         gravity: [0, .6, 0],
+         velocityGradients: [{
+ ... (134 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1283-L1327` → after: `L1621-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1621-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1621-L1632) · [Before (L1283-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1283-L1327)

```diff
-       constructor(FF, jF, pF) {
-         this.api = FF, this.localPlayerId = jF, this.store = pF, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1 … [truncated]
-           width: window.innerWidth,
-           height: window.innerHeight
-         }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = tj(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = FF => {
-           this.bar = FF ? {
-             root: FF,
-             fill: FF.querySelector(".FortsThawBarFill"),
-             seconds: FF.querySelector(".FortsThawBarSeconds")
-           } : null, this.barShownPct = -1
-         }, this.bindRoot = FF => {
-           this.root = FF, this.shownSelfFrozen = !1
-         }, this.bindArrow = FF => {
-           this.arrow = FF, this.shownArrowDeg = NaN
-         }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.RJ = () => {
-           this.viewport = {
- ... (29 more removed lines; see GitHub link above)
+       constructor(VV, XV) {
+         this.api = VV, this.localPlayerId = XV, this.layers = [{
+           sound: null,
+           volume: 0,
+           target: 0,
+           rate: 1
+         }, {
+           sound: null,
+           volume: 0,
+           target: 0,
+           rate: 1
+         }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, XP.isMobile)() ? .6 : 1, VV.preloadSounds([PP, gP, tP])
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1329-L1372` → after: `L1634-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1634-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1634-L1647) · [Before (L1329-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1329-L1372)

```diff
-       frame(FF) {
-         const jF = (50 - FF.screenBandPct.y) / 100 * this.viewport.height,
-           pF = {
-             x: 30,
-             top: Math.max(30, this.topBarBottom + 22),
-             bottom: 22 + jF
-           },
-           oF = this.api.checkValid(this.localPlayerId) ? this.api.LJ(this.localPlayerId) : null,
-           vF = performance.now(),
-           WF = this.store.self.frozenEndsAt > vF;
-         this.root && WF !== this.shownSelfFrozen && (this.shownSelfFrozen = WF, this.root.classList.toggle("SelfFrozen", WF)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((FF => {
-           let [jF] = FF;
-           return "frozenFriend" === jF
-         })).length));
-         let tF = -1;
-         this.edgePlaced.length = 0, this.screenPlaced.length = 0;
- ... (28 more removed lines; see GitHub link above)
+       reset() {
+         this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
+       }
+       receiveHint(VV) {
+         const XV = this.hint;
+         this.hint = VV, "none" !== VV.santaHintState && (XV && XV.santaHintContract === VV.santaHintContract ? null === XV.santaHintScarf && null !== VV.santaHintScarf ? this.play(fP) : null === XV.santaHintHat && null !== VV.santaHintHat && this.play(IP) : this.play(pP))
+       }
+       receiveStatus(VV) {
+         (VV.santaStatusKnown && !this.spotted || VV.santaStatusHatKnown && !this.hatSpotted) && this.play(SP), this.spotted = VV.santaStatusKnown, this.hatSpotted = VV.santaStatusHatKnown;
+         const XV = !0 === VV.santaStatusRush;
+         if (XV !== this.rush) {
+           if (this.rush = XV, XV) {
+             const [VV, XV] = ZP;
+             this.api.playSound(this.localPlayerId, gP, VV, XV), this.play(cP)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1377-L1393` → after: `L1652-L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1652-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1652-L1653) · [Before (L1377-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1377-L1393)

```diff
-       dispose() {
-         window.removeEventListener("resize", this.RJ), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this … [truncated]
-       }
-       runThaw(FF, jF, pF, HF, vF, WF) {
-         let tF = this.thaw.get(FF);
-         tF || (tF = {
-           shownPct: 0,
-           enteredAt: 0,
-           inRange: !1,
-           seconds: ""
-         }, this.thaw.set(FF, tF)), pF && !tF.inRange && (tF.enteredAt = WF);
-         let KF = 0;
-         var zF;
-         (vF && (KF = HF + (WF - this.store.markersAt) / oF * 100), pF && (KF = Math.max(KF, (WF - tF.enteredAt) / oF * 100)), KF = pF || vF ? Math.min(100, Math.max(KF, tF.shownPct)) : 0, pF !== tF.inRange && (tF.inRange = pF, jF.marker.classList.toggle("InRange", pF)), Math.roun … [truncated]
-         tF.shownPct = KF;
-         const CF = Kj(KF);
- ... (1 more removed lines; see GitHub link above)
+       wrapStarted() {
+         this.api.playSound(this.localPlayerId, tP, .5, 1.2)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1395-L1397` → after: `L1655-L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1655-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1655-L1664) · [Before (L1395-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1395-L1397)

```diff
-       showFlags(FF, jF, pF, HF) {
-         const oF = (pF ? 1 : 0) | (HF ? 2 : 0);
-         this.shownFlags.get(FF) === oF && this.shownMarkerEls.get(FF) === jF || (this.shownFlags.set(FF, oF), this.shownMarkerEls.set(FF, jF), jF.classList.toggle("AtEdge", pF), jF.classList.toggle("NearCentre", HF))
+       setBells(VV) {
+         this.bells = VV;
+         const XV = jP[VV],
+           [PV, tV] = this.rush ? [1.25, 1.2] : [1, 1];
+         this.layers.forEach(((VV, pV) => {
+           var fV;
+           const [IV, SV] = null !== (fV = XV[pV]) && void 0 !== fV ? fV : [0, 1], gV = Math.min(1, IV * PV), jV = SV * tV;
+           var ZV;
+           (0 === gV && VV.target > 0 && VV.sound && this.stopLater(VV), VV.target = gV, gV > 0 && jV !== VV.rate) && (VV.rate = jV, null === (ZV = VV.sound) || void 0 === ZV || ZV.rate(jV))
+         }))
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1399-L1408` → after: `L1666-L1679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1666-L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1666-L1679) · [Before (L1399-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1399-L1408)

```diff
-       spreadOnScreen(FF) {
-         const {
-           width: jF,
-           height: pF
-         } = this.viewport;
-         for (let HF = 0; HF < 4; HF++) {
-           const HF = this.screenPlaced.find((HF => Math.hypot((HF.x - FF.x) / 100 * jF, (HF.y - FF.y) / 100 * pF) < 52));
-           if (!HF) break;
-           const oF = FF.x >= HF.x ? 1 : -1;
-           FF.x = Math.max(2, Math.min(98, HF.x + oF * (60 / jF) * 100))
+       receiveFx(VV) {
+         let {
+           santaFxKind: XV,
+           santaFxAt: PV
+         } = VV;
+         if (this.api.particlesEnabled())
+           if ("caughtSanta" === XV) PV && this.burst(mX(PV));
+           else if ("toTunnel" === XV) this.later(300, (() => {
+           const [VV, XV, PV] = this.ahead();
+           this.burst([VP([VV, XV - 1, PV], 36)])
+         }));
+         else {
+           const [VV, XV, PV] = this.ahead();
+           this.burst(mX([VV, XV - .6, PV], .8))
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1415` → after: `L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1682) · [Before (L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1415)

```diff
-       spreadOnEdge(FF) {
+       frame(VV) {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1417-L1422` → after: `L1684-L1697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1684-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1684-L1697) · [Before (L1417-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1417-L1422)

```diff
-           width: jF,
-           height: pF
-         } = this.viewport, HF = Math.abs(FF.x - 50) / 100 >= Math.abs(FF.y - 50) / 100 - .001 && (FF.x < 10 || FF.x > 90);
-         for (let oF = 0; oF < 6; oF++) {
-           if (!this.edgePlaced.some((HF => Math.hypot((HF.x - FF.x) / 100 * jF, (HF.y - FF.y) / 100 * pF) < 48))) break;
-           HF ? FF.y = Math.min(90, FF.y + 48 / pF * 100) : FF.x = Math.min(90, FF.x + 48 / jF * 100)
+           cameraPosition: XV,
+           cameraDirection: PV
+         } = VV;
+         this.camera[0] = XV[0], this.camera[1] = XV[1], this.camera[2] = XV[2], this.look[0] = PV[0], this.look[1] = PV[1], this.look[2] = PV[2];
+         const tV = performance.now(),
+           pV = Math.min(.1, (tV - (this.lastFrameAt || tV)) / 1e3);
+         this.lastFrameAt = tV;
+         for (const IV of this.layers) {
+           if (0 === IV.volume && 0 === IV.target && !IV.sound) continue;
+           IV.target > 0 && !IV.sound && (IV.sound = this.api.playSound(this.localPlayerId, gP, 0, IV.rate, void 0, !0));
+           const VV = (IV.target > IV.volume ? 3 : 1.2) * pV;
+           var fV;
+           if (IV.volume = IV.target > IV.volume ? Math.min(IV.target, IV.volume + VV) : Math.max(IV.target, IV.volume - VV), IV.volume <= 0 && 0 === IV.target) this.silence(IV);
+           else null === (fV = IV.sound) || void 0 === fV || fV.setRelativeVolume(IV.volume)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1429-L1443` → after: `L1700-L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1700-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1700-L1705) · [Before (L1429-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1429-L1443)

```diff
-       showBar(FF) {
-         var jF;
-         if (!this.bar) return;
-         const pF = Math.round(FF);
-         if (pF === this.barShownPct) return;
-         const HF = pF >= 0;
-         if (HF !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", HF), this.barShownPct = pF, pF < 0) return;
-         null === (jF = this.bar.fill) || void 0 === jF || jF.style.setProperty("transform", `scaleX(${pF/100})`);
-         const oF = Kj(FF);
-         this.bar.seconds && oF !== this.barSeconds && (this.barSeconds = oF, this.bar.seconds.textContent = oF)
-       }
-       keepThawFor(FF) {
-         FF !== this.shownCount && (this.shownCount = FF, this.thaw.clear())
-       }
-       drawRing(FF, jF, pF, oF, vF, WF) {
+       dispose() {
+         for (const VV of this.timers) window.clearTimeout(VV);
+         this.timers.clear();
+         for (const VV of this.layers) VV.target = 0, this.silence(VV)
+       }
+       silence(VV) {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1445-L1460` → after: `L1707-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1707-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1707-L1714) · [Before (L1445-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1445-L1460)

```diff
-         const KF = this.rings.get(FF);
-         if (!KF) return;
-         const zF = WF <= HF;
-         KF.group.classList.contains("InRange") !== zF && KF.group.classList.toggle("InRange", zF);
-         let CF = "";
-         if (WF <= 24) {
-           let FF = !1;
-           for (let WF = 0; WF <= 40; WF++) {
-             const tF = WF / 40 * Math.PI * 2;
-             this.target[0] = pF + Math.cos(tF) * HF, this.target[1] = oF + .06, this.target[2] = vF + Math.sin(tF) * HF;
-             const KF = jF.projectWorldPosToViewport(this.target);
-             KF ? (CF += `${FF?"L":"M"}${KF.x.toFixed(2)} ${KF.y.toFixed(2)}`, FF = !0) : FF = !1
-           }
-         }
-         if ((null === (tF = KF.paths[0]) || void 0 === tF ? void 0 : tF.getAttribute("d")) !== CF)
-           for (const HF of KF.paths) HF.setAttribute("d", CF)
+         null === (XV = VV.sound) || void 0 === XV || XV.stop(), VV.sound = null, VV.volume = 0
+       }
+       stopLater(VV) {
+         const XV = VV.sound,
+           PV = window.setTimeout((() => {
+             this.timers.delete(PV), VV.sound === XV && 0 === VV.target && this.silence(VV)
+           }), VV.volume / 1.2 * 1e3 + 150);
+         this.timers.add(PV)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1462-L1467` → after: `L1716-L1732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1716-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1716-L1732) · [Before (L1462-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1462-L1467)

```diff
-       turnArrow(FF) {
-         const [jF, pF, HF] = this.store.frozenBy;
-         if (!this.arrow || !jF || !this.api.checkValid(this.localPlayerId)) return;
-         const oF = this.api.LJ(this.localPlayerId),
-           vF = Math.round(180 * (Math.atan2(pF - oF[0], HF - oF[2]) - FF) / Math.PI);
-         vF !== this.shownArrowDeg && (this.shownArrowDeg = vF, this.arrow.style.transform = `rotate(${vF}deg)`)
+       ahead() {
+         const [VV, XV, PV] = this.camera, [tV, pV, fV] = this.look;
+         return [VV + 1.8 * tV, XV + 1.8 * pV - .35, PV + 1.8 * fV]
+       }
+       later(VV, XV) {
+         const PV = window.setTimeout((() => {
+           this.timers.delete(PV), XV()
+         }), VV);
+         this.timers.add(PV)
+       }
+       play(VV) {
+         for (const [XV, PV, tV] of VV) 0 === XV ? this.api.playSound(this.localPlayerId, PP, PV, tV) : this.later(XV, (() => {
+           this.api.playSound(this.localPlayerId, PP, PV, tV)
+         }))
+       }
+       burst(VV) {
+ ... (1 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1474-L1482` → after: `L1736-L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1736-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1736-L1752) · [Before (L1474-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1474-L1482)

```diff
-       constructor(FF, jF, pF) {
-         this.api = FF, this.localPlayerId = jF, this.store = pF, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = FF => {
-           this.element = FF, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
-         }, this.bindFrost = FF => {
-           this.frostElement = FF
-         }, document.body.classList.add(zj)
-       }
-       frame() {
-         const FF = this.element;
+       constructor(VV) {
+         this.api = VV, this.wait = null
+       }
+       Oc(VV) {
+         const XV = performance.now();
+         this.wait = {
+           min: VV.santaFlyoverMin,
+           max: VV.santaFlyoverMax,
+           start: VV.santaFlyoverStart,
+           until: XV + VV.santaFlyoverWaitMs,
+           loadedAt: null,
+           settledFrames: 0,
+           lastFrameAt: XV
+         }
+       }
+       frame(VV) {
+ ... (1 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1485-L1516` → after: `L1755-L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1755-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1755-L1793) · [Before (L1485-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1485-L1516)

```diff
-           {
-             reloadEndsAt: pF,
-             reloadMs: HF,
-             frozenEndsAt: oF
-           } = this.store.self,
-           vF = oF > jF,
-           WF = Math.max(0, pF - jF),
-           tF = Math.round(48 * (1 - Math.min(1, WF / HF))) / 48;
-         tF !== this.shownFill && (this.shownFill = tF, FF.style.setProperty("--fortsReload", String(tF)));
-         const KF = 0 === WF;
-         KF !== this.shownReady && (KF && !1 === this.shownReady && !vF && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = KF, FF.classList.toggle("Ready", KF)), vF !== this.shownFrozen && (this.shownFrozen = vF, FF.classList.toggle("Frozen", vF))
-       }
-       hit(FF) {
-         let [, jF, pF, HF] = FF;
-         if (this.flash("Chip", 250), jF) return this.flash("Hit", 450), void this.showTargetFrost(HF, HF);
-         this.api.playSound(this.localPlayerId, "exp_collect", .7, .9 + .3 * pF), this.showTargetFrost(pF, HF)
- ... (16 more removed lines; see GitHub link above)
+           tV = PV - XV.lastFrameAt;
+         XV.lastFrameAt = PV, PV > XV.until ? this.wait = null : null !== XV.loadedAt ? (XV.settledFrames = tV <= 60 ? XV.settledFrames + 1 : 0, XV.settledFrames >= 6 && PV - XV.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : … [truncated]
+       }
+       isLoaded(VV, XV) {
+         let {
+           min: PV,
+           max: pV,
+           start: fV
+         } = VV;
+         if (XV[0] < PV[0] || XV[0] > pV[0] || XV[2] < PV[2] || XV[2] > pV[2]) return !1;
+         const IV = tV.e.wc,
+           SV = VV => VV.map((VV => Math.floor(VV / IV))),
+           gV = [SV(XV), SV(fV)],
+           [jV, ZV] = [SV(PV), SV(pV)];
+         for (let tV = jV[0]; tV <= ZV[0]; tV++)
+           for (let VV = jV[1]; VV <= ZV[1]; VV++)
+ ... (23 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1519-L1520` → after: `L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1796) · [Before (L1519-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1519-L1520)

```diff
-         for (const FF of this.timers.values()) window.clearTimeout(FF);
-         document.body.classList.remove(zj), this.element = null
+         window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1522-L1526` → after: `L1798-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1798-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1798-L1815) · [Before (L1522-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1522-L1526)

```diff
-       flash(FF, jF) {
-         const pF = this.element;
-         pF && (pF.classList.remove(FF), pF.offsetWidth, pF.classList.add(FF), window.clearTimeout(this.timers.get(FF)), this.timers.set(FF, window.setTimeout((() => {
-           pF.classList.remove(FF)
-         }), jF)))
+       gc() {
+         var VV, XV, PV;
+         const tV = (0, wP.O)().gameRender(),
+           pV = null !== (VV = null === (XV = null !== (PV = null === tV || void 0 === tV ? void 0 : tV.backing) && void 0 !== PV ? PV : null === tV || void 0 === tV ? void 0 : tV.canvas) || void 0 === XV ? void 0 : XV.width) && void 0 !== VV ? VV : 0;
+         if (pV <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
+         const fV = window.innerWidth / window.innerHeight,
+           IV = (0, TP.c)(pV),
+           SV = this.sent;
+         if (SV && Math.abs(fV / SV.aspect - 1) < .02 && Math.abs(IV / SV.tagScale - 1) < .02) return;
+         this.sent = {
+           aspect: fV,
+           tagScale: IV
+         };
+         const gV = {
+           santaViewAspect: fV,
+           santaTagScale: IV
+ ... (2 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1529-L1534` → after: `L1818-L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1818-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1818-L1826) · [Before (L1529-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1529-L1534)

```diff
-     var qj = pF(3120),
-       gj = pF(84);
-     const ij = [22, 7, 22],
-       lj = [6, 8],
-       sj = .35,
-       Zj = 1 / .6,
+     var eP = PV(42107);
+     const sP = [20, 9, 20],
+       YP = [8, 12],
+       UP = .3,
+       CP = [.05, .13],
+       lP = {
+         kind: "smokePuff"
+       },
+       EP = [245, 250, 255],
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1536-L1537` → after: `L1828-L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1828-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1828-L1829) · [Before (L1536-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1536-L1537)

```diff
-         light: 30,
-         heavy: 120
+         yc: 900,
+         perS: 80
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1540-L1541` → after: `L1832-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1832-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1832-L1833) · [Before (L1540-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1540-L1541)

```diff
-         light: 12,
-         heavy: 50
+         yc: 360,
+         perS: 34
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1545` → after: `L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1837) · [Before (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1545)

```diff
-         this.store = FF, this.tier = (0, gj.isMobile)() ? Jj : yj, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
+         this.api = VV, this.tier = (0, XP.isMobile)() ? FP : OP, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1547-L1548` → after: `L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1839) · [Before (L1547-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1547-L1548)

```diff
-       onAfterRender(FF, jF) {
-         var pF;
+       onAfterRender(VV) {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1551-L1559` → after: `L1842-L1850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1842-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1842-L1850) · [Before (L1551-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1551-L1559)

```diff
-         this.lastMs = HF;
-         const vF = this.perS();
-         if (vF <= 0 || !FF.particlesEnabled()) return void(this.budget = 0);
-         this.budget = Math.min(this.budget + vF * oF, vF / 4);
-         const WF = Math.floor(this.budget);
-         if (WF < 1) return;
-         this.budget -= WF, this.at[0] = jF[0], this.at[1] = jF[1] + 10, this.at[2] = jF[2];
-         const tF = null !== (pF = this.system) && void 0 !== pF ? pF : this.create(FF);
-         tF.moveTo(this.at, ij), tF.emit(WF)
+         if (this.lastMs = XV, !this.api.particlesEnabled()) return void this.dispose();
+         const tV = Math.hypot(VV[0] - this.last[0], VV[1] - this.last[1], VV[2] - this.last[2]) > 20;
+         if (this.last[0] = VV[0], this.last[1] = VV[1], this.last[2] = VV[2], tV && this.dispose(), (tV || XV >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = XV + 250, this.roofed = this.hasRoof(VV)), this.roofed) return void(this.budget = 0);
+         const pV = this.at;
+         let fV;
+         pV[0] = VV[0], pV[1] = VV[1] + 7, pV[2] = VV[2], this.system ? (this.budget = Math.min(this.budget + this.tier.perS * PV, this.tier.perS / 4), fV = Math.floor(this.budget), this.budget -= fV) : (this.system = this.api.createParticles(this.opts(), {
+           pos: pV,
+           half: sP
+         }), fV = Math.floor(this.tier.yc / 2)), fV > 0 && (this.system.moveTo(pV, sP), this.system.emit(fV))
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1565-L1578` → after: `L1856-L1875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1856-L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1856-L1875) · [Before (L1565-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1565-L1578)

```diff
-       perS() {
-         const FF = this.store.round.wire;
-         return "round" !== FF[0] ? 0 : "blizzard" === FF[5] || "suddenDeath" === FF[5] ? this.tier.heavy : this.tier.light
-       }
-       create(FF) {
-         return this.system = FF.createParticles({
-           texture: "square_particle",
-           Nq: Math.ceil(this.tier.heavy * lj[1]),
-           minLifeTime: lj[0] / Zj,
-           maxLifeTime: lj[1] / Zj,
-           minEmitPower: 2 * Zj,
-           maxEmitPower: 2 * Zj * 1.3,
-           minSize: .07,
-           maxSize: .15,
+       hasRoof(VV) {
+         let [XV, PV, tV] = VV;
+         const pV = Math.floor(XV),
+           fV = Math.floor(tV);
+         let IV = 0;
+         for (let SV = Math.floor(PV) + 1; SV <= Math.floor(PV) + 16; SV++)
+           if (IV = this.api.isSolidToPlayerBlockId(this.api.getBlockId(pV, SV, fV)) ? IV + 1 : 0, IV >= 4) return !0;
+         return !1
+       }
+       opts() {
+         const [VV, XV, PV] = EP;
+         return {
+           texture: lP,
+           yc: this.tier.yc,
+           minLifeTime: YP[0] / eP.c,
+           maxLifeTime: YP[1] / eP.c,
+ ... (4 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1581` → after: `L1878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1878) · [Before (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1581)

```diff
-           dir1: [-.35, -1, -.35],
+           dir1: [-.3, -1, -.3],
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1585` → after: `L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1882) · [Before (L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1585)

```diff
-             minColor: [255, 255, 255, 0]
+             minColor: [VV, XV, PV, 0]
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1587-L1588` → after: `L1884-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1884-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1884-L1885) · [Before (L1587-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1587-L1588)

```diff
-             timeFraction: .15,
-             minColor: [255, 255, 255, .9]
+             timeFraction: .12,
+             minColor: [VV, XV, PV, .9]
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1591` → after: `L1888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1888) · [Before (L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1591)

```diff
-             minColor: [255, 255, 255, .9]
+             minColor: [VV, XV, PV, .9]
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1594` → after: `L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1891) · [Before (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1594)

```diff
-             minColor: [255, 255, 255, 0]
+             minColor: [VV, XV, PV, 0]
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1597-L1600` → after: `L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1894) · [Before (L1597-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1597-L1600)

```diff
-         }, {
-           pos: this.at,
-           half: ij
-         }), this.system
+         }
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1604-L1616` → after: `L1954-L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1954-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1954-L1956) · [Before (L1604-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1604-L1616)

```diff
-       constructor(FF) {
-         this.api = FF, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
-       }
-       add(FF, jF, pF) {
-         const HF = document.createElement("div");
-         HF.className = pF ? "FortsSplat Froze" : "FortsSplat", HF.hidden = !0;
-         for (let oF = 0; oF < 8; oF++) {
-           const FF = document.createElement("i");
-           FF.style.rotate = 45 * oF + "deg", HF.append(FF)
-         }
-         if (pF) {
-           const FF = document.createElement("b");
-           FF.textContent = "FROZEN!", HF.append(FF)
+       constructor() {
+         this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = VV => {
+           this.element = VV, this.drawn = -1, this.drawnClosable = !1
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1625-L1626` → after: `L1959-L1965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1959-L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1959-L1965) · [Before (L1625-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1625-L1626)

```diff
-       frame(FF) {
-         if (0 === this.splats.length) return;
+       isFirstMatches() {
+         return this.introCount() < 3
+       }
+       receiveFlyover(VV) {
+         this.armedUntil = performance.now() + VV + 3e3
+       }
+       close() {
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1628-L1635` → after: `L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1967) · [Before (L1628-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1628-L1635)

```diff
-         this.splats = this.splats.filter((pF => {
-           var HF;
-           if (jF >= pF.until) return pF.element.remove(), !1;
-           const oF = null !== (HF = this.api.getPositionView(pF.victimId)) && void 0 !== HF ? HF : pF.feet;
-           this.target[0] = oF[0], this.target[1] = oF[1] + 1.1, this.target[2] = oF[2];
-           const vF = FF.projectWorldPosToViewport(this.target);
-           return (0, Hj.h)(pF.element, !vF), vF && (0, Hj.e)(pF.element, vF.x, vF.y), !0
-         }))
+         this.closable(VV) && this.fadeOut(VV, 1)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1637-L1638` → after: `L1969-L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L1969-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L1969-L2019) · [Before (L1637-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1637-L1638)

```diff
-       dispose() {
-         this.root.remove(), this.splats = []
+       frame(VV) {
+         const XV = performance.now(),
+           PV = this.snowAlpha(XV);
+         if ("off" === this.stage) {
+           if (!(PV >= 1 && (!VV || XV < this.armedUntil))) return void this.draw(0);
+           this.setStage("hold", XV)
+         }
+         const tV = Math.min(1, (XV - this.stageAt) / 300);
+         if ("hold" === this.stage) {
+           if (PV >= 1) return void this.draw(tV);
+           if (!(XV < this.armedUntil)) return PV > 0 ? void this.draw(tV * PV) : (this.setStage("off", XV), void this.draw(0));
+           this.armedUntil = 0, this.startIntro(XV, tV)
+         }
+         if ("intro" === this.stage) {
+           if (this.drawClosable(this.closable(XV)), this.snowCleared ||= PV <= 0, !(XV >= this.introUntil || this.snowCleared && PV > 0)) return void this.draw(tV);
+           this.fadeOut(XV, this.drawn)
+ ... (35 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1645` → after: `L2070-L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L2070-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L2070-L2078) · [Before (L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1645)

```diff
-       const vF = new YF;
+       const SV = new QV((() => {
+           var VV;
+           null === (VV = TV) || void 0 === VV || VV.wrapStarted()
+         })),
+         gV = new iP,
+         jV = [0, 0, 0];
+       let ZV = null;
+       const cV = [0, 0, 0],
+         bV = [0, 0, 0];
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1649-L1651` → after: `L2086-L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R2086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L2086-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L2086-L2134) · [Before (L1649-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1649-L1651)

```diff
-       const qF = new Rj(vF);
-       let gF = null,
-         iF = null;
+       const YV = VV => {
+           kV && null !== VV && VV !== pV && !sV && (sV = {
+             target: VV,
+             at: performance.now(),
+             first: null
+           })
+         },
+         UV = (VV, XV) => {
+           sV = null, SV.pressGift(VV.at, XV) && (ZV = VV.target)
+         },
+         CV = (VV, XV) => {
+           if (null === ZV) return;
+           if (!VV.readDrawnPosition(ZV, cV)) return void(ZV = null);
+           bV[0] = XV[0], bV[1] = XV[1] + vP, bV[2] = XV[2];
+           const PV = Math.hypot(cV[0] - XV[0], cV[1] - XV[1], cV[2] - XV[2]);
+           SV.aimAtWrap(function(VV, XV, PV) {
+ ... (33 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1654-L1658` → after: `L2137-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L2137-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L2137-L2143) · [Before (L1654-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1654-L1658)

```diff
-           gF = FF, KF = new Cj(FF, oF, vF), zF = new Wj(FF, oF, vF), CF = new Dj(FF), iF = (0, tF.P)((0, WF.createElement)(cF, {
-             store: vF,
-             reticle: KF,
-             markers: zF
-           }))
+           kV = VV, document.body.classList.add(uP), TV = new kP(VV, pV), wV = new KP(VV), nV = new LP(VV), eV = new nP(VV), LV = (0, IV.U)((0, fV.createElement)(fV.Fragment, null, (0, fV.createElement)(iX, {
+             controller: SV
+           }), (0, fV.createElement)(GV, {
+             controller: SV
+           }), (0, fV.createElement)(zP, {
+             controller: gV
+           })))
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1662` → after: `L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L2147) · [Before (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1662)

```diff
-           null === (FF = iF) || void 0 === FF || FF(), null === (jF = KF) || void 0 === jF || jF.dispose(), KF = null, null === (pF = zF) || void 0 === pF || pF.dispose(), zF = null, null === (HF = CF) || void 0 === HF || HF.dispose(), CF = null, qF.dispose(), gF = null
+           document.body.classList.remove(uP), DP(!1), null === (VV = LV) || void 0 === VV || VV(), LV = null, SV.dispose(), null === (XV = TV) || void 0 === XV || XV.dispose(), TV = null, null === (PV = wV) || void 0 === PV || PV.dispose(), wV = null, nV = null, null === (tV = eV … [truncated]
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1664-L1666` → after: `L2149-L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L2149-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L2149-L2150) · [Before (L1664-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1664-L1666)

```diff
-         onAfterRender: (FF, jF) => {
-           var pF, HF, vF;
-           null === (pF = KF) || void 0 === pF || pF.frame(), null === (HF = zF) || void 0 === HF || HF.frame(jF), null === (vF = CF) || void 0 === vF || vF.frame(jF), gF && qF.onAfterRender(gF, gF.getPositionView(oF))
+         onPlayerAltAction: (VV, XV, PV, tV, pV, fV) => {
+           YV(fV)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1668-L1670` → after: `L2152-L2158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L2152-L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L2152-L2158) · [Before (L1668-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1668-L1670)

```diff
-         onPlayerClick: FF => {
-           var jF;
-           FF === oF && (null === (jF = KF) || void 0 === jF || jF.tapped())
+         onPlayerAttackEntity: (VV, XV) => {
+           YV(XV)
+         },
+         onAfterRender: (VV, XV) => {
+           var PV, tV, fV, IV;
+           const ZV = null !== (PV = kV) && void 0 !== PV && PV.readDrawnPosition(pV, jV) ? jV : null;
+           sV && kV && lV(kV, sV, ZV), kV && ZV && CV(kV, ZV), SV.frame(XV.cameraHeading, ZV), null === (tV = TV) || void 0 === tV || tV.frame(XV), null === (fV = wV) || void 0 === fV || fV.onAfterRender(XV.cameraPosition), null === (IV = nV) || void 0 === IV || IV.frame(ZV), gV.f … [truncated]
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1673-L1702` → after: `L2161-L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R2161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L2161-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/294.js#L2161-L2195) · [Before (L1673-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/294.js#L1673-L1702)

```diff
-           switch (FF) {
-             case "fortsRound":
-               vF.receiveRound(jF);
-               break;
-             case "fortsSelf":
-               vF.receiveSelf(jF);
-               break;
-             case "fortsToast":
-               vF.receiveToast(jF);
-               break;
-             case "fortsHit": {
-               var pF, HF;
-               const FF = jF;
-               null === (pF = KF) || void 0 === pF || pF.hit(FF), null === (HF = CF) || void 0 === HF || HF.add(FF[4], [FF[5], FF[6], FF[7]], FF[1]);
-               break
-             }
- ... (14 more removed lines; see GitHub link above)
+           var PV;
+           if ("secretSantaHint" === VV) SV.receiveHint(XV), null === (PV = TV) || void 0 === PV || PV.receiveHint(XV);
+           else if ("secretSantaStatus" === VV) {
+             var tV;
+             SV.receiveStatus(XV), null === (tV = TV) || void 0 === tV || tV.receiveStatus(XV)
+           } else if ("secretSantaWrap" === VV) {
+             sV && UV(sV, null);
+             const {
+               santaWrapMs: VV,
+               santaWrapDone: PV
+             } = XV;
+             SV.receiveWrap(VV, PV)
+           } else if ("secretSantaMarket" === VV) {
+             var pV;
+             null === (pV = TV) || void 0 === pV || pV.reset(), SV.receiveMarket(XV)
+           } else if ("secretSantaBells" === VV) {
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L4)

```diff
-   42330: (FF, jF, pF) => {
+   44146: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L8-L9` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L9-L10) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L8-L9)

```diff
-     var HF = pF(5883);
-     const oF = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
+     var tV = PV(2312);
+     let pV = !1;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L11-L18` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L12-L13) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L11-L18)

```diff
-     function vF(FF) {
-       return new Promise(((jF, pF) => {
-         FF.onsuccess = () => {
-           jF(FF.result)
-         }, FF.onerror = () => {
-           pF(FF.error)
-         }
-       }))
+     function fV() {
+       pV = !0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L21-L31` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L16-L17) · [Before (L21-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L21-L31)

```diff
-     function WF(FF) {
-       return new Promise(((jF, pF) => {
-         FF.oncomplete = () => {
-           jF()
-         }, FF.onerror = () => {
-           pF(FF.error)
-         }, FF.onabort = () => {
-           var jF;
-           pF(null !== (jF = FF.error) && void 0 !== jF ? jF : new Error("IndexedDB transaction aborted"))
-         }
-       }))
+     function IV() {
+       pV && (pV = !1, (0, tV.d)())
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L34-L35` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L64-L65) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L34-L35)

```diff
-     function tF(FF) {
-       return IDBKeyRange.bound([FF], [FF, []])
+     function FV() {
+       return cV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L38-L39` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L68-L69) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L38-L39)

```diff
-     function KF(FF, jF) {
-       return IDBKeyRange.bound([FF, jF], [FF, jF, []])
+     function KV() {
+       return sV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L41-L248` → after: `L71-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L71-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L71-L73) · [Before (L41-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L41-L248)

```diff
-     class zF {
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
-         }
-       }
-       putRecording(FF) {
-         this.write(["recordings"], (jF => {
- ... (192 more removed lines; see GitHub link above)
+ 
+     function rV() {
+       return lV
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L260-L263` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L76-L77) · [Before (L260-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L260-L263)

```diff
-     function vF(FF, jF) {
-       return new Blob([oF.encode(`${JSON.stringify(FF)}\n`), jF], {
-         type: "text/plain"
-       })
+     function WV() {
+       return (0, fV.v)() && !lV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L265-L294` → after: `L79-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L79-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L79-L85) · [Before (L265-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L265-L294)

```diff
-     class WF {
-       constructor(FF, jF) {
-         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = FF, this.relay = jF, this.nowMs = pF, this.refused = !1, this.skipUntilMs = 0
-       }
-       async send(FF, jF, pF, oF, WF) {
-         if (this.goesDirect(jF, pF)) return null;
-         const tF = vF({
-             token: this.token,
-             contentType: pF,
-             target: FF
-           }, jF),
-           KF = {
-             method: "POST",
-             headers: {
-               "Content-Type": "text/plain"
- ... (14 more removed lines; see GitHub link above)
+ 
+     function dV(VV) {
+       let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (VV !== lV) {
+         lV = VV;
+         for (const VV of [...OV]) VV(lV);
+         XV && GV()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L296-L303` → after: `L87-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L87-L91) · [Before (L296-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L296-L303)

```diff
-       beacon(FF, jF, pF, HF) {
-         if (this.goesDirect(jF, pF)) return null;
-         const oF = vF({
-           token: this.token,
-           contentType: pF,
-           target: FF
-         }, jF);
-         return HF.sendUploadBeacon(this.relay.url, oF, oF.size)
+     }
+ 
+     function aV(VV) {
+       return OV.add(VV), () => {
+         OV.delete(VV)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L305-L306` → after: `L93-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L93-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L93-L105) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L305-L306)

```diff
-       goesDirect(FF, jF) {
-         return this.refused || this.nowMs() < this.skipUntilMs || FF.byteLength > this.relay.maxBytes || "video/mp4" === jF
+     }
+ 
+     function iV() {
+       (0, SV.i)(IV.u.Menu, (0, fV.v)() ? 0 : IV.u.Menu)
+     }
+ 
+     function zV() {
+       sV = !1, YV = 0, iV(), GV()
+     }
+ 
+     function uV(VV) {
+       return EV.add(VV), () => {
+         EV.delete(VV)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L311` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L110) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L311)

```diff
-       return void 0 === (null === FF || void 0 === FF ? void 0 : FF.relay) ? null : new WF(FF.token, FF.relay)
+       bV = !1, VV !== cV && (cV = VV, LV = !1, clearTimeout(ZV), kV = !cV && CV, cV ? (eV = !1, sV = !1, YV = 0) : WV() && !CV && (sV = !0), CV = !1, cV && !WV() && AV(), xV(), kV && GV())
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L313-L320` → after: `L112-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L112-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L112-L169) · [Before (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L313-L320)

```diff
-     class KF {
-       constructor() {
-         this.relays = new Map
-       }
-       for (FF) {
-         let jF = this.relays.get(FF.recordingId);
-         return void 0 === jF && (jF = tF(FF.partJoiner), this.relays.set(FF.recordingId, jF)), jF
-       }
+ 
+     function DV(VV) {
+       VV !== eV && (eV = VV, VV || GV())
+     }
+ 
+     function BV() {
+       bV = !1, LV || !0 !== (0, jV.m)() || (LV = !0, clearTimeout(ZV), ZV = setTimeout(oV, TV))
+     }
+ 
+     function QV() {
+       return (!bV || performance.now() - nV > wV) && (bV = (0, gV.I)().lockPointer(), nV = performance.now()), bV
+     }
+ 
+     function oV() {
+       hV() && qV() && QV()
+     }
+ ... (42 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L323` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L172) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L323)

```diff
-   42314: (FF, jF, pF) => {
+   43995: (VV, XV, PV) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L327` → after: `L176-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L176-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L176-L180) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L327)

```diff
-       l: () => KF
+       k: () => cV,
+       n: () => jV,
+       q: () => IV,
+       t: () => ZV,
+       u: () => gV
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L329-L332` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L182-L184) · [Before (L329-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L329-L332)

```diff
-     var HF = pF(42286),
-       oF = pF(1335),
-       vF = pF(42310);
-     const WF = 1024;
+     let tV = null,
+       pV = null,
+       fV = null;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L335-L347` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L187) · [Before (L335-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L335-L347)

```diff
-       return 6e4 + Math.ceil(FF / 16384 * 1e3)
-     }
- 
-     function KF(FF, jF, pF) {
-       const oF = new FormData;
-       let vF = jF.byteLength + WF;
-       for (const [WF, tF] of Object.entries(FF.fields)) oF.append(WF, tF), vF += (0, HF.g)(WF) + (0, HF.g)(tF);
-       return oF.append("file", new Blob([jF], {
-         type: pF
-       })), {
-         form: oF,
-         byteLength: vF
-       }
+       tV = VV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L350-L351` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L190-L191) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L350-L351)

```diff
-     function zF(FF, jF, pF) {
-       return new vF.e(`Segment ${FF} failed with ${jF}${null===pF?"":` (${pF})`}`, jF, pF)
+     function SV() {
+       return tV
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L355` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L195) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L355)

```diff
-       if (FF < 200 || FF > 299) throw zF("POST", FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+       pV = VV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L358-L359` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L198-L199) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L358-L359)

```diff
-     function qF(FF, jF) {
-       if ((FF < 200 || FF > 299) && (!jF || 412 !== FF)) throw zF("PUT", FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     function jV() {
+       return pV
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L361-L370` → after: `L201-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L201-L203) · [Before (L361-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L361-L370)

```diff
-     async function gF(FF) {
-       var jF, pF;
-       if (FF.ok) return null;
-       let HF;
-       try {
-         HF = await FF.text()
-       } catch (oF) {
-         return console.warn("Session replay couldn't read storage's error answer", oF), null
-       }
-       return null !== (jF = null === (pF = /<Code>([^<]+)<\/Code>/.exec(HF)) || void 0 === pF ? void 0 : pF[1]) && void 0 !== jF ? jF : null
+ 
+     function ZV(VV) {
+       fV = VV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L372-L440` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L205-L207) · [Before (L372-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L372-L440)

```diff
-     class iF {
-       constructor(FF) {
-         var jF;
-         let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = FF, this.deadline = void 0, this.relay = void 0, this.deadline = pF.deadline, this.relay = null !== (jF = pF.relay) && void 0 !== jF ? jF : null
-       }
-       requestPutUrl(FF) {
-         return this.presign(FF)
-       }
-       requestPostTargets(FF) {
-         return this.presign(FF)
-       }
-       async presign(FF) {
-         const jF = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
- ... (53 more removed lines; see GitHub link above)
+ 
+     function cV() {
+       return fV
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L442-L465` → after: `L209-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L209-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L209-L212) · [Before (L442-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L442-L465)

```diff
-     class lF {
-       async requestPutUrl(FF) {
-         return {
-           uploadUrl: "",
-           ifNoneMatch: !1
-         }
-       }
-       async requestPostTargets(FF) {
-         return {
-           targets: Array.from({
-             length: FF.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
- ... (8 more removed lines; see GitHub link above)
+ 
+     function bV() {
+       var VV, XV;
+       return !0 === (null === (VV = pV) || void 0 === VV || null === (XV = VV.currentViewer) || void 0 === XV ? void 0 : XV.inPlayback)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L468` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L215) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L468)

```diff
-   42262: (FF, jF, pF) => {
+   44142: (VV, XV, PV) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L470` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L217-L219) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L470)

```diff
-       c: () => WF
+       c: () => IV,
+       f: () => fV,
+       g: () => SV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L472-L473` → after: `L221-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L221-L222) · [Before (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L472-L473)

```diff
-     var HF = pF(38235),
-       oF = pF.n(HF);
+     var tV = PV(43896),
+       pV = PV(39051);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L475-L549` → after: `L224-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L224-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L224-L253) · [Before (L475-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L475-L549)

```diff
-     function vF() {
-       return oF()('(()=>{var FF={11:(FF,jF,pF)=>{function HF(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function oF(FF){return FF instanceof Uint8Array&&(!HF()||!Buffer.isBuffer(FF))}function vF(FF){return FF  … [truncated]
-     }
-     class WF {
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = FF, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
-       }
-       pack(FF) {
-         return new Promise(((jF, pF) => {
-           var HF;
-           const oF = null !== (HF = this.worker) && void 0 !== HF ? HF : this.start();
-           if (null === oF) return void pF(this.failure);
-           const vF = this.nextId++;
-           this.waiting.set(vF, {
-             resolve: jF,
- ... (59 more removed lines; see GitHub link above)
+     function fV(VV) {
+       if (VV.queries.drawCensus() < tV.Db.BYTES) return null;
+       const XV = VV.memoryData(VV.scratch(), tV.Db.BYTES, 4, "the draw census");
+       return null === XV ? null : {
+         terrainOpaque: tV.Db.terrainOpaque(XV, 0),
+         terrainTransparent: tV.Db.terrainTransparent(XV, 0),
+         terrainPack: tV.Db.terrainPack(XV, 0),
+         earthSky: tV.Db.earthSky(XV, 0),
+         skyMeshes: tV.Db.skyMeshes(XV, 0),
+         regular: tV.Db.regular(XV, 0),
+         thin: tV.Db.thin(XV, 0),
+         line: tV.Db.line(XV, 0),
+         text: tV.Db.text(XV, 0),
+         particles: tV.Db.particles(XV, 0),
+         terrainParts: tV.Db.terrainParts(XV, 0),
+         terrainCompiling: tV.Db.terrainCompiling(XV, 0),
+ ... (14 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L553` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L308) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L553)

```diff
-   42238: (FF, jF, pF) => {
+   44125: (VV, XV, PV) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L555` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L310-L312) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L555)

```diff
-       c: () => oF
+       b: () => LV,
+       c: () => bV,
+       f: () => kV
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L557` → after: `L314-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L314-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L314-L321) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L557)

```diff
-     var HF = pF(42247);
+     var tV = PV(2318),
+       pV = PV(1462),
+       fV = PV(39051),
+       IV = PV(43923),
+       SV = PV(43928),
+       gV = PV(43942);
+     const jV = new pV.e;
+     let ZV = !1;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L560-L563` → after: `L324-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L324-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L324-L357) · [Before (L560-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L560-L563)

```diff
-       const jF = (new TextEncoder).encode(FF);
-       return {
-         bytes: (0, HF.d)(jF),
-         inflatedBytes: jF.byteLength
+       const XV = (0, fV.g)();
+       return null !== XV && +VV === XV.api.localId
+     }
+ 
+     function bV() {
+       ZV || (ZV = !0, (0, gV.k)(IV.g, (VV => {
+         var XV, PV;
+         const tV = (0, SV.f)(IV.g, VV);
+         if (!(0, SV.c)(tV)) return;
+         const pV = tV;
+         cV(pV.ZV) && kV(pV.cV, {
+           icon: pV.kV,
+           level: pV.TV,
+           displayName: null !== (XV = pV.bV) && void 0 !== XV ? XV : null,
+           durationMs: null !== (PV = pV.LV) && void 0 !== PV ? PV : null
+         })
+ ... (18 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L567` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L361) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L567)

```diff
-   42271: (FF, jF, pF) => {
+   44133: (VV, XV, PV) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L569` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L363) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L569)

```diff
-       b: () => vF
+       e: () => ZV
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L571-L572` → after: `L365-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L365-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L365-L371) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L571-L572)

```diff
-     const HF = 20;
-     let oF = Date.now() - performance.now();
+     var tV = PV(6234),
+       pV = PV(6229),
+       fV = PV(43931),
+       IV = PV(43942);
+     const SV = new Set(tV.S),
+       gV = tV.S.map((VV => (new TextEncoder).encode(VV))),
+       jV = new Map;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L574-L578` → after: `L373-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L373-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L373-L399) · [Before (L574-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L574-L578)

```diff
-     function vF() {
-       const FF = performance.now(),
-         jF = Date.now();
-       return Math.abs(jF - (FF + oF)) > HF && (oF = jF - FF), FF + oF
-     }
+     function ZV(VV, XV) {
+       var PV;
+       return null === (PV = jV.get(VV)) || void 0 === PV ? void 0 : PV[XV]
+     }(0, IV.k)(tV.wc.NewOtherEntitySettings, (VV => {
+       VV.payloadKind === pV.yc.Msgpack && gV.some((XV => function(VV, XV) {
+         const PV = XV[0];
+         for (let tV = VV.indexOf(PV); - 1 !== tV && tV + XV.length <= VV.length; tV = VV.indexOf(PV, tV + 1)) {
+           let PV = 1;
+           for (; PV < XV.length && VV[tV + PV] === XV[PV];) PV++;
+           if (PV === XV.length) return !0
+         }
+         return !1
+       }(VV.payload, XV))) && function(VV) {
+         if (null === VV || "object" !== typeof VV || null === VV.settings || "object" !== typeof VV.settings) return;
+         const XV = String(VV.eId),
+           PV = VV.settings;
+ ... (11 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L580` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L401) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L580)

```diff
-   42273: (FF, jF, pF) => {
+   44118: (VV, XV, PV) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L582` → after: `L403-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L403-L405) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L582)

```diff
-       b: () => vF
+       c: () => kV,
+       e: () => jV,
+       i: () => cV
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L584-L585` → after: `L407-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L407-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L407-L414) · [Before (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L584-L585)

```diff
-     var HF = pF(42280),
-       oF = pF(1324);
+     var tV = PV(41963),
+       pV = PV(2305),
+       fV = PV(1462),
+       IV = PV(43923),
+       SV = PV(43928),
+       gV = PV(43942);
+     const jV = new tV.e;
+     let ZV = {};
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L587-L591` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L416-L417) · [Before (L587-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L587-L591)

```diff
-     function vF() {
-       return {
-         segmentUploadUrl: `${oF.clientSideServerUrls.indexUrl}${HF.m}`,
-         manifestUrl: `${oF.clientSideServerUrls.indexUrl}${HF.g}`
-       }
+     function cV(VV) {
+       return ZV[VV]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L594` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L486) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L594)

```diff
-   42286: (FF, jF, pF) => {
+   44140: (VV, XV, PV) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L596` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L488) · [Before (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L596)

```diff
-       b: () => HF,
+       e: () => KV,
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L598` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L490-L491) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L598)

```diff
-       g: () => oF
+       j: () => aV,
+       k: () => iV
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L600` → after: `L493-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L493-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L493-L503) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L600)

```diff
-     const HF = 32768;
+     var tV = PV(1427),
+       pV = PV(670),
+       fV = PV(112),
+       IV = PV(6234),
+       SV = PV(43896),
+       gV = PV(43918),
+       jV = PV(39051),
+       ZV = PV(44133),
+       cV = PV(44118),
+       bV = PV(43928),
+       kV = PV(43942);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L603-L648` → after: `L506-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L506-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L506-L522) · [Before (L603-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L603-L648)

```diff
-       return (new TextEncoder).encode(FF).byteLength
-     }
-     const vF = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(FF, jF, pF, HF) {
-         if (this.inFlightBytes + pF > 49152) return await fetch(FF, jF);
-         this.inFlightBytes += pF, this.countLabel(HF, 1);
-         const oF = () => {
-           this.inFlightBytes -= pF, this.countLabel(HF, -1)
-         };
-         let vF;
-         try {
-           vF = await fetch(FF, {
-             ...jF,
- ... (30 more removed lines; see GitHub link above)
+       let {
+         deadEId: XV,
+         killerEId: PV,
+         killerLifeformType: tV,
+         withItem: pV,
+         killstreak: fV
+       } = VV;
+       return {
+         killer: YV({
+           eId: PV,
+           lifeformType: tV
+         }),
+         victim: YV({
+           eId: XV
+         }),
+         withItem: pV,
+ ... (1 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L651-L676` → after: `L525-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L525-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L525-L536) · [Before (L651-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L651-L676)

```diff
-   },
-   42295: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => WF
-     });
-     var HF = pF(42286),
-       oF = pF(1335);
-     const vF = 6e4;
-     async function WF(FF, jF) {
-       const pF = JSON.stringify(jF);
-       try {
-         const jF = await HF.f.fetch(FF, {
-           method: "POST",
-           headers: {
-             "Content-Type": "text/plain"
-           },
- ... (10 more removed lines; see GitHub link above)
+ 
+     function TV(VV) {
+       let {
+         killer: XV,
+         victim: PV,
+         withItem: tV
+       } = VV;
+       return {
+         killer: YV(XV),
+         victim: YV(PV),
+         withItem: tV,
+         killstreak: 0
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L679-L688` → after: `L539-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L539-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L539-L544) · [Before (L679-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L679-L688)

```diff
-   },
-   42304: (FF, jF, pF) => {
-     pF.d(jF, {
-       d: () => tF,
-       f: () => KF
-     });
-     var HF = pF(42286);
-     const oF = 16384,
-       vF = 100,
-       WF = (0, HF.g)(',"domSegments":[]');
+ 
+     function wV(VV) {
+       EV && FV((() => "killed" === VV.kind ? LV(VV.body) : TV(VV.body)))
+     }
+     const nV = "#2727f1",
+       eV = "#912c2c";
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L691-L721` → after: `L547-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L547-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L547-L587) · [Before (L691-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L691-L721)

```diff
-       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oF;
-       const {
-         domSegments: tF,
-         ...KF
-       } = FF.manifest, zF = () => ({
-         ...FF,
-         manifest: {
-           ...KF,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), CF = (0, HF.g)(JSON.stringify(zF())), qF = [];
-       let gF = {
-           request: zF(),
- ... (15 more removed lines; see GitHub link above)
+       var PV;
+       return cV.e.has(VV) ? null === (PV = cV.e.getSettings(VV)) || void 0 === PV ? void 0 : PV[XV] : (0, ZV.e)(VV, XV)
+     }
+ 
+     function YV(VV) {
+       var XV, PV, IV, SV, ZV;
+       let {
+         eId: bV,
+         name: kV,
+         colour: LV,
+         lifeformType: TV
+       } = VV;
+       if (void 0 === bV || null === bV || "" === bV) {
+         const VV = kV || null;
+         return {
+           id: null,
+ ... (25 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L727-L751` → after: `L597-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L597-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L597-L609) · [Before (L727-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L727-L751)

```diff
-       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF;
-       return tF(FF, function(FF) {
-         var jF;
-         return [...FF.creatorGrants.map((FF => ({
-           list: "creatorGrants",
-           value: FF
-         }))), ...FF.manifest.games.map((FF => ({
-           list: "games",
-           value: FF
-         }))), ...FF.manifest.videoSegments.map((FF => ({
-           list: "videoSegments",
-           value: FF
-         }))), ...FF.manifest.telemetrySegments.map((FF => ({
-           list: "telemetrySegments",
-           value: FF
-         }))), ...(null !== (jF = FF.manifest.domSegments) && void 0 !== jF ? jF : []).map((FF => ({
- ... (9 more removed lines; see GitHub link above)
+       null === lV ? (CV.length === UV && CV.shift(), CV.push(VV)) : lV(VV())
+     }
+ 
+     function KV() {
+       OV || (OV = !0, (0, kV.k)(IV.wc.PlayerKilled, (VV => {
+         const XV = (0, bV.j)(VV);
+         (0, bV.c)(XV) && FV((() => LV(XV)))
+       })), (0, kV.k)(IV.wc.CustomKillfeed, (VV => {
+         const XV = (0, bV.j)(VV);
+         (0, bV.c)(XV) && (0, bV.c)(XV.killer) && (0, bV.c)(XV.victim) && FV((() => TV(XV)))
+       })), (0, kV.g)((() => {
+         CV = []
+       })))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L754` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L651) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L754)

```diff
-   42310: (FF, jF, pF) => {
+   41963: (VV, XV, PV) => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L758-L761` → after: `L655-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L655-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L655-L657) · [Before (L758-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L758-L761)

```diff
-     class HF extends Error {
-       constructor(FF, jF) {
-         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(FF), this.status = jF, this.storageCode = pF
+     class tV {
+       constructor() {
+         this.members = new Map
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L763-L781` → after: `L659-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L659-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/295.js#L659-L709) · [Before (L763-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/295.js#L763-L781)

```diff
-     }
-   },
-   42280: (FF, jF, pF) => {
-     pF.d(jF, {
-       c: () => tF,
-       e: () => KF,
-       g: () => oF,
-       i: () => vF,
-       m: () => HF,
-       o: () => WF
-     });
-     const HF = "/index/replay/segment-upload-url",
-       oF = "/index/replay/manifest";
-     const vF = 65536;
- 
-     function WF(FF) {
- ... (3 more removed lines; see GitHub link above)
+       apply(VV) {
+         const XV = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const tV of VV.eV) {
+           let VV = this.members.get(tV.sV);
+           if (VV || (VV = {
+               name: null,
+               settings: {}
+             }, this.members.set(tV.sV, VV), XV.added.push(tV.sV)), null !== tV.YV && (VV.name = tV.YV), null !== tV.CV || tV.lV.length > 0) {
+             const PV = null === tV.CV ? {} : JSON.parse(tV.CV);
+             Object.assign(VV.settings, PV);
+             for (const XV of tV.lV) delete VV.settings[XV], PV[XV] = void 0;
+             XV.settingChanges.push({
+ ... (35 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/296.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/296.js` (96 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L4)

```diff
-   42349: (FF, jF, pF) => {
+   42261: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L6-L7)

```diff
-       e: () => Rz,
-       i: () => ci
+       b: () => pV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L9-L131` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L8) · [Before (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L9-L131)

```diff
-     const HF = "0.9.4",
-       oF = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: HF
-       };
-     var vF = oF;
-     const WF = "$early_access_features",
-       tF = "$active_feature_flags",
-       KF = "$feature_flag_details",
-       zF = "$feature_flag_errors",
-       CF = "$feature_flag_evaluated_at",
-       qF = "$feature_flag_request_id",
-       gF = "$minimal_flag_called_events",
-       iF = "$enabled_feature_flags",
- ... (107 more removed lines; see GitHub link above)
+     const tV = 1e3;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L134` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L11-L12) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L134)

```diff
-       return -1 !== FF.indexOf(jF)
+       const PV = performance.now() + VV;
+       return 0 !== XV && Math.abs(PV - XV) < tV ? XV : PV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L136-L159` → after: `L14-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L14-L36) · [Before (L136-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L136-L159)

```diff
-     const ip = function(FF) {
-         return FF.trim()
-       },
-       lp = function(FF) {
-         return FF.replace(/^\$/, "")
-       };
- 
-     function sp(FF) {
-       var jF;
-       const pF = [];
-       return null !== (jF = JSON.stringify(FF, (function(FF, jF) {
-         if ("bigint" == typeof jF) return jF.toString();
-         if ("function" != typeof jF && "symbol" != typeof jF) {
-           if (jF instanceof Error) return {
-             name: jF.name,
-             message: jF.message,
- ... (8 more removed lines; see GitHub link above)
+   },
+   42255: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => fV,
+       g: () => IV
+     });
+     var tV = PV(32),
+       pV = PV(1675);
+     class fV {
+       constructor(VV, XV) {
+         this.sliceEvent = VV, this.slices = XV, this.seq = 0
+       }
+       get(VV) {
+         return this.slices[VV]
+       }
+       set(VV, XV) {
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L161` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L38) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L161)

```diff
-       }))) && void 0 !== jF ? jF : "null"
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L190-L191` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L41-L42) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L190-L191)

```diff
-     function fp(FF) {
-       return null === FF || "object" != typeof FF
+     function IV(VV, XV) {
+       return (0, pV.e)(VV.sliceEvent(XV), (() => VV.get(XV)))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L195` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L70-L71) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L195)

```diff
-       return {}.toString.call(FF) === `[object ${jF}]`
+       var PV;
+       return "tdm" === XV && lV(VV) ? fV[VV] : null !== (PV = (0, nV.yb)(VV)) && void 0 !== PV ? PV : "#ffffff"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L198-L207` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L74-L76) · [Before (L198-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L198-L207)

```diff
-     function Vp(FF) {
-       switch ({}.toString.call(FF)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return dp(FF, Error)
+     function YV(VV, XV) {
+       return {
+         "--team": sV(VV, XV)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L212` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L90) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L212)

```diff
-       return "u" > typeof Event && dp(FF, Event)
+       return Object.hasOwn(fV, VV)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L215-L220` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L99-L100) · [Before (L215-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L215-L220)

```diff
-     function dp(FF, jF) {
-       try {
-         return FF instanceof jF
-       } catch (FF) {
-         return !1
-       }
+     function OV(VV) {
+       return EV[VV]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L222-L224` → after: `L102-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L102-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L102-L109) · [Before (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L222-L224)

```diff
-     const np = [!0, "true", 1, "1", "yes"],
-       Bp = FF => gp(np, FF),
-       Ap = [!1, "false", 0, "0", "no"];
+     var FV = PV(42255),
+       KV = PV(1452);
+     const rV = ["Red", "Blue"],
+       WV = {
+         streak: `${eV}scoreIs_streak`,
+         diamonds: `${eV}scoreIs_diamonds`,
+         kills: `${eV}scoreIs_kills`
+       };
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L226-L233` → after: `L111-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L111-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L111-L157) · [Before (L226-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L226-L233)

```diff
-     function Up(FF, jF, pF, HF, oF, vF, WF) {
-       try {
-         var tF = FF[vF](WF),
-           KF = tF.value
-       } catch (FF) {
-         return void pF(FF)
-       }
-       tF.done ? jF(KF) : Promise.resolve(KF).then(HF, oF)
+     function dV(VV) {
+       var XV;
+       let {
+         store: PV,
+         variation: tV
+       } = VV;
+       const {
+         t: pV
+       } = (0, LV.F)(), fV = (0, FV.g)(PV, "leaderboard"), IV = (0, FV.g)(PV, "hud"), [, SV = "lobby", , gV = "normal", , , jV = "", , , ZV = null] = null !== (XV = IV.wire) && void 0 !== XV ? XV : [], nV = (0, kV.g)("match" === SV ? IV.endsAt : 0), sV = (0, wV.h)(), YV = "tdm" == … [truncated]
+       return (0, KV.jsxs)(TV.i, {
+         titleId: "shootingBoardTitle",
+         title: pV(YV ? `${eV}teamDeathmatch` : `${eV}freeForAll`),
+         className: cV()({
+           ShootingBoardFfa: !YV
+         }),
+         meta: (0, KV.jsxs)(KV.Fragment, {
+ ... (31 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L237-L252` → after: `L161-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L161-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L161-L218) · [Before (L237-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L237-L252)

```diff
-       return function() {
-         var jF = this,
-           pF = arguments;
-         return new Promise((function(HF, oF) {
-           var vF = FF.apply(jF, pF);
- 
-           function WF(FF) {
-             Up(vF, HF, oF, WF, tF, "next", FF)
-           }
- 
-           function tF(FF) {
-             Up(vF, HF, oF, WF, tF, "throw", FF)
-           }
-           WF(void 0)
-         }))
-       }
+       let {
+         title: XV,
+         team: PV,
+         rows: tV,
+         localId: pV
+       } = VV;
+       const {
+         t: fV
+       } = (0, LV.F)(), IV = (0, wV.n)(), SV = [{
+         key: "name",
+         header: (0, KV.jsxs)("span", {
+           className: "MatchBoardTeam",
+           children: [(0, KV.jsxs)("span", {
+             children: [XV, (null === PV || void 0 === PV ? void 0 : PV.mine) && (0, KV.jsxs)("span", {
+               className: "MatchBoardYou",
+               children: [" \xb7 ", fV(`${eV}you`)]
+ ... (42 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L254-L272` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L220) · [Before (L254-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L254-L272)

```diff
-     const Gp = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       Sp = new Map,
-       wp = function(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!FF) return !1;
-         const pF = function(FF, jF) {
-             let pF = "";
-             for (let HF = 0; jF.length > HF; HF++) {
-               const FF = jF[HF];
-               pF += FF.length + ":" + FF
-             }
-             return FF.length + ":" + FF + "|" + jF.length + ":" + pF
-           }(FF, jF),
-           HF = Sp.get(pF);
-         if (void 0 !== HF) return HF;
-         const oF = FF.toLowerCase(),
- ... (3 more removed lines; see GitHub link above)
+     var iV = PV(42261);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L274-L275` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L222-L223) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L274-L275)

```diff
-     function cp(FF, jF, pF, HF, oF) {
-       return jF > pF && (HF.warn("min cannot be greater than max."), jF = pF), Ip(FF) ? FF > pF ? (HF.warn(" cannot be  greater than max: " + pF + ". Using max value instead."), pF) : jF > FF ? (HF.warn(" cannot be less than min: " + jF + ". Using min value instead."), jF) : FF : … [truncated]
+     function zV(VV) {
+       return `shooting:${VV}`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L277-L296` → after: `L225-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L225-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L225-L246) · [Before (L277-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L277-L296)

```diff
-     var rp = class {
-       constructor(FF) {
-         this._buckets = {}, this._onBucketRateLimited = FF._onBucketRateLimited, this._bucketSize = cp(FF.bucketSize, 0, 100, FF._logger), this._refillRate = cp(FF.refillRate, 0, this._bucketSize, FF._logger), this._refillInterval = cp(FF.refillInterval, 0, 864e5, FF._logger)
-       }
-       _applyRefill(FF, jF) {
-         const pF = Math.floor((jF - FF.lastAccess) / this._refillInterval);
-         pF > 0 && (FF.tokens = Math.min(FF.tokens + pF * this._refillRate, this._bucketSize), FF.lastAccess = FF.lastAccess + pF * this._refillInterval)
-       }
-       consumeRateLimit(FF) {
-         var jF;
-         const pF = Date.now(),
-           HF = String(FF);
-         let oF = this._buckets[HF];
-         return oF ? this._applyRefill(oF, pF) : (oF = {
-           tokens: this._bucketSize,
-           lastAccess: pF
- ... (4 more removed lines; see GitHub link above)
+     class uV extends FV.d {
+       constructor() {
+         super(zV, {
+           hud: {
+             wire: null,
+             endsAt: 0,
+             spawnProtectionEndsAt: 0
+           },
+           lobby: {
+             wire: ["none"],
+             startsAt: 0
+           },
+           roundEnd: {
+             wire: ["none"],
+             lobbyAt: 0
+           },
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L298-L419` → after: `L248-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L248-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L248-L257) · [Before (L298-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L298-L419)

```diff
-     };
-     const kp = "Mobile",
-       Pp = "Android",
-       Np = "Tablet",
-       FH = "Android Tablet",
-       jH = "iPad",
-       pH = "Apple Watch",
-       HH = "Safari",
-       oH = "BlackBerry",
-       vH = "Samsung Internet",
-       WH = "Chrome",
-       tH = "Chrome iOS",
-       KH = "Internet Explorer",
-       zH = "Internet Explorer Mobile",
-       CH = "Opera",
-       qH = "Microsoft Edge",
- ... (106 more removed lines; see GitHub link above)
+       Oc(VV, XV) {
+         switch (VV) {
+           case "shootingHud":
+             return this.receiveHud(XV), !0;
+           case pV: {
+             const VV = XV;
+             return this.set("lobby", {
+               wire: VV,
+               startsAt: "lobby" === VV[0] ? (0, iV.b)(VV[2], this.get("lobby").startsAt) : 0
+             }), !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L421-L440` → after: `L259-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L259-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L259-L273) · [Before (L421-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L421-L440)

```diff
-           return [RH, ""]
-         }],
-         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, FF => FF && FF[3] ? ["iOS", [FF[3], FF[4], FF[5] || "0"].join(".")] : ["iOS", ""]],
-         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, FF => {
-           let jF = "";
-           return FF && FF.length >= 3 && (jF = Op(FF[2]) ? FF[3] : FF[2]), ["watchOS", jF]
-         }],
-         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), FF => FF && FF[2] ? [Pp, [FF[2], FF[3], FF[4] || "0"].join(".")] : [Pp, ""]],
-         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, FF => {
-           const jF = ["Mac OS X", ""];
-           return FF && FF[1] && (jF[1] = [FF[1], FF[2], FF[3] || "0"].join(".")), jF
-         }],
-         [/Mac/i, ["Mac OS X", ""]],
-         [/CrOS/, ["Chrome OS", ""]],
-         [/Linux|debian/i, ["Linux", ""]]
-       ],
- ... (4 more removed lines; see GitHub link above)
+           case "shootingRoundEnd": {
+             const VV = XV;
+             return this.set("roundEnd", {
+               wire: VV,
+               lobbyAt: "roundEnd" === VV[0] ? performance.now() + VV[17] : 0
+             }), !0
+           }
+           case "shootingLeaderboard":
+             return this.set("leaderboard", XV), !0;
+           case "shootingKillfeed":
+             return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(XV)]), !0;
+           case "shootingEvent":
+             return this.receiveEvent(XV), !0;
+           default:
+             return !1
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L442-L447` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L275-L276) · [Before (L442-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L442-L447)

```diff
-         return ["", ""]
-       },
-       PH = function(FF) {
-         return eH.test(FF) ? lH : UH.test(FF) ? sH : AH.test(FF) ? ZH : new RegExp(bH, "i").test(FF) ? bH : new RegExp("(Windows Phone|WPDesktop)", "i").test(FF) ? DH : /iPad/.test(FF) ? jH : /iPod/.test(FF) ? "iPod Touch" : /iPhone/.test(FF) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\ … [truncated]
-       },
-       NH = function(FF, jF) {
+       }
+       receiveHud(VV) {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L449-L483` → after: `L278-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L278-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L278-L295) · [Before (L449-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L449-L483)

```diff
-         const HF = PH(FF);
-         return HF === jH || HF === FH || "Kobo" === HF || "Kindle Fire" === HF || HF === YH ? Np : HF === lH || HF === ZH || HF === sH || HF === bH ? "Console" : HF === pH ? "Wearable" : HF ? kp : "Android" === (null == jF ? void 0 : jF.userAgentDataPlatform) && (null !== (pF = n … [truncated]
-         var oF, vF, WF
-       },
-       Fo = /\bFBAV\/(\d+(?:\.\d+)*)/i,
-       jo = [
-         [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
-         [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
-         [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Fo],
-         [/\bFBAN\/EMA\b/i, "Facebook Lite", Fo],
-         [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", Fo],
-         [/\bLinkedInApp(?:\]?\/(\d+(?:\.\d+)*))?\b/i, "LinkedIn"],
-         [/\bTwitter(?:Android| for (?:iPhone|iPad|Android))(?:\/(\d+(?:\.\d+)*))?\b/i, "Twitter"],
-         [/\b(?:musical_ly|trill)(?:[_/](\d+\.\d+(?:\.\d+)*))?(?=\b|_)/i, "TikTok", /\bapp_version\/(\d+(?:\.\d+)*)/i],
-         [/\b(?:MicroMessenger|WeChat)\/(\d+(?:\.\d+)*)?/i, "WeChat"],
-         [/\bLine\/(\d+(?:\.\d+)*)?/i, "Line"],
- ... (19 more removed lines; see GitHub link above)
+         const PV = this.get("hud"),
+           tV = (null === (XV = PV.wire) || void 0 === XV ? void 0 : XV[1]) === VV[1];
+         PV.wire && !tV && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
+           wire: VV,
+           endsAt: (0, iV.b)(VV[4], tV ? PV.endsAt : 0),
+           spawnProtectionEndsAt: 0 === VV[13] ? 0 : (0, iV.b)(VV[13], PV.spawnProtectionEndsAt)
+         })
+       }
+       receiveEvent(VV) {
+         switch (VV[0]) {
+           case "kill":
+             this.set("kill", this.entry(VV));
+             break;
+           case "tier":
+             this.set("tier", this.entry(VV));
+             break;
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L489-L508` → after: `L303-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L303-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L303-L326) · [Before (L489-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L489-L508)

```diff
-     function vo(FF, jF) {
-       if (!jF) return FF;
-       let pF = [];
-       try {
-         pF = Object.keys(jF)
-       } catch (FF) {
-         pF = []
-       }
-       for (const HF of pF) {
-         let pF;
-         try {
-           pF = jF[HF]
-         } catch (FF) {
-           pF = Ho
-         }
-         Object.defineProperty(FF, HF, {
- ... (4 more removed lines; see GitHub link above)
+     function QV(VV) {
+       var XV;
+       let {
+         store: PV,
+         votes: tV,
+         variation: pV
+       } = VV;
+       const {
+         t: fV
+       } = (0, LV.F)(), IV = (0, FV.g)(PV, "lobby");
+       if ("lobby" !== IV.wire[0]) return null;
+       const SV = IV.wire;
+       return (0, KV.jsx)(vV.d, {
+         status: (0, KV.jsx)(oV, {
+           wire: SV,
+           startsAt: IV.startsAt,
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L510-L511` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L328) · [Before (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L510-L511)

```diff
-       }
-       return FF
+       })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L513-L542` → after: `L330-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L330-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L330-L460) · [Before (L513-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L513-L542)

```diff
-     Date, Date;
-     const Wo = 3e5;
-     var to = class {
-       record(FF) {
-         if ("too-large" === FF.kind) return;
-         if ("retry-later" !== FF.kind) return void this.reset();
-         if (!FF.retryAfterMs) return;
-         const jF = this.isOpen(),
-           pF = Date.now(),
-           HF = Math.min(FF.retryAfterMs, Wo);
-         if (!jF) return this._installedAt = pF, void(this._until = pF + HF);
-         this._until = Math.max(this._until, Math.min(pF + HF, this._installedAt + Wo))
-       }
-       remainingMs() {
-         const FF = Date.now();
-         if (this._installedAt - 5e3 > FF) return this.reset(), 0;
- ... (14 more removed lines; see GitHub link above)
+     const oV = (0, tV.memo)((function(VV) {
+       let {
+         wire: XV,
+         startsAt: PV,
+         variation: tV
+       } = VV;
+       const {
+         t: pV
+       } = (0, LV.F)(), [, fV, , IV, SV, gV, jV, ZV, cV] = XV;
+       return (0, KV.jsxs)(DV.j, {
+         waiting: "waiting" === fV,
+         startsAt: PV,
+         children: ["tdm" === tV && (0, KV.jsxs)(KV.Fragment, {
+           children: [(0, KV.jsx)(DV.d, {
+             label: pV(UV.Blue),
+             count: jV,
+ ... (115 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L544-L546` → after: `L462-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L462-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L462-L479) · [Before (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L544-L546)

```diff
-     function zo(FF, jF) {
-       return "string" == typeof(pF = FF) && Ko.test(pF) ? FF : jF();
-       var pF
+     function AV(VV) {
+       let {
+         endsAt: XV,
+         label: PV
+       } = VV;
+       const tV = (0, kV.g)(XV);
+       return (0, KV.jsxs)("div", {
+         className: "CubeWarfareClock",
+         children: [(0, KV.jsx)("div", {
+           className: cV()("CubeWarfareClockTime", {
+             Urgent: tV < 60
+           }),
+           children: (0, kV.c)(tV)
+         }), (0, KV.jsx)("div", {
+           className: "CubeWarfareClockLabel",
+           children: PV
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L549-L559` → after: `L482-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L482-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L482-L535) · [Before (L549-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L549-L559)

```diff
-     function Co(FF, jF) {
-       const pF = new Error(jF);
-       try {
-         Object.defineProperty(pF, "name", {
-           value: FF,
-           writable: !0,
-           enumerable: !0,
-           configurable: !0
-         })
-       } catch (FF) {}
-       return pF
+     function yV(VV) {
+       const {
+         t: XV
+       } = (0, LV.F)(), PV = XV => VV.leaderboard.filter((VV => VV[2] === XV)), tV = {
+         team: "Red",
+         name: XV(UV.Red),
+         score: VV.redScore,
+         members: PV("Red")
+       }, pV = {
+         team: "Blue",
+         name: XV(UV.Blue),
+         score: VV.blueScore,
+         members: PV("Blue")
+       }, [fV, IV] = "Blue" === VV.myTeam ? [pV, tV] : [tV, pV], SV = (PV, tV) => (0, KV.jsxs)("div", {
+         className: cV()("CubeWarfareSide", tV, `Team-${PV.team}`, {
+           Mine: PV.team === VV.myTeam
+ ... (38 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L563` → after: `L539-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L539-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L539-L592) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L563)

```diff
-       return FF ? FF.split("#")[0] : FF
+       var XV;
+       const {
+         t: PV
+       } = (0, LV.F)(), tV = (0, wV.n)(), pV = null !== (XV = VV.second) && void 0 !== XV ? XV : VV.spectating || VV.playerCount > 1 ? VV.leader : null;
+       return (0, KV.jsxs)(KV.Fragment, {
+         children: [!VV.spectating && (0, KV.jsxs)("div", {
+           className: cV()("CubeWarfareSide", "Left", "Mine", "Ffa"),
+           style: {
+             "--team": (0, nV.yb)(VV.myTeam)
+           },
+           children: [(0, KV.jsx)("span", {
+             className: "CubeWarfareYouTag",
+             children: PV("shootingOverlays:you")
+           }), (0, KV.jsxs)("div", {
+             className: "CubeWarfareSideText",
+             children: [(0, KV.jsx)("div", {
+ ... (38 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L567-L571` → after: `L596-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L596-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L596-L609) · [Before (L567-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L567-L571)

```diff
-       try {
-         return FF()
-       } catch (FF) {
-         return
-       }
+       let {
+         score: XV,
+         target: PV
+       } = VV;
+       return (0, KV.jsx)("div", {
+         className: cV()("CubeWarfareStrip", {
+           Progress: PV > 0
+         }),
+         children: PV > 0 && (0, KV.jsx)("i", {
+           style: {
+             transform: `scaleX(${Math.min(1,XV/PV)})`
+           }
+         })
+       })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L574-L576` → after: `L633-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L633-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L633-L691) · [Before (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L574-L576)

```diff
-     function io(FF, jF) {
-       const pF = setTimeout(FF, jF);
-       return null != pF && pF.unref && (null == pF || pF.unref()), pF
+     function XX(VV) {
+       let {
+         wire: XV,
+         touch: PV = !1
+       } = VV;
+       const {
+         t: tV
+       } = (0, LV.F)(), pV = XV[11], fV = XV[12], IV = fV.findIndex((VV => {
+         let [, XV] = VV;
+         return pV < XV
+       }));
+       return (0, KV.jsxs)("div", {
+         className: "CubeWarfarePerkColumn",
+         children: [(0, KV.jsxs)("div", {
+           className: "CubeWarfarePerkPoints SmallTextBold",
+           children: [(0, KV.jsx)(bV.e, {
+ ... (43 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L579-L580` → after: `L696-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L696-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L696-L707) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L579-L580)

```diff
-     function so(FF, jF, pF) {
-       return Zo.apply(this, arguments)
+     function pX(VV) {
+       let {
+         store: XV
+       } = VV;
+       const PV = gX((0, FV.g)(XV, "kill"), 2500),
+         tV = (0, wV.n)();
+       return PV ? (0, KV.jsx)(IX, {
+         victimName: tV(PV.wire[2]),
+         headshot: PV.wire[4],
+         killsThisLife: PV.wire[5],
+         gold: PV.wire[6]
+       }, PV.seq) : null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L583-L599` → after: `L710-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L710-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L710-L719) · [Before (L583-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L583-L599)

```diff
-     function Zo() {
-       return (Zo = ep((function*(FF, jF, pF) {
-         let HF;
-         try {
-           return yield Promise.race([FF, new Promise(((FF, oF) => {
-             HF = io((() => {
-               try {
-                 null == pF || pF(), FF()
-               } catch (FF) {
-                 oF(FF)
-               }
-             }), jF)
-           }))])
-         } finally {
-           clearTimeout(HF)
-         }
- ... (1 more removed lines; see GitHub link above)
+     function fX(VV) {
+       let {
+         store: XV
+       } = VV;
+       const PV = gX((0, FV.g)(XV, "tier"), 3500);
+       return PV ? (0, KV.jsx)(SX, {
+         tier: PV.wire[1],
+         perk: PV.wire[2],
+         icon: PV.wire[3]
+       }, PV.seq) : null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L603-L607` → after: `L723-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L723-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L723-L761) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L603-L607)

```diff
-       return yo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
-         return typeof FF
-       } : function(FF) {
-         return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
-       }, yo(FF)
+       let {
+         victimName: XV,
+         headshot: PV,
+         killsThisLife: tV,
+         gold: pV
+       } = VV;
+       const {
+         t: fV
+       } = (0, LV.F)(), IV = tX[Math.min(tV, tX.length - 1)];
+       return (0, KV.jsxs)("div", {
+         className: "CubeWarfareKillPop",
+         children: [IV && (0, KV.jsx)("div", {
+           className: "CubeWarfareMultiKill SmallTextBold",
+           children: fV(IV)
+         }), (0, KV.jsxs)("div", {
+           className: "CubeWarfareKillLine SmallTextBold",
+ ... (23 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L610-L628` → after: `L764-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L764-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L764-L793) · [Before (L610-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L610-L628)

```diff
-     function Jo(FF, jF, pF) {
-       return (jF = function(FF) {
-         var jF = function(FF) {
-           if ("object" != yo(FF) || !FF) return FF;
-           var jF = FF[Symbol.toPrimitive];
-           if (void 0 !== jF) {
-             var pF = jF.call(FF, "string");
-             if ("object" != yo(pF)) return pF;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(FF)
-         }(FF);
-         return "symbol" == yo(jF) ? jF : jF + ""
-       }(jF)) in FF ? Object.defineProperty(FF, jF, {
-         value: pF,
-         enumerable: !0,
- ... (3 more removed lines; see GitHub link above)
+     function SX(VV) {
+       let {
+         tier: XV,
+         perk: PV,
+         icon: tV
+       } = VV;
+       const {
+         t: pV
+       } = (0, LV.F)();
+       return (0, KV.jsxs)("div", {
+         className: "CubeWarfareTierBanner",
+         children: [(0, KV.jsx)("div", {
+           className: "CubeWarfareTierIcon",
+           children: (0, KV.jsx)(bV.e, {
+             name: tV || "crosshairs"
+           })
+ ... (14 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L632-L639` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L797) · [Before (L632-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L632-L639)

```diff
-       var pF = Object.keys(FF);
-       if (Object.getOwnPropertySymbols) {
-         var HF = Object.getOwnPropertySymbols(FF);
-         jF && (HF = HF.filter((function(jF) {
-           return Object.getOwnPropertyDescriptor(FF, jF).enumerable
-         }))), pF.push.apply(pF, HF)
-       }
-       return pF
+       return (0, PX.b)(VV ? VV.at + XV : 0), VV && performance.now() - VV.at < XV ? VV : null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L642-L651` → after: `L801-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L801-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L801-L819) · [Before (L642-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L642-L651)

```diff
-     function Do(FF) {
-       for (var jF = 1; arguments.length > jF; jF++) {
-         var pF = null != arguments[jF] ? arguments[jF] : {};
-         jF % 2 ? Ro(Object(pF), !0).forEach((function(jF) {
-           Jo(FF, jF, pF[jF])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : Ro(Object(pF)).forEach((function(jF) {
-           Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
-         }))
-       }
-       return FF
+     function ZX() {
+       var VV, XV;
+       const PV = null === (VV = (0, jX.k)("currencyAmounts")) || void 0 === VV || null === (XV = VV.gold) || void 0 === XV ? void 0 : XV.amount,
+         [pV, fV] = (0, tV.useState)(0),
+         IV = (0, tV.useRef)(PV);
+       return (0, tV.useEffect)((() => {
+         void 0 !== PV && void 0 !== IV.current && PV > IV.current && fV((VV => VV + 1)), IV.current = PV
+       }), [PV]), void 0 === PV ? null : (0, KV.jsx)(mV.g, {
+         placement: "statBars",
+         children: (0, KV.jsxs)("div", {
+           className: cV()("CubeWarfareWallet SmallTextBold", {
+             Bump: pV > 0
+           }),
+           children: [(0, KV.jsx)(bV.e, {
+             name: "coins",
+             className: "CubeWarfareCoin"
+ ... (3 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L656-L684` → after: `L823-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L823-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L823-L828) · [Before (L656-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L656-L684)

```diff
-       var jF;
-       const pF = globalThis._posthogChunkIds,
-         HF = globalThis._debugIds;
-       if (!pF && !HF) return;
-       const oF = pF ? Object.keys(pF) : [],
-         vF = HF ? Object.keys(HF) : [];
-       if (Yo && Qo(pF, oF, bo) && Qo(HF, vF, Oo)) return Yo;
-       bo = pF ? Do({}, pF) : void 0, Oo = HF ? Do({}, HF) : void 0, Yo = {}, null !== (jF = ho) && void 0 !== jF || (ho = {});
-       const WF = (jF, pF) => {
-         for (const oF of jF) {
-           const jF = pF[oF];
-           if (!jF) continue;
-           const vF = null == ho ? void 0 : ho[oF];
-           if (vF) {
-             Yo[vF] = jF;
-             continue
- ... (13 more removed lines; see GitHub link above)
+       let {
+         endsAt: XV
+       } = VV;
+       return 0 === XV ? null : (0, KV.jsx)(kX, {
+         endsAt: XV
+       }, XV)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L687-L688` → after: `L831-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L831-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L831-L837) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L687-L688)

```diff
-     function Qo(FF, jF, pF) {
-       return FF && pF ? jF.length === Object.keys(pF).length && jF.every((jF => FF[jF] === pF[jF])) : FF === pF
+     function bX(VV) {
+       let {
+         endsAt: XV
+       } = VV;
+       return (0, PX.b)(XV), XV <= performance.now() ? null : (0, KV.jsx)("div", {
+         className: "CubeWarfareProtectionEdge"
+       })
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L892-L894` → after: `L841-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L841-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L841-L863) · [Before (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L892-L894)

```diff
-       if (!FF || "<anonymous>" === FF) return !1;
-       const jF = Io.exec(FF);
-       return !jF || Mo.includes(jF[1].toLowerCase())
+       let {
+         endsAt: XV
+       } = VV;
+       const {
+         t: PV
+       } = (0, LV.F)(), [pV] = (0, tV.useState)((() => Math.max(0, XV - performance.now())));
+       return (0, PX.b)(XV), XV <= performance.now() ? null : (0, KV.jsxs)("div", {
+         className: "CubeWarfareProtection",
+         children: [(0, KV.jsx)(bV.e, {
+           name: "shield-halved",
+           className: "CubeWarfareProtectionIcon"
+         }), (0, KV.jsxs)("div", {
+           className: "CubeWarfareProtectionText SmallTextBold",
+           children: [PV("cubeWarfareHud:spawnProtected"), (0, KV.jsx)("small", {
+             children: PV("cubeWarfareHud:spawnProtectedHint")
+           })]
+ ... (7 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L897-L947` → after: `L877-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L877-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L877-L948) · [Before (L897-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L897-L947)

```diff
-     function Lo(FF, jF, pF, HF, oF) {
-       const vF = {
-         platform: FF,
-         filename: jF,
-         function: "<anonymous>" === pF ? "?" : pF,
-         in_app: To(jF)
-       };
-       return Op(HF) || (vF.lineno = HF), Op(oF) || (vF.colno = oF), vF
-     }
-     const xo = (FF, jF) => {
-         const pF = -1 !== FF.indexOf("safari-extension"),
-           HF = -1 !== FF.indexOf("safari-web-extension");
-         return pF || HF ? [-1 !== FF.indexOf("@") ? FF.split("@")[0] : "?", pF ? `safari-extension:${jF}` : `safari-web-extension:${jF}`] : [FF, jF]
-       },
-       fo = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
-       ao = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
- ... (35 more removed lines; see GitHub link above)
+     function nX(VV) {
+       let {
+         item: XV,
+         shotsLeft: PV,
+         clipSize: pV
+       } = VV;
+       const {
+         t: fV
+       } = (0, LV.F)(), IV = function(VV, XV, PV) {
+         const [pV, fV] = (0, tV.useState)(null), IV = (0, tV.useRef)(VV), SV = (0, tV.useRef)(0);
+         return (0, qV.f)("middleScreenBarInitiate", (VV => {
+           let {
+             duration: PV
+           } = VV;
+           PV >= 400 && IV.current < XV && fV({
+             key: ++SV.current,
+ ... (56 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L951-L963` → after: `L952-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L952-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L952-L977) · [Before (L951-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L951-L963)

```diff
-       for (let jF = 1; 10 >= jF; jF++) {
-         const pF = FF.length - 2 * jF;
-         if (0 > pF) break;
-         let HF = !0;
-         for (let oF = 0; jF > oF; oF++)
-           if (!eo(FF[pF + oF], FF[pF + jF + oF])) {
-             HF = !1;
-             break
-           } if (HF) {
-           for (let HF = 0; jF > HF; HF++) FF[pF + HF] = FF[pF + jF + HF];
-           return FF.length = pF + jF, {
-             start: pF,
-             length: jF
+       let {
+         store: XV
+       } = VV;
+       const PV = (0, FV.g)(XV, "hud"),
+         pV = (0, FV.g)(XV, "leaderboard"),
+         fV = (0, wV.k)();
+       ! function(VV) {
+         (0, tV.useEffect)((() => {
+           const XV = (0, GV.u)({
+               headshot: (XV, PV) => {
+                 var tV;
+                 const pV = performance.now(),
+                   fV = VV.get("killfeed").findLast((VV => {
+                     let {
+                       at: tV,
+                       wire: fV
+ ... (10 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L965-L966` → after: `L979-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L979-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L979-L1000) · [Before (L965-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L965-L966)

```diff
-         }
-       }
+         }), [VV])
+       }(XV);
+       const IV = PV.wire;
+       if (!IV || "match" !== IV[1] || fV) return null;
+       const SV = !IV[7];
+       return (0, KV.jsxs)("div", {
+         className: "CubeWarfareHud",
+         children: [(0, KV.jsx)(MV, {
+           wire: IV,
+           endsAt: PV.endsAt,
+           leaderboard: pV
+         }), SV && (0, KV.jsxs)(KV.Fragment, {
+           children: [(0, KV.jsx)(VX, {
+             wire: IV
+           }), (0, KV.jsx)(sX, {
+             store: XV,
+ ... (6 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L969-L972` → after: `L1003-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1003-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1003-L1032) · [Before (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L969-L972)

```diff
-     function So(FF, jF) {
-       const pF = jF.start + jF.length,
-         HF = co(FF, jF);
-       HF && FF.splice(pF + HF === FF.length ? pF : jF.start, HF)
+     function sX(VV) {
+       let {
+         store: XV,
+         protectionEndsAt: PV
+       } = VV;
+       const {
+         isTouchScreen: tV
+       } = (0, hV.k)(["isTouchScreen"]), pV = (0, qV.j)("aimingOverlay", "none"), fV = (0, KV.jsx)(cX, {
+         endsAt: PV
+       }), IV = (0, KV.jsx)(fX, {
+         store: XV
+       }), SV = (0, KV.jsx)(pX, {
+         store: XV
+       });
+       if (!tV) return (0, KV.jsxs)(LX.e, {
+         place: "OverHotbar",
+ ... (14 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L975-L978` → after: `L1040-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1040-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1040-L1118) · [Before (L975-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L975-L978)

```diff
-     function wo(FF, jF) {
-       let pF = jF.start;
-       for (; pF > 0 && eo(FF[pF - 1], FF[pF - 1 + jF.length]);) pF--;
-       return jF.start - pF
+     function OX(VV) {
+       var XV;
+       let {
+         store: PV,
+         variation: tV,
+         state: pV
+       } = VV;
+       const {
+         t: fV
+       } = (0, LV.F)(), IV = (0, FV.g)(PV, "death"), SV = (0, FV.g)(PV, "leaderboard"), gV = (0, wV.n)(), jV = (0, EX.d)(IV, pV.alive), [, ZV, cV, kV, TV, nV, YV, UV, CV] = null !== jV && void 0 !== jV ? jV : [], lV = "player" === ZV && "" !== cV, EV = null === (XV = SV.find((VV = … [truncated]
+       return (0, KV.jsxs)("div", {
+         className: "ShootingDeathCard MatchDeathCard",
+         style: {
+           "--team": lV && EV ? sV(EV, tV) : void 0
+         },
+         children: [(0, KV.jsx)(lX.c, {
+ ... (63 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L981-L985` → after: `L1121-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1121-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1121-L1129) · [Before (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L981-L985)

```diff
-     function co(FF, jF) {
-       const pF = jF.start + jF.length;
-       let HF = pF;
-       for (; FF.length > HF && eo(FF[HF], FF[HF - jF.length]);) HF++;
-       return HF - pF
+     function FX(VV) {
+       switch (VV) {
+         case "self":
+           return `${eV}diedSelf`;
+         case "void":
+           return `${eV}diedVoid`;
+         default:
+           return "respawnPage:youDied"
+       }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L988-L992` → after: `L1146-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1146-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1146-L1267) · [Before (L988-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L988-L992)

```diff
-     function uo(FF, jF) {
-       const pF = jF[0];
-       let HF = FF.length - (pF ? wo(FF, pF) : 0);
-       for (const oF of jF) HF -= co(FF, oF);
-       return HF
+     function zX(VV) {
+       let {
+         store: XV
+       } = VV;
+       const PV = (0, FV.g)(XV, "roundEnd"),
+         tV = (0, FV.g)(XV, "hud").wire,
+         pV = (0, KX.h)("localPlayerAlive"),
+         fV = (0, kV.g)(PV.lobbyAt),
+         IV = (0, wV.k)();
+       return "roundEnd" !== PV.wire[0] || !tV || !pV || fV <= 0 || IV ? null : (0, KV.jsx)(uX, {
+         wire: PV.wire,
+         hud: tV,
+         lobbyAt: PV.lobbyAt,
+         secondsLeft: fV
+       }, PV.lobbyAt)
+     }
+ ... (106 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L995-L999` → after: `L1270-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1270-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1270-L1281) · [Before (L995-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L995-L999)

```diff
-     function ro(FF, jF, pF) {
-       for (let HF = 0; FF.length > HF; HF++) {
-         const oF = FF[(jF + HF) % FF.length],
-           vF = FF[(pF + HF) % FF.length];
-         if (oF !== vF) return vF > oF
+     function DX(VV, XV, PV, tV, pV) {
+       switch (XV) {
+         case "timeUp":
+           return VV(aX[tV]);
+         case "target": {
+           const XV = iX[tV];
+           return XV && pV > 0 ? VV(XV, {
+             target: String(pV)
+           }) : VV(`${eV}reasonTarget`)
+         }
+         case "lastTeam":
+           return VV(PV ? `${eV}reasonLastTeam` : `${eV}reasonLastPlayer`)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1003-L1076` → after: `L1284-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1284-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1284-L1305) · [Before (L1003-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1003-L1076)

```diff
-     var ko = class {
-         match(FF) {
-           return this.isDOMException(FF) || this.isDOMError(FF)
-         }
-         coerce(FF, jF) {
-           const pF = Yp(FF.stack);
-           return {
-             type: this.getType(FF),
-             value: this.getValue(FF),
-             stack: pF ? FF.stack : void 0,
-             cause: FF.cause ? jF.next(FF.cause) : void 0,
-             synthetic: !1
-           }
-         }
-         getType(FF) {
-           return this.isDOMError(FF) ? "DOMError" : "DOMException"
- ... (58 more removed lines; see GitHub link above)
+ 
+     function BX(VV) {
+       let {
+         entry: XV,
+         place: PV,
+         mvp: tV,
+         tdm: pV
+       } = VV;
+       const {
+         t: fV
+       } = (0, LV.F)(), IV = (0, wV.n)(), [SV, gV, jV, ZV, kV] = XV, TV = (0, wV.h)();
+       return (0, KV.jsxs)("div", {
+         className: cV()("ShootingPodiumCard", `Place${PV+1}`, {
+           Mvp: tV,
+           Mine: SV === TV,
+           Team: pV
+ ... (6 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1078-L1112` → after: `L1307-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1307-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1307-L1326) · [Before (L1078-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1078-L1112)

```diff
-         }
-         _hasUsableMessage(FF) {
-           return Yp(FF.message) && FF.message.length > 0
-         }
-         _buildLocationStack(FF) {
-           var jF, pF;
-           const HF = FF,
-             oF = null !== (jF = HF.lineno) && void 0 !== jF ? jF : 0,
-             vF = null !== (pF = HF.colno) && void 0 !== pF ? pF : 0;
-           if (Yp(HF.filename) && 0 !== HF.filename.length && 0 !== oF) return `Error\n    at ${HF.filename}:${oF}:${vF}`
-         }
-       };
-     const Fv = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
-     var jv = class {
-       match(FF) {
-         return "string" == typeof FF
- ... (19 more removed lines; see GitHub link above)
+         }), (0, KV.jsx)("div", {
+           className: "ShootingPodiumHead",
+           children: (0, KV.jsx)(wV.b, {
+             playerId: SV
+           })
+         }), (0, KV.jsxs)("div", {
+           className: "ShootingPodiumPlace SmallTextBold",
+           children: [fV(dX[PV]), tV && ` \xb7 ${fV(`${eV}mvp`)}`]
+         }), (0, KV.jsx)("div", {
+           className: "ShootingPodiumName SmallTextBold",
+           children: IV(gV)
+         }), (0, KV.jsx)("div", {
+           className: "ShootingPodiumStats SmallTextBold",
+           children: fV(`${eV}podiumStats`, {
+             kills: String(ZV),
+             score: String(kV)
+ ... (4 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1115-L1122` → after: `L1329-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1329-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1329-L1341) · [Before (L1115-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1115-L1122)

```diff
-       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
-       const pF = Object.keys(FF);
-       if (pF.sort(), !pF.length) return "[object has no keys]";
-       for (let HF = pF.length; HF > 0; HF--) {
-         const FF = pF.slice(0, HF).join(", ");
-         if (jF >= FF.length) return HF === pF.length ? FF : FF.length > jF ? `${FF.slice(0,jF)}...` : FF
-       }
-       return ""
+       var XV, PV;
+       let {
+         store: pV,
+         variation: fV
+       } = VV;
+       const SV = "lobby" !== (null !== (XV = null === (PV = (0, FV.g)(pV, "hud").wire) || void 0 === PV ? void 0 : PV[1]) && void 0 !== XV ? XV : "lobby");
+       return (0, YX.e)(SV), (0, tV.useEffect)((() => (0, IV.R)((VV => (0, KV.jsx)(OX, {
+         store: pV,
+         variation: fV,
+         state: VV
+       })))), [pV, fV]), (0, KV.jsx)(zX, {
+         store: pV
+       })
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1124-L1167` → after: `L1343-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1343-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1343-L1393) · [Before (L1124-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1124-L1167)

```diff
-     var ov = class {
-         match(FF) {
-           return "object" == typeof FF && null !== FF
-         }
-         coerce(FF, jF) {
-           var pF, HF;
-           const oF = this.getErrorPropertyFromObject(FF);
-           return oF ? jF.apply(oF) : {
-             type: this.getType(FF),
-             value: this.getValue(FF),
-             stack: null !== (pF = this.getStack(FF)) && void 0 !== pF ? pF : null === (HF = jF.syntheticException) || void 0 === HF ? void 0 : HF.stack,
-             level: this.isSeverityLevel(FF.level) ? FF.level : "error",
-             synthetic: !0
-           }
-         }
-         getType(FF) {
- ... (28 more removed lines; see GitHub link above)
+ 
+     function oX(VV) {
+       return (0, KV.jsxs)(KV.Fragment, {
+         children: [(0, KV.jsx)(eX, {
+           ...VV
+         }), (0, KV.jsx)(QX, {
+           ...VV
+         }), (0, KV.jsx)(QV, {
+           ...VV
+         })]
+       })
+     }
+     const hX = "CubeWarfareUi",
+       qX = "CubeWarfareFfa",
+       GX = function(VV, XV, PV, fV) {
+         let {
+ ... (35 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1221-L1245` → after: `L1397-L1406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1397-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1397-L1406) · [Before (L1221-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1221-L1245)

```diff
-         coerce(FF, jF) {
-           var pF;
-           const HF = this.getUnhandledRejectionReason(FF);
-           return fp(HF) ? {
-             type: "UnhandledRejection",
-             value: `Non-Error promise rejection captured with value: ${String(HF)}`,
-             stack: null === (pF = jF.syntheticException) || void 0 === pF ? void 0 : pF.stack,
-             synthetic: !0
-           } : jF.apply(HF)
-         }
-         getUnhandledRejectionReason(FF) {
-           try {
-             if ("reason" in FF) return FF.reason;
-             if ("detail" in FF && null != FF.detail && "object" == typeof FF.detail && "reason" in FF.detail) return FF.detail.reason
-           } catch (FF) {}
-           return FF
- ... (9 more removed lines; see GitHub link above)
+       }
+   },
+   42284: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => SV
+     });
+     var tV = PV(1250),
+       pV = PV.n(tV),
+       fV = PV(39510),
+       IV = PV(1452);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1248-L1252` → after: `L1409-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1409-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1409-L1427) · [Before (L1248-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1248-L1252)

```diff
-       var jF;
-       return FF ? {
-         enabled: null !== (jF = FF.enabled) && void 0 !== jF ? jF : qv.enabled,
-         max_bytes: lv(FF.max_bytes, qv.max_bytes)
-       } : Do({}, qv)
+       let {
+         place: XV,
+         hidden: PV = !1,
+         children: tV
+       } = VV;
+       return "OverHotbar" !== XV ? (0, IV.jsx)("div", {
+         className: pV()("ClientGameCentreSlot", XV, {
+           Hidden: PV
+         }),
+         children: tV
+       }) : (0, IV.jsx)(fV.g, {
+         children: (0, IV.jsx)("div", {
+           className: "ClientGameOverHotbar",
+           children: (0, IV.jsx)("div", {
+             className: "ClientGameCentreSlot OverHotbar",
+             children: tV
+ ... (3 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1254-L1256` → after: `L1429-L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1429-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1429-L1486) · [Before (L1254-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1254-L1256)

```diff
-     var iv = class {
-       constructor(FF) {
-         this._entries = [], this._totalBytes = 0, this._config = gv(FF)
+   },
+   42490: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => fV
+     });
+     var tV = PV(70),
+       pV = PV(1452);
+     const fV = (0, tV.memo)((function(VV) {
+       let {
+         controller: XV
+       } = VV;
+       return (0, pV.jsxs)("div", {
+         className: "DamageFeedback",
+         ref: XV.bindElement,
+         children: [(0, pV.jsx)("div", {
+           className: "DamageFeedbackLow",
+ ... (42 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1258-L1259` → after: `L1488-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1488-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1488-L1489) · [Before (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1258-L1259)

```diff
-       setConfig(FF) {
-         this._config = gv(FF), this._trimToMaxBytes()
+       bC(VV) {
+         VV !== this.enabled && (this.enabled = VV, this.showCustomDamage(), VV || this.clearHits(), this.showRoot())
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1261-L1282` → after: `L1491-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1491-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1491-L1519) · [Before (L1261-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1261-L1282)

```diff
-       add(FF) {
-         const jF = function(FF) {
-           let jF;
-           try {
-             jF = sp(FF)
-           } catch (FF) {
-             return
-           }
-           try {
-             const FF = JSON.parse(jF);
-             if (!hp(FF)) return;
-             const pF = FF,
-               HF = pF[Kv],
-               oF = pF[zv];
-             if (!Yp(HF) || 0 === HF.trim().length) return;
-             if (!Yp(oF) && !Ip(oF)) return;
- ... (6 more removed lines; see GitHub link above)
+       frame(VV) {
+         this.syncHealth(), this.cameraHeading = VV;
+         for (const XV of this.arcs) this.drawArcAngle(XV)
+       }
+       dispose() {
+         tV.j.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(pV)
+       }
+       showCustomDamage() {
+         document.body.classList.toggle(pV, this.enabled && this.parts.arcs)
+       }
+       showRoot() {
+         this.root && (this.root.style.display = this.enabled ? "" : "none")
+       }
+       syncHealth() {
+         const VV = this.api.getClientOption(this.localPlayerId, "_health"),
+           XV = this.api.getClientOption(this.localPlayerId, "_shield"),
+ ... (13 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1284-L1296` → after: `L1521-L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1521-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1521-L1522) · [Before (L1284-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1284-L1296)

```diff
-         }(FF);
-         if (!jF) return;
-         const pF = function(FF) {
-           if ("u" > typeof TextEncoder) return (new TextEncoder).encode(FF).length;
-           const jF = encodeURIComponent(FF);
-           let pF = 0;
-           for (let HF = 0; jF.length > HF; HF++) "%" === jF[HF] ? (pF += 1, HF += 2) : pF += 1;
-           return pF
-         }(jF.json);
-         pF > this._config.max_bytes || (this._entries.push({
-           step: jF.step,
-           bytes: pF
-         }), this._totalBytes += pF, this._trimToMaxBytes())
+         }
+         this.dead = VV <= 0, this.dead && this.clearHits(), this.lastHealthPool = tV, this.maxHealth = PV, this.rp = VV > 0 ? VV / PV : 1, this.drawLow()
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1298-L1299` → after: `L1524-L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1524-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1524-L1593) · [Before (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1298-L1299)

```diff
-       getAttachable() {
-         return this._entries.map((FF => FF.step))
+       onHurt(VV, XV) {
+         if (this.syncHealth(), this.dead || !this.enabled) return;
+         const PV = Math.min(1, this.takeDamageFrac(XV) / .3);
+         null !== VV && this.parts.arcs && this.showArc(VV, PV), this.parts.edgeGlow && this.flashEdge(null === VV ? null : VV - this.cameraHeading, .4 + .6 * PV)
+       }
+       takeDamageFrac(VV) {
+         if (void 0 !== VV && this.maxHealth) return VV / this.maxHealth;
+         if (performance.now() - this.lastDrop.at >= 300) return .12;
+         const {
+           frac: XV
+         } = this.lastDrop;
+         return this.lastDrop = {
+           frac: 0,
+           at: -1 / 0
+         }, XV
+       }
+ ... (54 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1301-L1302` → after: `L1595-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1595-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1595-L1597) · [Before (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1301-L1302)

```diff
-       clear() {
-         this._entries = [], this._totalBytes = 0
+       drawArcAngle(VV) {
+         const XV = VV.direction - this.cameraHeading;
+         (null === VV.drawnAngle || Math.abs(XV - VV.drawnAngle) > .005) && (VV.drawnAngle = XV, VV.element.style.rotate = `${XV}rad`)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1304-L1305` → after: `L1599-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1599-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1599-L1676) · [Before (L1304-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1304-L1305)

```diff
-       size() {
-         return this._entries.length
+       flashEdge(VV, XV) {
+         var PV, tV, pV;
+         if (!this.root) return;
+         let fV = this.flashes.find((XV => null === XV.angle || null === VV ? XV.angle === VV : gV(XV.angle, VV) < .5));
+         if (!fV) {
+           const XV = document.createElement("div");
+           XV.className = "DamageFeedbackFlash";
+           const PV = XV.appendChild(document.createElement("div"));
+           PV.className = "DamageFeedbackFlashGlow", this.root.insertBefore(XV, this.arcLayer), fV = {
+             element: XV,
+             glow: PV,
+             angle: VV,
+             level: 0,
+             animation: null
+           }, this.flashes.push(fV)
+         }
+ ... (62 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1307-L1310` → after: `L1678-L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1678-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1678-L1686) · [Before (L1307-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1307-L1310)

```diff
-       _trimToMaxBytes() {
-         for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
-           const FF = this._entries.shift();
-           FF && (this._totalBytes -= FF.bytes)
+       clearHits() {
+         for (const tV of this.arcs) {
+           var VV, XV;
+           null === (VV = tV.fade) || void 0 === VV || VV.cancel(), tV.fade = null, null === (XV = tV.pop) || void 0 === XV || XV.cancel(), tV.element.remove()
+         }
+         this.arcs.length = 0;
+         for (const tV of this.flashes) {
+           var PV;
+           null === (PV = tV.animation) || void 0 === PV || PV.cancel(), tV.element.remove()
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1329-L1330` → after: `L1692-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1692-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1692-L1693) · [Before (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1329-L1330)

```diff
-     function Zv(FF) {
-       return "string" == typeof FF || FF
+     function gV(VV, XV) {
+       return Math.abs(Math.atan2(Math.sin(VV - XV), Math.cos(VV - XV)))
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1334-L1396` → after: `L1697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1697) · [Before (L1334-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1334-L1396)

```diff
-       return "string" == typeof FF ? FF : void 0
-     }
-     const Jv = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       Rv = "NativeGzipValidationError",
-       Dv = FF => FF.length >= 2 && 31 === FF[0] && 139 === FF[1],
-       hv = (FF, jF) => FF === zp.GZipJS || jF === zp.GZipJS || "gzip" === jF,
-       bv = FF => !(!FF || "object" != typeof FF) && "NotReadableError" === ("name" in FF ? String(FF.name) : "");
-     let Ov;
-     const Yv = FF => {
-         throw Co(Rv, `Native gzip produced invalid output: ${FF}`)
-       },
-       Xv = (Qv = ep((function*(FF, jF) {
-         18 > FF.size && Yv("too-short");
-         const pF = new Uint8Array(yield FF.slice(0, 10).arrayBuffer());
-         Dv(pF) && 8 === pF[2] || Yv("invalid-header");
-         const HF = new DataView(yield FF.slice(FF.size - 8).arrayBuffer());
- ... (47 more removed lines; see GitHub link above)
+       return Math.max(0, Math.min(1, VV))
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1400-L1414` → after: `L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1701) · [Before (L1400-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1400-L1414)

```diff
-       if (null == FF) return {};
-       var pF, HF, oF = function(FF, jF) {
-         if (null == FF) return {};
-         var pF = {};
-         for (var HF in FF)
-           if ({}.hasOwnProperty.call(FF, HF)) {
-             if (jF.includes(HF)) continue;
-             pF[HF] = FF[HF]
-           } return pF
-       }(FF, jF);
-       if (Object.getOwnPropertySymbols) {
-         var vF = Object.getOwnPropertySymbols(FF);
-         for (HF = 0; vF.length > HF; HF++) jF.includes(pF = vF[HF]) || {}.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
-       }
-       return oF
+       const PV = VV.indexOf(XV); - 1 !== PV && VV.splice(PV, 1)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1416-L1440` → after: `L1703-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1703-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1703-L1711) · [Before (L1416-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1416-L1440)

```diff
-     const Mv = "[redacted]",
-       Tv = /^[A-Za-z0-9+/\n\r]+=*$/,
-       Lv = /^[A-Za-z0-9_-]+={0,2}$/,
-       xv = /[-_]/,
-       fv = /^data:[^,\s]*;base64,/i,
-       av = /^[A-Za-z0-9+/_-]+={0,2}$/,
-       Vv = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
-       Ev = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
-       dv = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
-       nv = /[\s<>"]/,
-       Bv = new RegExp(dv.source, "i"),
-       Av = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
-       Uv = new RegExp(`^${Av.source}`, "i"),
-       ev = new RegExp(Av.source, "gi"),
-       Gv = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
-       Sv = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
- ... (9 more removed lines; see GitHub link above)
+   },
+   42264: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => SV
+     });
+     var tV = PV(39510),
+       pV = PV(2337),
+       fV = PV(42250),
+       IV = PV(1452);
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1443-L1445` → after: `L1714-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1714-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1714-L1723) · [Before (L1443-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1443-L1445)

```diff
-       return function(FF) {
-         return Ev.test(FF)
-       }(FF) || Gv.test(FF) || Sv.test(FF)
+       let {
+         status: XV,
+         cards: PV
+       } = VV;
+       const SV = (0, pV.h)("localPlayerAlive");
+       return (0, fV.k)() ? null : (0, IV.jsxs)(IV.Fragment, {
+         children: [XV, SV && PV && (0, IV.jsx)(tV.g, {
+           children: PV
+         })]
+       })
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1449-L1476` → after: `L1745-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1745-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1745-L1768) · [Before (L1449-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1449-L1476)

```diff
-       return FF.split("&", 129).length > 128
-     }
- 
-     function oW(FF, jF, pF) {
-       return pW(FF) || jF.includes(";") && function(FF) {
-         return FF.split(";").some((FF => pW(FF.split("=", 1)[0])))
-       }(jF) ? Mv : Bv.test(jF) ? pF ? CW(jF, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : Mv : jF
-     }
- 
-     function vW(FF, jF) {
-       const pF = new URLSearchParams;
-       let HF = !1,
-         oF = !1;
- ... (12 more removed lines; see GitHub link above)
+       let {
+         waiting: XV,
+         startsAt: PV,
+         children: pV
+       } = VV;
+       const [fV, IV] = (0, tV.useState)(null), [gV, jV] = (0, tV.useState)(null), ZV = (0, SV.n)(fV, gV);
+       return (0, cV.jsx)("div", {
+         ref: jV,
+         className: "LobbyStatusContainer",
+         style: null === ZV ? void 0 : {
+           top: ZV
+         },
+         children: (0, cV.jsxs)("div", {
+           ref: IV,
+           className: "LobbyStatus",
+           children: [(0, cV.jsx)(LV, {
+ ... (8 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1479-L1488` → after: `L1771-L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1771-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1771-L1795) · [Before (L1479-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1479-L1488)

```diff
-     function WW(FF, jF) {
-       if (!FF.includes("=")) return {
-         value: tW(FF, jF),
-         lastFieldSensitive: !1
-       };
-       const pF = vW(FF, jF);
-       return {
-         value: pF.changed ? pF.serialized : FF,
-         lastFieldSensitive: pF.lastFieldSensitive
-       }
+     function LV(VV) {
+       let {
+         waiting: XV,
+         startsAt: PV
+       } = VV;
+       const {
+         t: tV
+       } = (0, ZV.F)(), pV = (0, gV.g)(XV ? 0 : PV);
+       return (0, cV.jsxs)("div", {
+         className: "LobbyCountdown",
+         children: [XV && (0, cV.jsx)("span", {
+           className: "LobbyCountdownLabel",
+           children: tV("clientGameLobby:waiting")
+         }), !XV && (0, cV.jsxs)(cV.Fragment, {
+           children: [(0, cV.jsx)("span", {
+             className: "LobbyCountdownLabel",
+ ... (9 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1491-L1495` → after: `L1798-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1798-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1798-L1825) · [Before (L1491-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1491-L1495)

```diff
-     function tW(FF, jF) {
-       return jF ? CW(FF, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : Bv.test(FF) ? Mv : FF
+     function TV(VV) {
+       let {
+         count: XV,
+         cap: PV,
+         mine: tV,
+         style: pV,
+         label: IV,
+         className: SV,
+         title: gV
+       } = VV;
+       const {
+         t: jV
+       } = (0, ZV.F)();
+       return (0, cV.jsxs)("span", {
+         className: fV()("LobbyPad", SV, {
+           Mine: tV,
+ ... (12 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1498-L1499` → after: `L1828-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1828-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1828-L1840) · [Before (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1498-L1499)

```diff
-     function KW(FF, jF, pF) {
-       return "#" === FF ? !jF.fragment && (jF.fragment = !0) : "?" === FF && (jF.fragment ? "=" !== pF && !jF.fragmentQuery && (jF.fragmentQuery = !0) : !jF.query && (jF.query = !0))
+     function wV(VV) {
+       let {
+         onPad: XV
+       } = VV;
+       const {
+         t: PV
+       } = (0, ZV.F)(), {
+         isTouchScreen: tV
+       } = (0, jV.k)(["isTouchScreen"]);
+       return (0, cV.jsx)("span", {
+         className: "LobbyTeamHint",
+         children: PV(tV ? "clientGameLobby:teamHintTouch" : XV ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
+       })
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1502-L1504` → after: `L1843-L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1843-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1843-L1847) · [Before (L1502-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1502-L1504)

```diff
-     function zW(FF, jF) {
-       var pF;
-       if (FF.length > 8192 && Uv.test(FF)) return Mv;
+     function nV(VV) {
+       let {
+         count: XV,
+         max: PV
+       } = VV;
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1506-L1513` → after: `L1849-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1849-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1849-L1885) · [Before (L1506-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1506-L1513)

```diff
-         address: HF,
-         suffix: oF
-       } = jF.stripPunctuation ? function(FF) {
-         let jF = FF.length;
-         for (; jF > 0 && ".,;:!?)]}'".includes(FF[jF - 1]);) jF--;
-         return {
-           address: FF.slice(0, jF),
-           suffix: FF.slice(jF)
+         t: tV
+       } = (0, ZV.F)();
+       return (0, cV.jsxs)("span", {
+         className: "LobbyPlayers",
+         children: [(0, cV.jsx)(IV.e, {
+           name: "user-group"
+         }), tV("clientGameLobby:players", {
+           count: XV,
+           max: PV
+         })]
+       })
+     }
+   },
+   42234: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => IV,
+ ... (21 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1525-L1552` → after: `L1888-L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1888-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1888-L1926) · [Before (L1525-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1525-L1552)

```diff
-       const WF = vF.search.slice(1),
-         tF = "" !== vF.hash,
-         KF = function(FF) {
-           const jF = FF.slice(1),
-             pF = jF.indexOf("?");
-           return 0 > pF ? {
-             head: jF,
-             tail: null
-           } : {
-             head: jF.slice(0, pF),
-             tail: jF.slice(pF + 1)
-           }
-         }(vF.hash);
-       if (HW(WF) || HW(KF.head) || HW(null !== (pF = KF.tail) && void 0 !== pF ? pF : "")) return Mv + oF;
-       let zF = !1;
-       (vF.username || vF.password) && (vF.username = Mv, vF.password = "", zF = !0);
- ... (12 more removed lines; see GitHub link above)
+       getView() {
+         return this.view
+       }
+       onCards(VV) {
+         const XV = VV.map((VV => VV[0])).join("\n");
+         if (XV !== this.cardsKey) return this.cardsKey = XV, this.unsent = !1, void this.set({
+           hidden: !1,
+           pending: null
+         });
+         const PV = this.view.pending;
+         if (null === PV) return;
+         const tV = VV.find((VV => VV[0] === PV));
+         (!tV || tV[6] && !this.unsent) && (this.unsent = !1, this.set({
+           ...this.view,
+           pending: null
+         }))
+ ... (23 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1555-L1585` → after: `L1929-L1932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1929-L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1929-L1932) · [Before (L1555-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1555-L1585)

```diff
-     function CW(FF, jF) {
-       return FF.replace(dv, (pF => function(FF, jF) {
-         const pF = function(FF) {
-           if (!FF.includes("://")) return [];
-           const jF = [...FF.matchAll(ev)].map((FF => FF.index)),
-             pF = [],
-             HF = {
-               query: !1,
-               fragment: !1,
-               fragmentQuery: !1
-             };
-           let oF = 0,
-             vF = !1,
-             WF = "";
-           for (let tF = 0; FF.length > tF && jF.length > oF; tF++) {
-             jF[oF] === tF && (tF > 0 && "=" !== WF && pF.push(tF), oF++);
- ... (15 more removed lines; see GitHub link above)
+     function gV(VV) {
+       return new SV((VV => {
+         fV.j.mZ(IV, VV, !0)
+       }), VV)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1589` → after: `L1969-L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L1969-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L1969-L2078) · [Before (L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1589)

```diff
-       return FF.replace(Vv, Mv)
+       var XV, PV, pV, SV, LV;
+       let {
+         maps: TV,
+         myVoteWeight: lV,
+         votes: dV,
+         imageDir: aV,
+         mutationLabel: zV,
+         className: uV
+       } = VV;
+       const {
+         t: vV
+       } = (0, EV.F)(), DV = (0, gV.usePurchasesAllowed)(), BV = lV > 1, QV = !BV && DV && (0, ZV.d)(Date.now()), oV = (0, sV.j)(FV.d, dV.getView()), {
+         isTouchScreen: hV,
+         openInGameMenuName: qV,
+         openEverythingMenuName: GV,
+         loadingOverlayVisible: JV
+ ... (94 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1593-L1600` → after: `L2082-L2168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2082-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2082-L2168) · [Before (L1593-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1593-L1600)

```diff
-       let jF = 0,
-         pF = !1;
-       for (let HF = FF.length - 1; HF >= 0; HF--) {
-         let oF = FF.charCodeAt(HF) - 48;
-         if (0 > oF || oF > 9) return !1;
-         pF && (oF *= 2, oF > 9 && (oF -= 9)), jF += oF, pF = !pF
-       }
-       return jF % 10 == 0
+       let {
+         map: XV,
+         chance: PV,
+         mine: pV,
+         doubleVote: IV,
+         onVote: gV,
+         showHeads: ZV,
+         imageDir: bV,
+         mutationLabel: kV
+       } = VV;
+       const {
+         t: TV
+       } = (0, EV.F)(), [wV, nV, eV, , sV, , , YV, UV] = XV, [CV, lV] = (0, tV.useState)(!1);
+       return (0, KV.jsxs)("button", {
+         type: "button",
+         className: fV()("MapVoteCard", {
+ ... (71 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1604-L1619` → after: `L2172-L2185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2172-L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2172-L2185) · [Before (L1604-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1604-L1619)

```diff
-       const jF = [];
-       for (let vF = Nv.exec(FF); null !== vF; vF = Nv.exec(FF)) jF.push({
-         digits: vF[0],
-         start: vF.index,
-         end: vF.index + vF[0].length
-       });
-       let pF = "",
-         HF = 0,
-         oF = 0;
-       for (; jF.length > oF;) {
-         let vF = "",
-           WF = -1;
-         for (let FF = oF; jF.length > FF && (vF += jF[FF].digits, 19 >= vF.length); FF++) vF.length >= 13 && gW(vF) && (WF = FF);
-         0 > WF ? oF++ : (pF += FF.slice(HF, jF[oF].start) + Mv, HF = jF[WF].end, oF = WF + 1)
-       }
-       return pF + FF.slice(HF)
+       let {
+         voters: XV
+       } = VV;
+       const PV = (0, lV.h)("players");
+       return (0, KV.jsx)("span", {
+         className: "MapVoteCardHeads",
+         children: XV.slice(0, dV).map((VV => {
+           var XV;
+           const tV = null === (XV = PV.byId[VV]) || void 0 === XV ? void 0 : XV.cosmetics;
+           return tV && (0, KV.jsx)(TV.b, {
+             cosmetics: tV
+           }, VV)
+         }))
+       })
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1621` → after: `L2187-L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2187-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2187-L2202) · [Before (L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1621)

```diff
-     const lW = {}.propertyIsEnumerable;
+   },
+   42243: (VV, XV, PV) => {
+     PV.d(XV, {
+       i: () => bV,
+       b: () => LV,
+       f: () => kV
+     });
+     var tV = PV(1250),
+       pV = PV.n(tV),
+       fV = PV(1596),
+       IV = PV(1736),
+       SV = PV(5843),
+       gV = PV(6351),
+       jV = PV(3750),
+       ZV = PV(42250),
+       cV = PV(1452);
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1623-L1631` → after: `L2204-L2245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2204-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2204-L2245) · [Before (L1623-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1623-L1631)

```diff
-     function sW(FF, jF) {
-       try {
-         return JW(FF, jF, {
-           ancestors: new WeakSet,
-           remainingNodes: 1e4
-         }, 0)
-       } catch (FF) {
-         return []
-       }
+     function bV(VV) {
+       let {
+         titleId: XV,
+         title: PV,
+         meta: tV,
+         className: gV,
+         children: ZV,
+         footer: bV
+       } = VV;
+       return (0, cV.jsx)(SV.c, {
+         close: jV.o,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, cV.jsxs)("section", {
+           className: pV()("MatchBoard", gV),
+           role: "dialog",
+ ... (26 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1634-L1716` → after: `L2248-L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2248-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2248-L2269) · [Before (L1634-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1634-L1716)

```diff
-     function ZW(FF, jF, pF, HF) {
-       if (0 >= pF.remainingNodes) return {
-         stringValue: po
-       };
-       if (pF.remainingNodes--, Tp(FF)) return {
-         boolValue: FF
-       };
-       if ("bigint" == typeof FF) return function(FF, jF) {
-         const pF = FF.toString(),
-           HF = BigInt("9223372036854775808");
-         return FF >= HF || -HF > FF ? (null == jF || jF.debug(`Attribute ${pF} is outside the int64 range; encoding it as a string`), {
-           stringValue: pF
-         }) : {
-           intValue: pF
-         }
-       }(FF, jF);
- ... (67 more removed lines; see GitHub link above)
+     function kV(VV) {
+       let {
+         columns: XV,
+         teamStyle: PV,
+         rows: tV,
+         getRowKey: fV,
+         renderRow: IV,
+         className: SV
+       } = VV;
+       return (0, cV.jsx)("div", {
+         className: pV()("MatchBoardColumn", SV),
+         style: PV,
+         children: (0, cV.jsx)(gV.c, {
+           className: pV()("MatchBoardTable", {
+             Team: void 0 !== PV
+           }),
+ ... (6 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1719-L1734` → after: `L2272-L2305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2272-L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2272-L2305) · [Before (L1719-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1719-L1734)

```diff
-     function yW(FF, jF, pF, HF) {
-       const oF = [],
-         vF = Math.min(FF.length, 1e3);
-       let WF = 0;
-       for (; vF > WF && pF.remainingNodes > 0; WF++) try {
-         const vF = WF in FF ? FF[WF] : void 0;
-         if (mp(vF)) continue;
-         oF.push(ZW(vF, jF, pF, HF))
-       } catch (FF) {
-         oF.push({
-           stringValue: Ho
-         })
-       }
-       return FF.length > WF && oF.push({
-         stringValue: po
-       }), oF
+     function LV(VV) {
+       let {
+         playerId: XV,
+         name: PV,
+         mine: tV,
+         dead: fV,
+         values: IV,
+         lead: SV,
+         note: gV,
+         style: jV
+       } = VV;
+       return (0, cV.jsxs)("tr", {
+         className: pV()({
+           Mine: tV,
+           Dead: fV
+         }),
+ ... (18 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1737-L1764` → after: `L2319-L2350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2319-L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2319-L2350) · [Before (L1737-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1737-L1764)

```diff
-     function JW(FF, jF, pF, HF) {
-       const oF = [];
-       for (const vF in FF)
-         if (lW.call(FF, vF)) {
-           if (!vF) {
-             null == jF || jF.debug("Dropping an attribute with an empty key");
-             continue
-           }
-           if (oF.length >= 1e3 || 0 >= pF.remainingNodes) {
-             null == jF || jF.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
-             break
-           }
-           try {
-             const WF = FF[vF];
-             if (Qp(WF) || Op(WF)) continue;
-             oF.push({
- ... (12 more removed lines; see GitHub link above)
+     function jV(VV) {
+       let {
+         secondsLeft: XV,
+         totalSeconds: PV,
+         done: tV,
+         className: jV
+       } = VV;
+       const ZV = PV > 0 ? Math.min(1, XV / PV) : 0;
+       return (0, IV.jsxs)("div", {
+         className: pV()("MatchCountdownRing", jV),
+         children: [(0, IV.jsxs)("svg", {
+           viewBox: "0 0 44 44",
+           children: [(0, IV.jsx)("circle", {
+             className: "MatchCountdownRingTrack",
+             cx: "22",
+             cy: "22",
+ ... (16 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1767-L1776` → after: `L2362-L2398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2362-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2362-L2398) · [Before (L1767-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1767-L1776)

```diff
-     function RW(FF, jF, pF) {
-       return Do(Do(Do(Do({}, vo({}, FF.resourceAttributes)), {}, {
-         "service.name": FF.serviceName || "unknown_service"
-       }, FF.environment && {
-         "deployment.environment": FF.environment
-       }), FF.serviceVersion && {
-         "service.version": FF.serviceVersion
-       }), {}, {
-         "telemetry.sdk.name": jF,
-         "telemetry.sdk.version": pF
+     function SV(VV) {
+       let {
+         killerId: XV,
+         eyebrow: PV,
+         title: SV,
+         detail: gV,
+         state: jV
+       } = VV;
+       return (0, IV.jsxs)("div", {
+         className: "MatchDeathKiller",
+         children: [null !== XV && (0, IV.jsx)("div", {
+           className: "MatchDeathHead",
+           children: (0, IV.jsx)(fV.b, {
+             playerId: XV
+           })
+         }), null === XV && (0, IV.jsx)("div", {
+ ... (21 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1779` → after: `L2401-L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2401-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2401-L2417) · [Before (L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1779)

```diff
-     const DW = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];
+   },
+   42250: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => cV,
+       c: () => TV,
+       d: () => LV,
+       h: () => bV,
+       k: () => kV,
+       n: () => ZV
+     });
+     var tV = PV(70),
+       pV = PV(1250),
+       fV = PV.n(pV),
+       IV = PV(2337),
+       SV = PV(3633),
+       gV = PV(1422),
+ ... (1 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1781-L1785` → after: `L2419-L2421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2419-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2419-L2421) · [Before (L1781-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1781-L1785)

```diff
-     function hW(FF, jF) {
-       const pF = vo({}, FF),
-         HF = {};
-       for (const oF of DW)({}).hasOwnProperty.call(pF, oF) && (HF[oF] = pF[oF], delete pF[oF]);
-       return [...sW(pF, jF), ...sW(HF, jF)]
+     function ZV() {
+       const VV = (0, IV.h)("hiddenPlayerNames");
+       return (0, tV.useCallback)((XV => "" === XV ? "" : (0, gV.g)(XV, VV)), [VV])
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1830-L1834` → after: `L2425-L2432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2425-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2425-L2432) · [Before (L1830-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1830-L1834)

```diff
-       try {
-         return oo(String(FF))
-       } catch (FF) {
-         return Ho
-       }
+       var XV;
+       let {
+         playerId: PV
+       } = VV;
+       const tV = null === (XV = (0, IV.h)("players").byId[PV]) || void 0 === XV ? void 0 : XV.cosmetics;
+       return (0, jV.jsx)(SV.b, {
+         cosmetics: null !== tV && void 0 !== tV ? tV : {}
+       })
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1837-L1883` → after: `L2435-L2436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2435-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2435-L2436) · [Before (L1837-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1837-L1883)

```diff
-     function QW(FF, jF, pF, HF) {
-       const oF = FF.level || "info",
-         {
-           text: vF,
-           number: WF
-         } = OW[oF] || YW,
-         tF = function() {
-           let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-           return String(FF) + "000000"
-         }(Ip(HF) ? HF : void 0),
-         KF = {};
-       jF.distinctId && (KF.posthogDistinctId = jF.distinctId), jF.sessionId && (KF.sessionId = jF.sessionId), jF.windowId && (KF["window.id"] = jF.windowId), mp(jF.sessionStartTimestamp) || (KF.sessionStartTimestamp = String(jF.sessionStartTimestamp)), mp(jF.lastActivityTimestamp … [truncated]
-       const zF = Do({}, KF),
-         CF = FF.attributes;
-       if (CF) {
-         let FF = [];
- ... (31 more removed lines; see GitHub link above)
+     function bV() {
+       return (0, IV.d)("players", (VV => VV.localId))
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1886-L1887` → after: `L2439-L2440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2439-L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2439-L2440) · [Before (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1886-L1887)

```diff
-     function mW(FF, jF, pF) {
-       return RW(FF, jF, pF)
+     function kV() {
+       return (0, IV.d)("connectedGame", (VV => VV.replay))
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1890-L1904` → after: `L2443-L2461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2443-L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2443-L2461) · [Before (L1890-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1890-L1904)

```diff
-     function IW(FF, jF, pF, HF) {
-       return {
-         resourceLogs: [{
-           resource: {
-             attributes: hW(jF)
-           },
-           scopeLogs: [{
-             scope: {
-               name: pF,
-               version: HF
-             },
-             logRecords: FF
-           }]
-         }]
-       }
+     function LV(VV) {
+       let {
+         icon: XV,
+         value: PV,
+         label: tV,
+         gold: pV = !1
+       } = VV;
+       return (0, jV.jsxs)("div", {
+         className: "MatchStat",
+         children: [(0, jV.jsxs)("b", {
+           className: fV()("FullyFancyText", {
+             Gold: pV
+           }),
+           children: [XV, PV]
+         }), (0, jV.jsx)("span", {
+           className: "SmallTextBold",
+ ... (3 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1926-L1927` → after: `L2464-L2471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2464-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2464-L2471) · [Before (L1926-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1926-L1927)

```diff
-     function TW() {
-       return .75 + .5 * Math.random()
+     function TV(VV) {
+       let {
+         children: XV
+       } = VV;
+       return (0, jV.jsx)("div", {
+         className: "MatchResultsTitle FullyFancyText",
+         children: XV
+       })
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1930-L1933` → after: `L2481-L2488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2481-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2481-L2488) · [Before (L1930-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1930-L1933)

```diff
-     function LW(FF, jF, pF, HF) {
-       const oF = Math.min(Math.max(0, jF - 1), 6),
-         vF = FF * Math.pow(2, oF);
-       return Math.round((void 0 === HF ? vF : Math.min(vF, Math.max(HF, FF))) * pF)
+     function fV(VV) {
+       (0, tV.useEffect)((() => {
+         if (!VV) return;
+         const XV = (0, pV.M)(pV.G);
+         return () => {
+           XV(), (0, pV.n)()
+         }
+       }), [VV])
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1935-L1975` → after: `L2490-L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2490-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2490-L2539) · [Before (L1935-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1935-L1975)

```diff
-     var xW = class {
-       constructor(FF, jF, pF, HF, oF) {
-         let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
-           WF = arguments.length > 6 ? arguments[6] : void 0;
-         var tF;
-         this._instance = FF, this._config = jF, this._logger = pF, this._getContext = HF, this._onReady = oF, this._waitForStoragePersist = vF, this._scopeName = WF, this._flushTimer = new MW((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
-       }
-       clearQueue() {
-         this._queueGeneration++, this._instance.setPersistedProperty(Kp.LogsQueue, [])
-       }
-       reset() {
-         this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
-       }
-       onReconnect() {
-         this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
-       }
- ... (25 more removed lines; see GitHub link above)
+   },
+   42309: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => fV
+     });
+     var tV = PV(70);
+     const pV = 3e3;
+ 
+     function fV(VV, XV) {
+       var PV;
+       const fV = (0, tV.useRef)(performance.now()),
+         IV = (0, tV.useRef)(XV);
+       !XV && IV.current && (fV.current = performance.now()), IV.current = XV;
+       const SV = (0, tV.useRef)(null);
+       return VV && VV.at >= fV.current - pV && (SV.current = {
+         diedAt: fV.current,
+ ... (34 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L1977-L2074` → after: `L2541-L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2541-L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2541-L2548) · [Before (L1977-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L1977-L2074)

```diff
-         return HF
-       }
-       _checkRateLimit() {
-         if (void 0 === this._maxLogsPerInterval) return !0;
-         const FF = Date.now(),
-           jF = FF - this._intervalWindowStart;
-         return this._rateCapWindowMs > jF && jF >= 0 || (this._intervalWindowStart = FF, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`capture … [truncated]
-       }
-       flush() {
-         var FF = this;
-         return ep((function*() {
-           if (!FF._instance.isDisabled) return FF._flushPromise || (FF._flushPromise = FF._flushInner().finally((() => {
-             FF._flushPromise = null
-           }))), FF._flushPromise
-         }))()
-       }
- ... (82 more removed lines; see GitHub link above)
+       }), [VV, XV])
+     }
+   },
+   42287: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => pV
+     });
+     var tV = PV(70);
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2077` → after: `L2551-L2559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2551-L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2551-L2559) · [Before (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L2077)

```diff
-       return String(FF) + "000000"
+       const [XV, PV] = (0, tV.useReducer)((VV => VV + 1), 0);
+       (0, tV.useEffect)((() => {
+         const XV = VV - performance.now();
+         if (0 === VV || XV <= 0) return;
+         const tV = window.setTimeout(PV, Math.ceil(XV));
+         return () => {
+           window.clearTimeout(tV)
+         }
+       }), [VV, XV])
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2079-L2469` → after: `L2561-L2565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2561-L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2561-L2565) · [Before (L2079-L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L2079-L2469)

```diff
- 
-     function VW(FF, jF, pF, HF) {
-       let oF = "";
-       return HF && (oF = Object.keys(HF).sort().map((FF => `${JSON.stringify(FF)}:${JSON.stringify(HF[FF])}`)).join(",")), `${FF}\0${jF}\0${null!=pF?pF:""}\0${oF}`
-     }
-     var EW = class {
-       constructor(FF, jF, pF) {
-         this._instance = FF, this._config = jF, this._logger = pF, this._series = new Map, this._flushTimer = new MW((() => this.flush().catch((FF => {
-           this._logger.error("Metrics flush failed:", FF)
-         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new to, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
-       }
-       count(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           pF = arguments.length > 2 ? arguments[2] : void 0;
-         this._capture({
-           name: FF,
- ... (375 more removed lines; see GitHub link above)
+   },
+   42238: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => tV,
+       e: () => pV
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2471-L2961` → after: `L2567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2567) · [Before (L2471-L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L2471-L2961)

```diff
-     var Ft = class FF {
-         constructor(FF) {
-           if (this.bytes = FF, 16 !== FF.length) throw new TypeError("not 128-bit length")
-         }
-         static fromFieldsV7(jF, pF, HF, oF) {
-           if (!Number.isInteger(jF) || !Number.isInteger(pF) || !Number.isInteger(HF) || !Number.isInteger(oF) || 0 > jF || 0 > pF || 0 > HF || 0 > oF || jF > 0xffffffffffff || pF > 4095 || HF > 1073741823 || oF > 4294967295) throw new RangeError("invalid field value");
-           const vF = new Uint8Array(16);
-           return vF[0] = jF / Math.pow(2, 40), vF[1] = jF / Math.pow(2, 32), vF[2] = jF / Math.pow(2, 24), vF[3] = jF / Math.pow(2, 16), vF[4] = jF / 256, vF[5] = jF, vF[6] = 112 | pF >>> 8, vF[7] = pF, vF[8] = 128 | HF >>> 24, vF[9] = HF >>> 16, vF[10] = HF >>> 8, vF[11] = HF, v … [truncated]
-         }
-         toString() {
-           let FF = "";
-           for (let jF = 0; this.bytes.length > jF; jF++) FF = FF + (this.bytes[jF] >>> 4).toString(16) + (15 & this.bytes[jF]).toString(16), 3 !== jF && 5 !== jF && 7 !== jF && 9 !== jF || (FF += "-");
-           if (36 !== FF.length) throw new Error("Invalid UUIDv7 was generated");
-           return FF
-         }
-         clone() {
- ... (475 more removed lines; see GitHub link above)
+     const tV = "lobbyMapVote";
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2964-L3004` → after: `L2570-L2571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2570-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/296.js#L2570-L2571) · [Before (L2964-L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/296.js#L2964-L3004)

```diff
-       if (!rj || vK(FF)) return !1;
-       let pF, HF, oF;
-       var vF, WF;
-       if (Tp(jF) ? (pF = !!jF && pK, HF = void 0, oF = !1) : (pF = null !== (vF = null == jF ? void 0 : jF.css_selector_ignorelist) && void 0 !== vF ? vF : pK, HF = null == jF ? void 0 : jF.content_ignorelist, oF = null !== (WF = null == jF ? void 0 : jF.ignore_text_selection) && … [truncated]
-       if (oF && function(FF) {
-           return !(!FF || !Tt(FF)) && (!!Lt(FF, "textarea") || (Lt(FF, "input") ? gp(HK, (FF.getAttribute("type") || "").toLowerCase()) : function(FF) {
-             var jF;
-             if (FF.isContentEditable) return !0;
-             const pF = null === (jF = FF.getAttribute) || void 0 === jF ? void 0 : jF.call(FF, "contenteditable");
-             return "true" === pF || "" === pF
-           }(FF)))
-         }(FF)) return !1;
-       const {
-         targetElementList: tF
-       } = WK(FF, !1);
-       return !(HF && function(FF, jF) {
- ... (25 more removed lines; see GitHub link above)
+       const PV = VV.reduce(((VV, XV) => VV + XV[5]), 0);
+       return 0 === PV ? 0 === VV.length ? 0 : Math.round(100 / VV.length) : Math.round(VV[XV][5] / PV * 100)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/297.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/297.js#L4)

```diff
-   42604: (FF, jF, pF) => {
+   42682: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/297.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/297.js#L6)

```diff
-       playDocsSound: () => KF
+       default: () => UX
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L8-L32` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/297.js#L8-L14) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/297.js#L8-L32)

```diff
-     var HF = pF(6131),
-       oF = pF(38723),
-       vF = pF(1324),
-       WF = pF(38729);
-     const tF = new Map;
- 
-     function KF(FF, jF, pF, KF, zF) {
-       let CF, qF = 0;
-       if (jF) CF = new HF.Howl({
-         src: [`${vF.clientSideServerUrls.staticUrl}/sounds/music/${FF}.mp3`],
-         html5: !0,
-         volume: pF
-       });
-       else {
-         const jF = (0, oF.q)(FF);
-         qF = jF.ms / 1e3, CF = tF.get(FF), CF || (CF = new HF.Howl({
- ... (9 more removed lines; see GitHub link above)
+     const tV = 2.5,
+       pV = 1500,
+       fV = {
+         jingle: 3,
+         scatter: 2,
+         reindeer: 0,
+         mistletoe: 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L34-L36` → after: `L16-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L16-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/297.js#L16-L423) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/297.js#L34-L36)

```diff
-       let lF = !1;
-       const sF = FF => {
-           lF || (lF = !0, CF.off("play", ZF, gF), CF.off("end", yF, gF), CF.off("loaderror", RF), CF.off("playerror", JF, gF), jF && CF.unload(), zF.onEnd(FF))
+     var IV = PV(70),
+       SV = PV(3750),
+       gV = PV(1250),
+       jV = PV.n(gV),
+       ZV = PV(39510),
+       cV = PV(1338),
+       bV = PV(1728);
+ 
+     function kV(VV, XV) {
+       (0, IV.useLayoutEffect)((() => {
+         if (!XV) return;
+         const PV = document.documentElement.classList;
+         return PV.add(VV), () => {
+           PV.remove(VV)
+         }
+       }), [VV, XV])
+ ... (392 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L38-L39` → after: `L425-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L425-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/297.js#L425-L474) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/297.js#L38-L39)

```diff
-         ZF = () => {
-           zF.onPlay(iF())
+         fill: "Brown"
+       },
+       mistletoe: {
+         Icon: function(VV) {
+           let {
+             className: XV
+           } = VV;
+           return (0, OV.jsxs)("svg", {
+             className: XV,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, OV.jsx)("path", {
+               d: "M12 2 L12 8",
+               stroke: "#c8102e",
+               strokeWidth: "2",
+               strokeLinecap: "round"
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L41-L42` → after: `L476-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L476-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/297.js#L476-L497) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/297.js#L41-L42)

```diff
-         yF = () => {
-           sF(!1)
+         fill: "Pine"
+       },
+       warm: {
+         Icon: function(VV) {
+           let {
+             className: XV
+           } = VV;
+           return (0, OV.jsxs)("svg", {
+             className: XV,
+             viewBox: "0 0 24 24",
+             "aria-hidden": !0,
+             children: [(0, OV.jsx)("path", {
+               d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
+               fill: "#ff7a1a",
+               stroke: "#12202e",
+               strokeWidth: "1.4",
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L44-L45` → after: `L499-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L499-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/297.js#L499-L535) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/297.js#L44-L45)

```diff
-         JF = (jF, pF) => {
-           console.error(`Could not play docs sound ${FF}`, pF), sF(!0)
+         fill: "Berry"
+       },
+       snowflake: {
+         Icon: FV,
+         fill: "Ice"
+       },
+       snowman: {
+         Icon: KV,
+         fill: "Ice"
+       },
+       star: {
+         Icon: WV,
+         fill: "Pine"
+       },
+       wall: {
+         Icon: function(VV) {
+ ... (21 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L47-L52` → after: `L537-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L537-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/297.js#L537-L943) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/297.js#L47-L52)

```diff
-         RF = (pF, HF) => {
-           jF || tF.get(FF) !== CF || (tF.delete(FF), CF.unload()), JF(pF, HF)
-         };
-       return CF.on("play", ZF, gF), CF.once("end", yF, gF), CF.once("loaderror", RF), CF.once("playerror", JF, gF), {
-         pause: () => {
-           CF.pause(gF)
+         fill: "Ice"
+       }
+     };
+ 
+     function aV(VV) {
+       let {
+         icon: XV,
+         className: PV
+       } = VV;
+       if (!XV || !(XV in dV)) return null;
+       const {
+         Icon: tV,
+         fill: pV
+       } = dV[XV];
+       return (0, OV.jsx)("div", {
+         className: `FortsBadge Fill-${pV}${PV?` ${PV}`:""}`,
+ ... (391 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L54-L55` → after: `L945-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L945-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/297.js#L945-L1658) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/297.js#L54-L55)

```diff
-         resume: () => {
-           CF.play(gF)
+         children: [(0, OV.jsxs)("div", {
+           className: "FortsCrest Ice",
+           children: [(0, OV.jsx)(FV, {
+             className: "FortsCrestIcon"
+           }), (0, OV.jsx)("span", {
+             children: tV("snowballFortsHud:ice")
+           }), "Ice" === ZV && (0, OV.jsx)("em", {
+             children: tV("snowballFortsHud:you")
+           })]
+         }), (0, OV.jsxs)("div", {
+           className: "FortsTrack",
+           children: [(0, OV.jsx)("div", {
+             className: "FortsTrackIce",
+             style: {
+               width: `${TV}%`
+             }
+ ... (698 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L57-L60` → after: `L1660-L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1660-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/297.js#L1660-L1662) · [Before (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/297.js#L57-L60)

```diff
-         seek: FF => {
-           const jF = iF(),
-             pF = Math.max(FF, 0);
-           CF.seek(jF > 0 ? Math.min(pF, jF) : pF, gF)
+         onClose: () => {
+           var VV, XV, PV, tV;
+           null === (VV = kV) || void 0 === VV || VV(), null === (XV = gV) || void 0 === XV || XV.dispose(), gV = null, null === (PV = jV) || void 0 === PV || PV.dispose(), jV = null, null === (tV = ZV) || void 0 === tV || tV.dispose(), ZV = null, cV.dispose(), bV = null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L62-L64` → after: `L1664-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1664-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/297.js#L1664-L1666) · [Before (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/297.js#L62-L64)

```diff
-         LJ: () => {
-           const FF = CF.seek(gF);
-           return "number" === typeof FF ? Math.max(0, FF) : 0
+         onAfterRender: (VV, XV) => {
+           var PV, tV, fV;
+           null === (PV = gV) || void 0 === PV || PV.frame(), null === (tV = jV) || void 0 === tV || tV.frame(XV), null === (fV = ZV) || void 0 === fV || fV.frame(XV), bV && cV.onAfterRender(bV, bV.getPositionView(pV))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L66-L68` → after: `L1668-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1668-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/297.js#L1668-L1670) · [Before (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/297.js#L66-L68)

```diff
-         getDuration: iF,
-         setVolume: FF => {
-           CF.volume(FF, gF)
+         onPlayerClick: VV => {
+           var XV;
+           VV === pV && (null === (XV = gV) || void 0 === XV || XV.tapped())
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L70-L71` → after: `L1672-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1672-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/297.js#L1672-L1703) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/297.js#L70-L71)

```diff
-         stop: () => {
-           lF || (CF.stop(gF), sF(!1))
+         onReceivedMessageFromServer: (VV, XV) => {
+           switch (VV) {
+             case "fortsRound":
+               fV.receiveRound(XV);
+               break;
+             case "fortsSelf":
+               fV.receiveSelf(XV);
+               break;
+             case "fortsToast":
+               fV.receiveToast(XV);
+               break;
+             case "fortsHit": {
+               var PV, tV;
+               const VV = XV;
+               null === (PV = gV) || void 0 === PV || PV.hit(VV), null === (tV = ZV) || void 0 === tV || tV.add(VV[4], [VV[5], VV[6], VV[7]], VV[1]);
+               break
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L4-L6)

```diff
-   42617: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       default: () => cF
+   42849: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => jV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L8-L66` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L8-L9) · [Before (L8-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L8-L66)

```diff
-     pF(7743);
-     var HF = pF(51),
-       oF = pF(42626),
-       vF = pF(42903),
-       WF = pF(43001),
-       tF = pF(43033),
-       KF = pF(43050),
-       zF = pF(39503),
-       CF = pF(39408),
-       qF = pF(43183),
-       gF = pF(43230),
-       iF = (pF(43255), pF(1348)),
-       lF = pF(182),
-       sF = pF(1314),
-       ZF = pF(20),
-       yF = pF(4049),
- ... (43 more removed lines; see GitHub link above)
+     var tV = PV(6045);
+     const pV = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L69-L249` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L12-L16) · [Before (L69-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L69-L249)

```diff
-       let {
-         heatmap: jF,
-         scale: pF,
-         fullyOpaqueFrom: xF,
-         bounds: dF,
-         fitBounds: nF,
-         schematic: BF,
-         controls: AF,
-         onStepTime: UF,
-         onShowAllTime: eF,
-         onTogglePlaying: GF,
-         getReadout: wF = null
-       } = FF;
-       const {
-         t: cF
-       } = (0, sF.C)(), {
- ... (165 more removed lines; see GitHub link above)
+       return new Promise(((XV, PV) => {
+         VV.onsuccess = () => {
+           XV(VV.result)
+         }, VV.onerror = () => {
+           PV(VV.error)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L251-L255` → after: `L18-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L18-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L18-L29) · [Before (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L251-L255)

```diff
-         return Cj.current = jF, jF.engine.runRenderLoop((() => {
-           const FF = jF.camera;
-           FF.fov !== jF.targetFieldOfView && (FF.fov += (jF.targetFieldOfView - FF.fov) * (FF.fov > jF.targetFieldOfView ? .3 : .2), Math.abs(jF.targetFieldOfView - FF.fov) < 5e-4 && (FF.fov = jF.targetFieldOfView), jF.needsRender = !0), jF.needsRender && (jF.CZ.render(), jF.need … [truncated]
-         })), () => {
-           Cj.current = null, jF.engine.dispose()
+       }))
+     }
+ 
+     function IV(VV) {
+       return new Promise(((XV, PV) => {
+         VV.oncomplete = () => {
+           XV()
+         }, VV.onerror = () => {
+           PV(VV.error)
+         }, VV.onabort = () => {
+           var XV;
+           PV(null !== (XV = VV.error) && void 0 !== XV ? XV : new Error("IndexedDB transaction aborted"))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L257-L280` → after: `L31-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L31-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L31-L52) · [Before (L257-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L257-L280)

```diff
-       }), []), (0, HF.useEffect)((() => {
-         const FF = zj.current;
-         if (!FF) return;
-         const jF = () => {
-             Jj.current = !1, sj(document.pointerLockElement === FF)
-           },
-           pF = () => {
-             Jj.current && (Jj.current = !1, yj(!1))
-           },
-           HF = jF => {
-             const pF = !nj.current.canLock && document.activeElement === FF && 0 !== (1 & jF.buttons);
-             if (document.pointerLockElement !== FF && !pF) return;
-             const HF = nj.current.mouseSensitivity * QF;
-             mj((FF => function(FF, jF, pF) {
-               const HF = 2 * Math.PI;
-               return {
- ... (8 more removed lines; see GitHub link above)
+       }))
+     }
+ 
+     function SV(VV) {
+       return IDBKeyRange.bound([VV], [VV, []])
+     }
+ 
+     function gV(VV, XV) {
+       return IDBKeyRange.bound([VV, XV], [VV, XV, []])
+     }
+     class jV {
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
+       }
+       get working() {
+         return !this.failed
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L282-L318` → after: `L54-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L54-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L54-L78) · [Before (L282-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L282-L318)

```diff
-       }), []), (0, HF.useEffect)((() => {
-         const FF = Cj.current;
-         null !== FF && 0 !== qj.width && 0 !== qj.height && (FF.engine.resize(), FF.needsRender = !0)
-       }), [qj.width, qj.height]), (0, HF.useEffect)((() => {
-         const FF = Cj.current;
-         null !== FF && (FF.targetFieldOfView = fj * (bj ? XF : 1))
-       }), [fj, bj]), (0, HF.useEffect)((() => {
-         const FF = Cj.current;
-         null !== FF && function(FF, jF, pF, HF) {
-           const oF = [],
-             vF = [],
-             WF = [],
-             tF = [];
-           for (let KF = 0; KF < jF.count; KF++) {
-             const FF = jF.values[KF],
-               zF = (0, DF.w)(FF, pF, HF);
- ... (21 more removed lines; see GitHub link above)
+       }
+       putRecording(VV) {
+         this.write(["recordings"], (XV => {
+           XV.objectStore("recordings").put(VV)
+         }))
+       }
+       putVideoSequence(VV, XV, PV) {
+         this.write(["recordings", "videoSequences"], (tV => {
+           tV.objectStore("recordings").put(VV), tV.objectStore("videoSequences").put({
+             recordingId: VV.recordingId,
+             segmentId: XV,
+             sequence: PV
+           })
+         }))
+       }
+       appendVideo(VV, XV) {
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L320-L327` → after: `L80-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L80-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L80-L83) · [Before (L320-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L320-L327)

```diff
-               positions: FF,
-               colours: vF,
-               count: WF
-             } = jF.surface;
-             for (let jF = 0; jF < WF; jF++) {
-               const WF = [FF[3 * jF], FF[3 * jF + 1], FF[3 * jF + 2]];
-               [0, 1, 2].every((FF => WF[FF] >= pF.min[FF] - LF && WF[FF] <= pF.max[FF] + LF)) && (HF.push(WF[0] - pF.min[0] + .5, WF[1] - pF.min[1] + .5, WF[2] - pF.min[2] + .5), oF.push(vF[3 * jF] / 255, vF[3 * jF + 1] / 255, vF[3 * jF + 2] / 255, 1))
-             }
+               recordingId: tV,
+               segmentId: pV
+             } = VV;
+             PV.objectStore("videoChunks").delete(IDBKeyRange.bound([tV, pV, 0], [tV, pV, XV], !1, !0))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L329-L338` → after: `L85-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L85-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L85-L170) · [Before (L329-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L329-L338)

```diff
-           kF(FF.schematicBlocks, Float32Array.from(HF), Float32Array.from(oF), oF.length / 4), FF.needsRender = !0
-         }(FF, BF, dF)
-       }), [BF, dF]), (0, HF.useEffect)((() => {
-         const FF = Cj.current;
-         null !== FF && null !== FF.chunkGrid && (FF.chunkGrid.isVisible = Yj, FF.needsRender = !0)
-       }), [Yj, dF]), (0, HF.useEffect)((() => {
-         const FF = Cj.current;
-         null !== FF && function(FF, jF, pF) {
-           const {
-             camera: HF
+         }))
+       }
+       removeVideoChunks(VV, XV) {
+         this.write(["videoChunks"], (PV => {
+           PV.objectStore("videoChunks").delete(gV(VV, XV))
+         }))
+       }
+       removeVideo(VV, XV) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (PV => {
+           PV.objectStore("videoHeaders").delete([VV, XV]), PV.objectStore("videoChunks").delete(gV(VV, XV)), PV.objectStore("videoSequences").delete([VV, XV]), PV.objectStore("videoProgress").delete([VV, XV])
+         }))
+       }
+       putTelemetry(VV) {
+         this.write(["telemetry"], (XV => {
+           XV.objectStore("telemetry").put(VV)
+         }))
+ ... (70 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L340-L425` → after: `L172-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L172-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L172-L190) · [Before (L340-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L340-L425)

```diff
-           HF.position.set(jF.position[0], jF.position[1], jF.position[2]), HF.rotation.set(jF.pitch, jF.heading, 0);
-           const oF = (fF + 1) * lF.i.Jq * Math.sqrt(3);
-           HF.maxZ = Math.max(oF, Math.hypot(...Wj(jF.position, tj(oj({
-             min: [0, 0, 0],
-             max: pF
-           }), -1))) + 2 * Math.hypot(...pF)), rF(FF), PF(FF), FF.needsRender = !0
-         }(FF, dj, Lj)
-       }), [dj, Lj]), (0, HF.useEffect)((() => {
-         const FF = Cj.current;
-         null !== FF && (FF.targetOutline.isVisible = null !== Bj, null !== Bj && FF.targetOutline.position.set(Bj.x - Ij[0] + .5, Bj.y - Ij[1] + .5, Bj.z - Ij[2] + .5), FF.needsRender = !0)
-       }), [Bj, Ij]);
-       return (0, OF.jsxs)("div", {
-         className: "StudioHeatmapMap StudioHeatmap3D",
-         ref: Kj,
-         children: [(0, OF.jsx)("canvas", {
-           className: "StudioHeatmapMapCanvas",
- ... (70 more removed lines; see GitHub link above)
+         PV.objectStore("recordings").put(VV);
+         for (const pV of XV.videoSegmentIds) PV.objectStore("videoHeaders").delete([tV, pV]), PV.objectStore("videoChunks").delete(gV(tV, pV)), PV.objectStore("videoSequences").delete([tV, pV]), PV.objectStore("videoProgress").delete([tV, pV]);
+         for (const pV of XV.telemetrySequences) PV.objectStore("telemetry").delete([tV, pV]);
+         for (const pV of XV.domSequences) PV.objectStore("dom").delete([tV, pV]);
+         for (const pV of XV.domTailChunks) PV.objectStore("domTail").delete(gV(tV, pV));
+         await IV(PV)
+       }
+       write(VV, XV) {
+         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VV => {
+           this.fail(VV)
+         };
+         if (this.failed) return;
+         const tV = tV => {
+           try {
+             var pV;
+             const fV = tV.transaction(VV, "readwrite");
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L427-L443` → after: `L192-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L192-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L192-L233) · [Before (L427-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L427-L443)

```diff
-         }), null !== Bj && (0, OF.jsx)("div", {
-           className: "StudioHeatmapMapReadout SmallTextLight",
-           children: null === wF ? cF("studio:heatmapBlockReadout", {
-             x: Bj.x,
-             y: Bj.y,
-             z: Bj.z,
-             count: (0, iF.R)(Bj.value)
-           }) : wF(Bj.x, Bj.y, Bj.z, Bj.value)
-         }), (0, OF.jsxs)("div", {
-           className: "StudioHeatmapMapControls",
-           children: [AF, (0, OF.jsx)(JF.O, {
-             active: null === Qj,
-             onClick: () => {
-               mj(null)
-             },
-             children: (0, OF.jsx)(RF.e, {
- ... (1 more removed lines; see GitHub link above)
+         };
+         null === this.db ? this.open().then(tV, (VV => {
+           this.fail(VV)
+         })) : tV(this.db)
+       }
+       fail(VV) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", VV), this.dropTails())
+       }
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const VV = VV => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", VV)
+         };
+         try {
+           const XV = this.db.transaction(["domTail"], "readwrite");
+           for (const VV of this.tailRecordings) XV.objectStore("domTail").delete(SV(VV));
+ ... (26 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L445-L447` → after: `L235-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L235-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L235-L248) · [Before (L445-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L445-L447)

```diff
-           })]
-         })]
-       })
+           };
+           let pV = !1;
+           PV.onblocked = () => {
+             pV = !0, XV(new Error("An older tab holds the upload journal at an earlier version"))
+           }, PV.onsuccess = () => {
+             pV ? PV.result.close() : (this.db = PV.result, this.db.onversionchange = () => {
+               var VV;
+               this.dropTails(), null === (VV = this.db) || void 0 === VV || VV.close(), this.db = null, this.opening = null
+             }, VV(PV.result))
+           }, PV.onerror = () => {
+             XV(PV.error)
+           }
+         })), this.opening
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L450-L555` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L260-L262) · [Before (L450-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L450-L555)

```diff
-     function uF(FF) {
-       let {
-         heading: jF,
-         pitch: pF,
-         onViewFrom: oF,
-         onTurn: vF,
-         onFlip: WF
-       } = FF;
-       const {
-         t: tF
-       } = (0, sF.C)(), KF = (0, HF.useRef)(null), zF = Fj({
-         heading: jF,
-         pitch: pF
-       }), CF = jj(jF), qF = zj(zF, CF), gF = UF + eF + 2, iF = AF.flatMap((FF => [1, -1].map((jF => {
-         const pF = tj(FF.direction, jF);
-         return {
- ... (90 more removed lines; see GitHub link above)
+     function fV(VV, XV) {
+       return new Blob([pV.encode(`${JSON.stringify(VV)}\n`), XV], {
+         type: "text/plain"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L560-L582` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L311) · [Before (L560-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L560-L582)

```diff
-       var jF, pF, HF;
-       const {
-         chunkGridOrigin: oF,
-         camera: vF
-       } = FF;
-       if (null === oF) return;
-       const WF = [vF.position.x, vF.position.y, vF.position.z],
-         tF = [0, 2].map((FF => Math.floor((WF[FF] + oF[FF]) / lF.i.Jq))),
-         KF = FF.chunkGridCentre;
-       if (null !== KF && KF.every(((FF, jF) => FF === tF[jF]))) return;
-       const qF = null === (jF = null === (pF = FF.chunkGrid) || void 0 === pF ? void 0 : pF.isVisible) || void 0 === jF || jF;
-       null === (HF = FF.chunkGrid) || void 0 === HF || HF.dispose();
-       const [iF, sF] = [0, 2].map(((FF, jF) => {
-         const pF = [];
-         for (let HF = tF[jF] - fF; HF <= tF[jF] + fF + 1; HF++) pF.push(HF * lF.i.Jq - oF[FF]);
-         return pF
- ... (7 more removed lines; see GitHub link above)
+       return void 0 === (null === VV || void 0 === VV ? void 0 : VV.relay) ? null : new IV(VV.token, VV.relay)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L584-L593` → after: `L313-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L313-L320) · [Before (L584-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L584-L593)

```diff
- 
-     function kF(FF, jF, pF, HF) {
-       FF.wjF("matrix", function(FF, jF) {
-         const pF = new Float32Array(16 * jF);
-         for (let HF = 0; HF < jF; HF++) {
-           const jF = 16 * HF;
-           pF[jF] = 1, pF[jF + 5] = 1, pF[jF + 10] = 1, pF[jF + 12] = FF[3 * HF], pF[jF + 13] = FF[3 * HF + 1], pF[jF + 14] = FF[3 * HF + 2], pF[jF + 15] = 1
-         }
-         return pF
-       }(jF, HF), 16, !0), FF.wjF("color", pF, 4, !0), FF.isVisible = HF > 0
+     class gV {
+       constructor() {
+         this.relays = new Map
+       }
+       for (VV) {
+         let XV = this.relays.get(VV.recordingId);
+         return void 0 === XV && (XV = SV(VV.partJoiner), this.relays.set(VV.recordingId, XV)), XV
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L597-L616` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L335) · [Before (L597-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L597-L616)

```diff
-       const {
-         camera: jF,
-         translucent: pF
-       } = FF, HF = [jF.position.x, jF.position.y, jF.position.z], oF = FF.translucentSortedFrom;
-       if (null !== oF && Math.hypot(HF[0] - oF[0], HF[1] - oF[1], HF[2] - oF[2]) < xF) return;
-       FF.translucentSortedFrom = HF;
-       const vF = new Float64Array(pF.count),
-         WF = new Uint32Array(pF.count);
-       for (let zF = 0; zF < pF.count; zF++) {
-         const FF = pF.OZ[3 * zF] - HF[0],
-           jF = pF.OZ[3 * zF + 1] - HF[1],
-           oF = pF.OZ[3 * zF + 2] - HF[2];
-         vF[zF] = FF * FF + jF * jF + oF * oF, WF[zF] = zF
-       }
-       WF.sort(((FF, jF) => vF[jF] - vF[FF]));
-       const tF = new Float32Array(3 * pF.count),
- ... (4 more removed lines; see GitHub link above)
+       return 6e4 + Math.ceil(VV / 16384 * 1e3)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L619-L624` → after: `L338-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L338-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L338-L347) · [Before (L619-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L619-L624)

```diff
-     function NF(FF, jF) {
-       const pF = (pF, HF, oF) => new CF.wl(0 === pF ? FF[0] : jF[0], 0 === HF ? FF[1] : jF[1], 0 === oF ? FF[2] : jF[2]),
-         HF = [];
-       for (const oF of [0, 1])
-         for (const FF of [0, 1]) HF.push([pF(0, oF, FF), pF(1, oF, FF)], [pF(oF, 0, FF), pF(oF, 1, FF)], [pF(oF, FF, 0), pF(oF, FF, 1)]);
-       return HF
+     function gV(VV, XV, PV) {
+       const pV = new FormData;
+       let fV = XV.byteLength + IV;
+       for (const [IV, SV] of Object.entries(VV.fields)) pV.append(IV, SV), fV += (0, tV.j)(IV) + (0, tV.j)(SV);
+       return pV.append("file", new Blob([XV], {
+         type: PV
+       })), {
+         form: pV,
+         byteLength: fV
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L627-L628` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L350-L351) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L627-L628)

```diff
-     function Fj(FF) {
-       return [Math.sin(FF.heading) * Math.cos(FF.pitch), -Math.sin(FF.pitch), Math.cos(FF.heading) * Math.cos(FF.pitch)]
+     function jV(VV, XV, PV) {
+       return new fV.b(`Segment ${VV} failed with ${XV}${null===PV?"":` (${PV})`}`, XV, PV)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L632` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L355) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L632)

```diff
-       return [Math.cos(FF), 0, -Math.sin(FF)]
+       if (VV < 200 || VV > 299) throw jV("POST", VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L635-L652` → after: `L358-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L358-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L358-L546) · [Before (L635-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L635-L652)

```diff
-     function pj(FF, jF, pF) {
-       let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
-         heading: dF,
-         pitch: nF
-       };
-       const oF = [FF.max[0] - FF.min[0], FF.max[1] - FF.min[1], FF.max[2] - FF.min[2]],
-         vF = Fj(HF),
-         WF = jj(HF.heading),
-         tF = zj(vF, WF),
-         KF = Math.tan(pF / 2),
-         zF = KF * jF;
-       let CF = 1;
-       for (const qF of [-oF[0] / 2, oF[0] / 2])
-         for (const FF of [-oF[1] / 2, oF[1] / 2])
-           for (const jF of [-oF[2] / 2, oF[2] / 2]) {
-             const pF = [qF, FF, jF],
- ... (2 more removed lines; see GitHub link above)
+     function cV(VV, XV) {
+       if ((VV < 200 || VV > 299) && (!XV || 412 !== VV)) throw jV("PUT", VV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     }
+     async function bV(VV) {
+       var XV, PV;
+       if (VV.ok) return null;
+       let tV;
+       try {
+         tV = await VV.text()
+       } catch (pV) {
+         return console.warn("Session replay couldn't read storage's error answer", pV), null
+       }
+       return null !== (XV = null === (PV = /<Code>([^<]+)<\/Code>/.exec(tV)) || void 0 === PV ? void 0 : PV[1]) && void 0 !== XV ? XV : null
+     }
+     class kV {
+       constructor(VV) {
+ ... (173 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L654-L657` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L548-L549) · [Before (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L654-L657)

```diff
-       return {
-         position: Wj([FF.min[0] + oF[0] / 2, FF.min[1] + oF[1] / 2, FF.min[2] + oF[2] / 2], tj(vF, -CF * BF)),
-         heading: HF.heading,
-         pitch: HF.pitch
+           of this.waiting.values()) PV(VV);
+         this.waiting.clear()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L661-L665` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L559-L560) · [Before (L661-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L661-L665)

```diff
-     function Hj(FF, jF, pF) {
-       const HF = vj(FF),
-         oF = vj(pF),
-         vF = Wj(FF.position, tj(jF, -1)),
-         WF = [0, 1, 2].reduce(((FF, jF) => Wj(FF, tj(oF[jF], Kj(vF, HF[jF])))), [0, 0, 0]);
+     function pV(VV) {
+       const XV = (new TextEncoder).encode(VV);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L667-L669` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L562-L563) · [Before (L667-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L667-L669)

```diff
-         position: Wj(jF, WF),
-         heading: pF.heading,
-         pitch: pF.pitch
+         bytes: (0, tV.e)(XV),
+         inflatedBytes: XV.byteLength
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L673-L674` → after: `L574-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L574-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L574-L577) · [Before (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L673-L674)

```diff
-     function oj(FF) {
-       return tj(Wj(FF.min, FF.max), .5)
+     function fV() {
+       const VV = performance.now(),
+         XV = Date.now();
+       return Math.abs(XV - (VV + pV)) > tV && (pV = XV - VV), VV + pV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L677-L680` → after: `L587-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L587-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L587-L591) · [Before (L677-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L677-L680)

```diff
-     function vj(FF) {
-       const jF = Fj(FF),
-         pF = jj(FF.heading);
-       return [jF, pF, zj(jF, pF)]
+     function fV() {
+       return {
+         segmentUploadUrl: `${pV.clientSideServerUrls.indexUrl}${tV.l}`,
+         manifestUrl: `${pV.clientSideServerUrls.indexUrl}${tV.h}`
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L683-L684` → after: `L602-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L602-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L602-L677) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L683-L684)

```diff
-     function Wj(FF, jF) {
-       return [FF[0] + jF[0], FF[1] + jF[1], FF[2] + jF[2]]
+     function pV(VV) {
+       return (new TextEncoder).encode(VV).byteLength
+     }
+     const fV = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
+       }
+       async fetch(VV, XV, PV, tV) {
+         if (this.inFlightBytes + PV > 49152) return await fetch(VV, XV);
+         this.inFlightBytes += PV, this.countLabel(tV, 1);
+         const pV = () => {
+           this.inFlightBytes -= PV, this.countLabel(tV, -1)
+         };
+         let fV;
+         try {
+           fV = await fetch(VV, {
+ ... (60 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L688` → after: `L691-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L691-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L691-L723) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L688)

```diff
-       return [FF[0] * jF, FF[1] * jF, FF[2] * jF]
+       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pV;
+       const {
+         domSegments: SV,
+         ...gV
+       } = VV.manifest, jV = () => ({
+         ...VV,
+         manifest: {
+           ...gV,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), ZV = (0, tV.j)(JSON.stringify(jV())), cV = [];
+       let bV = {
+           request: jV(),
+ ... (17 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L691-L692` → after: `L726-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L726-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L726-L751) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L691-L692)

```diff
-     function Kj(FF, jF) {
-       return FF[0] * jF[0] + FF[1] * jF[1] + FF[2] * jF[2]
+     function gV(VV) {
+       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pV;
+       return SV(VV, function(VV) {
+         var XV;
+         return [...VV.creatorGrants.map((VV => ({
+           list: "creatorGrants",
+           value: VV
+         }))), ...VV.manifest.games.map((VV => ({
+           list: "games",
+           value: VV
+         }))), ...VV.manifest.videoSegments.map((VV => ({
+           list: "videoSegments",
+           value: VV
+         }))), ...VV.manifest.telemetrySegments.map((VV => ({
+           list: "telemetrySegments",
+           value: VV
+ ... (10 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L695-L696` → after: `L778-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L778-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/298.js#L778-L782) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/298.js#L695-L696)

```diff
-     function zj(FF, jF) {
-       return [FF[1] * jF[2] - FF[2] * jF[1], FF[2] * jF[0] - FF[0] * jF[2], FF[0] * jF[1] - FF[1] * jF[0]]
+     function IV(VV) {
+       return {
+         count: Math.ceil(VV.segmentDurationMs / VV.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * VV.bitrate / 8 * (VV.partDurationMs / 1e3)) + 32768
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (351 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4)

```diff
-   43012: (FF, jF, pF) => {
+   42875: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7)

```diff
-       f: () => RF
+       i: () => Rk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L9-L22` → after: `L9-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9-L143) · [Before (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L9-L22)

```diff
-     var HF = pF(42813),
-       oF = pF(42815),
-       vF = pF(42920),
-       WF = pF(39429),
-       tF = pF(39410),
-       KF = pF(43015),
-       zF = pF(41093),
-       CF = pF(39443),
-       qF = pF(42697),
-       gF = pF(40411),
-       iF = pF(40065),
-       lF = pF(42775),
-       sF = pF(42835);
-     let ZF = (() => {
+     const tV = "0.9.4",
+       pV = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: tV
+       };
+     var fV = pV;
+     const IV = "$early_access_features",
+       SV = "$active_feature_flags",
+       gV = "$feature_flag_details",
+       jV = "$feature_flag_errors",
+       ZV = "$feature_flag_evaluated_at",
+       cV = "$feature_flag_request_id",
+       bV = "$minimal_flag_called_events",
+       kV = "$enabled_feature_flags",
+ ... (119 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L24-L69` → after: `L145-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L145-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L145-L157) · [Before (L24-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L24-L69)

```diff
-       let jF, pF, CF, ZF, yF, JF, RF, DF, hF, bF, OF, YF, XF, QF, mF, IF, MF, TF, LF = KF.d,
-         xF = [],
-         fF = [],
-         aF = [],
-         VF = [],
-         EF = [],
-         dF = [],
-         nF = [],
-         BF = [],
-         AF = [],
-         UF = [],
-         eF = [],
-         GF = [],
-         SF = [],
-         wF = [],
-         cF = [],
- ... (30 more removed lines; see GitHub link above)
+       const PV = [];
+       return null !== (XV = JSON.stringify(VV, (function(VV, XV) {
+         if ("bigint" == typeof XV) return XV.toString();
+         if ("function" != typeof XV && "symbol" != typeof XV) {
+           if (XV instanceof Error) return {
+             name: XV.name,
+             message: XV.message,
+             stack: XV.stack
+           };
+           if (XV && "object" == typeof XV) {
+             for (; PV.length > 0 && PV[PV.length - 1] !== this;) PV.pop();
+             if (PV.includes(XV)) return "[Circular]";
+             PV.push(XV)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L146-L369` → after: `L161-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L161-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L161-L175) · [Before (L146-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L146-L369)

```diff
-         applyVerticalCorrection() {
-           const FF = this.absoluteRotation.toEulerAngles();
-           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -FF.x : FF.x
-         }
-         get globalPosition() {
-           return this._globalPosition
-         }
-         getActiveMeshes() {
-           return this._activeMeshes
-         }
-         isActiveMesh(FF) {
-           return -1 !== this._activeMeshes.indexOf(FF)
-         }
-         isReady() {
-           let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (FF)
- ... (208 more removed lines; see GitHub link above)
+       }))) && void 0 !== XV ? XV : "null"
+     }
+     const wP = Object.prototype,
+       nP = wP.hasOwnProperty,
+       eP = wP.toString,
+       sP = Array.isArray || function(VV) {
+         return "[object Array]" === eP.call(VV)
+       },
+       YP = VV => "function" == typeof VV,
+       UP = VV => VV === Object(VV) && !sP(VV),
+       CP = VV => {
+         if (UP(VV)) {
+           for (const XV in VV)
+             if (nP.call(VV, XV)) return !1;
+           return !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L371-L614` → after: `L177-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L177-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L177-L192) · [Before (L371-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L371-L614)

```diff
-         static GetConstructorFromName(jF, pF, HF) {
-           let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-             vF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-           const WF = KF.d.Construct(jF, pF, HF, {
-             interaxial_distance: oF,
-             isStereoscopicSideBySide: vF
-           });
-           return WF || (() => FF._CreateDefaultParsedCamera(pF, HF))
-         }
-         computeWorldMatrix() {
-           return this.getWorldMatrix()
-         }
-         _calculateHandednessMultiplier() {
-           let FF = this.TE().useRightHandedSystem ? -1 : 1;
-           return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (FF *= -1), FF
-         }
- ... (228 more removed lines; see GitHub link above)
+         return !1
+       },
+       lP = VV => void 0 === VV,
+       EP = VV => "[object String]" == eP.call(VV),
+       OP = VV => EP(VV) && 0 === VV.trim().length,
+       FP = VV => null === VV,
+       KP = VV => lP(VV) || FP(VV),
+       rP = VV => "[object Number]" == eP.call(VV) && VV == VV,
+       WP = VV => rP(VV) && VV > 0,
+       dP = VV => "[object Boolean]" === eP.call(VV),
+       aP = VV => bP(ZP, VV),
+       iP = VV => bP(cP, VV);
+ 
+     function zP(VV) {
+       return null === VV || "object" != typeof VV
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L617-L632` → after: `L195-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L195-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L195-L207) · [Before (L617-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L617-L632)

```diff
-       const pF = FF.type,
-         HF = ZF.GetConstructorFromName(pF, FF.name, jF, FF.interaxial_distance, FF.isStereoscopicSideBySide),
-         oF = sF.b.Parse(HF, FF, jF);
-       if (void 0 !== FF.parentId && (oF._waitingParentId = FF.parentId), void 0 !== FF.parentInstanceIndex && (oF._waitingParentInstanceIndex = FF.parentInstanceIndex), oF.inputs && (oF.inputs.parse(FF), oF._setupInputs()), FF.upVector && (oF.upVector = tF.q.FromArray(FF.upVector … [truncated]
-         const jF = FF.interaxial_distance ? {
-           interaxialDistance: FF.interaxial_distance
-         } : {};
-         oF.setCameraRigMode(FF.cameraRigMode, jF)
-       }
-       if (FF.animations) {
-         for (let jF = 0; jF < FF.animations.length; jF++) {
-           const pF = FF.animations[jF],
-             HF = (0, CF.c)("BABYLON.Animation");
-           HF && oF.animations.push(HF.Parse(pF))
-         }
-         KF.d.ParseAnimationRanges(oF, FF, jF)
+       return {}.toString.call(VV) === `[object ${XV}]`
+     }
+ 
+     function vP(VV) {
+       switch ({}.toString.call(VV)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return BP(VV, Error)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L638-L639` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L211-L212) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L638-L639)

```diff
-     function RF() {
-       JF || (JF = !0, ZF.Parse = yF)
+     function DP(VV) {
+       return "u" > typeof Event && BP(VV, Event)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L641-L679` → after: `L214-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L214-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L214-L219) · [Before (L641-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L641-L679)

```diff
-   },
-   43023: (FF, jF, pF) => {
-     pF.d(jF, {
-       d: () => oF
-     });
-     var HF = pF(39410);
-     class oF {
-       constructor(FF, jF, pF) {
-         this._cameraPosition = jF, this._behavior = pF, this.activeInput = !1, this.speed = 1, this.J_ = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = . … [truncated]
-       }
-       computeCurrentFrameDeltas() {
-         const FF = this._scene.Gl().getDeltaTime(),
-           jF = this._getEffectiveDeltaMs(FF);
-         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
-         this.panDeltaCurrentFrame.OjF(0), this.rotationDeltaCurrentFrame.OjF(0), this.zoomDeltaCurrentFrame = 0;
-         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.FpF(this._calculateCurrentVelocity(this._p … [truncated]
- ... (23 more removed lines; see GitHub link above)
+ 
+     function BP(VV, XV) {
+       try {
+         return VV instanceof XV
+       } catch (VV) {
+         return !1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L681-L682` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L221-L231) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L681-L682)

```diff
-       _getEffectiveDeltaMs(FF) {
-         return FF > 0 ? FF : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+     }
+     const QP = [!0, "true", 1, "1", "yes"],
+       oP = VV => bP(QP, VV),
+       hP = [!1, "false", 0, "0", "no"];
+ 
+     function qP(VV, XV, PV, tV, pV, fV, IV) {
+       try {
+         var SV = VV[fV](IV),
+           gV = SV.value
+       } catch (VV) {
+         return void PV(VV)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L684-L694` → after: `L233-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L233-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L233-L251) · [Before (L684-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L684-L694)

```diff
-       _calculateCurrentVelocity(FF, jF, pF) {
-         let HF = FF;
-         const oF = this._scene.Gl().getDeltaTime(),
-           vF = this._getEffectiveDeltaMs(oF);
-         if (0 === vF) return HF;
-         const WF = this.getFrameIndependentDecay(pF);
-         if (HF *= WF, 0 !== jF || this.activeInput) {
-           const FF = 1 - pF;
-           HF += jF / vF * (FF > 0 ? (1 - WF) / FF : 1)
-         } else Math.abs(HF) < 1e-6 && (HF = 0);
-         return HF
+       SV.done ? XV(gV) : Promise.resolve(gV).then(tV, pV)
+     }
+ 
+     function GP(VV) {
+       return function() {
+         var XV = this,
+           PV = arguments;
+         return new Promise((function(tV, pV) {
+           var fV = VV.apply(XV, PV);
+ 
+           function IV(VV) {
+             qP(fV, tV, pV, IV, SV, "next", VV)
+           }
+ 
+           function SV(VV) {
+             qP(fV, tV, pV, IV, SV, "throw", VV)
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L697-L704` → after: `L254-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L254-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L254-L279) · [Before (L697-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L697-L704)

```diff
-   },
-   43025: (FF, jF, pF) => {
-     pF.d(jF, {
-       c: () => HF
-     });
-     class HF {
-       constructor(FF, jF) {
-         this.inputMap = [], this.handlers = FF, this._createDefaultEntries = jF, this.resetInputMap()
+     const JP = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       NP = new Map,
+       RP = function(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!VV) return !1;
+         const PV = function(VV, XV) {
+             let PV = "";
+             for (let tV = 0; XV.length > tV; tV++) {
+               const VV = XV[tV];
+               PV += VV.length + ":" + VV
+             }
+             return VV.length + ":" + VV + "|" + XV.length + ":" + PV
+           }(VV, XV),
+           tV = NP.get(PV);
+         if (void 0 !== tV) return tV;
+         const pV = VV.toLowerCase(),
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L706-L709` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L281-L283) · [Before (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L706-L709)

```diff
-       resolveInteraction(FF, jF) {
-         for (const pF of this.inputMap)
-           if (pF.source === FF && this._entryMatches(pF, jF)) return pF;
-         return null
+       _applyRefill(VV, XV) {
+         const PV = Math.floor((XV - VV.lastAccess) / this._refillInterval);
+         PV > 0 && (VV.tokens = Math.min(VV.tokens + PV * this._refillRate, this._bucketSize), VV.lastAccess = VV.lastAccess + PV * this._refillInterval)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L711-L712` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L285-L293) · [Before (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L711-L712)

```diff
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
+       consumeRateLimit(VV) {
+         var XV;
+         const PV = Date.now(),
+           tV = String(VV);
+         let pV = this._buckets[tV];
+         return pV ? this._applyRefill(pV, PV) : (pV = {
+           tokens: this._bucketSize,
+           lastAccess: PV
+         }, this._buckets[tV] = pV), 0 === pV.tokens || (pV.tokens--, 0 === pV.tokens && (null === (XV = this._onBucketRateLimited) || void 0 === XV || XV.call(this, VV)), 0 === pV.tokens)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L714-L719` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L295-L296) · [Before (L714-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L714-L719)

```diff
-       getEntry(FF, jF, pF) {
-         const HF = this.inputMap;
-         for (let oF = 0; oF < HF.length; oF++) {
-           const vF = HF[oF];
-           if (vF.source === FF && vF.interaction === jF && this._entryConditionsMatch(vF, pF)) return vF
-         }
+       stop() {
+         this._buckets = {}
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L721-L726` → after: `L298-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L298-L404) · [Before (L721-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L721-L726)

```diff
-       getEntries(FF, jF, pF) {
-         const HF = [],
-           oF = this.inputMap;
-         for (let vF = 0; vF < oF.length; vF++) {
-           const WF = oF[vF];
-           WF.source === FF && WF.interaction === jF && this._entryConditionsMatch(WF, pF) && HF.push(WF)
+     };
+     const yP = "Mobile",
+       xP = "Android",
+       HP = "Tablet",
+       mP = "Android Tablet",
+       Vt = "iPad",
+       Xt = "Apple Watch",
+       Pt = "Safari",
+       tt = "BlackBerry",
+       pt = "Samsung Internet",
+       ft = "Chrome",
+       It = "Chrome iOS",
+       St = "Internet Explorer",
+       gt = "Internet Explorer Mobile",
+       jt = "Opera",
+       Zt = "Microsoft Edge",
+ ... (91 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L728-L757` → after: `L406-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L406-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L406-L483) · [Before (L728-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L728-L757)

```diff
-         return HF
-       }
-       addEntry(FF) {
-         const jF = this._entrySpecificity(FF);
-         let pF = this.inputMap.length;
-         for (let HF = 0; HF < this.inputMap.length; HF++)
-           if (this._entrySpecificity(this.inputMap[HF]) < jF) {
-             pF = HF;
-             break
-           } this.inputMap.splice(pF, 0, FF)
-       }
-       setInteraction(FF, jF, pF) {
-         const HF = this.resolveInteraction(FF, jF);
-         return HF && this._entryCoversAllConditionsOf(HF, jF) ? (HF.interaction = pF, !0) : (this.addEntry({
-           source: FF,
-           ...jF ?? {},
- ... (14 more removed lines; see GitHub link above)
+         return null
+       },
+       yt = [
+         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), VV => [Tt, VV && VV[1] || ""]],
+         [new RegExp(kt, "i"), [kt, ""]],
+         [new RegExp(Lt, "i"), [Lt, ""]],
+         [Jt, [tt, ""]],
+         [new RegExp(et, "i"), (VV, XV) => {
+           if (/Phone/.test(XV) || /WPDesktop/.test(XV)) return [st, ""];
+           if (new RegExp(yP).test(XV) && !/IEMobile\b/.test(XV)) return ["Windows Mobile", ""];
+           const PV = /Windows NT ([0-9.]+)/i.exec(XV);
+           if (PV && PV[1]) {
+             let VV = Nt[PV[1]] || "";
+             return /arm/i.test(XV) && (VV = "RT"), [et, VV]
+           }
+           return [et, ""]
+ ... (62 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L761-L768` → after: `L486-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L486-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L486-L495) · [Before (L761-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L761-L768)

```diff
-       setInteractions(FF, jF, pF) {
-         let HF = 0;
-         const oF = this.inputMap;
-         for (let vF = 0; vF < oF.length; vF++) {
-           const WF = oF[vF];
-           WF.source === FF && this._entryMatches(WF, jF) && (WF.interaction = pF, HF++)
-         }
-         return HF
+       return XV
+     }
+ 
+     function fp(VV, XV) {
+       if (!XV) return VV;
+       let PV = [];
+       try {
+         PV = Object.keys(XV)
+       } catch (VV) {
+         PV = []
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L770-L796` → after: `L497-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L497-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L497-L502) · [Before (L770-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L770-L796)

```diff
-       _entryMatches(FF, jF) {
-         switch (FF.source) {
-           case "pointer":
-             return (void 0 === FF.button || FF.button === jF?.button) && this._matchModifiers(FF.modifiers, jF?.modifiers);
-           case "wheel":
-             return this._matchModifiers(FF.modifiers, jF?.modifiers);
-           case "touch":
-             return void 0 === FF.touchCount || FF.touchCount === jF?.touchCount;
-           case "keyboard":
-             return (void 0 === FF.key || (Array.isArray(FF.key) ? -1 !== FF.key.indexOf(jF?.key ?? -1) : FF.key === jF?.key)) && this._matchModifiers(FF.modifiers, jF?.modifiers)
-         }
-       }
-       _entryConditionsMatch(FF, jF) {
-         if (!jF) return !0;
-         switch (FF.source) {
-           case "pointer":
- ... (11 more removed lines; see GitHub link above)
+       for (const tV of PV) {
+         let PV;
+         try {
+           PV = XV[tV]
+         } catch (VV) {
+           PV = tp
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L799-L801` → after: `L511-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L511-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L511-L533) · [Before (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L799-L801)

```diff
-       _entrySpecificity(FF) {
-         let jF = 0;
-         return "button" in FF && void 0 !== FF.button && jF++, "key" in FF && void 0 !== FF.key && jF++, "touchCount" in FF && void 0 !== FF.touchCount && jF++, "modifiers" in FF && FF.modifiers && jF++, jF
+       return VV
+     }
+     Date, Date;
+     const Ip = 3e5;
+     var Sp = class {
+       record(VV) {
+         if ("too-large" === VV.kind) return;
+         if ("retry-later" !== VV.kind) return void this.reset();
+         if (!VV.retryAfterMs) return;
+         const XV = this.isOpen(),
+           PV = Date.now(),
+           tV = Math.min(VV.retryAfterMs, Ip);
+         if (!XV) return this._installedAt = PV, void(this._until = PV + tV);
+         this._until = Math.max(this._until, Math.min(PV + tV, this._installedAt + Ip))
+       }
+       remainingMs() {
+ ... (7 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L803-L804` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L535-L536) · [Before (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L803-L804)

```diff
-       _matchModifiers(FF, jF) {
-         return !FF || (void 0 === FF.ctrl || FF.ctrl === (jF?.ctrl ?? !1)) && ((void 0 === FF.shift || FF.shift === (jF?.shift ?? !1)) && (void 0 === FF.alt || FF.alt === (jF?.alt ?? !1)))
+       reset() {
+         this._until = 0, this._installedAt = 0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L806-L808` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L538-L539) · [Before (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L806-L808)

```diff
-       _entryModifiersMatch(FF, jF) {
-         if (!jF) return !FF;
-         return void 0 !== jF.ctrl || void 0 !== jF.shift || void 0 !== jF.alt ? (void 0 === jF.ctrl || FF?.ctrl === jF.ctrl) && ((void 0 === jF.shift || FF?.shift === jF.shift) && (void 0 === jF.alt || FF?.alt === jF.alt)) : !FF || void 0 === FF.ctrl && void 0 === FF.shift && voi … [truncated]
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L811-L854` → after: `L548-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L548-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L548-L559) · [Before (L811-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L811-L854)

```diff
-   },
-   43010: (FF, jF, pF) => {
-     pF.d(jF, {
-       d: () => yF,
-       h: () => sF
-     });
-     var HF = pF(42813),
-       oF = pF(42815),
-       vF = pF(43012),
-       WF = pF(39410),
-       tF = pF(39416),
-       KF = pF(43017),
-       zF = pF(43015),
-       CF = pF(43023),
-       qF = pF(43025);
-     class gF extends CF.d {
- ... (28 more removed lines; see GitHub link above)
+ 
+     function Zp(VV, XV) {
+       const PV = new Error(XV);
+       try {
+         Object.defineProperty(PV, "name", {
+           value: VV,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (VV) {}
+       return PV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1070-L1071` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L562-L563) · [Before (L1070-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1070-L1071)

```diff
-     function yF() {
-       ZF || (ZF = !0, zF.d.AddNodeConstructor("TargetCamera", ((FF, jF) => () => new sF(FF, WF.q.Zero(), jF))))
+     function cp(VV) {
+       return VV ? VV.split("#")[0] : VV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1081-L1096` → after: `L566-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L566-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L566-L580) · [Before (L1081-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1081-L1096)

```diff
-     function vF() {
-       oF || (oF = !0, HF.b.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, HF.b.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
-       }, HF.b.prototype.getInputElementClientRect = function() {
-         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
-       }, HF.b.prototype.getAspectRatio = function(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const pF = FF.viewport;
-         return this.getRenderWidth(jF) * pF.width / (this.getRenderHeight(jF) * pF.height)
-       }, HF.b.prototype.getScreenAspectRatio = function() {
-         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
-       }, HF.b.prototype._verifyPointerLock = function() {
-         this._onPointerLockChange?.()
-       })
+     function bp(VV) {
+       try {
+         return VV()
+       } catch (VV) {
+         return
+       }
+     }
+ 
+     function kp(VV, XV) {
+       const PV = setTimeout(VV, XV);
+       return null != PV && PV.unref && (null == PV || PV.unref()), PV
+     }
+ 
+     function Lp(VV, XV, PV) {
+       return Tp.apply(this, arguments)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1124-L1139` → after: `L584-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L584-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L584-L592) · [Before (L1124-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1124-L1139)

```diff
-       oF || (oF = !0, HF.b.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, HF.b.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, HF.b.prototype.createRenderPassId = function(FF) {
-         const jF = ++HF.b._RenderPassIdCounter;
-         return this._renderPassNames[jF] = FF ?? "NONAME", jF
-       }, HF.b.prototype.releaseRenderPassId = function(FF) {
-         this._renderPassNames[FF] = void 0;
-         for (let jF = 0; jF < this.scenes.length; ++jF) {
-           const pF = this.scenes[jF];
-           for (let jF = 0; jF < pF.meshes.length; ++jF) {
-             const HF = pF.meshes[jF];
-             if (HF._releaseRenderPassId(FF), HF.hY)
-               for (let jF = 0; jF < HF.hY.length; ++jF) {
-                 HF.hY[jF]._removeDrawWrapper(FF)
+       return (Tp = GP((function*(VV, XV, PV) {
+         let tV;
+         try {
+           return yield Promise.race([VV, new Promise(((VV, pV) => {
+             tV = kp((() => {
+               try {
+                 null == PV || PV(), VV()
+               } catch (VV) {
+                 pV(VV)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1141` → after: `L594-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L594-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L594-L597) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1141)

```diff
-           }
+             }), XV)
+           }))])
+         } finally {
+           clearTimeout(tV)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1143-L1144` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L599) · [Before (L1143-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1143-L1144)

```diff
-         this._onReleaseRenderPassObservable?.notifyObservers(FF)
-       })
+       }))).apply(this, arguments)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1160-L1167` → after: `L602-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L602-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L602-L680) · [Before (L1160-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1160-L1167)

```diff
-     function vF() {
-       oF || (oF = !0, HF.ThinEngine.prototype.setAlphaMode = function(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this._alphaMode[pF] === FF) {
-           if (!jF) {
-             const jF = 0 === FF;
-             this.depthCullingState.depthMask !== jF && (this.depthCullingState.depthMask = jF)
+     function wp(VV) {
+       return wp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
+         return typeof VV
+       } : function(VV) {
+         return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
+       }, wp(VV)
+     }
+ 
+     function np(VV, XV, PV) {
+       return (XV = function(VV) {
+         var XV = function(VV) {
+           if ("object" != wp(VV) || !VV) return VV;
+           var XV = VV[Symbol.toPrimitive];
+           if (void 0 !== XV) {
+             var PV = XV.call(VV, "string");
+             if ("object" != wp(PV)) return PV;
+ ... (63 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1171-L1173` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L683-L684) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1171-L1173)

```diff
-         const HF = 0 === FF;
-         this._alphaState.setAlphaBlend(!HF, pF), this._alphaState.setAlphaMode(FF, pF), jF || (this.depthCullingState.depthMask = HF), this._alphaMode[pF] = FF
-       })
+       };
+       return tV && IV(fV, tV), PV && IV(pV, PV), lp
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1175-L1191` → after: `L686-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L686-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L686-L706) · [Before (L1175-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1175-L1191)

```diff
-   },
-   42792: (FF, jF, pF) => {
-     var HF = pF(42641),
-       oF = pF(41093),
-       vF = pF(42657),
-       WF = pF(42800),
-       tF = pF(42757);
-     class KF extends WF.e {
-       setDepthStencilTexture(FF) {
-         let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (super.setDepthStencilTexture(FF, jF), !FF) return;
-         const pF = this._engine,
-           HF = this._context,
-           oF = FF._hardwareTexture;
-         if (oF && FF._autoMSAAManagement && this._MSAAFramebuffer) {
-           const jF = pF._currentFramebuffer;
- ... (1 more removed lines; see GitHub link above)
+ 
+     function Op(VV, XV, PV) {
+       return VV && PV ? XV.length === Object.keys(PV).length && XV.every((XV => VV[XV] === PV[XV])) : VV === PV
+     }
+     var Fp = class {
+       constructor(VV, XV) {
+         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = VV, this.stackParser = XV, this.modifiers = PV
+       }
+       buildFromUnknown(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const PV = XV && XV.mechanism || {
+             handled: !0,
+             type: "generic"
+           },
+           tV = this.buildCoercingContext(PV, XV, 0).apply(VV),
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1194-L1195` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L709-L714) · [Before (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1194-L1195)

```diff
-       constructor(FF, jF, pF, HF, oF) {
-         super(FF, jF, pF, HF), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = oF
+       modifyFrames(VV) {
+         var XV = this;
+         return GP((function*() {
+           for (const PV of VV) PV.stacktrace && PV.stacktrace.frames && sP(PV.stacktrace.frames) && (PV.stacktrace.frames = yield XV.applyModifiers(PV.stacktrace.frames));
+           return VV
+         }))()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1197-L1250` → after: `L716-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L716-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L716-L722) · [Before (L1197-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1197-L1250)

```diff
-       _cloneRenderTargetWrapper() {
-         let FF;
-         return this._colorTextureArray && this._depthStencilTextureArray ? (FF = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), FF.texture.isReady = !0) : FF = super._cloneRenderTargetWrapper(), FF
-       }
-       _swapRenderTargetWrapper(FF) {
-         super._swapRenderTargetWrapper(FF), FF._framebuffer = this._framebuffer, FF._depthStencilBuffer = this._depthStencilBuffer, FF._MSAAFramebuffer = this._MSAAFramebuffer, FF._colorTextureArray = this._colorTextureArray, FF._depthStencilTextureArray = this._depthStencilTextu … [truncated]
-       }
-       createDepthStencilTexture() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           vF = arguments.length > 5 ? arguments[5] : void 0;
-         if (this._depthStencilBuffer) {
-           const FF = this._engine,
- ... (38 more removed lines; see GitHub link above)
+       coerceFallback(VV) {
+         var XV;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (XV = VV.syntheticException) || void 0 === XV ? void 0 : XV.stack,
+           synthetic: !0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1254-L1257` → after: `L725-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L725-L735) · [Before (L1254-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1254-L1257)

```diff
-       setTexture(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         super.setTexture(FF, jF, pF), this._bindTextureRenderTarget(FF, jF)
+       parseStacktrace(VV, XV) {
+         var PV;
+         let tV, pV;
+         if (null != VV.cause && (tV = this.parseStacktrace(VV.cause, XV)), "" != VV.stack && null != VV.stack) try {
+           pV = this.applyChunkIds(this.stackParser(VV.stack, VV.synthetic ? XV.skipFirstLines : 0), XV.chunkIdMap)
+         } catch (VV) {}
+         return sp(sp({}, VV), {}, {
+           cause: tV,
+           stack: pV,
+           errors: null === (PV = VV.errors) || void 0 === PV ? void 0 : PV.map((VV => this.parseStacktrace(VV, XV)))
+         })
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1259-L1265` → after: `L737-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L737-L738) · [Before (L1259-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1259-L1265)

```diff
-       setLayerAndFaceIndices(FF, jF) {
-         if (super.setLayerAndFaceIndices(FF, jF), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const pF = this._attachments?.length ?? this.textures.length;
-         for (let HF = 0; HF < pF; HF++) {
-           const FF = this.textures[HF];
-           FF && (FF.is2DArray || FF.is3D ? this._bindTextureRenderTarget(FF, HF, this.layerIndices[HF]) : FF.isCube ? this._bindTextureRenderTarget(FF, HF, this.faceIndices[HF]) : this._bindTextureRenderTarget(FF, HF))
-         }
+       applyChunkIds(VV, XV) {
+         return VV.map((VV => (VV.filename && XV && (VV.chunk_id = XV[VV.filename]), VV)))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1267-L1273` → after: `L740-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L740-L743) · [Before (L1267-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1267-L1273)

```diff
-       setLayerAndFaceIndex() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           jF = arguments.length > 1 ? arguments[1] : void 0,
-           pF = arguments.length > 2 ? arguments[2] : void 0;
-         if (super.setLayerAndFaceIndex(FF, jF, pF), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const HF = this.textures[FF];
-         HF.is2DArray || HF.is3D ? this._bindTextureRenderTarget(this.textures[FF], FF, this.layerIndices[FF]) : HF.isCube && this._bindTextureRenderTarget(this.textures[FF], FF, this.faceIndices[FF])
+       applyCoercers(VV, XV) {
+         for (const PV of this.coercers)
+           if (PV.match(VV)) return PV.coerce(VV, XV);
+         return this.coerceFallback(XV)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1275-L1278` → after: `L745-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L745-L751) · [Before (L1275-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1275-L1278)

```diff
-       resolveMSAATextures() {
-         const FF = this._engine,
-           jF = FF._currentFramebuffer;
-         FF._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), FF._bindUnboundFramebuffer(jF)
+       applyModifiers(VV) {
+         var XV = this;
+         return GP((function*() {
+           let PV = VV;
+           for (const VV of XV.modifiers) PV = yield VV(PV);
+           return PV
+         }))()
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1280-L1404` → after: `L753-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L753-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L753-L785) · [Before (L1280-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1280-L1404)

```diff
-       dispose() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
-         const jF = this._context;
-         FF || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebu … [truncated]
-       }
-     }
-     let zF = !1;
-     zF || (zF = !0, vF.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(FF, jF, pF) {
-       const HF = new KF(FF, jF, pF, this, this._gl);
-       return this._renderTargetWrapperCache.push(HF), HF
-     }, vF.ThinEngine.prototype.createRenderTargetTexture = function(FF, jF) {
-       const pF = this._createHardwareRenderTargetWrapper(!1, !1, FF);
-       let HF, oF, vF = !0,
-         WF = !1,
-         tF = !1,
-         KF = 1;
- ... (109 more removed lines; see GitHub link above)
+       convertToExceptionList(VV, XV) {
+         const PV = [],
+           tV = (VV, pV, fV) => {
+             var IV;
+             const SV = PV.length,
+               gV = void 0 === pV ? sp(sp({
+                 type: "string" == typeof XV.type && XV.type.length > 0 ? XV.type : "generic"
+               }, "boolean" == typeof XV.handled ? {
+                 handled: XV.handled
+               } : void 0 === XV.handled ? {
+                 handled: !0
+               } : {}), {}, {
+                 synthetic: "boolean" == typeof XV.synthetic ? XV.synthetic : VV.synthetic,
+                 exception_id: SV
+               }) : {
+                 type: "chained",
+ ... (17 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1406-L1416` → after: `L787-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L787-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L787-L791) · [Before (L1406-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1406-L1416)

```diff
- 
-       function jF(FF) {
-         return function(jF, pF, HF, oF, vF, tF, KF, zF) {
-           let CF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-             qF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-           const gF = FF ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             iF = FF ? 10 : 11,
-             lF = new WF.d(this, iF);
-           lF.baseWidth = pF, lF.baseHeight = HF, lF.baseDepth = oF, lF.width = pF, lF.height = HF, lF.depth = oF, lF.format = vF, lF.type = qF, lF.generateMipMaps = tF, lF.samplingMode = zF, FF ? lF.is3D = !0 : lF.is2DArray = !0, this._doNotHandleContextLost || (lF._bufferView =  … [truncated]
-           const sF = this._getSamplingParameters(zF, tF);
-           return this._gl.texParameteri(gF, this._gl.TEXTURE_MAG_FILTER, sF.mag), this._gl.texParameteri(gF, this._gl.TEXTURE_MIN_FILTER, sF.min), tF && this._gl.generateMipmap(gF), this._bindTextureDirectly(gF, null), this._internalTexturesCache.push(lF), lF
+       buildParsingContext(VV) {
+         var XV;
+         return {
+           chunkIdMap: Ep(this.stackParser),
+           skipFirstLines: null !== (XV = VV.skipFirstLines) && void 0 !== XV ? XV : 1
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1419-L1429` → after: `L794-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L794-L808) · [Before (L1419-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1419-L1429)

```diff
- 
-       function pF(FF) {
-         return function(jF, pF, HF, oF) {
-           let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-             WF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-           const tF = FF ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             KF = this._getWebGLTextureType(WF),
-             zF = this._getInternalFormat(HF),
-             CF = this._getRGBABufferInternalSizedFormat(WF, HF);
-           this._bindTextureDirectly(tF, jF, !0), this._unpackFlipY(void 0 === oF || !!oF), this._doNotHandleContextLost || (jF._bufferView = pF, jF.format = HF, jF.invertY = oF, jF._compression = vF), jF.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), vF && … [truncated]
-         }
+       getAggregateErrors(VV) {
+         try {
+           if (vP(VV)) {
+             let PV = Object.getPrototypeOf(VV);
+             for (let tV = 0; PV && 100 > tV; tV++) {
+               var XV;
+               const tV = null === (XV = Object.getOwnPropertyDescriptor(PV, "constructor")) || void 0 === XV ? void 0 : XV.value;
+               if ("function" == typeof tV && "AggregateError" === tV.name) {
+                 const XV = VV.errors;
+                 return sP(XV) ? XV : void 0
+               }
+               PV = Object.getPrototypeOf(PV)
+             }
+           }
+         } catch (VV) {}
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1431-L1512` → after: `L810-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L810-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L810-L828) · [Before (L1431-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1431-L1512)

```diff
-       zF || (zF = !0, oF.ThinEngine.prototype.updateRawTexture = function(FF, jF, pF, HF) {
-         let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         if (!FF) return;
-         const tF = this._getRGBABufferInternalSizedFormat(vF, pF, WF),
-           KF = this._getInternalFormat(pF),
-           zF = this._getWebGLTextureType(vF);
-         this._bindTextureDirectly(this._gl.TEXTURE_2D, FF, !0), this._unpackFlipY(void 0 === HF || !!HF), this._doNotHandleContextLost || (FF._bufferView = jF, FF.format = pF, FF.type = vF, FF.invertY = HF, FF._compression = oF), FF.width % 4 !== 0 && this._gl.pixelStorei(this._g … [truncated]
-       }, oF.ThinEngine.prototype.createRawTexture = function(FF, jF, pF, HF, oF, vF, tF) {
-         let KF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-           zF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
-           CF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
-         const qF = new WF.d(this, 3);
-         qF.baseWidth = jF, qF.baseHeight = pF, qF.width = jF, qF.height = pF, qF.format = HF, qF.generateMipMaps = oF, qF.samplingMode = tF, qF.invertY = vF, qF._compression = KF, qF.type = zF, qF._useSRGBBuffer = this._getUseSRGBBuffer(CF, !oF), this._doNotHandleContextLost || ( … [truncated]
-         const gF = this._getSamplingParameters(tF, oF);
- ... (66 more removed lines; see GitHub link above)
+       buildCoercingContext(VV, XV) {
+         var PV = this;
+         let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           pV = 0,
+           fV = 0,
+           IV = !1;
+         const SV = new Set,
+           gV = [],
+           jV = {},
+           ZV = function(VV, XV) {
+             let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             const ZV = cV(XV, tV),
+               bV = ZV.apply;
+             if (ZV.apply = XV => {
+                 gV.push(VV);
+                 try {
+ ... (3 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1515-L1604` → after: `L860-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L860-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L860-L885) · [Before (L1515-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1515-L1604)

```diff
-               this._bindTextureDirectly(iF.TEXTURE_CUBE_MAP, null)
-             } else this.updateRawCubeTexture(lF, WF, oF, vF, gF);
-             lF.isReady = !0, pF?.removePendingData(lF), lF.onLoadedObservable.notifyObservers(lF), lF.onLoadedObservable.clear(), zF && zF()
-           };
-         return this._loadFile(jF, (FF => {
-           ZF(FF).catch((FF => {
-             sF(void 0, FF)
-           }))
-         }), void 0, pF?.offlineProvider, !0, sF), lF
-       }, oF.ThinEngine.prototype.createRawTexture2DArray = jF(!1), oF.ThinEngine.prototype.createRawTexture3D = jF(!0), oF.ThinEngine.prototype.updateRawTexture2DArray = pF(!1), oF.ThinEngine.prototype.updateRawTexture3D = pF(!0))
-     }();
-     var CF = pF(42691);
-     let qF = !1;
-     qF || (qF = !0, oF.ThinEngine.prototype._readTexturePixelsSync = function(FF, jF, pF) {
-       let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
-         oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
- ... (74 more removed lines; see GitHub link above)
+               tV && nV.push(tV)
+             }
+             return sp(sp({}, TV), {}, {
+               errors: nV
+             })
+           },
+           cV = function(PV) {
+             let tV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+             return sp(sp({}, XV), {}, {
+               syntheticException: 0 == PV ? XV.syntheticException : void 0,
+               mechanism: 0 == PV ? VV : {},
+               apply(VV) {
+                 const XV = ZV(VV, PV, tV + 1);
+                 if (!XV) throw jV;
+                 return XV
+               },
+ ... (10 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1606-L1712` → after: `L887-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L887-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L887-L909) · [Before (L1606-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1606-L1712)

```diff
-     });
-     pF(42792);
-     let iF = !1;
-     iF || (iF = !0, oF.ThinEngine.prototype.setDepthStencilTexture = function(FF, jF, pF, HF) {
-       void 0 !== FF && (jF && (this._boundUniforms[FF] = jF), pF && pF.depthStencilTexture ? this._setTexture(FF, pF, !1, !0, HF) : this._setTexture(FF, null, void 0, void 0, HF))
-     });
-     let lF = !1;
-     lF || (lF = !0, oF.ThinEngine.prototype.createRenderTargetCubeTexture = function(FF, jF) {
-       const pF = this._createHardwareRenderTargetWrapper(!1, !0, FF),
-         HF = {
-           generateMipMaps: !0,
-           generateDepthBuffer: !0,
-           generateStencilBuffer: !1,
-           type: 0,
-           samplingMode: 3,
-           format: 5,
- ... (91 more removed lines; see GitHub link above)
+     };
+     const Kp = /^([a-z][a-z0-9.+-]+):/i,
+       rp = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
+ 
+     function Wp(VV) {
+       if (!VV || "<anonymous>" === VV) return !1;
+       const XV = Kp.exec(VV);
+       return !XV || rp.includes(XV[1].toLowerCase())
+     }
+ 
+     function dp(VV, XV, PV, tV, pV) {
+       const fV = {
+         platform: VV,
+         filename: XV,
+         function: "<anonymous>" === PV ? "?" : PV,
+         in_app: Wp(XV)
+ ... (7 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1714-L1718` → after: `L911-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L911-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L911-L928) · [Before (L1714-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1714-L1718)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(hF.b.prototype, "loadingUIText", {
-       set: function(FF) {
-         this.loadingScreen.loadingUIText = FF
+       ip = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
+       zp = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
+       vp = /\((\S*)(?::(\d+))(?::(\d+))\)/,
+       Dp = (VV, XV) => {
+         const PV = ip.exec(VV);
+         if (PV) {
+           const [, VV, tV, pV] = PV;
+           return dp(XV, VV, "?", +tV, +pV)
+         }
+         const tV = zp.exec(VV);
+         if (tV) {
+           if (tV[2] && 0 === tV[2].indexOf("eval")) {
+             const VV = vp.exec(tV[2]);
+             VV && (tV[2] = VV[1], tV[3] = VV[2], tV[4] = VV[3])
+           }
+           const [VV, PV] = ap(tV[1] || "?", tV[2]);
+ ... (2 more added lines; see GitHub link above)
```
