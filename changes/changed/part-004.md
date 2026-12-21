# Changed — Bundle Modifications Report (Part 004 / 077)

- **Updated at**: `2026-12-22T00:54 JST`
- **Part**: `4 / 77` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/129.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/129.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/129.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/129.js#L2)

```diff
- export const ids = [129];
+ export const ids = [126, 128, 129];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L4-L5` → after: `L4-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L4-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/129.js#L4-L299) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/129.js#L4-L5)

```diff
-   43830: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
+   38398: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       countDecodesAs: () => IE,
+       decodedAudio: () => cE
+     });
+     var uE = XE(6021),
+       OE = XE(7917);
+     const pE = OE.Howler,
+       lE = new Map;
+     let UE = 0;
+     const DE = {
+         song: 0,
+         sound: 0
+       },
+       qE = new WeakMap,
+       CE = new WeakSet;
+ ... (280 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L7-L54` → after: `L301-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L301-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/129.js#L301-L340) · [Before (L7-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/129.js#L7-L54)

```diff
-       h: () => Ye
-     });
-     var Me = Ne(29);
-     let qe = !1;
- 
-     function ye() {
-       return qe
-     }
- 
-     function Ye(ee) {
-       qe !== ee && (qe = ee, Me.l.Dx("replayViewer|videoExportChanged"))
-     }
-   },
-   39132: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => te,
- ... (32 more removed lines; see GitHub link above)
+       f: () => ME
+     });
+     var uE = XE(25),
+       OE = XE(1284),
+       pE = XE(5845),
+       lE = XE(33),
+       UE = XE(962);
+ 
+     function DE(EE, mE, XE) {
+       const uE = XE => {
+           (0, OE.b)(mE(), (() => {
+             "inGame" === mE() ? EE.whenSettled(XE) : XE()
+           }))
+         },
+         pE = lE.n.subscribe("appManagerUpdated|gameState", (mE => {
+           if ("inGame" !== mE)
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L56-L60` → after: `L342-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L342-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/129.js#L342-L351) · [Before (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/129.js#L56-L60)

```diff
-         Ye = !1
-       }
-     }
-   },
-   41760: (ee, Pe, Ne) => {
+       }
+     }
+     const qE = () => uE.e.get("gameState"),
+       CE = DE(pE.j, qE, UE.g),
+       IE = DE(pE.l, qE, UE.g),
+       cE = CE.wait,
+       LE = IE.wait,
+       ME = IE.settledIdle
+   },
+   38446: (EE, mE, XE) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L64-L70` → after: `L355-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L355-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/129.js#L355-L425) · [Before (L64-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/129.js#L64-L70)

```diff
-       j: () => Le,
-       n: () => xe
-     });
-     var Me = Ne(459),
-       qe = Ne(1133),
-       ye = Ne(1238),
-       Ye = Ne(37);
+       i: () => lE
+     });
+     const uE = 4;
+     let OE = null;
+ 
+     function pE(EE) {
+       return OE = EE, () => {
+         OE === EE && (OE = null)
+       }
+     }
+ 
+     function lE() {
+       return null !== OE
+     }
+ 
+     function UE(EE, mE, XE, pE) {
+ ... (55 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L72-L74` → after: `L427-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L427-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/129.js#L427-L436) · [Before (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/129.js#L72-L74)

```diff
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
+         underground: {
+           hz: 450,
+           dry: .45,
+           wet: .7
+         },
+         cabin: {
+           hz: 900,
+           dry: .7,
+           wet: 0
+         }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L76-L90` → after: `L438-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L438-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/129.js#L438-L467) · [Before (L76-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/129.js#L76-L90)

```diff
-       le = "playSessionGameNameWithVariation",
-       se = "wasMatchmakePlayer";
- 
-     function Qe() {
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n;
-       (0, ye.g)(ee, te)
-     }
- 
-     function xe() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n).setItem(se, !0)
-     }
- 
-     function Re() {
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n;
-       return (0, ye.b)(ee, te)
+       lE = 2.2,
+       UE = new Map,
+       DE = new WeakMap;
+ 
+     function qE(EE, mE, XE) {
+       var OE;
+       const pE = EE,
+         lE = pE._webAudio ? null === (OE = pE._soundById(mE)) || void 0 === OE ? void 0 : OE._node : void 0,
+         {
+           ctx: UE,
+           masterGain: qE
+         } = uE.howlerOutput;
+       if (!lE || !UE || !qE) return;
+       const CE = DE.get(lE);
+       if ((null === CE || void 0 === CE ? void 0 : CE.id) === mE && CE.muffle === XE) return;
+       if (CE && IE(lE, CE), null === XE) return;
+ ... (14 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L94-L101` → after: `L471-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L471-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/129.js#L471-L512) · [Before (L94-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/129.js#L94-L101)

```diff
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye.n;
-       const Ne = (0, ye.b)(Pe, te),
-         Qe = function(ee) {
-           const Pe = ee.getItem(le);
-           return "string" !== typeof Pe ? null : Pe
-         }(Pe),
-         xe = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n).getItem(se)
+       (0, uE.whenAudioOutput)((() => {
+         (0, OE.g)((() => {
+           const {
+             ctx: mE,
+             masterGain: XE
+           } = uE.howlerOutput;
+           mE && XE && cE(mE, XE, EE)
+         }))
+       }))
+     }
+ 
+     function IE(EE, mE) {
+       let {
+         howl: XE,
+         id: uE,
+         restore: OE,
+ ... (26 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L103-L116` → after: `L514-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L514-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/129.js#L514-L564) · [Before (L103-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/129.js#L103-L116)

```diff
-       let Re;
-       return Re = null !== Ne && null !== Qe && (0, ye.d)(Pe, te) && function(ee, Pe, Ne) {
-           const qe = (0, Me.Qb)(ee),
-             ye = (0, Me.Qb)(Pe),
-             Ye = (0, Me.Jb)(ee),
-             te = (0, Me.Jb)(Pe);
-           return !(qe !== ye || !Ne) || qe === ye && Ye === te
-         }(Qe, ee, xe) ? Ne : (0, qe.d)(), (0, ye.k)(Pe, te, Re), Pe.setItem(le, ee),
-         function() {
-           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n).removeItem(se)
-         }(Pe), Re
-     }
-   },
-   43924: (ee, Pe, Ne) => {
+         const uE = EE.createGain();
+         uE.gain.value = qE, CE.connect(XE).connect(uE).connect(mE)
+       }
+       return UE.set(XE, CE), CE
+     }
+   },
+   38407: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE,
+       f: () => OE,
+       j: () => uE
+     });
+ 
+     function uE(EE) {
+       return EE.replace(/[_\-\s]*\d+$/, "") || EE
+     }
+ ... (35 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L119-L125` → after: `L567-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L567-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/129.js#L567-L584) · [Before (L119-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/129.js#L119-L125)

```diff
-       f: () => te,
-       h: () => Qe,
-       i: () => Ye,
-       j: () => le,
-       k: () => xe
-     });
-     var Me = Ne(5858);
+       e: () => PE,
+       g: () => AE
+     });
+     var uE = XE(1726),
+       OE = XE(7917);
+     const pE = {
+         water: {
+           hz: 1600,
+           q: 1
+         },
+         lava: {
+           hz: 650,
+           q: .7
+         }
+       },
+       lE = .08,
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L127` → after: `L586-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L586-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/129.js#L586-L638) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/129.js#L127)

```diff
-       ye = null;
+       CE = !1,
+       IE = null,
+       cE = null,
+       LE = !1,
+       ME = !1;
+ 
+     function eE(EE) {
+       return Math.min(2e4, EE.sampleRate / 2)
+     }
+ 
+     function AE(EE) {
+       LE = EE, oE()
+     }
+ 
+     function PE(EE) {
+       EE !== ME && (0, uE.k)("audio") && (0, uE.f)("audio", "lava: muffle " + (EE ? "on" : "off")), ME = EE, oE()
+ ... (37 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L130-L213` → after: `L641-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L641-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/129.js#L641-L725) · [Before (L130-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/129.js#L130-L213)

```diff
-       return qe = ee, ye = null, le(Pe), () => {
-         qe === ee && (qe = null, ye = null)
-       }
-     }
- 
-     function te() {
-       return null === ye ? null : {
-         ...ye
-       }
-     }
- 
-     function le(ee) {
-       var Pe;
-       null !== (Pe = qe) && void 0 !== Pe && Pe(ee) && (ye = {
-         ...ee
-       })
- ... (68 more removed lines; see GitHub link above)
+       try {
+         EE.disconnect(mE)
+       } catch {}
+     }(0, OE.whenAudioOutput)((function() {
+       (LE || ME) && oE()
+     }))
+   },
+   38456: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => pE,
+       d: () => uE
+     });
+     class uE {
+       constructor(EE) {
+         this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = EE
+       }
+ ... (69 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L216-L276` → after: `L728-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/129.js#L728-L729) · [Before (L216-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/129.js#L216-L276)

```diff
-     let Me = null;
- 
-     function qe(ee, Pe) {
-       Me = {
-         conn: ee,
-         reason: Pe
-       }
-     }
- 
-     function ye(ee) {
-       var Pe;
-       const Ne = (null === (Pe = Me) || void 0 === Pe ? void 0 : Pe.conn) === ee ? Me.reason : null;
-       return Me = null, Ne
-     }
-   },
-   41280: (ee, Pe, Ne) => {
- ... (45 more removed lines; see GitHub link above)
+     const uE = 15,
+       OE = 3
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/130.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/130.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [130];
+ export const ids = [126, 130];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/130.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/130.js#L4-L6)

```diff
-   9672: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => le
+   41663: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       recoverAudio: () => UE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8-L134` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/130.js#L8-L11) · [Before (L8-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/130.js#L8-L134)

```diff
-     Ne(9676);
-     var Me = Ne(1535),
-       qe = Ne(2345),
-       ye = Ne(1411);
-     const Ye = "help@bloxd.io";
- 
-     function te(ee, Pe, Ne) {
-       return "deletionPending" === Ne.reason ? ee("creatorMonetise:heldDeletionPending") : null === Ne.until ? ee("creatorMonetise:heldBanned") : ee("creatorMonetise:heldBannedUntil", {
-         date: (0, Me.g)(Pe, "creatorMonetise:heldBannedUntil", Ne.until, {
-           dateStyle: "medium"
-         })
-       })
-     }
- 
-     function le(ee) {
-       let {
- ... (111 more removed lines; see GitHub link above)
+     var uE = XE(1190),
+       OE = XE(7917),
+       pE = XE(7228);
+     let lE = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L138-L140` → after: `L15-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L15-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/130.js#L15-L154) · [Before (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/130.js#L138-L140)

```diff
-       let {
-         listing: Ne,
-         sku: Me
+       const XE = OE.howlerOutput.ctx;
+       if (!XE) return;
+       if (null === (mE = lE) || void 0 === mE || mE.abort(), lE = null, "hidden" !== document.visibilityState && ("running" === XE.state ? (0, OE.howlerResumed)() : (0, OE.resumeHowler)(), EE()), "running" === XE.state) return;
+       const UE = new AbortController;
+       lE = UE;
+       const DE = EE => {
+         "running" !== XE.state ? (0, uE.b)(EE.timeStamp, OE.resumeHowler) : UE.abort()
+       };
+       for (const uE of pE.d) document.addEventListener(uE, DE, {
+         capture: !0,
+         signal: UE.signal
+       });
+       XE.addEventListener("statechange", (() => {
+         "running" === XE.state && UE.abort()
+       }), {
+         signal: UE.signal
+ ... (124 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L142-L238` → after: `L156-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L156-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/130.js#L156-L196) · [Before (L142-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/130.js#L142-L238)

```diff
-       const {
-         t: qe
-       } = (0, te.D)();
-       return (0, Xe.jsxs)("div", {
-         className: "CreatorProductRowText",
-         children: [(0, Xe.jsx)("div", {
-           className: "CreatorProductRowName",
-           children: null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.name) && void 0 !== Pe ? Pe : Me
-         }), null !== Ne && "" !== Ne.description && (0, Xe.jsx)("div", {
-           className: "CreatorProductRowDescription",
-           children: Ne.description
-         }), (0, Xe.jsx)("div", {
-           className: "CreatorProductRowSku",
-           children: qe("creatorMonetise:skuShort", {
-             sku: Me
-           })
- ... (81 more removed lines; see GitHub link above)
+       return EE && mE ? {
+         ctx: EE,
+         destination: mE,
+         holdAwake: EE => {
+           var mE, XE;
+           (oE += EE ? 1 : -1, EE) ? null === (mE = UE._autoResume) || void 0 === mE || mE.call(UE): null === (XE = UE._autoSuspend) || void 0 === XE || XE.call(UE)
+         },
+         sleep: () => {
+           var mE;
+           if (oE > 0 || "suspending" === UE.state || "running" !== EE.state) return;
+           yE(), null === (mE = UE._autoSuspend) || void 0 === mE || mE.call(UE);
+           const XE = UE._suspendTimer;
+           if (null === XE || void 0 === XE) return;
+           clearTimeout(XE), UE._suspendTimer = null, UE.state = "suspending";
+           const uE = () => {
+             var EE, mE;
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L240-L292` → after: `L198-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L198-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/130.js#L198-L208) · [Before (L240-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/130.js#L240-L292)

```diff
-       let {
-         product: Ne,
-         assets: Me,
-         isDeveloper: ye,
-         onEdit: xe,
-         onProduct: Re,
-         inReviewQueue: ue = !1
-       } = ee;
-       const {
-         t: He
-       } = (0, te.D)(), Fe = null !== (Pe = Ne.live) && void 0 !== Pe ? Pe : Ne.draft;
-       return (0, Xe.jsxs)(se.e, {
-         level: 2,
-         surface: "card",
-         as: "li",
-         className: qe()("CreatorProductRow", {
- ... (37 more removed lines; see GitHub link above)
+       UE.state = "running";
+       for (const mE of UE._howls) mE._emit("resume");
+       null === (EE = UE._autoSuspend) || void 0 === EE || EE.call(UE)
+     }
+ 
+     function jE() {
+       var EE;
+       (UE.volume(), UE.ctx && UE.autoUnlock) && (null === (EE = UE._unlockAudio) || void 0 === EE || EE.call(UE))
+     }
+     JE && (UE._autoSuspend = () => oE > 0 ? OE.Howler : JE()), Promise.all([XE.e(249), XE.e(248)]).then((() => XE(13247))).catch((EE => {
+       console.error("Button click sound failed to load", EE)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L294-L1175` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/130.js#L210) · [Before (L294-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/130.js#L294-L1175)

```diff
-   },
-   9956: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => se,
-       d: () => Qe
-     });
-     var Me = Ne(1535),
-       qe = Ne(1838),
-       ye = Ne(1974),
-       Ye = Ne(1458),
-       te = Ne(9963),
-       le = Ne(1411);
- 
-     function se(ee) {
-       let {
-         product: Pe,
- ... (866 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/131.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/131.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [131, 728];
+ export const ids = [131];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L4-L15966` → after: `L5-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L5-L9) · [Before (L4-L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L4-L15966)

```diff
-   55380: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Le,
-       g: () => Re,
-       k: () => xe,
-       o: () => se,
-       p: () => Ye,
-       s: () => Qe,
-       t: () => te
-     });
-     var Me = Ne(64),
-       qe = Ne(55342),
-       ye = Ne(55356);
-     const Ye = new class {
-       constructor() {
-         this.status = null, this.listeners = new Set, this.statusRequest = new qe.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (ee => {
- ... (15947 more removed lines; see GitHub link above)
+   7919: (EE, mE, XE) => {
+     var uE;
+     ! function() {
+       var OE = function() {
+         this.init()
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L15968-L16056` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L11-L27) · [Before (L15968-L16056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L15968-L16056)

```diff
-     let te = ye.q.filter((ee => qe[ee.name]));
-     for (const le of ["remember", "plan"]) te.filter((ee => !(0, ye.i)(ee.name))).length > Ye && (te = te.filter((ee => ee.name !== le)));
-     return te
-   }
-   const Qe = {
-     worldCode: new Set(["write_file", "edit_file", "replace_function", "use_prefab", "edit_code_in_place", "export_game", "ask_creator", "plan", "remember", "view_file", "view_chunk", "view_game_state", "get_docs", "find_names", "view_prefab", "view_errors"]),
-     codeBlock: new Set(["write_file", "edit_file", "replace_function", "add_world_code", "edit_code_in_place", "switch_to_world_code", "ask_creator", "view_world_code", "view_chunk", "view_game_state", "get_docs", "find_names", "view_errors"])
-   };
- 
-   function xe(ee) {
-     const Pe = Qe[ee ? "codeBlock" : "worldCode"];
-     return ye.q.filter((ee => Pe.has(ee.name)))
-   }
- 
-   function Re(ee, Pe, Ne) {
-     return Me.l[ee].formatCall(Pe, Ne)
- ... (73 more removed lines; see GitHub link above)
+       OE.prototype = {
+         init: function() {
+           var EE = this || pE;
+           return EE._counter = 1e3, EE._html5AudioPool = [], EE.html5PoolSize = 10, EE._codecs = {}, EE._howls = [], EE._muted = !1, EE._volume = 1, EE._canPlayEvent = "canplaythrough", EE._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, E … [truncated]
+         },
+         volume: function(EE) {
+           var mE = this || pE;
+           if (EE = parseFloat(EE), mE.ctx || LE(), "undefined" !== typeof EE && EE >= 0 && EE <= 1) {
+             if (mE._volume = EE, mE._muted) return mE;
+             mE.usingWebAudio && mE.masterGain.gain.setValueAtTime(EE, pE.ctx.currentTime);
+             for (var XE = 0; XE < mE._howls.length; XE++)
+               if (!mE._howls[XE]._webAudio)
+                 for (var uE = mE._howls[XE]._getSoundIds(), OE = 0; OE < uE.length; OE++) {
+                   var lE = mE._howls[XE]._soundById(uE[OE]);
+                   lE && lE._node && (lE._node.volume = lE._volume * EE)
+                 }
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L16059-L16086` → after: `L31-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L31-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L31-L40) · [Before (L16059-L16086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L16059-L16086)

```diff
-         required: ["path", "content"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "edit_file",
-       title: "Change part of a file",
-       description: "Changes one part of a file: the lines in search become the lines in replace",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
- ... (12 more removed lines; see GitHub link above)
+         mute: function(EE) {
+           var mE = this || pE;
+           mE.ctx || LE(), mE._muted = EE, mE.usingWebAudio && mE.masterGain.gain.setValueAtTime(EE ? 0 : mE._volume, pE.ctx.currentTime);
+           for (var XE = 0; XE < mE._howls.length; XE++)
+             if (!mE._howls[XE]._webAudio)
+               for (var uE = mE._howls[XE]._getSoundIds(), OE = 0; OE < uE.length; OE++) {
+                 var lE = mE._howls[XE]._soundById(uE[OE]);
+                 lE && lE._node && (lE._node.muted = !!EE || lE._muted)
+               }
+           return mE
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L16088-L16115` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L42-L44) · [Before (L16088-L16115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L16088-L16115)

```diff
-         required: ["path", "search", "replace"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !1,
-         openWorldHint: !1
-       }
-     }, {
-       name: "replace_function",
-       title: "Replace a function",
-       description: "Replaces one whole function or callback, found by its name, with new code; adds it at the end when the file has none by that name",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
- ... (12 more removed lines; see GitHub link above)
+         stop: function() {
+           for (var EE = this || pE, mE = 0; mE < EE._howls.length; mE++) EE._howls[mE].stop();
+           return EE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L16117-L16144` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L46-L48) · [Before (L16117-L16144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L16117-L16144)

```diff
-         required: ["path", "name", "code"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "insert_code",
-       title: "Add new code",
-       description: "Adds new code to a file without changing any code already there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
- ... (12 more removed lines; see GitHub link above)
+         unload: function() {
+           for (var EE = this || pE, mE = EE._howls.length - 1; mE >= 0; mE--) EE._howls[mE].unload();
+           return EE.usingWebAudio && EE.ctx && "undefined" !== typeof EE.ctx.close && (EE.ctx.close(), EE.ctx = null, LE()), EE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L16146-L16173` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L50-L51) · [Before (L16146-L16173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L16146-L16173)

```diff
-         required: ["path", "after", "code"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !1,
-         openWorldHint: !1
-       }
-     }, {
-       name: "use_prefab",
-       title: "Use a ready-made game",
-       description: "Puts a prefab (ready-made, tested code for a game or a feature) into a file, with its settings filled in. The code goes in by itself and fits around the code already there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
- ... (12 more removed lines; see GitHub link above)
+         codecs: function(EE) {
+           return (this || pE)._codecs[EE.replace(/^x-/, "")]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L16175-L16193` → after: `L53-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L53-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L53-L64) · [Before (L16175-L16193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L16175-L16193)

```diff
-         required: ["name"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "add_world_code",
-       title: "Add to World Code",
-       description: "For a code block: the part of the request that needs World Code, which the creator adds there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           code: {
- ... (3 more removed lines; see GitHub link above)
+         _setup: function() {
+           var EE = this || pE;
+           if (EE.state = EE.ctx && EE.ctx.state || "suspended", EE._autoSuspend(), !EE.usingWebAudio)
+             if ("undefined" !== typeof Audio) try {
+               "undefined" === typeof(new Audio).oncanplaythrough && (EE._canPlayEvent = "canplay")
+             } catch (mE) {
+               EE.noAudio = !0
+             } else EE.noAudio = !0;
+           try {
+             (new Audio).muted && (EE.noAudio = !0)
+           } catch (mE) {}
+           return EE.noAudio || EE._setupCodecs(), EE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L16195-L16217` → after: `L66-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L66-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L66-L155) · [Before (L16195-L16217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L16195-L16217)

```diff
-         required: ["code"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "edit_code_in_place",
-       title: "Change my code now",
-       description: "Changes one part of the code open in the editor straight away, as the Apply button does: the lines in search become the lines in replace",
-       inputSchema: {
-         type: "object",
-         properties: {
-           why: Ye,
- ... (7 more removed lines; see GitHub link above)
+         _setupCodecs: function() {
+           var EE = this || pE,
+             mE = null;
+           try {
+             mE = "undefined" !== typeof Audio ? new Audio : null
+           } catch (CE) {
+             return EE
+           }
+           if (!mE || "function" !== typeof mE.canPlayType) return EE;
+           var XE = mE.canPlayType("audio/mpeg;").replace(/^no$/, ""),
+             uE = EE._navigator ? EE._navigator.userAgent : "",
+             OE = uE.match(/OPR\/([0-6].)/g),
+             lE = OE && parseInt(OE[0].split("/")[1], 10) < 33,
+             UE = -1 !== uE.indexOf("Safari") && -1 === uE.indexOf("Chrome"),
+             DE = uE.match(/Version\/(.*?) /),
+             qE = UE && DE && parseInt(DE[1], 10) < 15;
+ ... (74 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L16220-L16255` → after: `L158-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L158-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L158-L231) · [Before (L16220-L16255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L16220-L16255)

```diff
-         required: ["search", "replace"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !1,
-         openWorldHint: !1
-       },
-       _meta: {
-         appliesAtOnce: !0
-       }
-     }, {
-       name: "export_game",
-       title: "Save my game",
-       description: "Saves the world and its code as the creator's custom game, as the Code Editor's Export button does. Only this call saves: an answer that says it saved without it saves nothing",
-       inputSchema: {
- ... (20 more removed lines; see GitHub link above)
+         _autoResume: function() {
+           var EE = this;
+           if (EE.ctx && "undefined" !== typeof EE.ctx.resume && pE.usingWebAudio) return "running" === EE.state && "interrupted" !== EE.ctx.state && EE._suspendTimer ? (clearTimeout(EE._suspendTimer), EE._suspendTimer = null) : "suspended" === EE.state || "running" === EE.state & … [truncated]
+             EE.state = "running";
+             for (var mE = 0; mE < EE._howls.length; mE++) EE._howls[mE]._emit("resume")
+           })), EE._suspendTimer && (clearTimeout(EE._suspendTimer), EE._suspendTimer = null)) : "suspending" === EE.state && (EE._resumeAfterSuspend = !0), EE
+         }
+       };
+       var pE = new OE,
+         lE = function(EE) {
+           EE.src && 0 !== EE.src.length ? this.init(EE) : console.error("An array of source files must be passed with any new Howl.")
+         };
+       lE.prototype = {
+         init: function(EE) {
+           var mE = this;
+           return pE.ctx || LE(), mE._autoplay = EE.autoplay || !1, mE._format = "string" !== typeof EE.format ? EE.format : [EE.format], mE._html5 = EE.html5 || !1, mE._muted = EE.mute || !1, mE._loop = EE.loop || !1, mE._pool = EE.pool || 5, mE._preload = "boolean" !== typeof EE … [truncated]
+ ... (58 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L16258-L16283` → after: `L234-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L234-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L234-L307) · [Before (L16258-L16283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L16258-L16283)

```diff
-         required: []
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "ask_creator",
-       title: "Ask you a question",
-       description: "Asks the creator one multiple-choice question instead of changing code, only when the request is too unclear to build anything sensible. Never asks for personal details",
-       inputSchema: {
-         type: "object",
-         properties: {
-           question: {
- ... (10 more removed lines; see GitHub link above)
+         play: function(EE, mE) {
+           var XE = this,
+             uE = null;
+           if ("number" === typeof EE) uE = EE, EE = null;
+           else {
+             if ("string" === typeof EE && "loaded" === XE._state && !XE._sprite[EE]) return null;
+             if ("undefined" === typeof EE && (EE = "__default", !XE._playLock)) {
+               for (var OE = 0, lE = 0; lE < XE._sounds.length; lE++) XE._sounds[lE].fI && !XE._sounds[lE]._ended && (OE++, uE = XE._sounds[lE]._id);
+               1 === OE ? EE = null : uE = null
+             }
+           }
+           var UE = uE ? XE._soundById(uE) : XE._inactiveSound();
+           if (!UE) return null;
+           if (uE && !EE && (EE = UE._sprite || "__default"), "loaded" !== XE._state) {
+             UE._sprite = EE, UE._ended = !1;
+             var DE = UE._id;
+ ... (58 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L16286-L16303` → after: `L311-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L311-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L311-L327) · [Before (L16286-L16303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L16286-L16303)

```diff
-         required: ["question", "choices"]
-       },
-       annotations: {
-         readOnlyHint: !0,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "plan",
-       title: "Plan a big request in steps",
-       description: "Splits a big request into 2 to 5 small steps instead of building it all at once. The creator builds and tries them one at a time. Writes no code: never in the same answer as a change",
-       inputSchema: {
-         type: "object",
-         properties: {
-           steps: {
- ... (2 more removed lines; see GitHub link above)
+         pause: function(EE) {
+           var mE = this;
+           if ("loaded" !== mE._state || mE._playLock) return mE._queue.push({
+             event: "pause",
+             action: function() {
+               mE.pause(EE)
+             }
+           }), mE;
+           for (var XE = mE._getSoundIds(EE), uE = 0; uE < XE.length; uE++) {
+             mE._clearTimer(XE[uE]);
+             var OE = mE._soundById(XE[uE]);
+             if (OE && !OE.fI && (OE._seek = mE.seek(XE[uE]), OE._rateSeek = 0, OE.fI = !0, mE._stopFade(XE[uE]), OE._node))
+               if (mE._webAudio) {
+                 if (!OE._node.bufferSource) continue;
+                 "undefined" === typeof OE._node.bufferSource.stop ? OE._node.bufferSource.noteOff(0) : OE._node.bufferSource.stop(0), mE._cleanBuffer(OE._node)
+               } else isNaN(OE._node.duration) && OE._node.duration !== 1 / 0 || OE._node.pause();
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L16306-L16323` → after: `L331-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L331-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L331-L342) · [Before (L16306-L16323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L16306-L16323)

```diff
-         required: ["steps"]
-       },
-       annotations: {
-         readOnlyHint: !0,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "remember",
-       title: "Remember something about your game",
-       description: "Suggests one short note about the creator's game (its idea, rules, or names in it) to keep in AI notes, which goes with every later request. The creator says yes or no before it is kept. Never personal details",
-       inputSchema: {
-         type: "object",
-         properties: {
-           note: {
- ... (2 more removed lines; see GitHub link above)
+         stop: function(EE, mE) {
+           var XE = this;
+           if ("loaded" !== XE._state || XE._playLock) return XE._queue.push({
+             event: "stop",
+             action: function() {
+               XE.stop(EE)
+             }
+           }), XE;
+           for (var uE = XE._getSoundIds(EE), OE = 0; OE < uE.length; OE++) {
+             XE._clearTimer(uE[OE]);
+             var pE = XE._soundById(uE[OE]);
+             pE && (pE._seek = pE._start || 0, pE._rateSeek = 0, pE.fI = !0, pE._ended = !0, XE._stopFade(uE[OE]), pE._node && (XE._webAudio ? pE._node.bufferSource && ("undefined" === typeof pE._node.bufferSource.stop ? pE._node.bufferSource.noteOff(0) : pE._node.bufferSource.sto … [truncated]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L16326-L16343` → after: `L346-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L346-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L346-L356) · [Before (L16326-L16343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L16326-L16343)

```diff
-         required: ["note"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "view_file",
-       title: "Look at a file",
-       description: "Shows the whole code of one of the creator's files, from the list of their files. Look at a file before changing it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
- ... (2 more removed lines; see GitHub link above)
+         mute: function(EE, mE) {
+           var XE = this;
+           if ("loaded" !== XE._state || XE._playLock) return XE._queue.push({
+             event: "mute",
+             action: function() {
+               XE.mute(EE, mE)
+             }
+           }), XE;
+           if ("undefined" === typeof mE) {
+             if ("boolean" !== typeof EE) return XE._muted;
+             XE._muted = EE
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L16346-L16374` → after: `L364-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L364-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L364-L397) · [Before (L16346-L16374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L16346-L16374)

```diff
-         required: ["path"]
-       },
-       annotations: te,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_world_code",
-       title: "Look at World Code",
-       description: "For a code block: shows every World Code file, so the answer can change World Code itself",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: te,
- ... (13 more removed lines; see GitHub link above)
+         volume: function() {
+           var EE, mE, XE, uE = this,
+             OE = arguments;
+           if (0 === OE.length) return uE._volume;
+           if (1 === OE.length || 2 === OE.length && "undefined" === typeof OE[1] ? uE._getSoundIds().indexOf(OE[0]) >= 0 ? mE = parseInt(OE[0], 10) : EE = parseFloat(OE[0]) : OE.length >= 2 && (EE = parseFloat(OE[0]), mE = parseInt(OE[1], 10)), !("undefined" !== typeof EE && EE > … [truncated]
+           if ("loaded" !== uE._state || uE._playLock) return uE._queue.push({
+             event: "volume",
+             action: function() {
+               uE.volume.apply(uE, OE)
+             }
+           }), uE;
+           "undefined" === typeof mE && (uE._volume = EE), mE = uE._getSoundIds(mE);
+           for (var lE = 0; lE < mE.length; lE++)(XE = uE._soundById(mE[lE])) && (XE._volume = EE, OE[2] || uE._stopFade(mE[lE]), uE._webAudio && XE._node && !XE._muted ? XE._node.gain.setValueAtTime(EE, pE.ctx.currentTime) : XE._node && !XE._muted && (XE._node.volume = EE * pE.vo … [truncated]
+           return uE
+         },
+         fade: function(EE, mE, XE, uE) {
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L16377-L16405` → after: `L401-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L401-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L401-L486) · [Before (L16377-L16405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L16377-L16405)

```diff
-         required: []
-       },
-       annotations: te,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_game_state",
-       title: "Look at the game",
-       description: "Shows what the creator sees in their world now: where they stand, their health, creative mode, what they hold and their inventory, and the players and mobs near them",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: te,
- ... (13 more removed lines; see GitHub link above)
+         _startFadeInterval: function(EE, mE, XE, uE, OE, pE) {
+           var lE = this,
+             UE = mE,
+             DE = XE - mE,
+             qE = Math.abs(DE / .01),
+             CE = Math.max(4, qE > 0 ? uE / qE : uE),
+             IE = Date.now();
+           EE._fadeTo = XE, EE._interval = setInterval((function() {
+             var OE = (Date.now() - IE) / uE;
+             IE = Date.now(), UE += DE * OE, UE = Math.round(100 * UE) / 100, UE = DE < 0 ? Math.max(XE, UE) : Math.min(XE, UE), lE._webAudio ? EE._volume = UE : lE.volume(UE, EE._id, !0), pE && (lE._volume = UE), (XE < mE && UE <= XE || XE > mE && UE >= XE) && (clearInterval(EE._ … [truncated]
+           }), CE)
+         },
+         _stopFade: function(EE) {
+           var mE = this,
+             XE = mE._soundById(EE);
+           return XE && XE._interval && (mE._webAudio && XE._node.gain.cancelScheduledValues(pE.ctx.currentTime), clearInterval(XE._interval), XE._interval = null, mE.volume(XE._fadeTo, EE), XE._fadeTo = null, mE._emit("fade", EE)), mE
+ ... (70 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L16408-L16427` → after: `L490-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L490-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L490-L494) · [Before (L16408-L16427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L16408-L16427)

```diff
-         required: ["url"]
-       },
-       annotations: te,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "get_docs",
-       title: "Read the docs",
-       description: "Lists every api method, callback or client option, a line each, or shows the full docs of one of them: its arguments, what it returns and an example",
-       inputSchema: {
-         type: "object",
-         properties: {
-           list: {
-             type: "string",
-             description: `${ye}, to list every one of them`
- ... (4 more removed lines; see GitHub link above)
+         playing: function(EE) {
+           var mE = this;
+           if ("number" === typeof EE) {
+             var XE = mE._soundById(EE);
+             return !!XE && !XE.fI
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L16430-L16445` → after: `L500-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L500-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L500-L561) · [Before (L16430-L16445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L16430-L16445)

```diff
-         required: []
-       },
-       annotations: te,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "find_names",
-       title: "Look up block and item names",
-       description: "Finds the exact block, item and mob names that match some words",
-       inputSchema: {
-         type: "object",
-         properties: {
-           words: {
-             type: "string",
-             description: "A few words, e.g. gold sword"
+         duration: function(EE) {
+           var mE = this,
+             XE = mE._duration,
+             uE = mE._soundById(EE);
+           return uE && (XE = mE._sprite[uE._sprite][1] / 1e3), XE
+         },
+         state: function() {
+           return this._state
+         },
+         unload: function() {
+           for (var EE = this, mE = EE._sounds, XE = 0; XE < mE.length; XE++) mE[XE].fI || EE.stop(mE[XE]._id), EE._webAudio || (EE._clearSound(mE[XE]._node), mE[XE]._node.removeEventListener("error", mE[XE]._errorFn, !1), mE[XE]._node.removeEventListener(pE._canPlayEvent, mE[XE]. … [truncated]
+           var uE = pE._howls.indexOf(EE);
+           uE >= 0 && pE._howls.splice(uE, 1);
+           var OE = !0;
+           for (XE = 0; XE < pE._howls.length; XE++)
+             if (pE._howls[XE]._src === EE._src || EE._src.indexOf(pE._howls[XE]._src) >= 0) {
+ ... (46 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L16448-L16463` → after: `L565-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L565-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L565-L585) · [Before (L16448-L16463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L16448-L16463)

```diff
-         required: ["words"]
-       },
-       annotations: te,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "list_prefabs",
-       title: "Look at ready-made games",
-       description: "Lists the prefabs (ready-made games and features) of one kind of game, with their settings, and the ready-made functions for it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           category: {
-             type: "string",
-             description: "The kind of game, e.g. pvp; left out, every prefab"
+         _ended: function(EE) {
+           var mE = this,
+             XE = EE._sprite;
+           if (!mE._webAudio && EE._node && !EE._node.paused && !EE._node.ended && EE._node.currentTime < EE._stop) return setTimeout(mE._ended.bind(mE, EE), 100), mE;
+           var uE = !(!EE._loop && !mE._sprite[XE][2]);
+           if (mE._emit("end", EE._id), !mE._webAudio && uE && mE.stop(EE._id, !0).play(EE._id), mE._webAudio && uE) {
+             mE._emit("play", EE._id), EE._seek = EE._start || 0, EE._rateSeek = 0, EE._playStart = pE.ctx.currentTime;
+             var OE = 1e3 * (EE._stop - EE._start) / Math.abs(EE._rate);
+             mE._endTimers[EE._id] = setTimeout(mE._ended.bind(mE, EE), OE)
+           }
+           return mE._webAudio && !uE && (EE.fI = !0, EE._ended = !0, EE._seek = EE._start || 0, EE._rateSeek = 0, mE._clearTimer(EE._id), mE._cleanBuffer(EE._node), pE._autoSuspend()), mE._webAudio || uE || mE.stop(EE._id, !0), mE
+         },
+         _clearTimer: function(EE) {
+           var mE = this;
+           if (mE._endTimers[EE]) {
+             if ("function" !== typeof mE._endTimers[EE]) clearTimeout(mE._endTimers[EE]);
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L16466-L16481` → after: `L589-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L589-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L589-L611) · [Before (L16466-L16481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L16466-L16481)

```diff
-         required: []
-       },
-       annotations: te,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_prefab",
-       title: "Look at a ready-made game",
-       description: "Shows one prefab in full: how it plays, every setting with its default, and the functions to replace by name to change it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
-             type: "string",
-             description: "The prefab's name, e.g. parkour"
+         _soundById: function(EE) {
+           for (var mE = this, XE = 0; XE < mE._sounds.length; XE++)
+             if (EE === mE._sounds[XE]._id) return mE._sounds[XE];
+           return null
+         },
+         _inactiveSound: function() {
+           var EE = this;
+           EE._drain();
+           for (var mE = 0; mE < EE._sounds.length; mE++)
+             if (EE._sounds[mE]._ended) return EE._sounds[mE].reset();
+           return new UE(EE)
+         },
+         _drain: function() {
+           var EE = this,
+             mE = EE._pool,
+             XE = 0,
+ ... (7 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L16484-L17045` → after: `L614-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L614-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L614-L617) · [Before (L16484-L17045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L16484-L17045)

```diff
-         required: ["name"]
-       },
-       annotations: te,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_errors",
-       title: "Look at errors",
-       description: "Shows every error their world showed recently, not only the newest few",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: te,
- ... (546 more removed lines; see GitHub link above)
+         _getSoundIds: function(EE) {
+           if ("undefined" === typeof EE) {
+             for (var mE = [], XE = 0; XE < this._sounds.length; XE++) mE.push(this._sounds[XE]._id);
+             return mE
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L17047-L17077` → after: `L619-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L619-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L619-L632) · [Before (L17047-L17077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L17047-L17077)

```diff
-           xe ||= "content_filter" === (null === de || void 0 === de ? void 0 : de.finish_reason), Re ||= "length" === (null === de || void 0 === de ? void 0 : de.finish_reason), null === (He = Ne.onProgress) || void 0 === He || He.call(Ne, {
-             model: ee,
-             answer: se,
-             isCalling: Le.length > 0
-           })
-         })), (0, ye.g)(ee, {
-           answer: se,
-           reasoning: Qe,
-           UNe: xe,
-           isCutShort: Re,
-           nativeCalls: Le
-         }, Ne.callFormat, Ne.continueFrom)
-       }))
-     }
-     headers() {
-       return "" === this.key ? {
- ... (15 more removed lines; see GitHub link above)
+           return [EE]
+         },
+         _refreshBuffer: function(EE) {
+           return EE._node.bufferSource = pE.ctx.createBufferSource(), EE._node.bufferSource.buffer = DE[this._src], EE._panner ? EE._node.bufferSource.connect(EE._panner) : EE._node.bufferSource.connect(EE._node), EE._node.bufferSource.loop = EE._loop, EE._loop && (EE._node.buffe … [truncated]
+         },
+         _cleanBuffer: function(EE) {
+           var mE = pE._navigator && pE._navigator.vendor.indexOf("Apple") >= 0;
+           if (pE._scratchBuffer && EE.bufferSource && (EE.bufferSource.onended = null, EE.bufferSource.disconnect(0), mE)) try {
+             EE.bufferSource.buffer = pE._scratchBuffer
+           } catch (XE) {}
+           return EE.bufferSource = null, this
+         },
+         _clearSound: function(EE) {
+           /MSIE |Trident\//.test(pE._navigator && pE._navigator.userAgent) || (EE.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L17079-L17099` → after: `L634-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L634-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L634-L669) · [Before (L17079-L17099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L17079-L17099)

```diff
-       }, ee))), this.chat.check(ee)
-     }
-     ask(ee, Pe, Ne) {
-       return this.chat.ask(ee, Pe, Ne)
-     }
-   }
-   class Qe {
-     constructor(ee) {
-       this.key = ee, this.baseUrl = Ye.s.anthropic.baseUrl
-     }
-     async check(ee) {
-       return (0, ye.z)(ye.m, ee, (async ee => {
-         var Pe;
-         const Ne = await (0, ye.q)("anthropic", `${this.baseUrl}/models?limit=1000`, {
-           headers: this.headers()
-         }, ee);
- ... (5 more removed lines; see GitHub link above)
+       };
+       var UE = function(EE) {
+         this._parent = EE, this.init()
+       };
+       UE.prototype = {
+         init: function() {
+           var EE = this,
+             mE = EE._parent;
+           return EE._muted = mE._muted, EE._loop = mE._loop, EE._volume = mE._volume, EE._rate = mE._rate, EE._seek = 0, EE.fI = !0, EE._ended = !0, EE._sprite = "__default", EE._id = ++pE._counter, mE._sounds.push(EE), EE.create(), EE
+         },
+         create: function() {
+           var EE = this,
+             mE = EE._parent,
+             XE = pE._muted || EE._muted || EE._parent._muted ? 0 : EE._volume;
+           return mE._webAudio ? (EE._node = "undefined" === typeof pE.ctx.createGain ? pE.ctx.createGainNode() : pE.ctx.createGain(), EE._node.gain.setValueAtTime(XE, pE.ctx.currentTime), EE._node.paused = !0, EE._node.connect(pE.masterGain)) : pE.noAudio || (EE._node = pE._obtai … [truncated]
+         },
+ ... (20 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L17101-L17146` → after: `L671-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L671-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L671-L695) · [Before (L17101-L17146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L17101-L17146)

```diff
-       }))
-     }
-     async ask(ee, Pe) {
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const Me = Pe.filter((ee => "system" === ee.role)).map((ee => ee.content)).join("\n\n"),
-         Ye = (0, ye.h)(Pe).map((ee => ({
-           role: ee.role,
-           content: ee.content
-         })));
-       return (0, ye.z)(ye.k, Ne.signal, (async Pe => {
-         var le;
-         const se = await (0, ye.q)("anthropic", `${this.baseUrl}/messages`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: ee,
- ... (30 more removed lines; see GitHub link above)
+       };
+       var DE = {},
+         qE = function(EE) {
+           var mE = EE._src;
+           if (DE[mE]) return EE._duration = DE[mE].duration, void cE(EE);
+           if (/^data:[^;]+;base64,/.test(mE)) {
+             for (var XE = atob(mE.split(",")[1]), uE = new Uint8Array(XE.length), OE = 0; OE < XE.length; ++OE) uE[OE] = XE.charCodeAt(OE);
+             IE(uE.buffer, EE)
+           } else {
+             var pE = new XMLHttpRequest;
+             pE.open(EE._xhr.method, mE, !0), pE.withCredentials = EE._xhr.withCredentials, pE.responseType = "arraybuffer", EE._xhr.headers && Object.keys(EE._xhr.headers).forEach((function(mE) {
+               pE.setRequestHeader(mE, EE._xhr.headers[mE])
+             })), pE.onload = function() {
+               var mE = (pE.status + "")[0];
+               "0" === mE || "2" === mE || "3" === mE ? IE(pE.response, EE) : EE._emit("loaderror", null, "Failed loading audio file with status: " + pE.status + ".")
+             }, pE.onerror = function() {
+ ... (9 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L17148-L17216` → after: `L697-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L697-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L697-L700) · [Before (L17148-L17216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L17148-L17216)

```diff
-           null === (qe = Ne.onProgress) || void 0 === qe || qe.call(Ne, {
-             model: ee,
-             answer: Qe,
-             isCalling: me.size > 0
-           })
-         }));
-         const he = [...me.values()];
-         return (0, ye.g)(ee, {
-           answer: Qe,
-           reasoning: xe,
-           UNe: Re,
-           isCutShort: Le,
-           nativeCalls: he
-         }, Ne.callFormat, Ne.continueFrom)
-       }))
-     }
- ... (53 more removed lines; see GitHub link above)
+         },
+         IE = function(EE, mE) {
+           var XE = function() {
+               mE._emit("loaderror", null, "Decoding audio data failed.")
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L17218-L17241` → after: `L702-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L702-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L702-L717) · [Before (L17218-L17241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L17218-L17241)

```diff
-             ...te("gemini", Ne)
-           })
-         }, Pe);
-         let Qe = "",
-           xe = "",
-           Re = !1,
-           Le = !1;
-         const me = [];
-         return await (0, qe.j)(null !== (le = se.body) && void 0 !== le ? le : new ReadableStream, (Pe => {
-           var Me, qe, ye;
-           const Ye = Pe,
-             te = null === (Me = Ye.candidates) || void 0 === Me ? void 0 : Me[0];
-           for (const ee of null !== (le = null === te || void 0 === te || null === (se = te.content) || void 0 === se ? void 0 : se.parts) && void 0 !== le ? le : []) {
-             var le, se, he, ue;
-             if (ee.functionCall) me.push({
-               name: null !== (he = ee.functionCall.name) && void 0 !== he ? he : "",
- ... (8 more removed lines; see GitHub link above)
+             uE = function(EE) {
+               EE && mE._sounds.length > 0 ? (DE[mE._src] = EE, cE(mE, EE)) : XE()
+             };
+           "undefined" !== typeof Promise && 1 === pE.ctx.decodeAudioData.length ? pE.ctx.decodeAudioData(EE).then(uE).catch(XE) : pE.ctx.decodeAudioData(EE, uE, XE)
+         },
+         cE = function(EE, mE) {
+           mE && !EE._duration && (EE._duration = mE.duration), 0 === Object.keys(EE._sprite).length && (EE._sprite = {
+             __default: [0, 1e3 * EE._duration]
+           }), "loaded" !== EE._state && (EE._state = "loaded", EE._emit("load"), EE._loadQueue())
+         },
+         LE = function() {
+           if (pE.usingWebAudio) {
+             try {
+               "undefined" !== typeof AudioContext ? pE.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? pE.ctx = new webkitAudioContext : pE.usingWebAudio = !1
+             } catch (OE) {
+               pE.usingWebAudio = !1
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L17244-L17317` → after: `L729-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L729-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L729-L737) · [Before (L17244-L17317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L17244-L17317)

```diff
-           Re ||= void 0 !== (null === (qe = Ye.promptFeedback) || void 0 === qe ? void 0 : qe.blockReason) || "SAFETY" === (null === te || void 0 === te ? void 0 : te.finishReason) || "PROHIBITED_CONTENT" === (null === te || void 0 === te ? void 0 : te.finishReason), Le ||= "MAX_ … [truncated]
-             model: ee,
-             answer: Qe,
-             isCalling: me.length > 0
-           })
-         })), (0, ye.g)(ee, {
-           answer: Qe,
-           reasoning: xe,
-           UNe: Re,
-           isCutShort: Le,
-           nativeCalls: me
-         }, Ne.callFormat, Ne.continueFrom)
-       }))
-     }
-     headers() {
-       return {
- ... (58 more removed lines; see GitHub link above)
+         };
+       void 0 === (uE = function() {
+         return {
+           Howler: pE,
+           Howl: lE
+         }
+       }.apply(mE, [])) || (EE.exports = uE), mE.Howler = pE, mE.Howl = lE, "undefined" !== typeof XE.g ? (XE.g.HowlerGlobal = OE, XE.g.Howler = pE, XE.g.Howl = lE, XE.g.Sound = UE) : "undefined" !== typeof window && (window.HowlerGlobal = OE, window.Howler = pE, window.Howl = lE, … [truncated]
+     }(),
+     function() {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L17319-L17382` → after: `L739-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L739-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L739-L788) · [Before (L17319-L17382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L17319-L17382)

```diff
-       this.session = ee, this.local = Pe, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = ee => (this.listeners.add(ee), () => {
-         this.listeners.delete(ee)
-       });
-       for (const ye of [ee, Pe]) null !== ye && void 0 !== ye && ye.getItem(ue) && !this.read(ye) && ye.removeItem(ue);
-       const Me = this.read(ee),
-         qe = this.read(Pe);
-       this.state = null !== Me && void 0 !== Me && Me.remember ? null !== qe && void 0 !== qe && qe.remember ? qe : {
-         ...Me,
-         remember: !1
-       } : null !== (Ne = null !== Me && void 0 !== Me ? Me : qe) && void 0 !== Ne ? Ne : He, this.ownsRemembered = this.state.remember && null !== qe
-     }
-     nextUsedAt() {
-       return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
-     }
-     activeKey() {
-       const ee = this.state.selected,
- ... (48 more removed lines; see GitHub link above)
+       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(EE) {
+         var mE = this;
+         if (!mE.ctx || !mE.ctx.listener) return mE;
+         for (var XE = mE._howls.length - 1; XE >= 0; XE--) mE._howls[XE].stereo(EE);
+         return mE
+       }, HowlerGlobal.prototype.pos = function(EE, mE, XE) {
+         var uE = this;
+         return uE.ctx && uE.ctx.listener ? (mE = "number" !== typeof mE ? uE._pos[1] : mE, XE = "number" !== typeof XE ? uE._pos[2] : XE, "number" !== typeof EE ? uE._pos : (uE._pos = [EE, mE, XE], "undefined" !== typeof uE.ctx.listener.positionX ? (uE.ctx.listener.positionX.setT … [truncated]
+       }, HowlerGlobal.prototype.orientation = function(EE, mE, XE, uE, OE, pE) {
+         var lE = this;
+         if (!lE.ctx || !lE.ctx.listener) return lE;
+         var UE = lE._orientation;
+         return mE = "number" !== typeof mE ? UE[1] : mE, XE = "number" !== typeof XE ? UE[2] : XE, uE = "number" !== typeof uE ? UE[3] : uE, OE = "number" !== typeof OE ? UE[4] : OE, pE = "number" !== typeof pE ? UE[5] : pE, "number" !== typeof EE ? UE : (lE._orientation = [EE, m … [truncated]
+       }, Howl.prototype.init = (EE = Howl.prototype.init, function(mE) {
+         var XE = this;
+         return XE._orientation = mE.orientation || [1, 0, 0], XE._stereo = mE.stereo || null, XE._pos = mE.pos || null, XE._pannerAttr = {
+ ... (34 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L17384-L17411` → after: `L790-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L790-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L790-L809) · [Before (L17384-L17411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L17384-L17411)

```diff
-         }))
-       })
-     }
-     select(ee) {
-       const Pe = this.nextUsedAt(),
-         Ne = null === ee ? this.state.keys : this.state.keys.map((Ne => Ne.id === ee.keyId ? {
-           ...Ne,
-           usedAt: Pe,
-           usedModelId: ee.modelId
-         } : Ne));
-       this.update({
-         keys: Ne,
-         selected: ee
-       })
-     }
-     refreshModels(ee, Pe, Ne) {
- ... (12 more removed lines; see GitHub link above)
+         }
+         return uE
+       }, Howl.prototype.pos = function(EE, XE, uE, OE) {
+         var pE = this;
+         if (!pE._webAudio) return pE;
+         if ("loaded" !== pE._state) return pE._queue.push({
+           event: "pos",
+           action: function() {
+             pE.pos(EE, XE, uE, OE)
+           }
+         }), pE;
+         if (XE = "number" !== typeof XE ? 0 : XE, uE = "number" !== typeof uE ? -.5 : uE, "undefined" === typeof OE) {
+           if ("number" !== typeof EE) return pE._pos;
+           pE._pos = [EE, XE, uE]
+         }
+         for (var lE = pE._getSoundIds(OE), UE = 0; UE < lE.length; UE++) {
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L17413-L17438` → after: `L811-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L811-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L811-L830) · [Before (L17413-L17438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L17413-L17438)

```diff
-         })), ...Me.models.filter((ee => ee.typed && !Pe.some((Pe => Pe.id === ee.id))))],
-         ye = this.state.selected,
-         Ye = (null === ye || void 0 === ye ? void 0 : ye.keyId) === ee && !qe.some((ee => ee.id === ye.modelId)),
-         te = (0, Le.d)(qe);
-       return this.update({
-         keys: this.state.keys.map((Pe => Pe.id === ee ? {
-           ...Pe,
-           models: qe
-         } : Pe)),
-         selected: Ye ? te ? {
-           keyId: ee,
-           modelId: te.id
-         } : null : ye
-       }), !0
-     }
-     stopNativeTools(ee, Pe) {
- ... (10 more removed lines; see GitHub link above)
+         }
+         return pE
+       }, Howl.prototype.orientation = function(EE, XE, uE, OE) {
+         var pE = this;
+         if (!pE._webAudio) return pE;
+         if ("loaded" !== pE._state) return pE._queue.push({
+           event: "orientation",
+           action: function() {
+             pE.orientation(EE, XE, uE, OE)
+           }
+         }), pE;
+         if (XE = "number" !== typeof XE ? pE._orientation[1] : XE, uE = "number" !== typeof uE ? pE._orientation[2] : uE, "undefined" === typeof OE) {
+           if ("number" !== typeof EE) return pE._orientation;
+           pE._orientation = [EE, XE, uE]
+         }
+         for (var lE = pE._getSoundIds(OE), UE = 0; UE < lE.length; UE++) {
+ ... (4 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L17440-L17687` → after: `L832-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L832-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L832-L858) · [Before (L17440-L17687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L17440-L17687)

```diff
-         }))
-       })
-     }
-     removeKey(ee) {
-       var Pe;
-       const Ne = this.state,
-         Me = Ne.keys.findIndex((Pe => Pe.id === ee)),
-         qe = Ne.keys[Me];
-       if (!qe) return () => {};
-       const ye = Ne.keys.filter((Pe => Pe.id !== ee)),
-         Ye = (null === (Pe = Ne.selected) || void 0 === Pe ? void 0 : Pe.keyId) === ee ? null : Ne.selected;
-       return this.update({
-         keys: ye,
-         selected: Ye,
-         remember: ye.length > 0 && Ne.remember
-       }), () => {
- ... (232 more removed lines; see GitHub link above)
+         }
+         return pE
+       }, Howl.prototype.pannerAttr = function() {
+         var EE, XE, uE, OE = this,
+           pE = arguments;
+         if (!OE._webAudio) return OE;
+         if (0 === pE.length) return OE._pannerAttr;
+         if (1 === pE.length) {
+           if ("object" !== typeof pE[0]) return (uE = OE._soundById(parseInt(pE[0], 10))) ? uE._pannerAttr : OE._pannerAttr;
+           EE = pE[0], "undefined" === typeof XE && (EE.pannerAttr || (EE.pannerAttr = {
+             coneInnerAngle: EE.coneInnerAngle,
+             coneOuterAngle: EE.coneOuterAngle,
+             coneOuterGain: EE.coneOuterGain,
+             distanceModel: EE.distanceModel,
+             maxDistance: EE.maxDistance,
+             refDistance: EE.refDistance,
+ ... (11 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L17689-L17780` → after: `L860-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L860-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/131.js#L860-L893) · [Before (L17689-L17780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/131.js#L17689-L17780)

```diff
-         }, Pe);
-       case "table":
-         return (0, ye.jsxs)("table", {
-           children: [(0, ye.jsx)("thead", {
-             children: (0, ye.jsx)("tr", {
-               children: ee.header.map(((ee, Pe) => (0, ye.jsx)("th", {
-                 children: le(ee)
-               }, Pe)))
-             })
-           }), (0, ye.jsx)("tbody", {
-             children: ee.rows.map(((ee, Pe) => (0, ye.jsx)("tr", {
-               children: ee.map(((ee, Pe) => (0, ye.jsx)("td", {
-                 children: le(ee)
-               }, Pe)))
-             }, Pe)))
-           })]
- ... (76 more removed lines; see GitHub link above)
+         } else 2 === pE.length && (EE = pE[0], XE = parseInt(pE[1], 10));
+         for (var lE = OE._getSoundIds(XE), UE = 0; UE < lE.length; UE++)
+           if (uE = OE._soundById(lE[UE])) {
+             var DE = uE._pannerAttr;
+             DE = {
+               coneInnerAngle: "undefined" !== typeof EE.coneInnerAngle ? EE.coneInnerAngle : DE.coneInnerAngle,
+               coneOuterAngle: "undefined" !== typeof EE.coneOuterAngle ? EE.coneOuterAngle : DE.coneOuterAngle,
+               coneOuterGain: "undefined" !== typeof EE.coneOuterGain ? EE.coneOuterGain : DE.coneOuterGain,
+               distanceModel: "undefined" !== typeof EE.distanceModel ? EE.distanceModel : DE.distanceModel,
+               maxDistance: "undefined" !== typeof EE.maxDistance ? EE.maxDistance : DE.maxDistance,
+               refDistance: "undefined" !== typeof EE.refDistance ? EE.refDistance : DE.refDistance,
+               rolloffFactor: "undefined" !== typeof EE.rolloffFactor ? EE.rolloffFactor : DE.rolloffFactor,
+               panningModel: "undefined" !== typeof EE.panningModel ? EE.panningModel : DE.panningModel
+             };
+             var qE = uE._panner;
+             qE ? (qE.coneInnerAngle = DE.coneInnerAngle, qE.coneOuterAngle = DE.coneOuterAngle, qE.coneOuterGain = DE.coneOuterGain, qE.distanceModel = DE.distanceModel, qE.maxDistance = DE.maxDistance, qE.refDistance = DE.refDistance, qE.rolloffFactor = DE.rolloffFactor, qE.pann … [truncated]
+ ... (18 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/132.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/132.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L2)

```diff
- export const ids = [132, 303, 321];
+ export const ids = [132];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L4-L33` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L4) · [Before (L4-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L4-L33)

```diff
-   41301: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => te,
-       e: () => Ye
-     });
-     var Me = Ne(6318);
-     let qe = null,
-       ye = null;
- 
-     function Ye() {
-       return ye ??= Ne.e(316).then((() => Ne(41117))).then((ee => {
-         let {
-           ITEM_SPRITES: Pe,
-           ITEM_SPRITES_WITHOUT_FILE: Ne,
-           ITEM_FILES_WITHOUT_SPRITE: ye
-         } = ee;
- ... (14 more removed lines; see GitHub link above)
+   54084: EE => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L35-L36` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L6-L7) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L35-L36)

```diff
-       var Pe, Ne;
-       return null !== (Pe = null === (Ne = qe) || void 0 === Ne ? void 0 : Ne.has(ee)) && void 0 !== Pe && Pe
+       var mE = new Error("Cannot find module '" + EE + "'");
+       throw mE.code = "MODULE_NOT_FOUND", mE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L39` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L11) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L39)

```diff
-   41220: (ee, Pe, Ne) => {
+   54151: (EE, mE, XE) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L41-L44` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L13-L14) · [Before (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L41-L44)

```diff
-       e: () => Se,
-       h: () => We,
-       k: () => ke,
-       n: () => De
+       b: () => uE,
+       f: () => OE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L46-L120` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L16-L19) · [Before (L46-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L46-L120)

```diff
-     var Me = Ne(41225),
-       qe = Ne(10578),
-       ye = Ne(10673),
-       Ye = Ne(41232),
-       te = Ne(41238),
-       le = Ne(41246),
-       se = Ne(11007),
-       Qe = Ne(11142),
-       xe = Ne(41250),
-       Re = Ne(11367),
-       Le = Ne(10440),
-       me = Ne(11607),
-       he = Ne(41256),
-       ue = Ne(41263),
-       He = Ne(11639),
-       Xe = Ne(41265),
- ... (59 more removed lines; see GitHub link above)
+     const uE = "Sends one question to the AI",
+       OE = {
+         title: uE,
+         "data-asks-ai": !0
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L124` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L22) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L124)

```diff
-   41195: (ee, Pe, Ne) => {
+   54054: (EE, mE, XE) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L126-L130` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L24) · [Before (L126-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L126-L130)

```diff
-       e: () => te,
-       i: () => se,
-       j: () => Re,
-       k: () => xe,
-       n: () => Le
+       e: () => uE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L132-L135` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L26-L35) · [Before (L132-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L132-L135)

```diff
-     var Me = Ne(11750),
-       qe = Ne(9714),
-       ye = Ne(41202),
-       Ye = Ne(1886);
+     const uE = String.raw`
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

#### 10. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L137-L147` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L37-L41) · [Before (L137-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L137-L147)

```diff
-     function te(ee) {
-       const [Pe, Ne, , , Me] = ee.icon;
-       return {
-         width: Pe,
-         height: Ne,
-         path: "string" === typeof Me ? Me : Me.join(" ")
-       }
-     }
-     const le = new Map([
-       ["trophy", te(Me.c)]
-     ]);
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L149-L153` → after: `L43-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L43-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L43-L1864) · [Before (L149-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L149-L153)

```diff
-     function se(ee) {
-       var Pe;
-       return null !== (Pe = le.get(ee)) && void 0 !== Pe ? Pe : null
-     }
-     const Qe = new Set(qe.e.filter((ee => ee !== ye.g)));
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
+ ... (1806 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L155-L157` → after: `L1866-L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R1866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L1866-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L1866-L2308) · [Before (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L155-L157)

```diff
-     function xe(ee, Pe) {
-       return Qe.has(ee) && !Pe(ee)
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

#### 13. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L159-L161` → after: `L2310-L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R2310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L2310-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L2310-L2352) · [Before (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L159-L161)

```diff
-     function Re() {
-       return void 0 !== (0, Ye.g)("brands") && void 0 !== (0, Ye.g)("solid")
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L163-L178` → after: `L2354-L2357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R2354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L2354-L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L2354-L2357) · [Before (L163-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L163-L178)

```diff
-     function Le(ee) {
-       const Pe = (0, Ye.c)(ee, (0, Ye.h)(ee));
-       return Pe ? te(Pe) : null
-     }
-   },
-   41280: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Qe,
-       h: () => le,
-       l: () => te,
-       p: () => se
-     });
-     var Me = Ne(2653);
-     let qe = null,
-       ye = 0;
-     const Ye = new Set;
+ 	// Armour
+ 	| "Protection"
+ 	| "Health"
+ 	| "Health Regen"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L180-L182` → after: `L2359-L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R2359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L2359-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L2359-L2361) · [Before (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L180-L182)

```diff
-     function te() {
-       return qe
-     }
+ 	// Special Armour
+ 	| "Stomp Damage"
+ 	| "Knockback Resist"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L184-L186` → after: `L2363-L2366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R2363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L2363-L2366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L2363-L2366) · [Before (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L184-L186)

```diff
-     function le() {
-       return ye
-     }
+ 	// Bows & Crossbows
+ 	| "Arrow Speed"
+ 	| "Arrow Damage"
+ 	| "Quick Charge"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L188-L191` → after: `L2368-L2376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L2368-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L2368-L2376) · [Before (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L188-L191)

```diff
-     function se(ee) {
-       qe = ee, ye++, (0, Me.b)();
-       for (const Pe of Ye) Pe()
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

#### 18. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L193-L204` → after: `L2378-L2380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L2378-L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L2378-L2380) · [Before (L193-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L193-L204)

```diff
-     function Qe(ee) {
-       Ye.add(ee)
-     }
-   },
-   41297: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Ye,
-       h: () => te
-     });
-     var Me = Ne(41301);
-     let qe = null,
-       ye = null;
+ 	// Sticks
+ 	| "Horizontal Knockback"
+ 	| "Vertical Knockback"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L206-L210` → after: `L2382-L2676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R2382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L2382-L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L2382-L2676) · [Before (L206-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L206-L210)

```diff
-     function Ye() {
-       return qe ??= Ne.e(89).then((() => Ne(45541))).catch((ee => {
-         throw qe = null, ee
-       })), qe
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

#### 20. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L212-L249` → after: `L2678-L3084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R2678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L2678-L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L2678-L3084) · [Before (L212-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L212-L249)

```diff
-     function te() {
-       return ye ??= Promise.all([Ye(), (0, Me.e)()]).then((ee => {
-         let [Pe] = ee;
-         return Pe
-       }), (ee => {
-         throw ye = null, ee
-       })), ye
-     }
-   },
-   41211: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Ke
-     });
-     var Me = Ne(7881),
-       qe = Ne(1609),
-       ye = Ne(738),
- ... (22 more removed lines; see GitHub link above)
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

#### 21. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L251-L254` → after: `L3086-L3087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R3086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L3086-L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L3086-L3087) · [Before (L251-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L251-L254)

```diff
-     function de(ee) {
-       return "object" !== typeof ee || null === ee || Array.isArray(ee) ? void 0 : ee
-     }
-     const Ve = new Set(Me.b);
+ 	msPerRound?: number // computed from fireRate
+ 	msPerRoundTouchScreen?: number // computed from fireRateWithHeldTouch
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L256-L258` → after: `L3089-L3090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R3089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L3089-L3090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L3089-L3090) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L256-L258)

```diff
-     function Fe(ee, Pe) {
-       return "string" === typeof ee ? (0, he.p)(ee, Pe) : Pe
-     }
+ 	altYVelocityInaccuracy?: number
+ 	altInaccuracyFromJump?: number
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L260-L262` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L3092) · [Before (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L260-L262)

```diff
-     function Se(ee) {
-       return Fe(ee.width, xe)
-     }
+ 	hasVerticalInaccuracy?: boolean
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L264-L268` → after: `L3094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R3094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L3094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L3094) · [Before (L264-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L264-L268)

```diff
-     function Ze(ee, Pe) {
-       var Ne;
-       const Me = null !== (Ne = ee.applyTo) && void 0 !== Ne ? Ne : "both";
-       return "both" === Me || Me === Pe
-     }
+ 	keepScopeOnShot?: boolean
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L270-L273` → after: `L3096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R3096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L3096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L3096) · [Before (L270-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L270-L273)

```diff
-     function je(ee) {
-       const Pe = Se(ee);
-       return "glow" === ee.style ? Pe * Re : Math.ceil(Pe / 2) + 1
-     }
+ 	aimZoomFactor?: number
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L275-L457` → after: `L3098-L3107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R3098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L3098-L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L3098-L3107) · [Before (L275-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L275-L457)

```diff
-     function Ke(ee, Pe, Ne) {
-       var Me, xe;
-       const Ke = null !== (Me = de(ee.info)) && void 0 !== Me ? Me : {},
-         ze = "string" === typeof ee.name ? ee.name : "",
-         We = Ke.subtitle;
-       if (Array.isArray(Ke.content) && 0 === Ke.content.length && !(Array.isArray(We) && We.length > 0)) return null;
-       const ke = "number" === typeof ee.hideNameSeed ? ee.hideNameSeed : null,
-         De = "" === ze || !0 === ee.mesh ? ze : (0, qe.d)(ze, !Ne.canSeeRealPlayerNames, ke);
-       if (!De && !Ke.content) return null;
-       const Je = "string" === typeof ee.colour ? ee.colour : "default",
-         ve = Object.hasOwn(ye.u, Je) ? ye.u[Je] : void 0,
-         pe = Ke.content ? (0, he.h)(Ke.content, he.d.DEFAULT_FONT_SIZE, Ne, ve) : [{
-           kind: "text",
-           text: De,
-           size: he.d.DEFAULT_FONT_SIZE,
-           colour: ve
- ... (167 more removed lines; see GitHub link above)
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

#### 27. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L459-L461` → after: `L3109-L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R3109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L3109-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L3109-L3231) · [Before (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L459-L461)

```diff
-     function Qe(ee) {
-       return (0, ye.q)(ee.size, ee.face)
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

#### 28. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L463-L465` → after: `L3233-L3235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R3233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L3233-L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L3233-L3235) · [Before (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L463-L465)

```diff
-     function xe(ee) {
-       return "object" === typeof ee && null !== ee
-     }
+ 	// If a mob drops an item, then we choose a random amount within these bounds.
+ 	dropMinAmount?: number
+ 	dropMaxAmount?: number
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L467-L567` → after: `L3237-L4178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R3237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L3237-L4178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L3237-L4178) · [Before (L467-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L467-L567)

```diff
-     function Re(ee, Pe) {
-       const Ne = "number" === typeof ee ? ee : "string" === typeof ee ? Number(ee.replace("px", "")) : NaN;
-       return Number.isFinite(Ne) && Ne > 0 ? Ne : Pe
-     }
- 
-     function Le(ee) {
-       return xe(ee) ? ee : void 0
-     }
- 
-     function me(ee) {
-       const Pe = "number" === typeof ee ? Me.y[ee] : ee;
-       return "string" === typeof Pe && Object.hasOwn(Me.g, Pe) ? Me.g[Pe] : void 0
-     }
- 
-     function he(ee, Pe) {
-       return "string" === typeof ee ? ee : xe(ee) ? "string" === typeof ee.translationKey ? Pe.translate(ee.translationKey, ee.params).map((ee => "string" === typeof ee ? ee : ee.icon)).join("") : "string" === typeof ee.entityName ? Pe.shownPlayerName(ee.entityName) : "" : void 0 … [truncated]
- ... (85 more removed lines; see GitHub link above)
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
+ ... (926 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L598-L608` → after: `L4439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L4439) · [Before (L598-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L598-L608)

```diff
-         width: ye,
-         height: Me + le.VERTICAL_PADDING,
-         sizes: qe
-       }
-     }
- 
-     function Se(ee, Pe, Ne, Me, qe, ye, Ye) {
-       Pe += Xe(void 0, ee[0]);
-       for (let te = 0; te < ee.length; te++) {
-         const le = Ze(ee[te], Pe, Ne, Me, qe, ye, Ye);
-         Pe += 0 === le ? 0 : le + Xe(ee[te], ee[te + 1])
+         notAfter: EE
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L710-L713` → after: `L4443-L4447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4443-L4447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L4443-L4447) · [Before (L710-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L710-L713)

```diff
-       b: () => PP,
-       f: () => tP,
-       h: () => Oe,
-       k: () => ae,
+       A: () => CE,
+       D: () => IE,
+       c: () => DE,
+       e: () => qE,
+       i: () => UE,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L717-L718` → after: `L4450-L4451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4450-L4451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L4450-L4451) · [Before (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L717-L718)

```diff
-       q: () => ce,
-       r: () => Ie
+       s: () => pE,
+       w: () => lE
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L720-L735` → after: `L4453-L4454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4453-L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L4453-L4454) · [Before (L720-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L720-L735)

```diff
-     var Me = Ne(7881),
-       qe = Ne(9722),
-       ye = Ne(38923),
-       Ye = Ne(6316),
-       te = Ne(6314),
-       le = Ne(1886),
-       se = Ne(41183),
-       Qe = Ne(99),
-       xe = Ne(1600),
-       Re = Ne(41220),
-       Le = Ne(41280),
-       me = Ne(459),
-       he = Ne(41282);
-     const ue = "Jetbrains Mono",
-       He = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
-       Xe = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02 … [truncated]
+     const OE = uE("\\w$."),
+       pE = uE("\\w.,");
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L738-L741` → after: `L4457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L4457) · [Before (L738-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L738-L741)

```diff
-       return ee.split(",").map((ee => {
-         const [Pe, Ne = Pe] = ee.slice(2).split("-");
-         return [parseInt(Pe, 16), parseInt(Ne, 16)]
-       }))
+       return mE => DE(mE, EE)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L750-L797` → after: `L4461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L4461) · [Before (L750-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L750-L797)

```diff
-       return Pe => {
-         console.warn(`[bloxd-wasm-client] the text font's ${ee} file did not load`, Pe)
-       }
-     }
-     const Ze = ["latin", "rest"];
-     const je = new Set,
-       Ke = new Set;
-     let ze = !1;
-     var We = Ne(41297),
-       ke = Ne(12094),
-       De = Ne(11457),
-       Je = Ne(11619),
-       ve = Ne(11778),
-       pe = Ne(11915),
-       Ae = Ne(11925),
-       ne = Ne(11947),
- ... (32 more removed lines; see GitHub link above)
+       return mE => !EE.test(mE.input.slice(0, mE.index))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L801-L804` → after: `L4464-L4465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4464-L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L4464-L4465) · [Before (L801-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L801-L804)

```diff
-     function Oe(ee) {
-       return ie.add(ee), () => {
-         ie.delete(ee)
-       }
+     function DE(EE, mE) {
+       return EE.index > 0 && new RegExp(`[${mE}]`).test(EE.input[EE.index - 1])
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L807-L835` → after: `L4468-L4482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4468-L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L4468-L4482) · [Before (L807-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L807-L835)

```diff
-     function ce() {
-       Ce++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (je.clear(), Ke.clear(), ze = !1, fe = "all") : "none" === fe && (fe = "notBoards");
-       for (const ee of ie) ee()
-     }(0, Re.n)((() => {
-       ce(!1)
-     })), (0, le.q)((() => {
-       (function() {
-         const ee = Te;
-         return Te = !1, ee
-       })() && ce(!1)
-     }));
-     const ae = new class {
-       constructor(ee) {
-         this.loaded = ee, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
-       }
-       load() {
- ... (13 more removed lines; see GitHub link above)
+     function qE(EE, mE, XE) {
+       return function(EE) {
+         return void 0 !== EE && "function" !== typeof EE
+       }(XE) ? function(EE, mE, XE) {
+         const uE = mE.flags.replace(/[gy]/g, ""),
+           OE = new RegExp(`[^${XE}](?:${mE.source})`, `${uE}g`),
+           pE = [],
+           lE = XE => {
+             const uE = XE.index + XE[0].length;
+             return ("" === XE[0] ? cE(EE, mE, uE) : uE) - 1
+           },
+           UE = new RegExp(`(?:${mE.source})`, `${uE}y`).exec(EE);
+         if (UE) {
+           if (pE.push(UE), !mE.global) return pE;
+           OE.lastIndex = lE(UE)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L837-L864` → after: `L4484-L4499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4484-L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L4484-L4499) · [Before (L837-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L837-L864)

```diff
-         return this.latin
-       }
-       land(ee) {
-         this.landed.add(ee), this.loaded(ee)
-       }
-       drawsWithout(ee, Pe) {
-         return !this.landed.has(ee) && ("latin" === ee || Fe.test(Pe) || Pe.includes("\\u"))
-       }
-       loadRest() {
-         var ee;
-         this.restWanted || (this.restWanted = !0, null === (ee = this.rest) || void 0 === ee || ee.load())
-       }
-       async untilLoadedFor(ee) {
-         await this.load(), this.loadFor(ee), await document.fonts.load(`16px '${ue}'`, ee).catch((Pe => {
-           console.warn("[bloxd-wasm-client] the text font did not load for", ee, Pe)
-         }))
- ... (12 more removed lines; see GitHub link above)
+         for (let DE = OE.exec(EE); DE; DE = OE.exec(EE)) {
+           const XE = cE(EE, mE, DE.index) - DE.index;
+           if (DE[0] = DE[0].slice(XE), DE.index += XE, pE.push(DE), !mE.global) break;
+           OE.lastIndex = lE(DE)
+         }
+         return pE
+       }(EE, mE, XE.notAfter) : function(EE, mE, XE) {
+         const uE = new RegExp(mE.source, `${mE.flags.replace(/[gy]/g,"")}g`),
+           OE = [];
+         for (let pE = uE.exec(EE); pE; pE = uE.exec(EE))
+           if (!XE || XE(pE)) {
+             if (OE.push(pE), !mE.global) break;
+             "" === pE[0] && (uE.lastIndex = cE(EE, mE, uE.lastIndex))
+           } else uE.lastIndex = cE(EE, mE, pE.index);
+         return OE
+       }(EE, mE, XE)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L867-L878` → after: `L4502-L4506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4502-L4506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L4502-L4506) · [Before (L867-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L867-L878)

```diff
-     function eP(ee) {
-       if (ee === Be) return;
-       const Pe = Be;
-       Be = ee,
-         function(ee) {
-           if (ze) return !0;
-           const Pe = ee.flatMap((ee => null === ee ? [] : [(0, me.gc)(ee)]));
-           for (const Ne of Ke)
-             for (const ee of Pe)
-               if (Ne.includes(ee)) return !0;
-           return !1
-         }([Pe, ee]) && ce()
+     function CE(EE, mE, XE, uE) {
+       let OE = "",
+         pE = 0;
+       for (const lE of qE(EE, mE, XE)) OE += EE.slice(pE, lE.index) + uE(lE), pE = lE.index + lE[0].length;
+       return OE + EE.slice(pE)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L881-L883` → after: `L4509-L4513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4509-L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L4509-L4513) · [Before (L881-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L881-L883)

```diff
-     function PP(ee) {
-       if ("none" === fe || null === ee) return;
-       ee(ge, "all" === fe ? 0 : Ge, new Uint8Array(0)) && (fe = "none")
+     function IE(EE, mE, XE) {
+       const uE = [];
+       let OE = 0;
+       for (const pE of qE(EE, mE, XE)) uE.push(EE.slice(OE, pE.index)), OE = pE.index + pE[0].length;
+       return [...uE, EE.slice(OE)]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L890-L995` → after: `L4518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L4518) · [Before (L890-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L890-L995)

```diff
-       const qe = Ne ? `${ee}#${Ne.join(",")}` : ee,
-         ye = NP.get(qe);
-       if (ye) return ye.image;
-       const Ye = {
-         image: null !== (Me = MP.get(qe)) && void 0 !== Me ? Me : null
-       };
-       return NP.set(qe, Ye), Pe().then((async ee => {
-         if (null === ee) return null;
-         const Pe = new Image;
-         Pe.crossOrigin = "anonymous", Pe.src = ee, await Pe.decode();
-         const Me = await createImageBitmap(Pe);
-         if (!Ne) return Me;
-         try {
-           return function(ee, Pe) {
-             let [Ne, Me, qe] = Pe;
-             const ye = (0, se.h)(ee.width, ee.height),
- ... (90 more removed lines; see GitHub link above)
+       return XE + (mE.unicode && (null !== (uE = EE.codePointAt(XE)) && void 0 !== uE ? uE : 0) > 65535 ? 2 : 1)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L998-L1006` → after: `L4521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L4521) · [Before (L998-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L998-L1006)

```diff
-   41282: (ee, Pe, Ne) => {
-     function Me() {
-       return Ne(41290)
-     }
- 
-     function qe() {
-       return Ne(41292)
-     }
- 
+   54129: EE => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1008` → after: `L4523-L4524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4523-L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L4523-L4524) · [Before (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L1008)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(ee)
+       var mE = new Error("Cannot find module '" + EE + "'");
+       throw mE.code = "MODULE_NOT_FOUND", mE
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1010-L1149` → after: `L4526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L4526) · [Before (L1010-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L1010-L1149)

```diff
-     Ne.d(Pe, {
-       b: () => ye,
-       e: () => Me,
-       f: () => qe
-     })
-   },
-   9722: (ee, Pe, Ne) => {
-     function Me(ee) {
-       let Pe = ye[ee];
-       const Ne = ee.split(" ");
-       if (Ne.splice(Ne.length - 2, 2), Ne.length > 0) {
-         const ee = Ne.join(" "),
-           Me = qe[ee];
-         Me && (Pe = Me)
-       }
-       return Pe
- ... (124 more removed lines; see GitHub link above)
+     mE.keys = () => [], mE.resolve = mE, mE.id = 54129, EE.exports = mE
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L1151-L1153` → after: `L4528-L4535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4528-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/132.js#L4528-L4535) · [Before (L1151-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/132.js#L1151-L1153)

```diff
-   41292: (ee, Pe, Ne) => {
-     ee.exports = Ne.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
-   }
+   54081: () => {},
+   54118: () => {},
+   54103: () => {},
+   54136: () => {},
+   54114: () => {},
+   54107: () => {},
+   54094: () => {},
+   54123: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/133.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/133.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61)

#### 1. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L4)

```diff
-   7899: (ee, Pe, Ne) => {
+   10056: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L6-L9) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L6-L7)

```diff
-       d: () => Ae,
-       h: () => pe
+       e: () => cE,
+       h: () => LE,
+       j: () => IE,
+       m: () => ME
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L9-L28` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L11-L18) · [Before (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L9-L28)

```diff
-     var Me = Ne(7907),
-       qe = Ne(449);
-     const ye = 120,
-       Ye = 260,
-       te = 1.15,
-       le = 1.2,
-       se = 2,
-       Qe = 1.08,
-       xe = .8,
-       Re = .95,
-       Le = 8,
-       me = "[\"')\\]\u300d\u300f\uff09]*",
-       he = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${me}$`),
-       ue = new RegExp(`[?\uff1f]${me}$`),
-       He = new RegExp(`[!\uff01]${me}$`),
-       Xe = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (4 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(7934),
+       pE = XE(2032),
+       lE = XE(7930),
+       UE = XE(10063),
+       DE = XE(1441);
+     const qE = "shaderPackListingView",
+       CE = "shaderPackListingFilterOpen";
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L30-L36` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L20) · [Before (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L30-L36)

```diff
-     function Ze(ee) {
-       let Pe = 2166136261;
-       for (let Ne = 0; Ne < ee.length; Ne++) Pe ^= ee.charCodeAt(Ne), Pe = Math.imul(Pe, 16777619);
-       return (Pe >>> 0) / 4294967295 * 2 - 1
-     }
- 
-     function je(ee) {
+     function IE() {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L38-L50` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L22-L23) · [Before (L38-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L38-L50)

```diff
-       if (Ve.test(ee)) return 1;
-       const Ne = ee.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         Me = Ne.replace(/[^0-9]/g, "");
-       if (Me.length > 0 && !/\p{L}/u.test(Ne)) return Math.min(Me.length, 4);
-       const qe = null !== (Pe = Ne.match(Se)) && void 0 !== Pe ? Pe : [];
-       if (0 === qe.length) {
-         var ye, Ye;
-         const ee = null !== (ye = null === (Ye = Ne.match(/\p{L}/gu)) || void 0 === Ye ? void 0 : Ye.length) && void 0 !== ye ? ye : 0;
-         return 0 === ee ? 0 : Math.min(Math.max(1, Math.round(ee / 2.5)), Le)
-       }
-       const te = Ne.replace(/[^\p{L}]/gu, ""),
-         le = qe.length > 1 && "e" === qe.at(-1) && te.endsWith("e") && !te.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ee.replace(/[^\p{L}]/gu, ""));
-       return Math.min(qe.length - (le ? 1 : 0), Le)
+       const [mE, XE] = (0, UE.b)(qE, OE.E[0]);
+       return [null !== (EE = OE.E.find((EE => EE === mE))) && void 0 !== EE ? EE : OE.E[0], XE]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L53-L54` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L26-L29) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L53-L54)

```diff
-     function Ke(ee) {
-       return ee.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+     function cE() {
+       (0, uE.useEffect)((() => () => {
+         window.location.pathname.startsWith(lE.X) || (0, lE.p)()
+       }), [])
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L57-L59` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L32-L33) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L57-L59)

```diff
-     function ze(ee) {
-       const Pe = ee.replace(/[^\p{L}]/gu, "");
-       return Pe.length >= 2 && Pe === Pe.toUpperCase() && Pe !== Pe.toLowerCase()
+     function LE() {
+       return (0, UE.b)(CE, !1)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L62-L141` → after: `L36-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L36-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L36-L68) · [Before (L62-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L62-L141)

```diff
-     function We(ee, Pe) {
-       var Ne;
-       const Le = Pe && (0, Me.n)(Pe),
-         me = null !== (Ne = null === Le || void 0 === Le ? void 0 : Le.syllableMs) && void 0 !== Ne ? Ne : Me.d,
-         de = function(ee) {
-           const Pe = [];
-           for (const Me of (0, qe.dc)(ee))
-             if ("string" === typeof Me)
-               for (const ee of Me.split(/(\s+)/)) {
-                 if ("" === ee) continue;
-                 if (/^\s+$/.test(ee)) {
-                   Pe.push({
-                     kind: "space",
-                     text: ee
-                   });
-                   continue
- ... (64 more removed lines; see GitHub link above)
+     function ME() {
+       const {
+         userContext: EE,
+         isUserContextUpdating: mE
+       } = (0, DE.d)(), [XE, OE] = (0, uE.useState)(null), lE = (0, uE.useRef)(new Set);
+ 
+       function UE(EE, mE) {
+         OE((XE => {
+           const uE = new Set(XE);
+           return mE ? uE.add(EE) : uE.delete(EE), uE
+         }))
+       }
+       return (0, uE.useEffect)((() => {
+         if (mE) return;
+         let XE = !1;
+         return pE.b.getFavouriteShaderPacks(EE).then((EE => {
+ ... (17 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L157-L159` → after: `L72-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L72-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L72-L107) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L157-L159)

```diff
-     var ke = Ne(1535),
-       De = Ne(1590),
-       Je = Ne(2645);
+   },
+   7930: (EE, mE, XE) => {
+     XE.d(mE, {
+       $: () => xE,
+       B: () => FE,
+       F: () => eE,
+       G: () => oE,
+       K: () => SE,
+       M: () => IE,
+       Q: () => sE,
+       T: () => AE,
+       V: () => NE,
+       W: () => WE,
+       X: () => lE,
+       ab: () => qE,
+       cb: () => UE,
+ ... (20 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L162-L164` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L110) · [Before (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L162-L164)

```diff
-       if ("string" === typeof ee) return ee;
-       const Pe = De.h.get().getCurrentLanguageCode();
-       return (0, ke.u)(Pe, ee.translationKey, (0, ke.t)(ee.params, Je.d.shown))
+       return `${lE}/${encodeURIComponent(EE)}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L168-L172` → after: `L115-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L115-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L115-L117) · [Before (L168-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L168-L172)

```diff
-       const Pe = void 0 === ee.voice ? null : (0, Me.q)(ee.voice),
-         Ne = Pe && (0, Me.n)(Pe);
-       return {
-         plan: We(ve(ee.line), Ne),
-         synth: Ne
+       CE = {
+         path: EE,
+         onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L176-L183` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L121-L122) · [Before (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L176-L183)

```diff
-     function Ae(ee) {
-       const Pe = [];
-       let Ne = [];
-       for (const [qe, ye] of ee.entries()) {
-         var Me;
-         "space" === ye.kind && (" " !== ye.text || "icon" !== (null === (Me = ee[qe + 1]) || void 0 === Me ? void 0 : Me.kind)) ? (Ne.length > 0 && Pe.push(Ne), Pe.push([ye]), Ne = []) : Ne.push(ye)
-       }
-       return Ne.length > 0 && Pe.push(Ne), Pe
+     function cE() {
+       return CE
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L185-L237` → after: `L124-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L124-L126) · [Before (L185-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L185-L237)

```diff
-   },
-   65848: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => sP
-     });
-     var Me = Ne(961),
-       qe = Ne(99),
-       ye = Ne(3955),
-       Ye = Ne(45225),
-       te = Ne(65841),
-       le = Ne(46234);
-     class se {
-       constructor() {
-         this.bounds = new Int32Array(6 * le.k), this.next = new Float64Array(4 * le.k), this.sent = new Float64Array(4 * le.k), this.wG = 0, this.midX = 0, this.midY = 0, this.midZ = 0
-       }
-       bx(ee, Pe, Ne, Me, qe) {
- ... (37 more removed lines; see GitHub link above)
+ 
+     function LE() {
+       CE = null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L239-L259` → after: `L128-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L128-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L128-L132) · [Before (L239-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L239-L259)

```diff
-     var Qe = Ne(9736),
-       xe = Ne(45249);
-     const Re = 16,
-       Le = Math.sqrt(16 / 24),
-       me = .05,
-       he = {
-         colours: [
-           [255, 130, 35],
-           [255, 95, 20]
-         ],
-         alpha: 1,
-         size: [.08, .09],
-         life: [2, 2],
-         power: [0, 0],
-         lift: 0,
-         spread: 0,
- ... (5 more removed lines; see GitHub link above)
+ 
+     function ME(EE) {
+       return EE.playerHasRank("developer") || EE.playerHasRank("admin")
+     }
+     const eE = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L261-L264` → after: `L134-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L134-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L134-L139) · [Before (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L261-L264)

```diff
-         ...he,
-         life: [Le, Le],
-         lift: -24,
-         hold: .7
+         terrain: "shaderPackListing:filterTerrain",
+         water: "shaderPackListing:filterWater",
+         models: "shaderPackListing:filterModels",
+         sky: "shaderPackListing:filterSky",
+         sunShadows: "shaderPackListing:filterShadows",
+         strict: "shaderPackListing:filterAllGames"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L268` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L147) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L268)

```diff
-       return Math.sqrt(2 * (ee / 4 - me) / 24)
+       return null === EE ? "with" : "with" === EE ? "without" : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L272-L273` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L151) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L272-L273)

```diff
-       const Pe = Qe.e[ee];
-       return 0 !== ee && !Pe.model && !Pe.dR && !Pe.transTex
+       return "with" === EE ? "only" : null === EE ? "include" : void 0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L290` → after: `L154-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L154-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L154-L156) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L290)

```diff
-     function Se() {
+     function TE(EE, mE) {
+       const XE = PE(EE, mE),
+         uE = EE => EE.filter((EE => EE !== mE));
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L292-L418` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L158-L159) · [Before (L292-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L292-L418)

```diff
-         xs: new Int32Array(Re),
-         ys: new Int32Array(Re),
-         zs: new Int32Array(Re),
-         ceilings: new Uint16Array(Re)
-       }
-     }
-     class Ze {
-       constructor(ee, Pe) {
-         this.lava = ee, this.fluidColumn = Pe, this.hang = new te.f(he, 4, Ve), this.land = new te.f(de, 4, Ve), this.falls = Array.from({
-           length: 33
-         }, ((ee, Pe) => new te.f(function(ee) {
-           if (0 === ee) return ue;
-           const Pe = He(ee) + .05;
-           return {
-             ...ue,
-             life: [Pe, Pe],
- ... (111 more removed lines; see GitHub link above)
+         withFeatures: null === XE ? [...EE.withFeatures, mE] : uE(EE.withFeatures),
+         withoutFeatures: "with" === XE ? [...EE.withoutFeatures, mE] : uE(EE.withoutFeatures)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L421-L555` → after: `L162-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L162-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L162-L182) · [Before (L421-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L421-L555)

```diff
-     class Ke {
-       constructor() {
-         this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
-       }
-       get isIn() {
-         return this.held
-       }
-       get busy() {
-         return this.held || this.inSinceMs !== 1 / 0
-       }
-       update(ee, Pe, Ne) {
-         return ee ? (this.outSinceMs = -1 / 0, this.redip && Ne - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = Ne), Ne - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = … [truncated]
-       }
-       lift(ee) {
-         this.reset(), this.redip = !0, this.dryFromMs = ee
-       }
- ... (119 more removed lines; see GitHub link above)
+     const yE = "section",
+       bE = "sort",
+       HE = "filters",
+       hE = "q",
+       jE = "banned",
+       zE = "popular",
+       QE = "strict";
+ 
+     function SE(EE) {
+       var mE, XE, OE;
+       const lE = EE.get(yE),
+         UE = (null !== (mE = EE.get(HE)) && void 0 !== mE ? mE : QE).split(","),
+         DE = EE.get(jE);
+       return {
+         section: "favourites" === lE || "mine" === lE ? lE : "explore",
+         sort: null !== (XE = uE.w.find((mE => mE === EE.get(bE)))) && void 0 !== XE ? XE : zE,
+ ... (5 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L563-L564` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L186-L189) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L563-L564)

```diff
-     function Ue() {
-       return !0
+     function iE(EE, mE) {
+       var XE;
+       const uE = fE(mE);
+       (0, pE.f)(EE, yE, "explore" === mE.section ? null : mE.section), (0, pE.f)(EE, bE, mE.sort === zE ? null : mE.sort), (0, pE.f)(EE, HE, uE === QE ? null : uE), (0, pE.f)(EE, hE, mE.searchQuery), (0, pE.f)(EE, jE, null !== (XE = JE(mE.banned)) && void 0 !== XE ? XE : null), ( … [truncated]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L567-L568` → after: `L192-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L192-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L192-L202) · [Before (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L567-L568)

```diff
-     function we(ee, Pe, Ne, Me) {
-       return (ee - Me[0]) ** 2 + (Pe - Me[1]) ** 2 + (Ne - Me[2]) ** 2
+     function sE(EE) {
+       const mE = new URLSearchParams;
+       return iE(mE, {
+         section: "explore",
+         sort: zE,
+         withFeatures: "strict" === EE ? [EE] : [EE, "strict"],
+         withoutFeatures: [],
+         searchQuery: null,
+         pageNumber: 1,
+         banned: "without"
+       }), `${lE}?${mE.toString()}`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L571-L572` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L205-L206) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L571-L572)

```diff
-     function Ee(ee, Pe) {
-       ee[0] = Pe[0], ee[1] = Pe[1], ee[2] = Pe[2]
+     function RE(EE) {
+       return fE(EE) === QE
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L575-L576` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L209-L210) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L575-L576)

```diff
-     function Te(ee, Pe, Ne, Me) {
-       ee[0] = Pe, ee[1] = Ne, ee[2] = Me
+     function BE(EE) {
+       return null !== EE.searchQuery || "with" === EE.banned || fE(EE) !== QE
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L580-L581` → after: `L214-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L214-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L214-L217) · [Before (L580-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L580-L581)

```diff
-       let [Pe, Ne] = ee;
-       return Pe + Math.random() * (Ne - Pe)
+       return eE.flatMap((mE => {
+         const XE = PE(EE, mE);
+         return "with" === XE ? [mE] : "without" === XE ? [`-${mE}`] : []
+       })).join(",")
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L583-L631` → after: `L219-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L219-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L219-L222) · [Before (L583-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L583-L631)

```diff
-     const ge = 17,
-       Ge = Math.ceil(4.25),
-       re = 64,
-       Be = 6 - .3 * Math.SQRT2,
-       Ce = {
-         colours: [
-           [255, 205, 95],
-           [255, 120, 35]
-         ],
-         alpha: 1,
-         size: [.05, .09],
-         life: [1.2, 2.2],
-         power: [.5, 1],
-         lift: -.1,
-         spread: .3,
-         count: 1,
- ... (33 more removed lines; see GitHub link above)
+     const KE = {
+         popular: "shaderPackListing:sortPopular",
+         updated: "shaderPackListing:sortUpdated",
+         newest: "shaderPackListing:sortNewest"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L634-L652` → after: `L225-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L225-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L225-L230) · [Before (L634-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L634-L652)

```diff
-         ...Ie,
-         size: [.165, .3],
-         life: [2.2, 3.4],
-         power: [.3, .5],
-         lift: .08,
-         spread: .12
-       },
-       Oe = [.45, 0, .45],
-       ce = [.04, 0, .04],
-       ae = [.08, 0, .08],
-       be = [.35, 0, .35];
- 
-     function eP(ee, Pe) {
-       return Math.ceil((Pe * ee.life[1] + 1) * ee.count)
-     }
-     const PP = eP(Ce, 4),
- ... (3 more removed lines; see GitHub link above)
+         forest: "shaderPackListing:viewForest",
+         desert: "shaderPackListing:viewDesert",
+         water: "shaderPackListing:viewWater",
+         night: "shaderPackListing:viewNight",
+         cave: "shaderPackListing:viewCave"
+       };
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L654-L655` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L232-L233) · [Before (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L654-L655)

```diff
-     function yP(ee, Pe, Ne, Me, qe, ye, Ye) {
-       ee.xs[Pe] = Ne, ee.ys[Pe] = Me, ee.zs[Pe] = qe, ee.blockIds[Pe] = ye, ee.surfaceYs[Pe] = Ye
+     function WE(EE) {
+       return Math.round(100 * Math.max(0, 1 - 1 / EE))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L658-L761` → after: `L236-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L236-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L236-L271) · [Before (L658-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L658-L761)

```diff
-     function YP() {
-       return {
-         xs: new Int32Array(re),
-         ys: new Int32Array(re),
-         zs: new Int32Array(re),
-         blockIds: new Uint16Array(re),
-         surfaceYs: new Float32Array(re)
-       }
-     }
-     class tP {
-       constructor(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.localPlayerId = ee, this.sounds = Pe, this.lava = new Uint8Array(65536), this.fluidColumn = (0, Ye.m)(), this.embers = new te.f(Ce, PP, Oe), this.pops = new te.f(fe, NP, ce), this.popSmoke = new te.f(Ie, MP, ae), this.smoke = new te.f(ie, qP, be), this.drips = new Ze … [truncated]
-         for (const Ne of (0, Ye.d)("lava")) this.lava[Ne] = 1;
-         this.eye = Pe ? new ze(ee, this.lava) : null
-       }
- ... (88 more removed lines; see GitHub link above)
+     function xE(EE, mE, XE, OE) {
+       const pE = [];
+       EE.isBanned && pE.push({
+         tone: "warning",
+         text: OE("shaderPackListing:ownerBanned"),
+         detail: null
+       });
+       const {
+         pending: lE
+       } = EE;
+       if (null === EE.brokenError || lE && !lE.error || pE.push({
+           tone: "warning",
+           text: OE("shaderPackListing:ownerBroken"),
+           detail: EE.brokenError
+         }), null !== lE && void 0 !== lE && lE.error) pE.push({
+         tone: "warning",
+ ... (20 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L764-L765` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L274-L275) · [Before (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L764-L765)

```diff
-     function lP(ee, Pe, Ne, Me, qe) {
-       return Math.min(ee + Math.min(Pe / Ne, Me) * qe, 2)
+     function NE(EE) {
+       return Math.max(1, Math.round(EE / 1024))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L768-L785` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L278-L279) · [Before (L768-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L768-L785)

```diff
-     function sP(ee, Pe) {
-       let Ne;
-       const ye = new tP(ee, new Ae(ee, Pe));
-       return {
-         onCreate(ee) {
-           Ne = ee,
-             function() {
-               return "undefined" !== typeof window && (ee = (0, qe.isMobile)(), Pe = (0, Me.d)(), ee && null !== Pe && QP.has(Pe));
-               var ee, Pe
-             }() && ye.drawNoParticles()
-         },
-         onAfterRender(ee) {
-           ye.onAfterRender(Ne, ee)
-         },
-         onClose() {
-           ye.dispose(Ne)
- ... (2 more removed lines; see GitHub link above)
+     function FE(EE, mE, XE) {
+       return EE instanceof OE.d && EE.errorMessageForUser ? EE.errorMessageForUser : mE(XE)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L789` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L282) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L789)

```diff
-   65841: (ee, Pe, Ne) => {
+   10063: (EE, mE, XE) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L791-L792` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L284) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L791-L792)

```diff
-       e: () => Me,
-       f: () => ye
+       b: () => pE
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L794-L860` → after: `L286-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L286-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L286-L294) · [Before (L794-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L794-L860)

```diff
-     const Me = 1 / .6,
-       qe = {
-         kind: "smokePuff"
-       };
-     class ye {
-       constructor(ee, Pe, Ne) {
-         this.style = ee, this.capacity = Pe, this.half = Ne, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
-       }
-       emit(ee, Pe, Ne) {
-         var Me;
-         let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
-         if (Ne === this.lastFrame) return !1;
-         if (this.lastFrame = Ne, this.hidden) return !0;
-         this.particles && !this.particles.isLive() && this.dispose();
-         const ye = null !== (Me = this.particles) && void 0 !== Me ? Me : this.make(ee, Pe, Ne);
-         return ye && (ye.moveTo(Pe, this.half), ye.emit(qe)), !0
- ... (51 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(51);
+ 
+     function pE(EE, mE) {
+       var XE;
+       const [pE, lE] = (0, uE.useState)(null !== (XE = OE.f.getItem(EE)) && void 0 !== XE ? XE : mE);
+       return [pE, mE => {
+         OE.f.setItem(EE, mE), lE(mE)
+       }]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L863` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L297) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L863)

```diff
-   7907: (ee, Pe, Ne) => {
+   7934: (EE, mE, XE) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L865` → after: `L299-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L299-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L299-L307) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L865)

```diff
-       d: () => qe,
+       B: () => lE,
+       E: () => uE,
+       H: () => cE,
+       J: () => CE,
+       N: () => yE,
+       Q: () => IE,
+       R: () => qE,
+       c: () => eE,
+       e: () => PE,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L869` → after: `L314-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L314-L317) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L869)

```diff
-       q: () => Ye
+       r: () => OE,
+       u: () => bE,
+       w: () => pE,
+       z: () => UE
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L871-L974` → after: `L319-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L319-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L319-L323) · [Before (L871-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L871-L974)

```diff
-     const Me = ["sine", "triangle", "square", "sawtooth"],
-       qe = 55,
-       ye = {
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
- ... (88 more removed lines; see GitHub link above)
+     const uE = ["forest", "desert", "water", "night", "cave"];
+     const OE = {
+         full: {
+           width: 3840,
+           height: 2160
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L976-L991` → after: `L325-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L325-L327) · [Before (L976-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L976-L991)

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
+         large: {
+           width: 1920,
+           height: 1080
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L993-L1008` → after: `L329-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L329-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L329-L331) · [Before (L993-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L993-L1008)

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
+         thumb: {
+           width: 640,
+           height: 360
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1010` → after: `L333-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L333-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L333-L337) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L1010)

```diff
-       };
+       },
+       pE = ["popular", "updated", "newest"],
+       lE = 3,
+       UE = 32,
+       DE = 300;
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1012-L1013` → after: `L339-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L339-L340) · [Before (L1012-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L1012-L1013)

```diff
-     function Ye(ee) {
-       return "string" !== typeof ee ? ee : Object.hasOwn(ye, ee) ? ye[ee] : null
+     function qE(EE, mE) {
+       return EE.slice(0, mE).replace(/[\uD800-\uDBFF]$/, "")
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1016-L1017` → after: `L346-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L346-L349) · [Before (L1016-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L1016-L1017)

```diff
-     function te(ee, Pe, Ne) {
-       return Math.min(Ne, Math.max(Pe, ee))
+     function LE(EE) {
+       const mE = EE,
+         XE = null === mE || void 0 === mE ? void 0 : mE.files;
+       return "number" === typeof(null === mE || void 0 === mE ? void 0 : mE.apiVersion) && "string" === typeof mE.name && (null === mE.author || "string" === typeof mE.author) && (void 0 === mE.keepCircleShadows || "boolean" === typeof mE.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1020-L1025` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L352) · [Before (L1020-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L1020-L1025)

```diff
-     function le(ee) {
-       const Pe = te(ee.durationMs, 10, 500),
-         Ne = te(ee.attackMs, 0, Pe),
-         {
-           intonation: qe
-         } = ee;
+     function ME(EE, mE) {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1027-L1041` → after: `L354-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/133.js#L354-L358) · [Before (L1027-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/133.js#L1027-L1041)

```diff
-         waveform: Me.includes(ee.waveform) ? ee.waveform : "sine",
-         pitchHz: te(ee.pitchHz, 20, 4e3),
-         glideSemitones: te(ee.glideSemitones, -24, 24),
-         durationMs: Pe,
-         attackMs: Ne,
-         releaseMs: te(ee.releaseMs, 0, Pe - Ne),
-         lowpassHz: null === ee.lowpassHz ? null : te(ee.lowpassHz, 20, 2e4),
-         volume: te(ee.volume, 0, 2),
-         intonation: {
-           variationSemitones: te(qe.variationSemitones, 0, 6),
-           declineSemitones: te(qe.declineSemitones, 0, 12),
-           questionRiseSemitones: te(qe.questionRiseSemitones, 0, 12),
-           exclaimLiftSemitones: te(qe.exclaimLiftSemitones, 0, 12)
-         },
-         syllableMs: te(ee.syllableMs, 25, 200)
+         apiVersion: mE.apiVersion,
+         name: EE.name,
+         author: EE.ownerName,
+         description: EE.description || null,
+         keepCircleShadows: !0 === mE.keepCircleShadows
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/134.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/134.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/134.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/134.js#L4)

```diff
-   7918: (ee, Pe, Ne) => {
+   44109: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L6-L13` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/134.js#L6) · [Before (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/134.js#L6-L13)

```diff
-       Howl: () => qe.Howl,
-       Howler: () => qe.Howler,
-       howlerOutput: () => le,
-       howlerResumed: () => Ze,
-       musicOutput: () => Ve,
-       readyAudioContext: () => Ke,
-       resumeHowler: () => Se,
-       whenAudioOutput: () => ue
+       ShaderPackCategory: () => Cm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L15-L19` → after: `L8-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L8-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/134.js#L8-L118) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/134.js#L15-L19)

```diff
-     var Me, qe = Ne(7924),
-       ye = Ne(2187),
-       Ye = Ne(7276);
-     const te = qe.Howler,
-       le = te;
+     var uE = XE(86),
+       OE = XE(1991),
+       pE = XE(1530),
+       lE = XE(129),
+       UE = XE(10098),
+       DE = XE(1048),
+       qE = XE(5758),
+       CE = XE(10127),
+       IE = XE(10115),
+       cE = XE(5777),
+       LE = XE(10120),
+       ME = XE(5782),
+       eE = XE(5801),
+       AE = XE(7930),
+       PE = XE(10135),
+       oE = XE(10156),
+ ... (95 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L23-L26` → after: `L223-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L223-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/134.js#L223-L1038) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/134.js#L23-L26)

```diff
-       if (te.ctx || !te.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ye.k)()) return;
-       const Ne = navigator.audioSession;
-       let Me;
-       "auto" === (null === Ne || void 0 === Ne ? void 0 : Ne.type) && (Ne.type = "ambient");
+       let {
+         stored: uE,
+         checking: OE,
+         webGpuUsable: pE,
+         changePending: lE,
+         compiler: UE,
+         t: DE
+       } = EE;
+       const qE = function(EE, mE, XE, uE, OE) {
+           const pE = (0, CE.storedPackOutcome)(EE, OE);
+           return "none" === pE.kind ? "noCompiler" === pE.reason ? mE ? "checking" : "noCompiler" : "presetOff" === pE.reason ? (0, CE.shaderPackNeedsCheck)(EE, OE) ? zE(mE, XE) : "failedRecheck" : "otherApiVersion" === pE.reason ? "wrongApiVersion" : "failed" : (0, yE.t)() ? "ha … [truncated]
+         }(uE, OE, pE, lE, UE),
+         cE = "failed" === qE || "failedRecheck" === qE,
+         LE = cE || "wrongApiVersion" === qE || "noCompiler" === qE,
+         ME = "ready" === qE || "readyAfterReload" === qE,
+         eE = ME ? uE.validation.offInStrict : [],
+ ... (800 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L28-L66` → after: `L1040-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1040-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/134.js#L1040-L1077) · [Before (L28-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/134.js#L28-L66)

```diff
-         Me = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const qe = Me.createGain();
-       qe.gain.setValueAtTime(te._muted ? 0 : null !== (ee = te._volume) && void 0 !== ee ? ee : 1, Me.currentTime), qe.connect(Me.destination), te.ctx = Me, te.masterGain = qe, null === (Pe = te._setup) || void 0 === Pe || Pe.call(te)
-     }
-     te._mobileUnloaded = !0;
-     const Qe = te.volume.bind(qe.Howler);
-     te.volume = function() {
-       return se(), Qe(...arguments)
-     };
-     const xe = te.mute.bind(qe.Howler);
-     te.mute = ee => (se(), xe(ee));
- ... (23 more removed lines; see GitHub link above)
+         const XE = await Promise.all(mE.validationModules.map((mE => async function(EE, mE, XE) {
+           mE.pushErrorScope("validation");
+           const uE = mE.createShaderModule({
+               code: XE.code
+             }),
+             OE = mE.popErrorScope(),
+             {
+               messages: pE
+             } = await uE.getCompilationInfo(),
+             lE = pE.filter((EE => "error" === EE.type)).map((mE => EE.mapValidationMessage(XE, mE))),
+             UE = await OE;
+           UE && 0 === lE.length && lE.push({
+             file: null,
+             line: 0,
+             message: UE.message,
+             variants: [XE.key]
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L68-L76` → after: `L1079-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1079-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/134.js#L1079-L1128) · [Before (L68-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/134.js#L68-L76)

```diff
-     }
-     te._setup = function() {
-       if (null === he || void 0 === he || he.call(this), te.ctx && te.masterGain && me.length > 0) {
-         const Pe = me;
-         me = [];
-         for (const Ne of Pe) try {
-           Ne()
-         } catch (ee) {
-           console.error("Audio output waiter failed", ee)
+         };
+       return await (0, pE.replaceShaderPack)(EE, IE, mE) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IE
+     }
+ 
+     function ME(EE, mE, XE) {
+       return {
+         headerVersion: (0, pE.pageShaderPackValidationVersion)(EE),
+         ok: 0 === mE.length,
+         errors: mE.slice(0, DE),
+         moreErrors: Math.max(0, mE.length - DE),
+         offInStrict: XE.offInStrict,
+         warnings: XE.warnings
+       }
+     }
+   },
+   7934: (EE, mE, XE) => {
+ ... (34 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L78-L166` → after: `L1130-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1130-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/134.js#L1130-L1167) · [Before (L78-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/134.js#L78-L166)

```diff
-       }
-     }, (0, Ye.k)() && (te._unlockAudio = () => {
-       const ee = te.ctx;
-       if (te._audioUnlocked || !ee) return;
-       te.autoUnlock = !1;
-       const Pe = ee.createBuffer(1, 1, 22050);
-       te._scratchBuffer = Pe;
-       const Ne = new AbortController;
-       let Me = "afterPaint";
-       const qe = () => {
-           var Me;
-           if (te._audioUnlocked) return;
-           null === (Me = te._autoResume) || void 0 === Me || Me.call(te);
-           const qe = ee.createBufferSource();
-           qe.buffer = Pe, qe.connect(ee.destination), qe.start(0), ee.resume().catch((() => {})), qe.onended = () => {
-             qe.disconnect(0), te._audioUnlocked = !0, Ne.abort();
- ... (73 more removed lines; see GitHub link above)
+       },
+       pE = ["popular", "updated", "newest"],
+       lE = 3,
+       UE = 32,
+       DE = 300;
+ 
+     function qE(EE, mE) {
+       return EE.slice(0, mE).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const CE = 64,
+       IE = 512,
+       cE = 18e5;
+ 
+     function LE(EE) {
+       const mE = EE,
+         XE = null === mE || void 0 === mE ? void 0 : mE.files;
+ ... (22 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L168-L179` → after: `L1169-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1169-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/134.js#L1169-L1182) · [Before (L168-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/134.js#L168-L179)

```diff
-       te.state = "running";
-       for (const Pe of te._howls) Pe._emit("resume");
-       null === (ee = te._autoSuspend) || void 0 === ee || ee.call(te)
-     }
- 
-     function Ke() {
-       var ee;
-       (te.volume(), te.ctx && te.autoUnlock) && (null === (ee = te._unlockAudio) || void 0 === ee || ee.call(te))
-     }
-     de && (te._autoSuspend = () => Xe > 0 ? qe.Howler : de()), Promise.all([Ne.e(260), Ne.e(259)]).then((() => Ne(13342))).catch((ee => {
-       console.error("Button click sound failed to load", ee)
-     }))
+       return EE === oE || null !== (mE = null === EE || void 0 === EE ? void 0 : EE.startsWith(JE)) && void 0 !== mE && mE
+     }
+ 
+     function yE(EE, mE) {
+       return `shaderPacks/${EE}/${mE}.json`
+     }
+ 
+     function bE(EE, mE, XE, uE) {
+       return null === mE.renderId ? HE(EE, mE.baselineVersion, XE, uE) : `${EE}/${function(EE,mE,XE,uE){return`shaderPacks/${EE}/${mE}/${XE}-${uE}.webp`}(mE.packId,mE.renderId,XE,uE)}`
+     }
+ 
+     function HE(EE, mE, XE, uE) {
+       return `${EE}/${function(EE,mE,XE){return`shaderPacks/baseline/${EE}/${mE}-${XE}.webp`}(mE,XE,uE)}`
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/135.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/135.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/135.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/135.js#L2)

```diff
- export const ids = [134, 135, 259];
+ export const ids = [135];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L13` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/135.js#L4-L6) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/135.js#L4-L13)

```diff
-   7918: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       Howl: () => qe.Howl,
-       Howler: () => qe.Howler,
-       howlerOutput: () => le,
-       howlerResumed: () => Ze,
-       musicOutput: () => Ve,
-       readyAudioContext: () => Ke,
-       resumeHowler: () => Se,
-       whenAudioOutput: () => ue
+   38499: (EE, mE, XE) => {
+     XE.d(mE, {
+       startHarnessShaderPack: () => IE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L15-L21` → after: `L8-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L8-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/135.js#L8-L170) · [Before (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/135.js#L15-L21)

```diff
-     var Me, qe = Ne(7924),
-       ye = Ne(2187),
-       Ye = Ne(7276);
-     const te = qe.Howler,
-       le = te;
- 
-     function se() {
+     var uE = XE(7934),
+       OE = XE(5769),
+       pE = XE(5755),
+       lE = XE(10098),
+       UE = XE(5766),
+       DE = XE(5726),
+       qE = XE(5810),
+       CE = XE(10115);
+     async function IE(EE, mE) {
+       const {
+         stored: XE,
+         info: IE
+       } = await async function(EE, mE) {
+         const XE = await async function(EE) {
+           const mE = await fetch(EE);
+           if (!mE.ok) throw new Error(`Couldn't fetch the shader pack at ${EE}: HTTP ${mE.status}`);
+ ... (147 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L23-L66` → after: `L172-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L172-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/135.js#L172-L181) · [Before (L23-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/135.js#L23-L66)

```diff
-       if (te.ctx || !te.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ye.k)()) return;
-       const Ne = navigator.audioSession;
-       let Me;
-       "auto" === (null === Ne || void 0 === Ne ? void 0 : Ne.type) && (Ne.type = "ambient");
-       try {
-         Me = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const qe = Me.createGain();
-       qe.gain.setValueAtTime(te._muted ? 0 : null !== (ee = te._volume) && void 0 !== ee ? ee : 1, Me.currentTime), qe.connect(Me.destination), te.ctx = Me, te.masterGain = qe, null === (Pe = te._setup) || void 0 === Pe || Pe.call(te)
-     }
-     te._mobileUnloaded = !0;
-     const Qe = te.volume.bind(qe.Howler);
- ... (28 more removed lines; see GitHub link above)
+       let DE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => mE.WG((0, pE.storedShaderPackFiles)(EE), (0, lE.shaderPackTextures)());
+       if (!(0, pE.shaderPackNeedsCheck)(EE, mE) || (0, pE.isOtherApiVersion)(EE) || null !== (XE = EE.validation) && void 0 !== XE && XE.failedInGame) return EE;
+       const qE = await cE(mE, DE(), (0, OE.shippedPresetOf)(EE), (0, UE.w)());
+       if (!qE) return EE;
+       const CE = !1 === (null === (uE = EE.validation) || void 0 === uE ? void 0 : uE.ok) && !EE.validation.fromRecheck,
+         IE = {
+           ...EE,
+           validation: CE ? qE : {
+             ...qE,
+             fromRecheck: !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L68-L95` → after: `L183-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L183-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/135.js#L183-L224) · [Before (L68-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/135.js#L68-L95)

```diff
-     }
-     te._setup = function() {
-       if (null === he || void 0 === he || he.call(this), te.ctx && te.masterGain && me.length > 0) {
-         const Pe = me;
-         me = [];
-         for (const Ne of Pe) try {
-           Ne()
-         } catch (ee) {
-           console.error("Audio output waiter failed", ee)
-         }
-       }
-     }, (0, Ye.k)() && (te._unlockAudio = () => {
-       const ee = te.ctx;
-       if (te._audioUnlocked || !ee) return;
-       te.autoUnlock = !1;
-       const Pe = ee.createBuffer(1, 1, 22050);
- ... (12 more removed lines; see GitHub link above)
+         };
+       return await (0, pE.replaceShaderPack)(EE, IE, mE) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IE
+     }
+ 
+     function ME(EE, mE, XE) {
+       return {
+         headerVersion: (0, pE.pageShaderPackValidationVersion)(EE),
+         ok: 0 === mE.length,
+         errors: mE.slice(0, DE),
+         moreErrors: Math.max(0, mE.length - DE),
+         offInStrict: XE.offInStrict,
+         warnings: XE.warnings
+       }
+     }
+   },
+   7934: (EE, mE, XE) => {
+ ... (26 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L97-L98` → after: `L226-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L226-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/135.js#L226-L228) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/135.js#L97-L98)

```diff
-         le = () => {
-           He(), qe()
+         large: {
+           width: 1920,
+           height: 1080
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L100-L166` → after: `L230-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L230-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/135.js#L230-L271) · [Before (L100-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/135.js#L100-L166)

```diff
-         se = Pe => {
-           if (He(), "inTap" === Me) {
-             if ("running" === ee.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), qe()
-           } else "afterPaint" === Me && (Me = "queued", (0, ye.d)(Pe.timeStamp, (() => {
-             Me = "inTap", qe()
-           })))
-         };
-       for (const ye of ["touchstart", "touchend"]) document.addEventListener(ye, le, {
-         capture: !0,
-         signal: Ne.signal
-       });
-       for (const ye of Ye.e) document.addEventListener(ye, se, {
-         capture: !0,
-         signal: Ne.signal
-       })
- ... (51 more removed lines; see GitHub link above)
+         thumb: {
+           width: 640,
+           height: 360
+         }
+       },
+       pE = ["popular", "updated", "newest"],
+       lE = 3,
+       UE = 32,
+       DE = 300;
+ 
+     function qE(EE, mE) {
+       return EE.slice(0, mE).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const CE = 64,
+       IE = 512,
+       cE = 18e5;
+ ... (26 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L168-L194` → after: `L273-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L273-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/135.js#L273-L286) · [Before (L168-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/135.js#L168-L194)

```diff
-       te.state = "running";
-       for (const Pe of te._howls) Pe._emit("resume");
-       null === (ee = te._autoSuspend) || void 0 === ee || ee.call(te)
-     }
- 
-     function Ke() {
-       var ee;
-       (te.volume(), te.ctx && te.autoUnlock) && (null === (ee = te._unlockAudio) || void 0 === ee || ee.call(te))
-     }
-     de && (te._autoSuspend = () => Xe > 0 ? qe.Howler : de()), Promise.all([Ne.e(260), Ne.e(259)]).then((() => Ne(13342))).catch((ee => {
-       console.error("Button click sound failed to load", ee)
-     }))
-   },
-   13342: (ee, Pe, Ne) => {
-     Ne.r(Pe);
-     var Me = Ne(7918),
- ... (11 more removed lines; see GitHub link above)
+       return EE === oE || null !== (mE = null === EE || void 0 === EE ? void 0 : EE.startsWith(JE)) && void 0 !== mE && mE
+     }
+ 
+     function yE(EE, mE) {
+       return `shaderPacks/${EE}/${mE}.json`
+     }
+ 
+     function bE(EE, mE, XE, uE) {
+       return null === mE.renderId ? HE(EE, mE.baselineVersion, XE, uE) : `${EE}/${function(EE,mE,XE,uE){return`shaderPacks/${EE}/${mE}/${XE}-${uE}.webp`}(mE.packId,mE.renderId,XE,uE)}`
+     }
+ 
+     function HE(EE, mE, XE, uE) {
+       return `${EE}/${function(EE,mE,XE){return`shaderPacks/baseline/${EE}/${mE}-${XE}.webp`}(mE,XE,uE)}`
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/136.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/136.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00)

#### 1. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/136.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [134, 136];
+ export const ids = [136, 192];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/136.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/136.js#L4-L7)

```diff
-   38486: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       countDecodesAs: () => xe,
-       decodedAudio: () => Re
+   43482: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => LE,
+       installListedShaderPack: () => cE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L9-L13` → after: `L9-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L9-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/136.js#L9-L315) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/136.js#L9-L13)

```diff
-     var Me = Ne(6032),
-       qe = Ne(7918);
-     const ye = qe.Howler,
-       Ye = new Map;
-     let te = 0;
+     var uE = XE(7934),
+       OE = XE(5769),
+       pE = XE(1547),
+       lE = XE(10098),
+       UE = XE(5766),
+       DE = XE(5758),
+       qE = XE(5801),
+       CE = XE(10127),
+       IE = XE(10115);
+     async function cE(EE) {
+       const mE = await (0, lE.loadPageShaderPackCompiler)();
+       if (null === mE) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const XE = await LE(EE, mE);
+ ... (291 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L15-L16` → after: `L317-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L317-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/136.js#L317-L328) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/136.js#L15-L16)

```diff
-         song: 0,
-         sound: 0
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L18-L19` → after: `L330-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L330-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/136.js#L330-L333) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/136.js#L18-L19)

```diff
-       se = new WeakMap,
-       Qe = new WeakSet;
+       pE = ["popular", "updated", "newest"],
+       lE = 3,
+       UE = 32,
+       DE = 300;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L22-L25` → after: `L336-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L336-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/136.js#L336-L348) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/136.js#L22-L25)

```diff
-       return se.set(ee, Pe), ee
-     }
- 
-     function Re() {
+       return EE.slice(0, mE).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const CE = 64,
+       IE = 512,
+       cE = 18e5;
+ 
+     function LE(EE) {
+       const mE = EE,
+         XE = null === mE || void 0 === mE ? void 0 : mE.files;
+       return "number" === typeof(null === mE || void 0 === mE ? void 0 : mE.apiVersion) && "string" === typeof mE.name && (null === mE.author || "string" === typeof mE.author) && (void 0 === mE.keepCircleShadows || "boolean" === typeof mE.keepCircleShadows) && "object" === typeof … [truncated]
+     }
+ 
+     function ME(EE, mE) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L27-L31` → after: `L350-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L350-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/136.js#L350-L358) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/136.js#L27-L31)

```diff
-         bytes: te,
-         songsDecoded: le.song,
-         soundsDecoded: le.sound
-       }
-     }
+         apiVersion: mE.apiVersion,
+         name: EE.name,
+         author: EE.ownerName,
+         description: EE.description || null,
+         keepCircleShadows: !0 === mE.keepCircleShadows
+       }
+     }
+     const eE = "Bloxdhub",
+       AE = "https://bloxdhub.com/shaders";
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L34-L123` → after: `L361-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L361-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/136.js#L361-L364) · [Before (L34-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/136.js#L34-L123)

```diff
-       if (Qe.has(ee)) return;
-       Qe.add(ee);
-       const Pe = 1 === ee.decodeAudioData.length,
-         Ne = ee.decodeAudioData.bind(ee);
-       ee.decodeAudioData = (ee, Me, qe) => {
-         const Qe = ee => {
-           const Pe = ye._howls.filter((ee => "loaded" !== ee._state));
-           try {
-             null === Me || void 0 === Me || Me(ee)
-           } finally {
-             const Ne = Pe.find((ee => "loaded" === ee._state));
-             void 0 !== Ne && "string" === typeof Ne._src && function(ee, Pe, Ne) {
-               var Me;
-               te += Ne - (null !== (Me = Ye.get(Pe)) && void 0 !== Me ? Me : 0), Ye.set(Pe, Ne);
-               const qe = se.get(ee);
-               void 0 !== qe && le[qe]++
- ... (74 more removed lines; see GitHub link above)
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(EE)}`
+     }
+     const oE = "Screenshot generation failed.",
+       JE = "Its screenshots couldn't be generated:";
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L241-L252` → after: `L368-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L368-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/136.js#L368-L381) · [Before (L241-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/136.js#L241-L252)

```diff
-       te.state = "running";
-       for (const Pe of te._howls) Pe._emit("resume");
-       null === (ee = te._autoSuspend) || void 0 === ee || ee.call(te)
-     }
- 
-     function Ke() {
-       var ee;
-       (te.volume(), te.ctx && te.autoUnlock) && (null === (ee = te._unlockAudio) || void 0 === ee || ee.call(te))
-     }
-     de && (te._autoSuspend = () => Xe > 0 ? qe.Howler : de()), Promise.all([Ne.e(260), Ne.e(259)]).then((() => Ne(13342))).catch((ee => {
-       console.error("Button click sound failed to load", ee)
-     }))
+       return EE === oE || null !== (mE = null === EE || void 0 === EE ? void 0 : EE.startsWith(JE)) && void 0 !== mE && mE
+     }
+ 
+     function yE(EE, mE) {
+       return `shaderPacks/${EE}/${mE}.json`
+     }
+ 
+     function bE(EE, mE, XE, uE) {
+       return null === mE.renderId ? HE(EE, mE.baselineVersion, XE, uE) : `${EE}/${function(EE,mE,XE,uE){return`shaderPacks/${EE}/${mE}/${XE}-${uE}.webp`}(mE.packId,mE.renderId,XE,uE)}`
+     }
+ 
+     function HE(EE, mE, XE, uE) {
+       return `${EE}/${function(EE,mE,XE){return`shaderPacks/baseline/${EE}/${mE}-${XE}.webp`}(mE,XE,uE)}`
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/137.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/137.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [134, 136, 137];
+ export const ids = [137];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L297` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/137.js#L4) · [Before (L4-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/137.js#L4-L297)

```diff
-   38486: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       countDecodesAs: () => xe,
-       decodedAudio: () => Re
-     });
-     var Me = Ne(6032),
-       qe = Ne(7918);
-     const ye = qe.Howler,
-       Ye = new Map;
-     let te = 0;
-     const le = {
-         song: 0,
-         sound: 0
-       },
-       se = new WeakMap,
-       Qe = new WeakSet;
- ... (278 more removed lines; see GitHub link above)
+   7944: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L568` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/137.js#L9-L11) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/137.js#L568)

```diff
-       j: () => ue
+       l: () => LE,
+       o: () => CE,
+       s: () => IE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L570-L571` → after: `L13-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/137.js#L13-L16) · [Before (L570-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/137.js#L570-L571)

```diff
-     var Me = Ne(1723),
-       qe = Ne(7918);
+     var uE = XE(86),
+       OE = XE(2032),
+       pE = XE(4778),
+       lE = XE(1441);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L573-L575` → after: `L18-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L18-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/137.js#L18-L176) · [Before (L573-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/137.js#L573-L575)

```diff
-         water: {
-           hz: 1600,
-           q: 1
+         kind: "loading"
+       },
+       DE = "own";
+     const qE = new class {
+       constructor() {
+         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
+       }
+       getState() {
+         return this.states
+       }
+       subscribe(EE) {
+         return this.listeners.add(EE), () => {
+           this.listeners.delete(EE)
+         }
+       }
+       load(EE, mE, XE) {
+ ... (143 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L577-L579` → after: `L178-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L178-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/137.js#L178-L243) · [Before (L577-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/137.js#L577-L579)

```diff
-         lava: {
-           hz: 650,
-           q: .7
+         children: [(0, PE.jsx)(AE.d, {
+           name: XE
+         }), lE]
+       })
+     }
+     var JE = XE(1392),
+       TE = XE.n(JE),
+       yE = XE(7944);
+ 
+     function bE(EE) {
+       var mE;
+       let {
+         active: XE,
+         isPortrait: uE
+       } = EE;
+       const {
+ ... (50 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L581-L729` → after: `L245-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L245-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/137.js#L245-L295) · [Before (L581-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/137.js#L581-L729)

```diff
-       },
-       Ye = .08,
-       te = .1,
-       le = 30;
-     let se = null,
-       Qe = !1,
-       xe = null,
-       Re = null,
-       Le = !1,
-       me = !1;
- 
-     function he(ee) {
-       return Math.min(2e4, ee.sampleRate / 2)
-     }
- 
-     function ue(ee) {
- ... (133 more removed lines; see GitHub link above)
+       }(XE.pathname);
+       return (0, OE.useEffect)((() => {
+         cE.f.close({
+           gameState: "studio"
+         })
+       }), []), (0, PE.jsxs)("div", {
+         className: "StudioLayout AnimFadeIn",
+         children: [JE && (0, PE.jsx)("aside", {
+           className: "StudioLayoutLeft",
+           children: (0, PE.jsx)(ME.d, {})
+         }), (0, PE.jsxs)("div", {
+           className: "StudioLayoutRight",
+           children: [(0, PE.jsxs)("div", {
+             className: "StudioTop",
+             children: [(0, PE.jsx)(IE.d, {
+               show: !0,
+ ... (35 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/138.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [134, 138];
+ export const ids = [138];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/138.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/138.js#L4)

```diff
-   41737: (ee, Pe, Ne) => {
+   9649: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/138.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/138.js#L6)

```diff
-       recoverAudio: () => te
+       default: () => rE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8-L59` → after: `L8-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/138.js#L8-L85) · [Before (L8-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/138.js#L8-L59)

```diff
-     var Me = Ne(2187),
-       qe = Ne(7918),
-       ye = Ne(7276);
-     let Ye = null;
- 
-     function te(ee) {
-       var Pe;
-       const Ne = qe.howlerOutput.ctx;
-       if (!Ne) return;
-       if (null === (Pe = Ye) || void 0 === Pe || Pe.abort(), Ye = null, "hidden" !== document.visibilityState && ("running" === Ne.state ? (0, qe.howlerResumed)() : (0, qe.resumeHowler)(), ee()), "running" === Ne.state) return;
-       const te = new AbortController;
-       Ye = te;
-       const le = ee => {
-         "running" !== Ne.state ? (0, Me.d)(ee.timeStamp, qe.resumeHowler) : te.abort()
-       };
-       for (const Me of ye.h) document.addEventListener(Me, le, {
- ... (36 more removed lines; see GitHub link above)
+     XE(7955);
+     var uE = XE(86),
+       OE = XE(2059),
+       pE = XE(1530),
+       lE = XE(2001),
+       UE = XE(1441),
+       DE = XE(9657),
+       qE = XE(7944),
+       CE = XE(9664),
+       IE = (XE(9659), XE(9674)),
+       cE = XE(1897),
+       LE = XE(2050),
+       ME = XE(1607),
+       eE = XE(2071),
+       AE = XE(9678),
+       PE = XE(9668),
+ ... (62 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L61-L106` → after: `L87-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L87-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/138.js#L87-L185) · [Before (L61-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/138.js#L61-L106)

```diff
-       } catch {
-         return
-       }
-       const qe = Me.createGain();
-       qe.gain.setValueAtTime(te._muted ? 0 : null !== (ee = te._volume) && void 0 !== ee ? ee : 1, Me.currentTime), qe.connect(Me.destination), te.ctx = Me, te.masterGain = qe, null === (Pe = te._setup) || void 0 === Pe || Pe.call(te)
-     }
-     te._mobileUnloaded = !0;
-     const Qe = te.volume.bind(qe.Howler);
-     te.volume = function() {
-       return se(), Qe(...arguments)
-     };
-     const xe = te.mute.bind(qe.Howler);
-     te.mute = ee => (se(), xe(ee));
-     const Re = qe.Howl.prototype,
-       Le = Re.init;
-     Re.init = function(ee) {
- ... (30 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function HE(EE) {
+       let {
+         owner: mE,
+         justAccepted: XE,
+         state: uE
+       } = EE;
+       const {
+         t: OE
+       } = (0, pE.F)(), UE = null === mE, DE = "loaded" === uE.status ? uE.data : null, CE = null === DE ? 0 : (0, PE.d)(DE);
+       return (0, JE.jsxs)(JE.Fragment, {
+         children: [(0, JE.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, JE.jsx)("h1", {
+ ... (83 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L108-L124` → after: `L187-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L187-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/138.js#L187-L209) · [Before (L108-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/138.js#L108-L124)

```diff
-       }
-     }, (0, Ye.k)() && (te._unlockAudio = () => {
-       const ee = te.ctx;
-       if (te._audioUnlocked || !ee) return;
-       te.autoUnlock = !1;
-       const Pe = ee.createBuffer(1, 1, 22050);
-       te._scratchBuffer = Pe;
-       const Ne = new AbortController;
-       let Me = "afterPaint";
-       const qe = () => {
-           var Me;
-           if (te._audioUnlocked) return;
-           null === (Me = te._autoResume) || void 0 === Me || Me.call(te);
-           const qe = ee.createBufferSource();
-           qe.buffer = Pe, qe.connect(ee.destination), qe.start(0), ee.resume().catch((() => {})), qe.onended = () => {
-             qe.disconnect(0), te._audioUnlocked = !0, Ne.abort();
- ... (1 more removed lines; see GitHub link above)
+       }), [DE, cE]);
+       return (0, JE.jsxs)(BE.i, {
+         close: mE,
+         className: "CreatorAgreementPopup",
+         title: "creatorMonetise:agreementTitle",
+         padStartsOn: "content",
+         confirm: {
+           text: bE ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
+           disabled: !bE || AE,
+           loading: AE,
+           onClick: () => {
+             "ok" === (null === CE || void 0 === CE ? void 0 : CE.outcome) && (PE(!0), TE(null), (0, qE.c)(DE, CE.agreement.version).then((EE => {
+               "accepted" === EE.outcome ? (XE(), mE()) : "refused" === EE.outcome ? (TE({
+                 kind: "refused",
+                 version: CE.agreement.version
+               }), PE(!1), hE()) : (TE({
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L127-L128` → after: `L212-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/138.js#L212-L214) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/138.js#L127-L128)

```diff
-         le = () => {
-           He(), qe()
+         cancel: {
+           text: "general:cancel",
+           onClick: mE
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L130-L136` → after: `L216-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L216-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/138.js#L216-L719) · [Before (L130-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/138.js#L130-L136)

```diff
-         se = Pe => {
-           if (He(), "inTap" === Me) {
-             if ("running" === ee.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), qe()
-           } else "afterPaint" === Me && (Me = "queued", (0, ye.d)(Pe.timeStamp, (() => {
-             Me = "inTap", qe()
-           })))
+         footer: jE && (0, JE.jsx)("div", {
+           className: "CreatorAgreementError",
+           children: OE(jE)
+         }),
+         children: ["ok" === (null === CE || void 0 === CE ? void 0 : CE.outcome) && (0, JE.jsx)(fE.d, {
+           className: "CreatorAgreementText",
+           padDefaultFocus: !0,
+           onScrolledToEnd: HE,
+           children: CE.agreement.sections.map((EE => {
+             let {
+               title: mE,
+               paragraphs: XE
+             } = EE;
+             return (0, JE.jsxs)("section", {
+               children: [(0, JE.jsx)("h3", {
+                 children: mE
+ ... (488 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L138-L140` → after: `L721-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L721-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/138.js#L721-L770) · [Before (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/138.js#L138-L140)

```diff
-       for (const ye of ["touchstart", "touchend"]) document.addEventListener(ye, le, {
-         capture: !0,
-         signal: Ne.signal
+         this.prefetched = mE;
+         const XE = () => {
+           this.prefetched === mE && (this.prefetched = null)
+         };
+         return mE.response.then((EE => {
+           "ok" !== EE.outcome && XE()
+         }), XE), XE
+       }
+       load(EE) {
+         const mE = this.prefetched;
+         return this.prefetched = null, (null === mE || void 0 === mE ? void 0 : mE.userContext) === EE ? mE.response : this.fetch(EE)
+       }
+       fetch(EE) {
+         const mE = OE.b.makeSocialApiRequest("/social/creator-monetisation/agreement", EE, {}, {
+           retries: 2
+         });
+ ... (34 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L142-L145` → after: `L772-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L772-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/138.js#L772-L809) · [Before (L142-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/138.js#L142-L145)

```diff
-       for (const ye of Ye.e) document.addEventListener(ye, se, {
-         capture: !0,
-         signal: Ne.signal
-       })
+       (0, uE.useEffect)((() => {
+         if (!XE) return;
+         let mE = !1;
+         return UE((EE => "loaded" === EE.status && !0 === (null === pE || void 0 === pE ? void 0 : pE(EE.data)) ? EE : {
+           status: "loading"
+         })), EE().then((EE => {
+           mE || UE({
+             status: "loaded",
+             data: EE
+           })
+         })).catch((EE => {
+           console.error(OE, EE), mE || UE({
+             status: "error"
+           })
+         })), () => {
+           mE = !0
+ ... (22 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L147-L154` → after: `L811-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L811-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/138.js#L811-L822) · [Before (L147-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/138.js#L147-L154)

```diff
-     let Xe = 0;
-     const de = null === (Me = te._autoSuspend) || void 0 === Me ? void 0 : Me.bind(qe.Howler);
- 
-     function Ve() {
-       Ke();
-       const {
-         ctx: ee,
-         masterGain: Pe
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(7071),
+       UE = XE(1412);
+ 
+     function DE(EE) {
+       let {
+         children: mE,
+         className: XE,
+         padDefaultFocus: OE = !1,
+         onScrolledToEnd: DE
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L156-L210` → after: `L824-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L824-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/138.js#L824-L842) · [Before (L156-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/138.js#L156-L210)

```diff
-       return ee && Pe ? {
-         ctx: ee,
-         destination: Pe,
-         holdAwake: ee => {
-           var Pe, Ne;
-           (Xe += ee ? 1 : -1, ee) ? null === (Pe = te._autoResume) || void 0 === Pe || Pe.call(te): null === (Ne = te._autoSuspend) || void 0 === Ne || Ne.call(te)
-         },
-         sleep: () => {
-           var Pe;
-           if (Xe > 0 || "suspending" === te.state || "running" !== ee.state) return;
-           Fe(), null === (Pe = te._autoSuspend) || void 0 === Pe || Pe.call(te);
-           const Ne = te._suspendTimer;
-           if (null === Ne || void 0 === Ne) return;
-           clearTimeout(Ne), te._suspendTimer = null, te.state = "suspending";
-           const Me = () => {
-             var ee, Pe;
- ... (39 more removed lines; see GitHub link above)
+       const qE = (0, uE.useRef)(null),
+         {
+           after: CE
+         } = (0, lE.g)(qE, "y");
+       return (0, uE.useEffect)((() => {
+         CE || null === DE || void 0 === DE || DE()
+       }), [CE, DE]), (0, UE.jsx)("div", {
+         ref: qE,
+         className: pE()("ScrollToEndText", XE, {
+           ScrollToEndTextMoreBelow: CE
+         }),
+         tabIndex: 0,
+         "data-pad-focusable": !0,
+         "data-pad-default-focus": OE || void 0,
+         children: mE
+       })
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/139.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/139.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226)

#### 1. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L5-L819` → after: `L4-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L4-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/139.js#L4-L116) · [Before (L5-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/139.js#L5-L819)

```diff
-   7924: (ee, Pe, Ne) => {
-     var Me;
-     ! function() {
-       var qe = function() {
-         this.init()
-       };
-       qe.prototype = {
-         init: function() {
-           var ee = this || ye;
-           return ee._counter = 1e3, ee._html5AudioPool = [], ee.html5PoolSize = 10, ee._codecs = {}, ee._howls = [], ee._muted = !1, ee._volume = 1, ee._canPlayEvent = "canplaythrough", ee._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, e … [truncated]
-         },
-         volume: function(ee) {
-           var Pe = this || ye;
-           if (ee = parseFloat(ee), Pe.ctx || Le(), "undefined" !== typeof ee && ee >= 0 && ee <= 1) {
-             if (Pe._volume = ee, Pe._muted) return Pe;
-             Pe.usingWebAudio && Pe.masterGain.gain.setValueAtTime(ee, ye.ctx.currentTime);
- ... (799 more removed lines; see GitHub link above)
+   7961: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => cE
+     });
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(1897),
+       lE = XE(2001),
+       UE = XE(5207),
+       DE = XE(848),
+       qE = XE(5154),
+       CE = XE(6553),
+       IE = XE(1412);
+ 
+     function cE(EE) {
+       let {
+ ... (97 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L821-L830` → after: `L118-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L118-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/139.js#L118-L229) · [Before (L821-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/139.js#L821-L830)

```diff
-         }), ye;
-         if (Ne = "number" !== typeof Ne ? ye._orientation[1] : Ne, Me = "number" !== typeof Me ? ye._orientation[2] : Me, "undefined" === typeof qe) {
-           if ("number" !== typeof ee) return ye._orientation;
-           ye._orientation = [ee, Ne, Me]
-         }
-         for (var Ye = ye._getSoundIds(qe), te = 0; te < Ye.length; te++) {
-           var le = ye._soundById(Ye[te]);
-           if (le) {
-             if ("number" !== typeof ee) return le._orientation;
-             le._orientation = [ee, Ne, Me], le._node && (le._panner || (le._pos || (le._pos = ye._pos || [0, 0, -.5]), Pe(le, "spatial")), "undefined" !== typeof le._panner.orientationX ? (le._panner.orientationX.setValueAtTime(ee, Howler.ctx.currentTime), le._panner.orientationY … [truncated]
+         })]
+       })
+     }
+ 
+     function jE() {
+       const {
+         t: EE
+       } = (0, qE.F)(), mE = (0, AE.useNavigatePreserveSearch)(), {
+         userContext: XE,
+         isUserContextUpdating: OE
+       } = (0, CE.d)(), {
+         isCreating: JE,
+         create: TE
+       } = (0, PE.i)(), [jE, zE] = (0, uE.useState)(null), [QE, SE] = (0, uE.useState)(null), [iE, sE] = (0, uE.useState)(!1);
+       (0, uE.useEffect)((() => {
+         OE || (sE(!1), IE.b.getPublishedGamePreviews(XE, {
+ ... (96 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L832-L858` → after: `L231-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L231-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/139.js#L231-L294) · [Before (L832-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/139.js#L832-L858)

```diff
-         }
-         return ye
-       }, Howl.prototype.pannerAttr = function() {
-         var ee, Ne, Me, qe = this,
-           ye = arguments;
-         if (!qe._webAudio) return qe;
-         if (0 === ye.length) return qe._pannerAttr;
-         if (1 === ye.length) {
-           if ("object" !== typeof ye[0]) return (Me = qe._soundById(parseInt(ye[0], 10))) ? Me._pannerAttr : qe._pannerAttr;
-           ee = ye[0], "undefined" === typeof Ne && (ee.pannerAttr || (ee.pannerAttr = {
-             coneInnerAngle: ee.coneInnerAngle,
-             coneOuterAngle: ee.coneOuterAngle,
-             coneOuterGain: ee.coneOuterGain,
-             distanceModel: ee.distanceModel,
-             maxDistance: ee.maxDistance,
-             refDistance: ee.refDistance,
- ... (11 more removed lines; see GitHub link above)
+         }), KE && (0, HE.jsx)(hE, {})]
+       })
+     }
+   },
+   7977: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE,
+       e: () => pE
+     });
+     var uE = XE(2071),
+       OE = XE(1412);
+ 
+     function pE(EE) {
+       let {
+         thumbnail: mE,
+         name: XE
+ ... (48 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L860-L894` → after: `L296-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/139.js#L296-L304) · [Before (L860-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/139.js#L860-L894)

```diff
-         } else 2 === ye.length && (ee = ye[0], Ne = parseInt(ye[1], 10));
-         for (var Ye = qe._getSoundIds(Ne), te = 0; te < Ye.length; te++)
-           if (Me = qe._soundById(Ye[te])) {
-             var le = Me._pannerAttr;
-             le = {
-               coneInnerAngle: "undefined" !== typeof ee.coneInnerAngle ? ee.coneInnerAngle : le.coneInnerAngle,
-               coneOuterAngle: "undefined" !== typeof ee.coneOuterAngle ? ee.coneOuterAngle : le.coneOuterAngle,
-               coneOuterGain: "undefined" !== typeof ee.coneOuterGain ? ee.coneOuterGain : le.coneOuterGain,
-               distanceModel: "undefined" !== typeof ee.distanceModel ? ee.distanceModel : le.distanceModel,
-               maxDistance: "undefined" !== typeof ee.maxDistance ? ee.maxDistance : le.maxDistance,
-               refDistance: "undefined" !== typeof ee.refDistance ? ee.refDistance : le.refDistance,
-               rolloffFactor: "undefined" !== typeof ee.rolloffFactor ? ee.rolloffFactor : le.rolloffFactor,
-               panningModel: "undefined" !== typeof ee.panningModel ? ee.panningModel : le.panningModel
-             };
-             var se = Me._panner;
-             se ? (se.coneInnerAngle = le.coneInnerAngle, se.coneOuterAngle = le.coneOuterAngle, se.coneOuterGain = le.coneOuterGain, se.distanceModel = le.distanceModel, se.maxDistance = le.maxDistance, se.refDistance = le.refDistance, se.rolloffFactor = le.rolloffFactor, se.pann … [truncated]
- ... (19 more removed lines; see GitHub link above)
+         }), (0, lE.jsx)("tbody", {
+           children: XE.map(((EE, mE) => (0, lE.jsx)(uE.Fragment, {
+             children: UE(EE, mE)
+           }, OE(EE))))
+         })]
+       })
+     }
+   },
+   7955: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/140.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/140.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/140.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/140.js#L4)

```diff
-   55146: ee => {
+   7961: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => cE
+     });
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(1897),
+       lE = XE(2001),
+       UE = XE(5207),
+       DE = XE(848),
+       qE = XE(5154),
+       CE = XE(6553),
+       IE = XE(1412);
+ 
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L6-L7` → after: `L19-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L19-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/140.js#L19-L44) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/140.js#L6-L7)

```diff
-       var Pe = new Error("Cannot find module '" + ee + "'");
-       throw Pe.code = "MODULE_NOT_FOUND", Pe
+       let {
+         game: mE
+       } = EE;
+       const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         uE = (0, qE.e)(mE, XE),
+         cE = (0, UE.g)(uE),
+         LE = void 0 !== cE.blurhash;
+       return (0, IE.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [cE.isLoading && !LE && (0, IE.jsx)(lE.b, {
+           loaderType: "Secondary"
+         }), !cE.failed && (null !== cE.src || LE) && (0, IE.jsx)("div", {
+           className: OE()("SchematicImage", CE.k, {
+             SchematicImageFadeIn: cE.fadeIn && !LE
+           }),
+           style: (0, CE.g)(cE),
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L11-L14` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/140.js#L47-L49) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/140.js#L11-L14)

```diff
-   55221: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Me,
-       g: () => qe
+   9645: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => xE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L16` → after: `L51-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L51-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/140.js#L51-L90) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/140.js#L16)

```diff
-     const Me = "Sends one question to the AI",
+     XE(7955);
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(452),
+       UE = XE(1362),
+       DE = XE(441),
+       qE = XE(1353),
+       CE = XE(1530),
+       IE = XE(2032),
+       cE = XE(6577),
+       LE = XE(1441),
+       ME = XE(7961),
+       eE = XE(4915),
+       AE = XE(1991),
+       PE = XE(7062),
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L18-L3231` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/140.js#L92-L95) · [Before (L18-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/140.js#L18-L3231)

```diff
-         title: Me,
-         "data-asks-ai": !0
-       }
-   },
-   55123: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Me
-     });
-     const Me = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- ... (3198 more removed lines; see GitHub link above)
+         playsPerDay: null,
+         avgPlaytimeMinutes: null,
+         retention: null
+       };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4438-L4440` → after: `L98-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L98-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/140.js#L98-L112) · [Before (L4438-L4440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/140.js#L4438-L4440)

```diff
-       return {
-         notAfter: ee
-       }
+       let {
+         position: mE
+       } = EE;
+       const XE = hE.c[mE];
+       return (0, zE.jsxs)("td", {
+         className: pE()("StudioLeaderboardPosition", {
+           StudioLeaderboardTopPosition: void 0 !== XE,
+           [`StudioLeaderboardTopPosition${mE}`]: void 0 !== XE
+         }),
+         children: [void 0 !== XE && (0, zE.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: XE,
+           alt: ""
+         }), mE]
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4457` → after: `L116-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L116-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/140.js#L116-L132) · [Before (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/140.js#L4457)

```diff
-       return Pe => le(Pe, ee)
+       let {
+         discoverability: mE
+       } = EE;
+       const {
+         playsPerDay: XE,
+         avgPlaytimeMinutes: OE,
+         retention: pE
+       } = null === mE ? fE : (0, cE.h)(mE);
+       return (0, zE.jsxs)(uE.Fragment, {
+         children: [(0, zE.jsx)("td", {
+           children: null !== XE ? (0, cE.b)(XE) : "-"
+         }), (0, zE.jsx)("td", {
+           children: null !== OE ? (0, cE.e)(OE) : "-"
+         }), (0, zE.jsx)("td", {
+           children: null !== pE ? (0, cE.f)(pE) : "-"
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4461` → after: `L136-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L136-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/140.js#L136-L142) · [Before (L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/140.js#L4461)

```diff
-       return Pe => !ee.test(Pe.input.slice(0, Pe.index))
+       let {
+         discoverability: mE
+       } = EE;
+       return (0, zE.jsx)("td", {
+         className: "StudioLeaderboardEngagementScore",
+         children: void 0 !== (null === mE || void 0 === mE ? void 0 : mE.engagementScore) ? (0, DE.F)(Math.round(mE.engagementScore)) : "-"
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4464-L4466` → after: `L145-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L145-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/140.js#L145-L159) · [Before (L4464-L4466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/140.js#L4464-L4466)

```diff
-     function le(ee, Pe) {
-       return ee.index > 0 && new RegExp(`[${Pe}]`).test(ee.input[ee.index - 1])
-     }
+     function xE() {
+       var EE, mE;
+       const {
+         t: XE
+       } = (0, CE.F)(), OE = (0, TE.useNavigatePreserveSearch)(), {
+         userContext: pE,
+         isUserContextUpdating: hE
+       } = (0, LE.d)(), fE = (0, bE.r)(), [xE, NE] = (0, yE.l)(), FE = (wE = xE.get(iE), QE.some((EE => EE.scope === wE)) ? wE : RE);
+       var wE;
+       const GE = function(EE) {
+           return lE.kb.includes(EE) ? EE : null
+         }(xE.get(sE)),
+         vE = (0, yE.e)(xE.get(yE.b)),
+         [nE, VE] = (0, uE.useState)(null),
+         [YE, kE] = (0, uE.useState)(!1);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4468-L4487` → after: `L161-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L161-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/140.js#L161-L191) · [Before (L4468-L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/140.js#L4468-L4487)

```diff
-     function se(ee, Pe, Ne) {
-       return function(ee) {
-         return void 0 !== ee && "function" !== typeof ee
-       }(Ne) ? function(ee, Pe, Ne) {
-         const Me = Pe.flags.replace(/[gy]/g, ""),
-           qe = new RegExp(`[^${Ne}](?:${Pe.source})`, `${Me}g`),
-           ye = [],
-           Ye = Ne => {
-             const Me = Ne.index + Ne[0].length;
-             return ("" === Ne[0] ? Re(ee, Pe, Me) : Me) - 1
-           },
-           te = new RegExp(`(?:${Pe.source})`, `${Me}y`).exec(ee);
-         if (te) {
-           if (ye.push(te), !Pe.global) return ye;
-           qe.lastIndex = Ye(te)
-         }
- ... (4 more removed lines; see GitHub link above)
+       function rE(EE) {
+         NE((mE => {
+           (0, yE.f)(mE, iE, EE.scope === RE ? null : EE.scope), (0, yE.f)(mE, sE, EE.category), (0, yE.i)(mE, EE.page)
+         }))
+       }
+       const ZE = !hE && pE.playerHasRank("developer"),
+         dE = ZE && "allGames" === FE,
+         aE = ZE && "dormantGames" === FE;
+       (0, uE.useEffect)((() => {
+         if (hE) return;
+         let EE = !1;
+         return VE(null), kE(!1), IE.b.getPublishedGamePreviews(pE, {
+           searchQuery: null,
+           pageNumber: vE,
+           pageSize: SE,
+           onlyFavouriteGames: !1,
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4489-L4499` → after: `L193-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L193-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/140.js#L193-L395) · [Before (L4489-L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/140.js#L4489-L4499)

```diff
-         return ye
-       }(ee, Pe, Ne.notAfter) : function(ee, Pe, Ne) {
-         const Me = new RegExp(Pe.source, `${Pe.flags.replace(/[gy]/g,"")}g`),
-           qe = [];
-         for (let ye = Me.exec(ee); ye; ye = Me.exec(ee))
-           if (!Ne || Ne(ye)) {
-             if (qe.push(ye), !Pe.global) break;
-             "" === ye[0] && (Me.lastIndex = Re(ee, Pe, Me.lastIndex))
-           } else Me.lastIndex = Re(ee, Pe, ye.index);
-         return qe
-       }(ee, Pe, Ne)
+       }), [hE, dE, aE, GE, vE, pE]);
+       const tE = null !== (EE = null === nE || void 0 === nE ? void 0 : nE.results) && void 0 !== EE ? EE : null,
+         Em = function(EE, mE, XE) {
+           const [OE, pE] = (0, uE.useState)({}), lE = XE ? (null !== EE && void 0 !== EE ? EE : []).flatMap((EE => "firstPartyGame" === EE.type ? [(0, UE.g)(EE.gameNameWithVariation, !0)] : [])).join(",") : "", DE = (0, uE.useMemo)((() => "" === lE ? [] : lE.split(",")), [lE]);
+           return (0, uE.useEffect)((() => {
+             if (0 === DE.length) return void pE({});
+             let EE = !1;
+             return IE.b.getGamesByAnalyticsIds(mE, DE).then((mE => {
+               EE || pE(mE)
+             })).catch((EE => {
+               console.error("Failed to load first party discoverability for the studio leaderboard", EE)
+             })), () => {
+               EE = !0
+             }
+           }), [DE, mE]), OE
+         }(tE, pE, ZE),
+ ... (187 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4502-L4506` → after: `L406-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L406-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/140.js#L406-L420) · [Before (L4502-L4506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/140.js#L4502-L4506)

```diff
-     function Qe(ee, Pe, Ne, Me) {
-       let qe = "",
-         ye = 0;
-       for (const Ye of se(ee, Pe, Ne)) qe += ee.slice(ye, Ye.index) + Me(Ye), ye = Ye.index + Ye[0].length;
-       return qe + ee.slice(ye)
+     function pE(EE) {
+       let {
+         thumbnail: mE,
+         name: XE
+       } = EE;
+       return (0, OE.jsxs)("div", {
+         className: "StudioTableGameCell",
+         children: [(0, OE.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: mE
+         }), (0, OE.jsx)("span", {
+           className: "StudioTableGameName",
+           children: XE
+         })]
+       })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4509-L4513` → after: `L423-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L423-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/140.js#L423-L431) · [Before (L4509-L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/140.js#L4509-L4513)

```diff
-     function xe(ee, Pe, Ne) {
-       const Me = [];
-       let qe = 0;
-       for (const ye of se(ee, Pe, Ne)) Me.push(ee.slice(qe, ye.index)), qe = ye.index + ye[0].length;
-       return [...Me, ee.slice(qe)]
+     function lE(EE) {
+       let {
+         game: mE
+       } = EE;
+       return (0, OE.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, uE.o)(mE),
+         alt: ""
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4515-L4518` → after: `L433-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L433-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/140.js#L433-L441) · [Before (L4515-L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/140.js#L4515-L4518)

```diff
- 
-     function Re(ee, Pe, Ne) {
-       var Me;
-       return Ne + (Pe.unicode && (null !== (Me = ee.codePointAt(Ne)) && void 0 !== Me ? Me : 0) > 65535 ? 2 : 1)
+   },
+   9493: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => uE
+     });
+     const uE = {
+       1: XE(9496),
+       2: XE(9499),
+       3: XE(9503)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4521` → after: `L444-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L444-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/140.js#L444-L452) · [Before (L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/140.js#L4521)

```diff
-   55200: ee => {
+   7970: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => UE
+     });
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(1412);
+ 
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4523-L4524` → after: `L454-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L454-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/140.js#L454-L474) · [Before (L4523-L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/140.js#L4523-L4524)

```diff
-       var Pe = new Error("Cannot find module '" + ee + "'");
-       throw Pe.code = "MODULE_NOT_FOUND", Pe
+       let {
+         columns: mE,
+         rows: XE,
+         getRowKey: OE,
+         renderRow: UE,
+         className: DE
+       } = EE;
+       return (0, lE.jsxs)("table", {
+         className: pE()("Table", DE),
+         children: [(0, lE.jsx)("thead", {
+           children: (0, lE.jsx)("tr", {
+             children: mE.map((EE => (0, lE.jsx)("th", {
+               children: EE.header
+             }, EE.key)))
+           })
+         }), (0, lE.jsx)("tbody", {
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4528-L4535` → after: `L477-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L477-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/140.js#L477-L486) · [Before (L4528-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/140.js#L4528-L4535)

```diff
-   55144: () => {},
-   55189: () => {},
-   55169: () => {},
-   55207: () => {},
-   55180: () => {},
-   55177: () => {},
-   55160: () => {},
-   55192: () => {}
+   7955: () => {},
+   9496: EE => {
+     EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
+   },
+   9499: EE => {
+     EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
+   },
+   9503: EE => {
+     EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/141.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/141.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417)

#### 1. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4-L18` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L4-L5) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L4-L18)

```diff
-   10179: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => Re,
-       f: () => Le,
-       j: () => xe,
-       m: () => me
-     });
-     var Me = Ne(64),
-       qe = Ne(7942),
-       ye = Ne(2006),
-       Ye = Ne(7938),
-       te = Ne(10182),
-       le = Ne(1458);
-     const se = "shaderPackListingView",
-       Qe = "shaderPackListingFilterOpen";
+   8052: (EE, mE, XE) => {
+     var uE = XE(8061);
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L20-L24` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L7) · [Before (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L20-L24)

```diff
-     function xe() {
-       var ee;
-       const [Pe, Ne] = (0, te.e)(se, qe.J[0]);
-       return [null !== (ee = qe.J.find((ee => ee === Pe))) && void 0 !== ee ? ee : qe.J[0], Ne]
-     }
+     function OE() {}
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L26-L30` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L9-L16) · [Before (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L26-L30)

```diff
-     function Re() {
-       (0, Me.useEffect)((() => () => {
-         window.location.pathname.startsWith(Ye.Z) || (0, Ye.n)()
-       }), [])
-     }
+     function pE() {}
+     pE.resetWarningCache = OE, EE.exports = function() {
+       function EE(EE, mE, XE, OE, pE, lE) {
+         if (lE !== uE) {
+           var UE = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw UE.name = "Invariant Violation", UE
+         }
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L32-L33` → after: `L18-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L18-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L18-L45) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L32-L33)

```diff
-     function Le() {
-       return (0, te.e)(Qe, !1)
+       function mE() {
+         return EE
+       }
+       EE.isRequired = EE;
+       var XE = {
+         array: EE,
+         bigint: EE,
+         bool: EE,
+         func: EE,
+         number: EE,
+         object: EE,
+         string: EE,
+         symbol: EE,
+         any: EE,
+         arrayOf: mE,
+         element: EE,
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L36` → after: `L87-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L87-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L87-L93) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L36)

```diff
-     function me() {
+     function RE(EE) {
+       var mE, XE, UE, RE;
+       let {
+         gameNameWithVariation: BE,
+         close: fE,
+         initialDefaultGamemode: KE
+       } = EE;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L38-L40` → after: `L95-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L95-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L95-L133) · [Before (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L38-L40)

```diff
-         userContext: ee,
-         isUserContextUpdating: Pe
-       } = (0, le.d)(), [Ne, qe] = (0, Me.useState)(null), Ye = (0, Me.useRef)(new Set);
+         t: gE
+       } = (0, eE.F)(), WE = (0, PE.useNavigatePreserveSearch)(), [xE, NE] = (0, pE.useState)("Enter"), [FE, wE] = (0, pE.useState)(""), GE = pE.useRef(null), vE = null === (mE = bE.c[BE]) || void 0 === mE ? void 0 : mE.showWorldsInsteadOfCustomLobbies, nE = vE ? 1 : null === (XE  … [truncated]
+       KE || (KE = "classic_creative" === BE || "classic_creativeFlat" === BE ? "creative" : "classic" === BE ? "peaceful" : "survival");
+       const kE = {
+         baseOptions: {
+           gameNameWithVariation: vE ? "classic" : BE,
+           name: "",
+           visibility: "unlisted"
+         },
+         listedOptions: {
+           description: "",
+           color: "",
+           emojis: ""
+         },
+         mapOptions: {
+           mapType: "classic_creativeFlat" === BE ? "flat" : "default",
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L43-L46` → after: `L136-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L136-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L136-L142) · [Before (L43-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L43-L46)

```diff
-         qe((Ne => {
-           const Me = new Set(Ne);
-           return Pe ? Me.add(ee) : Me.delete(ee), Me
-         }))
+         ZE({
+           ...rE,
+           baseOptions: {
+             ...rE.baseOptions,
+             [EE]: mE
+           }
+         })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L48-L69` → after: `L144-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L144-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L144-L152) · [Before (L48-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L48-L69)

```diff
-       return (0, Me.useEffect)((() => {
-         if (Pe) return;
-         let Ne = !1;
-         return ye.c.getFavouriteShaderPacks(ee).then((ee => {
-           Ne || qe(new Set(ee))
-         })).catch((ee => {
-           console.error("Failed to get favourite shader packs", ee), Ne || qe(new Set)
-         })), () => {
-           Ne = !0
-         }
-       }), [ee, Pe]), {
-         isFavourite: ee => null === Ne ? null : Ne.has(ee),
-         toggle: function(Pe) {
-           if (null === Ne || Ye.current.has(Pe)) return;
-           Ye.current.add(Pe);
-           const Me = !Ne.has(Pe);
- ... (6 more removed lines; see GitHub link above)
+ 
+       function Em(EE, mE) {
+         ZE({
+           ...rE,
+           listedOptions: {
+             ...rE.listedOptions,
+             [EE]: mE
+           }
+         })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L73` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L541) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L73)

```diff
-   7938: (ee, Pe, Ne) => {
+   38320: (EE, mE, XE) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L75-L100` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L543) · [Before (L75-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L75-L100)

```diff
-       A: () => pe,
-       C: () => oe,
-       F: () => he,
-       H: () => Xe,
-       L: () => ke,
-       O: () => xe,
-       P: () => Je,
-       Q: () => ue,
-       S: () => Te,
-       V: () => we,
-       Z: () => Ye,
-       b: () => le,
-       bb: () => Ee,
-       e: () => de,
-       fb: () => se,
-       h: () => ze,
- ... (10 more removed lines; see GitHub link above)
+       c: () => DE
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L102-L107` → after: `L545-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L545-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L545-L549) · [Before (L102-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L102-L107)

```diff
-     var Me = Ne(7942),
-       qe = Ne(742),
-       ye = Ne(7068);
-     const Ye = "/shader-packs",
-       te = `${Ye}/publish`,
-       le = "/docs/shaders";
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(86),
+       lE = XE(7071),
+       UE = XE(1412);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L110` → after: `L552-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L552-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L552-L566) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L110)

```diff
-       return `${Ye}/${encodeURIComponent(ee)}`
+       let {
+         locked: mE,
+         children: XE
+       } = EE;
+       const uE = (0, pE.useRef)(null),
+         DE = (0, lE.g)(uE, "y");
+       return (0, UE.jsx)("div", {
+         ref: uE,
+         className: OE()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: DE.before,
+           CreateCustomLobbyBodyMoreBelow: DE.after
+         }),
+         "data-pad-ignore": mE || void 0,
+         children: XE
+       })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L112` → after: `L568-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L568-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L568-L582) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L112)

```diff
-     let Qe = null;
+   },
+   38306: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => cE,
+       d: () => ME
+     });
+     var uE = XE(86),
+       OE = XE(1850),
+       pE = XE(1530),
+       lE = XE(2001),
+       UE = XE(6525),
+       DE = XE(7992),
+       qE = XE(1607),
+       CE = XE(1640),
+       IE = XE(1412);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L115-L123` → after: `L585-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L585-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L585-L618) · [Before (L115-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L115-L123)

```diff
-       Qe = ee
-     }
- 
-     function Re() {
-       return Qe
-     }
- 
-     function Le() {
-       Qe = null
+       let {
+         loading: mE,
+         schematics: XE,
+         onSchematicPicked: uE,
+         selectedSchematicIdList: OE = [],
+         disableAutoExport: DE
+       } = EE;
+       const {
+         t: qE
+       } = (0, pE.F)();
+       return (0, IE.jsxs)("div", {
+         className: "SchematicList",
+         children: [mE && (0, IE.jsx)(lE.b, {}), !mE && 0 === XE.length && (0, IE.jsx)("div", {
+           className: "NoSchematicsText",
+           children: qE("worldBuilder:noSavedSchematic")
+         }), !mE && XE.map((EE => (0, IE.jsx)(UE.f, {
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L127` → after: `L622-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L622-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L622-L665) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L127)

```diff
-       return ee.playerHasRank("developer") || ee.playerHasRank("admin")
+       let {
+         ownedSchematics: mE,
+         currentWorldSchematicId: XE,
+         onClose: OE
+       } = EE;
+       const {
+         t: lE
+       } = (0, pE.F)(), [UE, LE] = (0, uE.useState)(null);
+       return (0, IE.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === UE && (0, IE.jsxs)(IE.Fragment, {
+           children: [(0, IE.jsx)(CE.b, {
+             role: "heading",
+             "aria-level": 1,
+             children: lE("worldBuilder:schematicList")
+           }), (0, IE.jsxs)("div", {
+ ... (28 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L139-L140` → after: `L668-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L668-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L668-L683) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L139-L140)

```diff
-     function He(ee, Pe) {
-       return ee.withFeatures.includes(Pe) ? "with" : ee.withoutFeatures.includes(Pe) ? "without" : null
+     function ME(EE) {
+       let {
+         ownedSchematics: mE,
+         currentWorldSchematicId: XE,
+         onClose: uE
+       } = EE;
+       OE.NotificationProvider.showCustomPopup({
+         body: EE => (0, IE.jsx)(LE, {
+           ownedSchematics: mE,
+           currentWorldSchematicId: XE,
+           onClose: EE
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: uE,
+         unlockPointerKey: "schematicListPopup"
+       })
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L144` → after: `L701-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L701-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L701-L726) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L144)

```diff
-       return null === ee ? "with" : "with" === ee ? "without" : null
+       let {
+         game: mE
+       } = EE;
+       const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         uE = (0, qE.e)(mE, XE),
+         cE = (0, UE.g)(uE),
+         LE = void 0 !== cE.blurhash;
+       return (0, IE.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [cE.isLoading && !LE && (0, IE.jsx)(lE.b, {
+           loaderType: "Secondary"
+         }), !cE.failed && (null !== cE.src || LE) && (0, IE.jsx)("div", {
+           className: OE()("SchematicImage", CE.k, {
+             SchematicImageFadeIn: cE.fadeIn && !LE
+           }),
+           style: (0, CE.g)(cE),
+ ... (10 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L148` → after: `L748-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L748-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L748-L866) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L148)

```diff
-       return "with" === ee ? "only" : null === ee ? "include" : void 0
+       let {
+         folderName: mE,
+         onTexturePackUpdated: OE,
+         disabled: AE = !1,
+         maxFileSizeMb: PE,
+         packOwner: oE
+       } = EE;
+       const {
+         t: JE
+       } = (0, DE.F)(), [TE, yE] = (0, uE.useState)(!1), [bE, HE] = (0, uE.useState)(null), [hE, jE] = (0, uE.useState)(null), zE = (0, uE.useRef)(null);
+       async function QE(EE) {
+         yE(!0);
+         try {
+           const mE = await (0, qE.m)(EE);
+           if ("customGame" === oE && (0, CE.i)(mE)) return void HE(JE(CE.b));
+           if (void 0 !== PE) {
+ ... (103 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L151-L157` → after: `L881-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L881-L882) · [Before (L151-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L151-L157)

```diff
-     function Ve(ee, Pe) {
-       const Ne = He(ee, Pe),
-         Me = ee => ee.filter((ee => ee !== Pe));
-       return {
-         withFeatures: null === Ne ? [...ee.withFeatures, Pe] : Me(ee.withFeatures),
-         withoutFeatures: "with" === Ne ? [...ee.withoutFeatures, Pe] : Me(ee.withoutFeatures)
-       }
+     function qE() {
+       return !(0, lE.isMobile)()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L168-L180` → after: `L886-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L886-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L886-L917) · [Before (L168-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L168-L180)

```diff
-       var Pe, Ne, qe;
-       const Ye = ee.get(Fe),
-         te = (null !== (Pe = ee.get(Ze)) && void 0 !== Pe ? Pe : We).split(","),
-         le = ee.get(Ke);
-       return {
-         section: "favourites" === Ye || "mine" === Ye ? Ye : "explore",
-         sort: null !== (Ne = Me.D.find((Pe => Pe === ee.get(Se)))) && void 0 !== Ne ? Ne : ze,
-         withFeatures: he.filter((ee => te.includes(ee) && !te.includes(`-${ee}`))),
-         withoutFeatures: he.filter((ee => te.includes(`-${ee}`))),
-         searchQuery: (null === (qe = ee.get(je)) || void 0 === qe ? void 0 : qe.slice(0, Me.M)) || null,
-         pageNumber: (0, ye.f)(ee.get(ye.e)),
-         banned: "only" === le ? "with" : "include" === le ? null : "without"
-       }
+       let {
+         disabled: mE,
+         openFolderPicker: XE,
+         onFiles: lE
+       } = EE;
+       const {
+         t: CE
+       } = (0, pE.F)(), IE = (0, uE.useRef)(null);
+       return (0, DE.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, DE.jsx)("input", {
+           ref: IE,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+ ... (16 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L183` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L938) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L183)

```diff
-     function De(ee, Pe) {
+     function eE() {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L185-L187` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L940) · [Before (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L185-L187)

```diff
-       const Me = Ae(Pe);
-       (0, ye.h)(ee, Fe, "explore" === Pe.section ? null : Pe.section), (0, ye.h)(ee, Se, Pe.sort === ze ? null : Pe.sort), (0, ye.h)(ee, Ze, Me === We ? null : Me), (0, ye.h)(ee, je, Pe.searchQuery), (0, ye.h)(ee, Ke, null !== (Ne = de(Pe.banned)) && void 0 !== Ne ? Ne : null), ( … [truncated]
-     }
+       const [, mE] = (0, pE.useReducer)((EE => EE + 1), 0);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L189-L199` → after: `L942-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L942-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L942-L987) · [Before (L189-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L189-L199)

```diff
-     function Je(ee) {
-       const Pe = new URLSearchParams;
-       return De(Pe, {
-         section: "explore",
-         sort: ze,
-         withFeatures: "strict" === ee ? [ee] : [ee, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
-       }), `${Ye}?${Pe.toString()}`
+       function XE(EE) {
+         CE.c.setFromJson(EE, "player");
+         const XE = CE.c.saveTexturePack(),
+           uE = CE.c.toJson();
+         XE.then((EE => {
+           EE && (0, LE.e)(uE)
+         })), mE()
+       }
+       async function lE(EE) {
+         if (CE.c.getId() !== EE.metaData.id) {
+           if (CE.c.getId() === OE.q.CUSTOM && CE.c.getFromFolderName()) {
+             const EE = IE.NotificationProvider.showPromptPopup({
+               title: "settingsMenu:loseChangesTitle",
+               subtitle: "settingsMenu:loseChangesSubtitle",
+               confirmText: "general:continue",
+               tone: "destructive",
+ ... (30 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L203` → after: `L991-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L991-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L991-L1032) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L203)

```diff
-       return Ae(ee) === We
+       let {
+         id: mE,
+         isSelected: XE,
+         setSelected: lE,
+         disabled: CE = !1
+       } = EE;
+       const [IE, cE] = (0, pE.useState)(!0), [LE, eE] = (0, pE.useState)(""), [AE, PE] = (0, pE.useState)(""), [oE, JE] = (0, pE.useState)(""), TE = (0, pE.useRef)({});
+       return (0, pE.useEffect)((() => {
+         (0, uE.k)(mE).then((EE => {
+           var mE;
+           EE && (TE.current = EE, cE(!1), eE(TE.current.metaData.name), PE(TE.current.metaData.author), JE(null !== (mE = TE.current.metaData.previewImage) && void 0 !== mE ? mE : ""))
+         })).catch((EE => {
+           console.warn(`Failed to fetch texture pack ${mE}`, EE)
+         }))
+       }), [mE]), (0, ME.jsxs)(DE.e, {
+         level: 3,
+ ... (26 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L206-L207` → after: `L1044-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1044-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1044-L1048) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L206-L207)

```diff
-     function pe(ee) {
-       return null !== ee.searchQuery || "with" === ee.banned || Ae(ee) !== We
+     function pE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const uE = {};
+       for (const OE in XE) uE[OE] = `\0${OE}\0`;
+       return EE(mE, uE).replace(/\0(\w+)\0/g, ((EE, mE) => XE[mE]))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L211-L214` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1052) · [Before (L211-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L211-L214)

```diff
-       return he.flatMap((Pe => {
-         const Ne = He(ee, Pe);
-         return "with" === Ne ? [Pe] : "without" === Ne ? [`-${Pe}`] : []
-       })).join(",")
+       return null === EE.file ? null : EE.line > 0 ? `${EE.file}:${EE.line}` : EE.file
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L230-L268` → after: `L1056-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1056-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1056-L1059) · [Before (L230-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L230-L268)

```diff
-       return Math.round(100 * Math.max(0, 1 - 1 / ee))
-     }
- 
-     function Ee(ee, Pe, Ne, qe) {
-       const ye = [];
-       ee.isBanned && ye.push({
-         tone: "warning",
-         text: qe("shaderPackListing:ownerBanned"),
-         detail: null
-       });
-       const {
-         pending: Ye
-       } = ee;
-       if (null === ee.brokenError || Ye && !Ye.error || ye.push({
-           tone: "warning",
-           text: qe("shaderPackListing:ownerBroken"),
- ... (23 more removed lines; see GitHub link above)
+       const mE = new Map(EE.map((EE => [DE(EE).join("."), EE])));
+       if (0 === mE.size) return [];
+       const XE = CE([...mE.values()]);
+       return 0 === XE[0].length ? [] : XE
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L272` → after: `L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1063) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L272)

```diff
-       return Math.max(1, Math.round(ee / 1024))
+       return OE.map((mE => mE(EE)))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L275-L276` → after: `L1067-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1067-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1067-L1078) · [Before (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L275-L276)

```diff
-     function oe(ee, Pe, Ne) {
-       return ee instanceof qe.b && ee.errorMessageForUser ? ee.errorMessageForUser : Pe(Ne)
+     function CE(EE) {
+       const mE = OE.map((mE => new Set(EE.map(mE)))),
+         XE = mE.reduce(((EE, mE) => EE * mE.size), 1),
+         uE = mE.every(((EE, mE) => 1 === EE.size || EE.size === qE[mE]));
+       if (XE === EE.length && uE) return [OE.filter(((EE, XE) => 1 === mE[XE].size)).map((mE => mE(EE[0])))];
+       let pE = null;
+       for (let lE = 0; lE < OE.length; lE++) {
+         if (1 === mE[lE].size) continue;
+         const XE = IE(EE, OE[lE]).flatMap(CE);
+         (null === pE || XE.length < pE.length) && (pE = XE)
+       }
+       return pE
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L287-L291` → after: `L1082-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1082-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1082-L1088) · [Before (L287-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L287-L291)

```diff
-       var Ne;
-       const [ye, Ye] = (0, Me.useState)(null !== (Ne = qe.k.getItem(ee)) && void 0 !== Ne ? Ne : Pe);
-       return [ye, Pe => {
-         qe.k.setItem(ee, Pe), Ye(Pe)
-       }]
+       const XE = new Map;
+       for (const OE of EE) {
+         var uE;
+         const EE = mE(OE);
+         XE.set(EE, [...null !== (uE = XE.get(EE)) && void 0 !== uE ? uE : [], OE])
+       }
+       return [...XE.values()]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L294` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1091) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L294)

```diff
-   7942: (ee, Pe, Ne) => {
+   38315: (EE, mE, XE) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L296-L314` → after: `L1093-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1093-L1094) · [Before (L296-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L296-L314)

```diff
-       D: () => ye,
-       E: () => te,
-       F: () => Ye,
-       J: () => Me,
-       L: () => Re,
-       M: () => Qe,
-       Q: () => Fe,
-       R: () => xe,
-       S: () => se,
-       e: () => he,
-       f: () => He,
-       j: () => ue,
-       m: () => Le,
-       p: () => Ve,
-       q: () => me,
-       r: () => Ze,
- ... (3 more removed lines; see GitHub link above)
+       c: () => CE,
+       e: () => IE
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L316-L334` → after: `L1096-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1096-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1096-L1102) · [Before (L316-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L316-L334)

```diff
-     const Me = ["forest", "desert", "water", "night", "cave"];
-     const qe = {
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
-       ye = ["popular", "updated", "newest"],
- ... (3 more removed lines; see GitHub link above)
+     var uE = XE(1607),
+       OE = (XE(86), XE(1392)),
+       pE = XE.n(OE),
+       lE = XE(7094),
+       UE = XE(452),
+       DE = XE(1530),
+       qE = XE(1412);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L336-L337` → after: `L1104-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1104-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1104-L1139) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L336-L337)

```diff
-     function se(ee, Pe) {
-       return ee.slice(0, Pe).replace(/[\uD800-\uDBFF]$/, "")
+     function CE(EE) {
+       let {
+         value: mE,
+         onChange: XE,
+         showAll: OE,
+         disabled: CE = !1
+       } = EE;
+       const {
+         t: IE
+       } = (0, DE.F)();
+       return (0, qE.jsxs)("div", {
+         className: pE()("BloxdForm GamemodeForm", {
+           BasicOptions: !OE
+         }),
+         children: [(0, qE.jsx)("div", {
+           className: "SectionTitle",
+ ... (20 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L344-L346` → after: `L1143-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1143-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1143-L1179) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L344-L346)

```diff
-       const Pe = ee,
-         Ne = null === Pe || void 0 === Pe ? void 0 : Pe.files;
-       return "number" === typeof(null === Pe || void 0 === Pe ? void 0 : Pe.apiVersion) && "string" === typeof Pe.name && (null === Pe.author || "string" === typeof Pe.author) && (void 0 === Pe.keepCircleShadows || "boolean" === typeof Pe.keepCircleShadows) && "object" === typeof … [truncated]
+       let {
+         mapTypes: mE,
+         value: XE,
+         onChange: OE,
+         showAll: CE,
+         disabled: IE = !1,
+         children: cE
+       } = EE;
+       const {
+         t: LE
+       } = (0, DE.F)();
+       return (0, qE.jsxs)("div", {
+         className: pE()("BloxdForm MapTypeForm", {
+           BasicOptions: !CE
+         }),
+         children: [(0, qE.jsx)("div", {
+ ... (21 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L348` → after: `L1181-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1181-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1181-L1182) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L348)

```diff
- 
+   },
+   8105: (EE, mE, XE) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L350-L356` → after: `L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1184) · [Before (L350-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L350-L356)

```diff
-       return {
-         apiVersion: Pe.apiVersion,
-         name: ee.name,
-         author: ee.ownerName,
-         description: ee.description || null,
-         keepCircleShadows: !0 === Pe.keepCircleShadows
-       }
+       return lE(EE, mE)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L361-L362` → after: `L1187-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1187-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1187-L1188) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L361-L362)

```diff
-     function He(ee) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(ee)}`
+     function OE(EE, mE) {
+       return lE(pE(EE), pE(mE))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L368-L369` → after: `L1192-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1192-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1192-L1202) · [Before (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L368-L369)

```diff
-       var Pe;
-       return ee === Xe || null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.startsWith(de)) && void 0 !== Pe && Pe
+       var mE, XE, uE, OE, pE;
+       return {
+         textureOverrides: null !== (mE = EE.textureOverrides) && void 0 !== mE ? mE : {},
+         modelOverrides: null !== (XE = EE.modelOverrides) && void 0 !== XE ? XE : {},
+         skyBoxes: null !== (uE = EE.skyBoxes) && void 0 !== uE ? uE : {},
+         customCss: null !== (OE = EE.customCss) && void 0 !== OE ? OE : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (pE = EE.animations) && void 0 !== pE ? pE : {}
+       }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L373` → after: `L1206-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1206-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1206-L1211) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L373)

```diff
-       return `shaderPacks/${ee}/${Pe}.json`
+       if (EE === mE) return !0;
+       if ("object" !== typeof EE || "object" !== typeof mE || null === EE || null === mE || Array.isArray(EE) !== Array.isArray(mE)) return !1;
+       const XE = EE,
+         uE = mE,
+         OE = Object.keys(XE);
+       return OE.length === Object.keys(uE).length && OE.every((EE => Object.prototype.hasOwnProperty.call(uE, EE) && lE(XE[EE], uE[EE])))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L376-L377` → after: `L1227-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1227-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1227-L1230) · [Before (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L376-L377)

```diff
-     function Se(ee, Pe, Ne, Me) {
-       return null === Pe.renderId ? Ze(ee, Pe.baselineVersion, Ne, Me) : `${ee}/${function(ee,Pe,Ne,Me){return`shaderPacks/${ee}/${Pe}/${Ne}-${Me}.webp`}(Pe.packId,Pe.renderId,Ne,Me)}`
+     function lE(EE) {
+       pE = {
+         pack: EE.metaData.id === uE.e ? null : EE
+       }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L380-L381` → after: `L1233-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1233-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1233-L1234) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L380-L381)

```diff
-     function Ze(ee, Pe, Ne, Me) {
-       return `${ee}/${function(ee,Pe,Ne){return`shaderPacks/baseline/${ee}/${Pe}-${Ne}.webp`}(Pe,Ne,Me)}`
+     function UE(EE) {
+       return !(null === pE || !(0, OE.g)(pE.pack, EE)) && (pE = null, !0)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L383` → after: `L1236-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L1236-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/141.js#L1236-L1237) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/141.js#L383)

```diff
-   }
+   },
+   38304: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/142.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/142.js` (72 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088)

#### 1. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L4-L38` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L4-L5) · [Before (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L4-L38)

```diff
-   44591: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       ShaderPackCategory: () => lP
-     });
-     var Me = Ne(64),
-       qe = Ne(1974),
-       ye = Ne(1535),
-       Ye = Ne(99),
-       te = Ne(10217),
-       le = Ne(1024),
-       se = Ne(5800),
-       Qe = Ne(10258),
-       xe = Ne(10244),
-       Re = Ne(5822),
-       Le = Ne(10251),
-       me = Ne(5829),
- ... (19 more removed lines; see GitHub link above)
+   8052: (EE, mE, XE) => {
+     var uE = XE(8061);
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L40-L42` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L7) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L40-L42)

```diff
-     function ze(ee, Pe) {
-       return ee ? "checking" : !1 === Pe ? "noWebGpu" : "unchecked"
-     }
+     function OE() {}
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L44-L98` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L9-L14) · [Before (L44-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L44-L98)

```diff
-     function We(ee, Pe) {
-       const Ne = (0, Qe.storedPackOutcome)(ee, Pe);
-       return "none" !== Ne.kind || "noCompiler" === Ne.reason || "presetOff" === Ne.reason && null !== ee && null !== Pe && (0, Qe.shaderPackNeedsCheck)(ee, Pe)
-     }
-     var ke = Ne(1411);
-     const De = {
-       none: {
-         title: "shaderPack:choiceNone",
-         subtitle: "shaderPack:noneSubtitle"
-       },
-       low: {
-         title: "shaderPack:choiceLow",
-         subtitle: "shaderPack:lowSubtitle"
-       },
-       high: {
-         title: "shaderPack:choiceHigh",
- ... (39 more removed lines; see GitHub link above)
+     function pE() {}
+     pE.resetWarningCache = OE, EE.exports = function() {
+       function EE(EE, mE, XE, OE, pE, lE) {
+         if (lE !== uE) {
+           var UE = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw UE.name = "Invariant Violation", UE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L136-L149` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L18-L19) · [Before (L136-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L136-L149)

```diff
-     function Ge(ee) {
-       const Pe = ge(),
-         Ne = (0, Ae.useNavigatePreserveSearch)(),
-         qe = (0, Me.useRef)(!1);
-       return Me => {
-         if ("newTab" !== ee) return "inPlace" === ee ? (Pe(), void Ne(Me)) : void(qe.current || (qe.current = !0, async function() {
-           const ee = "shaderPackListing:leaveGameToBrowse";
-           return Ue.gameBridge.latest("connectedGame").replay ? (0, Te.c)(ee) : (0, Te.d)(ee)
-         }().then((ee => {
-           ee && (Pe("/"), Ne(Me))
-         })).finally((() => {
-           qe.current = !1
-         }))));
-         window.open(Ee.currentUrl.mergeSearchParamsInto(Me), "_blank", "noopener")
+       function mE() {
+         return EE
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L151-L205` → after: `L21-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L21-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L21-L43) · [Before (L151-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L151-L205)

```diff
-     }
- 
-     function re(ee) {
-       let {
-         to: Pe,
-         className: Ne,
-         children: Me
-       } = ee;
-       const qe = oe(),
-         ye = ge(),
-         Ye = Ge(qe);
-       return "leaveGame" === qe ? (0, ke.jsx)("a", {
-         className: Ne,
-         role: "link",
-         tabIndex: 0,
-         "data-pad-focusable": !0,
- ... (39 more removed lines; see GitHub link above)
+       EE.isRequired = EE;
+       var XE = {
+         array: EE,
+         bigint: EE,
+         bool: EE,
+         func: EE,
+         number: EE,
+         object: EE,
+         string: EE,
+         symbol: EE,
+         any: EE,
+         arrayOf: mE,
+         element: EE,
+         elementType: EE,
+         instanceOf: mE,
+         node: EE,
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L207-L210` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L45) · [Before (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L207-L210)

```diff
- 
-     function ae(ee, Pe, Ne) {
-       const Me = void 0 !== Pe.preset ? ce[ee] : void 0;
-       return void 0 !== Me ? Me : "failed" === ee && Ne ? "shaderPack:notThisBrowser" : "failedRecheck" === ee && Pe.listing ? "shaderPack:statusFailedRecheckListed" : Oe[ee]
+       return XE.PropTypes = XE, XE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L216-L221` → after: `L71-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L71-L75) · [Before (L216-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L216-L221)

```diff
-         stored: Me,
-         checking: qe,
-         webGpuUsable: ye,
-         changePending: Ye,
-         compiler: te,
-         t: le
+         loading: mE,
+         schematics: XE,
+         onSchematicPicked: uE,
+         selectedSchematicIdList: OE = [],
+         disableAutoExport: DE
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L223-L268` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L77) · [Before (L223-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L223-L268)

```diff
-       const se = function(ee, Pe, Ne, Me, qe) {
-           const ye = (0, Qe.storedPackOutcome)(ee, qe);
-           return "none" === ye.kind ? "noCompiler" === ye.reason ? Pe ? "checking" : "noCompiler" : "presetOff" === ye.reason ? (0, Qe.shaderPackNeedsCheck)(ee, qe) ? ze(Pe, Ne) : "failedRecheck" : "otherApiVersion" === ye.reason ? "wrongApiVersion" : "failed" : (0, Fe.w)() ? "ha … [truncated]
-         }(Me, qe, ye, Ye, te),
-         Re = "failed" === se || "failedRecheck" === se,
-         Le = Re || "wrongApiVersion" === se || "noCompiler" === se,
-         me = "ready" === se || "readyAfterReload" === se,
-         he = me ? Me.validation.offInStrict : [],
-         ue = Re ? (0, xe.e)(Me.validation) : null,
-         He = null !== (Pe = null === ue || void 0 === ue ? void 0 : ue.warnings) && void 0 !== Pe ? Pe : me && null !== (Ne = Me.validation.warnings) && void 0 !== Ne ? Ne : [];
-       return (0, ke.jsxs)(ke.Fragment, {
-         children: [(0, ke.jsxs)("div", {
-           className: Ce()("ShaderPackStatus", {
-             Ready: "ready" === se,
-             Failed: Le
-           }),
- ... (30 more removed lines; see GitHub link above)
+       const {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L270-L274` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L79) · [Before (L270-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L270-L274)

```diff
-       } = ee;
-       const qe = function(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return !1 !== ee || Se.i ? Pe ? "readyAfterReload" : "ready" : "offNoWebGpu"
-       }(Pe, Ne);
+       } = (0, pE.F)();
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L276-L281` → after: `L81-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L81-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L81-L102) · [Before (L276-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L276-L281)

```diff
-         className: Ce()("ShaderPackStatus", {
-           Ready: "ready" === qe
-         }),
-         children: ["ready" === qe && (0, ke.jsx)(Ie.b, {
-           name: "circle-check"
-         }), Me(Oe[qe])]
+         className: "SchematicList",
+         children: [mE && (0, IE.jsx)(lE.b, {}), !mE && 0 === XE.length && (0, IE.jsx)("div", {
+           className: "NoSchematicsText",
+           children: qE("worldBuilder:noSavedSchematic")
+         }), !mE && XE.map((EE => (0, IE.jsx)(UE.f, {
+           source: {
+             type: "schematic",
+             schematic: EE
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+             uE(EE)
+           },
+           isSelected: OE.includes(EE.schematicId),
+           hideCcu: !0,
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L289-L295` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L108-L110) · [Before (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L289-L295)

```diff
-         pack: Pe,
-         keptAside: Ne,
-         removeDisabled: Me,
-         RJ: ye,
-         paused: Ye,
-         t: te,
-         ...le
+         ownedSchematics: mE,
+         currentWorldSchematicId: XE,
+         onClose: OE
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L298-L301` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L113-L114) · [Before (L298-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L298-L301)

```diff
-         name: se,
-         author: Qe,
-         description: xe
-       } = Pe.manifest;
+         t: lE
+       } = (0, pE.F)(), [UE, LE] = (0, uE.useState)(null);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L303-L321` → after: `L116-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L116-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L116-L129) · [Before (L303-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L303-L321)

```diff
-         className: Ce()("SettingBox ShaderPackSummary", {
-           KeptAside: Ne
-         }),
-         children: [(0, ke.jsxs)("div", {
-           className: "ShaderPackSummaryHeader",
-           children: [(0, ke.jsxs)("div", {
-             children: [(0, ke.jsx)("div", {
-               className: "ShaderPackName",
-               children: se
-             }), Qe && (0, ke.jsx)("div", {
-               className: "ShaderPackAuthor",
-               children: (0, Ve.i)(te, "shaderPack:byAuthor", {
-                 author: Qe
-               })
-             }), xe && (0, ke.jsx)("div", {
-               className: "ShaderPackDescription",
- ... (3 more removed lines; see GitHub link above)
+         className: "SchematicListWindow",
+         children: [null === UE && (0, IE.jsxs)(IE.Fragment, {
+           children: [(0, IE.jsx)(CE.b, {
+             role: "heading",
+             "aria-level": 1,
+             children: lE("worldBuilder:schematicList")
+           }), (0, IE.jsxs)("div", {
+             className: "SchematicPopupBody",
+             children: [(0, IE.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: lE("worldBuilder:clickSchematicForOptions")
+             }), (0, IE.jsx)(qE.e, {
+               level: 2,
+               className: "SchematicPopupSchematicListContainer",
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L323-L325` → after: `L131-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L131-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L131-L136) · [Before (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L323-L325)

```diff
-                 to: (0, ue.fb)(Pe.listing.packId),
-                 className: "ShaderPackListingLink",
-                 children: te("shaderPackListing:openPackPage")
+                 loading: !1,
+                 schematics: mE,
+                 onSchematicPicked: EE => {
+                   LE(EE)
+                 },
+                 disableAutoExport: !1
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L333-L336` → after: `L140-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L140-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L140-L148) · [Before (L333-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L333-L336)

```diff
-         }), !Ne && !Ye && (0, ke.jsx)(be, {
-           stored: Pe,
-           t: te,
-           ...le
+         }), null !== UE && (0, IE.jsx)(DE.g, {
+           schematic: UE,
+           inSourceWorld: UE.schematicId === XE,
+           onSchematicUpdate: EE => {
+             LE(EE)
+           },
+           onClose: () => {
+             LE(null), OE()
+           }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L366` → after: `L155-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L155-L157) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L366)

```diff
-         setApplySettingsCallback: Ne
+         ownedSchematics: mE,
+         currentWorldSchematicId: XE,
+         onClose: uE
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L368-L543` → after: `L159-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L159-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L159-L167) · [Before (L368-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L368-L543)

```diff
-       const {
-         t: de
-       } = (0, ye.D)(), Ve = Ge(oe()), [Fe, Se] = (0, Me.useState)(null), Ze = YP(he.shaderPackPresetV2ShowsLow) && null === Fe, ze = YP(he.shaderPackPresetV2OffersLow), De = (0, Me.useRef)(!1);
-       (0, Me.useEffect)((() => {
-         Ze && (De.current = !0)
-       }), [Ze]);
-       const [pe, Ae] = (0, Me.useState)(null), [ne, Ue] = (0, Me.useState)(null), [we, Ee] = (0, Me.useState)(null), [Te] = (0, Me.useState)(le.g), [ge, Be] = (0, Me.useState)(!1), [Ce, fe] = (0, Me.useState)(!0), [Ie, ie] = (0, Me.useState)(!1), Oe = (0, NP.e)(), [ce, ae] = (0,  … [truncated]
-         loading: lP,
-         error: sP,
-         setError: QP,
-         onFiles: xP
-       } = (0, ve.g)((async ee => {
-         const Pe = await (0, te.loadPageShaderPackCompiler)();
-         if (!Pe) return void QP(de("shaderPack:compilerUnavailable"));
-         Ue(Pe);
-         const Ne = (0, Qe.toStoredShaderPack)(ee, await (0, xe.l)(Pe, ee.files));
- ... (160 more removed lines; see GitHub link above)
+       OE.NotificationProvider.showCustomPopup({
+         body: EE => (0, IE.jsx)(LE, {
+           ownedSchematics: mE,
+           currentWorldSchematicId: XE,
+           onClose: EE
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: uE,
+         unlockPointerKey: "schematicListPopup"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L547` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L171) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L547)

```diff
-   10203: (ee, Pe, Ne) => {
+   7961: (EE, mE, XE) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L549-L550` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L173) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L549-L550)

```diff
-       d: () => te,
-       h: () => le
+       c: () => cE
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L552-L562` → after: `L175-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L175-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L175-L183) · [Before (L552-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L552-L562)

```diff
-     var Me = Ne(1874),
-       qe = Ne(8114),
-       ye = Ne(1411);
-     const Ye = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
-     };
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(1897),
+       lE = XE(2001),
+       UE = XE(5207),
+       DE = XE(848),
+       qE = XE(5154),
+       CE = XE(6553),
+       IE = XE(1412);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L566-L568` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L187) · [Before (L566-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L566-L568)

```diff
-         diagnostics: Pe,
-         more: Ne = 0,
-         t: Me
+         game: mE
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L570-L592` → after: `L189-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L189-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L189-L208) · [Before (L570-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L570-L592)

```diff
-       return (0, ye.jsxs)("ul", {
-         className: "ShaderPackDiagnostics",
-         children: [Pe.map(((ee, Pe) => {
-           const Ne = (0, qe.f)(ee),
-             te = function(ee, Pe) {
-               const Ne = (0, qe.b)(null !== ee && void 0 !== ee ? ee : []);
-               if (0 === Ne.length) return null;
-               return Ne.map((ee => ee.map((ee => Pe(Ye[ee]))).join(", "))).join("; ")
-             }(ee.variants, Me);
-           return (0, ye.jsxs)("li", {
-             children: [Ne && (0, ye.jsx)("span", {
-               className: "ShaderPackDiagnosticLocation",
-               children: Ne
-             }), ee.message, te && (0, ye.jsx)("span", {
-               className: "ShaderPackDiagnosticVariants",
-               children: Me("shaderPack:onlyIn", {
- ... (7 more removed lines; see GitHub link above)
+       const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         uE = (0, qE.e)(mE, XE),
+         cE = (0, UE.g)(uE),
+         LE = void 0 !== cE.blurhash;
+       return (0, IE.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [cE.isLoading && !LE && (0, IE.jsx)(lE.b, {
+           loaderType: "Secondary"
+         }), !cE.failed && (null !== cE.src || LE) && (0, IE.jsx)("div", {
+           className: OE()("SchematicImage", CE.k, {
+             SchematicImageFadeIn: cE.fadeIn && !LE
+           }),
+           style: (0, CE.g)(cE),
+           children: (0, IE.jsx)(CE.d, {
+             image: cE
+           })
+ ... (4 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L618` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L214) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L618)

```diff
-   10210: (ee, Pe, Ne) => {
+   8082: (EE, mE, XE) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L620-L621` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L216) · [Before (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L620-L621)

```diff
-       c: () => he,
-       g: () => ue
+       e: () => AE
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L623-L624` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L218-L219) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L623-L624)

```diff
-     var Me = Ne(64),
-       qe = Ne(1373),
+     var uE = XE(86),
+       OE = XE(1392),
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L626-L634` → after: `L221-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L221-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L221-L230) · [Before (L626-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L626-L634)

```diff
-       Ye = Ne(8062),
-       te = Ne(1982),
-       le = Ne(1874),
-       se = Ne(1535),
-       Qe = Ne(10212),
-       xe = Ne(6202),
-       Re = Ne(8114),
-       Le = Ne(8117),
-       me = Ne(1411);
+       lE = XE(8038),
+       UE = XE(2001),
+       DE = XE(1530),
+       qE = XE(6188),
+       CE = XE(6346),
+       IE = XE(1897),
+       cE = XE(6197),
+       LE = XE(8089),
+       ME = XE(8091),
+       eE = XE(1412);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L638-L641` → after: `L234-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L234-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L234-L238) · [Before (L638-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L638-L641)

```diff
-         busy: Pe,
-         disabled: Ne,
-         onFiles: Me,
-         footer: qe
+         folderName: mE,
+         onTexturePackUpdated: OE,
+         disabled: AE = !1,
+         maxFileSizeMb: PE,
+         packOwner: oE
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L645` → after: `L242-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L242-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L242-L281) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L645)

```diff
-       } = (0, se.D)(), {
+       } = (0, DE.F)(), [TE, yE] = (0, uE.useState)(!1), [bE, HE] = (0, uE.useState)(null), [hE, jE] = (0, uE.useState)(null), zE = (0, uE.useRef)(null);
+       async function QE(EE) {
+         yE(!0);
+         try {
+           const mE = await (0, qE.m)(EE);
+           if ("customGame" === oE && (0, CE.i)(mE)) return void HE(JE(CE.b));
+           if (void 0 !== PE) {
+             const EE = JSON.stringify(mE).length / 1048576;
+             if (EE > PE) return void HE(JE("customTexturePack:packTooBig", {
+               size: EE.toFixed(1),
+               max: PE
+             }))
+           }
+           HE(null), jE(null), OE(mE), zE.current = mE,
+             function(EE, mE) {
+               const uE = EE.modelOverrides;
+ ... (24 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L650` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L286) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L650)

```diff
-       } = (0, Ye.e)({
+       } = (0, lE.d)({
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L658-L667` → after: `L294-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L294-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L294-L308) · [Before (L658-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L658-L667)

```diff
-         ...xe({
-           className: ye()("ShaderPackDropZone", {
-             ActiveDrag: he,
-             Disabled: Ne
-           })
-         }),
-         children: [(0, me.jsx)("input", {
-           ...Re({
-             webkitdirectory: "true"
-           })
+         className: "CustomTexturePackContainer",
+         children: [(0, eE.jsxs)("div", {
+           className: "CustomTextureWarning",
+           children: [JE("settingsMenu:customTextureWarning"), ".", (0, eE.jsx)("br", {}), JE("settingsMenu:viewDocumentation"), ":", " ", (0, eE.jsx)("a", {
+             href: "https://github.com/Bloxdy/texturePacks",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "github.com/Bloxdy/texturePacks"
+           })]
+         }), bE && (0, eE.jsxs)("div", {
+           className: "CustomTextureError",
+           children: [JE("general:error"), ": ", bE]
+         }), hE && (0, eE.jsx)("div", {
+           className: "CustomTextureError",
+           children: hE
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L669-L670` → after: `L310-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L310-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L310-L323) · [Before (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L669-L670)

```diff
-           className: "ShaderPackDropZoneBody",
-           children: [Pe && (0, me.jsx)(te.b, {}), !Pe && (0, me.jsxs)(me.Fragment, {
+           ...SE({
+             className: pE()("CustomTextureFolderUpload", {
+               ActiveDrag: sE,
+               Disabled: AE
+             })
+           }),
+           children: [(0, eE.jsx)("input", {
+             ...iE({
+               webkitdirectory: "true"
+             })
+           }), TE && (0, eE.jsx)("div", {
+             className: "CustomTextureFolderUploadLoading",
+             children: (0, eE.jsx)(UE.b, {})
+           }), !TE && !sE && mE && (0, eE.jsxs)(eE.Fragment, {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L672-L673` → after: `L325-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L325-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L325-L336) · [Before (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L672-L673)

```diff
-               className: "ShaderPackDropZoneIcon",
-               children: (0, me.jsx)(le.b, {
+               className: "CustomTextureFolderUploadIcon Active",
+               children: (0, eE.jsx)(IE.d, {
+                 name: "folder-image"
+               })
+             }), (0, eE.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions Active",
+               children: mE
+             })]
+           }), !TE && (sE || !mE) && (0, eE.jsxs)(eE.Fragment, {
+             children: [(0, eE.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon",
+               children: (0, eE.jsx)(IE.d, {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L677-L682` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L340-L341) · [Before (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L677-L682)

```diff
-               className: "ShaderPackDropZoneInstructions",
-               children: Qe((0, Le.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
-             }), (0, me.jsx)(Le.c, {
-               disabled: Ne,
-               openFolderPicker: ue,
-               onFiles: Me
+               className: "CustomTextureFolderUploadInstructions",
+               children: JE((0, ME.h)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L718` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L354) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L718)

```diff
-   10263: (ee, Pe, Ne) => {
+   8091: (EE, mE, XE) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L720` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L356-L357) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L720)

```diff
-       c: () => Re
+       d: () => CE,
+       h: () => qE
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L722-L729` → after: `L359-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L359-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L359-L364) · [Before (L722-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L722-L729)

```diff
-     var Me = Ne(64),
-       qe = Ne(7942),
-       ye = Ne(1535),
-       Ye = Ne(7938),
-       te = Ne(1411);
-     const le = "\ue000",
-       se = "\ue001",
-       Qe = new RegExp(`([${le}${se}])`);
+     var uE = XE(86),
+       OE = XE(1991),
+       pE = XE(1530),
+       lE = XE(129),
+       UE = XE(6125),
+       DE = XE(1412);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L731-L742` → after: `L366-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L366-L367) · [Before (L731-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L731-L742)

```diff
-     function xe(ee) {
-       let {
-         href: Pe,
-         text: Ne
-       } = ee;
-       return (0, te.jsx)("a", {
-         className: "ShaderPackHelpLink",
-         href: Pe,
-         target: "_blank",
-         rel: "noopener noreferrer",
-         children: Ne
-       })
+     function qE() {
+       return !(0, lE.isMobile)()
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L747` → after: `L372-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L372-L374) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L747)

```diff
-         className: Pe
+         disabled: mE,
+         openFolderPicker: XE,
+         onFiles: lE
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L751-L765` → after: `L378-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L378-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L378-L401) · [Before (L751-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L751-L765)

```diff
-       } = (0, ye.D)(), Re = Ne("shaderPackListing:bloxdhubHelp", {
-         site: le,
-         docs: se
-       }).split(Qe);
-       return (0, te.jsx)("p", {
-         className: Pe,
-         children: Re.map(((ee, Pe) => ee === le ? (0, te.jsx)(xe, {
-           href: qe.j,
-           text: qe.e
-         }, Pe) : ee === se ? (0, te.jsx)(xe, {
-           href: Ye.b,
-           text: Ne("shaderPackListing:docsLinkText")
-         }, Pe) : (0, te.jsx)(Me.Fragment, {
-           children: ee
-         }, Pe)))
+       } = (0, pE.F)(), IE = (0, uE.useRef)(null);
+       return (0, DE.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, DE.jsx)("input", {
+           ref: IE,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(EE) {
+             const mE = Array.from(EE.target.files);
+             EE.target.value = "", lE(mE)
+           }
+         }), qE() && (0, DE.jsx)(OE.f, {
+           disabled: mE,
+           onClick: XE,
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L769` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L405) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L769)

```diff
-   7938: (ee, Pe, Ne) => {
+   8077: (EE, mE, XE) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L785-L796` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L408) · [Before (L785-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L785-L796)

```diff
-       fb: () => se,
-       h: () => ze,
-       jb: () => te,
-       l: () => He,
-       n: () => Le,
-       nb: () => ne,
-       pb: () => Ue,
-       r: () => Re,
-       tb: () => Ve,
-       ub: () => De,
-       v: () => ve,
-       z: () => me
+       f: () => AE
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L798-L812` → after: `L410-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L410-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L410-L421) · [Before (L798-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L798-L812)

```diff
-     var Me = Ne(7942),
-       qe = Ne(742),
-       ye = Ne(7068);
-     const Ye = "/shader-packs",
-       te = `${Ye}/publish`,
-       le = "/docs/shaders";
- 
-     function se(ee) {
-       return `${Ye}/${encodeURIComponent(ee)}`
-     }
-     let Qe = null;
- 
-     function xe(ee) {
-       Qe = ee
-     }
+     var uE = XE(6188),
+       OE = XE(3007),
+       pE = XE(86),
+       lE = XE(1392),
+       UE = XE.n(lE),
+       DE = XE(1607),
+       qE = XE(2001),
+       CE = XE(6181),
+       IE = XE(1850),
+       cE = XE(8082),
+       LE = XE(8100),
+       ME = XE(1412);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L815-L816` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L424-L425) · [Before (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L815-L816)

```diff
-       return Qe
-     }
+       var EE;
+       const [, mE] = (0, pE.useReducer)((EE => EE + 1), 0);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L818-L819` → after: `L427-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L427-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/142.js#L427-L472) · [Before (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/142.js#L818-L819)

```diff
-     function Le() {
-       Qe = null
+       function XE(EE) {
+         CE.c.setFromJson(EE, "player");
+         const XE = CE.c.saveTexturePack(),
+           uE = CE.c.toJson();
+         XE.then((EE => {
+           EE && (0, LE.e)(uE)
+         })), mE()
+       }
+       async function lE(EE) {
+         if (CE.c.getId() !== EE.metaData.id) {
+           if (CE.c.getId() === OE.q.CUSTOM && CE.c.getFromFolderName()) {
+             const EE = IE.NotificationProvider.showPromptPopup({
+               title: "settingsMenu:loseChangesTitle",
+               subtitle: "settingsMenu:loseChangesSubtitle",
+               confirmText: "general:continue",
+               tone: "destructive",
+ ... (30 more added lines; see GitHub link above)
```
